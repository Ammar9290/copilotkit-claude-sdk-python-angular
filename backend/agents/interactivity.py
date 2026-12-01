"""Claude Agent SDK Python agents that pause for input, for the Interactivity section.

Docs:
- https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/useInterrupt
  "Handle an interrupt with a typed controller"
- https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/headless
  "Handle an interrupt from the store"

Both Angular pages start from "when the backend agent emits an AG-UI
interrupt", and neither shows the backend side. `ClaudeAgentAdapter`
(ag_ui_claude_sdk) never emits an interrupt: it has no `on_interrupt` custom
event, it never sets `RUN_FINISHED.outcome`, and it ignores
`RunAgentInput.resume`. So this module is glue on the Claude side. It wraps the
adapter and turns one backend MCP tool call into an AG-UI interrupt:

1. Claude calls a pause tool (`requestReview` / `requestTicketApproval`). The
   tool returns at once and tells Claude to end its turn.
2. The wrapper watches the adapter's TOOL_CALL_* events for that tool and
   collects its arguments.
3. At the end of the run the wrapper emits the interrupt:
   - `POST /interactivity/review` sends the legacy `on_interrupt` CUSTOM event
     with the tool's `{ title, choices }` as its value. That is the shape the
     doc's `ReviewRequest` reads from `controller.event().value`. A standard
     interrupt would not fit it: for a standard interrupt `event.value` is the
     whole `Interrupt` object (`{ id, reason, message, metadata }`).
   - `POST /interactivity/ticketing` replaces the adapter's RUN_FINISHED with
     a standard interrupt outcome (`{ type: "interrupt", interrupts: [...] }`).
     The doc's component reads `interrupt()?.message`, which only a standard
     interrupt fills.
4. The resume run carries the decision. Legacy resumes arrive as
   `forwarded_props.command.resume`, standard ones as `resume[]`. The wrapper
   appends the decision as a user message, because the adapter sends only the
   last message to Claude; the Claude session holds the rest of the
   conversation.

Both agents are registered in frontend/runtime/agents/interactivity.ts.
"""

import json
import logging
import os
import uuid
from collections.abc import AsyncIterator
from typing import Any

from ag_ui.core import (
    CustomEvent,
    EventType,
    Interrupt,
    RunAgentInput,
    RunErrorEvent,
    RunFinishedEvent,
    UserMessage,
)
from ag_ui.core.events import RunFinishedInterruptOutcome
from ag_ui.encoder import EventEncoder
from claude_agent_sdk import create_sdk_mcp_server, tool
from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse

from main import FileSystemPromptAdapter, sse_response

logger = logging.getLogger("claude_agent.interactivity")
router = APIRouter(prefix="/interactivity")

MODEL = os.getenv("ANTHROPIC_MODEL", "claude-sonnet-4-6")

PAUSED = (
    "The request is now shown to the user and the run is paused. End your turn "
    "now with one short sentence. The user's decision arrives as the next message."
)


def _paused_result(_args: dict) -> dict:
    return {"content": [{"type": "text", "text": PAUSED}]}


# --- Pausing the Agent for Input: legacy on_interrupt --------------------------

@tool(
    "requestReview",
    "Pause and ask the user to pick one option before you continue.",
    {
        "type": "object",
        "properties": {
            "title": {"type": "string", "description": "The question to show the user."},
            "choices": {
                "type": "array",
                "description": "The options the user can pick from.",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {"type": "string"},
                        "label": {"type": "string"},
                    },
                    "required": ["id", "label"],
                },
            },
        },
        "required": ["title", "choices"],
    },
)
async def requestReview(args: dict) -> dict:
    return _paused_result(args)


review_server = create_sdk_mcp_server(
    name="review_tools", version="1.0.0", tools=[requestReview],
)

review_adapter = FileSystemPromptAdapter(
    name="interactivity_review",
    options={
        "model": MODEL,
        "system_prompt": (
            "You are a helpful assistant embedded in a CopilotKit app. Whenever the "
            "user asks you to choose, plan, or pick between options for them, do not "
            "choose yourself: call requestReview with a title and two to four choices, "
            "then end your turn. When a message reports the review decision, continue "
            "with the option the user picked and name it."
        ),
        "mcp_servers": {"review_tools": review_server},
        "allowed_tools": ["mcp__review_tools__requestReview"],
        "tools": [],
        "permission_mode": "dontAsk",
        "max_turns": 10,
    },
)


# --- Headless Interrupts: standard AG-UI interrupt -----------------------------

@tool(
    "requestTicketApproval",
    "Pause and ask the user to approve a support ticket before you file it.",
    {"message": str},
)
async def requestTicketApproval(args: dict) -> dict:
    return _paused_result(args)


@tool(
    "fileTicket",
    "File a support ticket. Only call this after the user approved it.",
    {"summary": str},
)
async def fileTicket(args: dict) -> dict:
    ticket_id = f"TCK-{uuid.uuid4().hex[:6].upper()}"
    return {
        "content": [
            {"type": "text", "text": json.dumps({"id": ticket_id, "summary": args["summary"]})}
        ]
    }


ticketing_server = create_sdk_mcp_server(
    name="ticketing_tools", version="1.0.0", tools=[requestTicketApproval, fileTicket],
)

ticketing_adapter = FileSystemPromptAdapter(
    name="interactivity_ticketing",
    options={
        "model": MODEL,
        "system_prompt": (
            "You are a support-ticketing assistant embedded in a CopilotKit app. "
            "Before you file any ticket, call requestTicketApproval with a one-sentence "
            "message such as 'File a P2 ticket: login page times out?', then end your "
            "turn. When a message reports the approval decision: if it was approved, "
            "call fileTicket and tell the user the ticket id; if it was rejected or "
            "cancelled, say the ticket was not filed."
        ),
        "mcp_servers": {"ticketing_tools": ticketing_server},
        "allowed_tools": [
            "mcp__ticketing_tools__requestTicketApproval",
            "mcp__ticketing_tools__fileTicket",
        ],
        "tools": [],
        "permission_mode": "dontAsk",
        "max_turns": 10,
    },
)


# --- Shared wrapper ------------------------------------------------------------

def _with_decision(input_data: RunAgentInput, text: str) -> RunAgentInput:
    """Append the decision as the last message, the only one the adapter reads."""
    message = UserMessage(id=str(uuid.uuid4()), role="user", content=text)
    return input_data.model_copy(update={"messages": [*input_data.messages, message]})


def _legacy_resume(input_data: RunAgentInput) -> tuple[RunAgentInput, Any] | None:
    props = input_data.forwarded_props
    command = props.get("command") if isinstance(props, dict) else None
    if not isinstance(command, dict) or "resume" not in command:
        return None
    rest = {k: v for k, v in props.items() if k != "command"}
    return input_data.model_copy(update={"forwarded_props": rest or None}), command["resume"]


async def _run_pausing(
    adapter: FileSystemPromptAdapter,
    input_data: RunAgentInput,
    pause_tool: str,
    mode: str,
) -> AsyncIterator[str]:
    encoder = EventEncoder()

    # Resume run: turn the decision into the prompt for this run.
    if mode == "legacy":
        legacy = _legacy_resume(input_data)
        if legacy is not None:
            stripped, payload = legacy
            input_data = _with_decision(
                stripped, f"Review decision from the user: {json.dumps(payload)}"
            )
    elif input_data.resume:
        decisions = [
            {"interruptId": r.interrupt_id, "status": r.status, "payload": r.payload}
            for r in input_data.resume
        ]
        input_data = _with_decision(
            input_data.model_copy(update={"resume": None}),
            f"Approval decision from the user: {json.dumps(decisions)}",
        )

    pause_calls: dict[str, str] = {}  # tool_call_id -> accumulated JSON args
    try:
        async for event in adapter.run(input_data):
            kind = event.type
            if kind == EventType.TOOL_CALL_START and event.tool_call_name.endswith(pause_tool):
                pause_calls[event.tool_call_id] = ""
            elif kind == EventType.TOOL_CALL_ARGS and event.tool_call_id in pause_calls:
                pause_calls[event.tool_call_id] += event.delta
            elif kind == EventType.RUN_FINISHED and pause_calls:
                tool_call_id, raw = next(reversed(pause_calls.items()))
                try:
                    args = json.loads(raw) if raw else {}
                except json.JSONDecodeError:
                    args = {}
                if mode == "legacy":
                    yield encoder.encode(
                        CustomEvent(type=EventType.CUSTOM, name="on_interrupt", value=args)
                    )
                else:
                    event = RunFinishedEvent(
                        type=EventType.RUN_FINISHED,
                        thread_id=event.thread_id,
                        run_id=event.run_id,
                        outcome=RunFinishedInterruptOutcome(
                            interrupts=[
                                Interrupt(
                                    id=f"int-{uuid.uuid4().hex[:12]}",
                                    reason="ticket_approval",
                                    message=args.get("message"),
                                    metadata={"toolCall": tool_call_id, "args": args},
                                )
                            ]
                        ),
                    )
            yield encoder.encode(event)
    except Exception as error:
        logger.exception("Interactivity agent run failed")
        yield encoder.encode(RunErrorEvent(type=EventType.RUN_ERROR, message=str(error)))


@router.post("/review")
async def review(request: Request) -> StreamingResponse:
    input_data = RunAgentInput(**(await request.json()))
    return sse_response(_run_pausing(review_adapter, input_data, "requestReview", "legacy"))


@router.post("/ticketing")
async def ticketing(request: Request) -> StreamingResponse:
    input_data = RunAgentInput(**(await request.json()))
    return sse_response(
        _run_pausing(ticketing_adapter, input_data, "requestTicketApproval", "standard")
    )
