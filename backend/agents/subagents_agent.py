"""Sub-Agents, "Setting up sub-agents" and "Exposing sub-agents as tools".

https://docs.copilotkit.ai/angular/claude-sdk-python/multi-agent/subagents

Everything between the two "doc code" markers is the doc's
`src/agents/subagents_agent.py` listing, verbatim. The page prints the
`_delegation_tool_schema` / `SUPERVISOR_TOOLS` block three times; it appears
here once, from the full listing.

What the doc leaves out, and how this file handles it (nothing is invented):

* Imports. The listing uses `Any`, `os` and `anthropic` without importing
  them. `SUPERVISOR_TOOLS: list[dict[str, Any]]` is evaluated at import, so
  without `Any` the module raises NameError and main.py would not boot. The
  three imports are added as glue.
* `normalize_claude_model` and `DEFAULT_ANTHROPIC_MODEL`, used by
  `_invoke_sub_agent`, are never defined or imported. They are left undefined:
  calling `_invoke_sub_agent` raises NameError.
* The run loop. The doc says "the run loop in `run_subagents_agent` (see the
  subagents-delegation-flow region) runs the matching sub-agent synchronously,
  records the delegation into shared agent state, and returns the sub-agent's
  output as a tool_result", but that region is not on the page. It is not
  written here. The glue endpoint at the bottom calls the doc's name for it,
  so every run of POST /subagents ends in RUN_ERROR
  "name 'run_subagents_agent' is not defined".
"""

# --- Harness glue: imports the listing uses but does not show. ---
import logging
import os
from typing import Any

import anthropic

# --- doc code (src/agents/subagents_agent.py) -------------------------------

# Each sub-agent is defined by its own system prompt; `_invoke_sub_agent`
# (below) issues a single-shot Anthropic call as that sub-agent. They
# don't share memory or tools with the supervisor — the supervisor only
# ever sees what the sub-agent returns as a tool result.
SUB_AGENT_PROMPTS: dict[str, str] = {
    "research_agent": (
        "You are a research sub-agent. Given a topic, produce a concise "
        "bulleted list of 3-5 key facts. No preamble, no closing."
    ),
    "writing_agent": (
        "You are a writing sub-agent. Given a brief and optional source "
        "facts, produce a polished 1-paragraph draft. Be clear and "
        "concrete. No preamble."
    ),
    "critique_agent": (
        "You are an editorial critique sub-agent. Given a draft, give "
        "2-3 crisp, actionable critiques. No preamble."
    ),
}


SUPERVISOR_SYSTEM_PROMPT = (
    "You are a supervisor agent that coordinates three specialized "
    "sub-agents to produce high-quality deliverables.\n\n"
    "Available sub-agents (call them as tools):\n"
    "  - research_agent: gathers facts on a topic.\n"
    "  - writing_agent: turns facts + a brief into a polished draft.\n"
    "  - critique_agent: reviews a draft and suggests improvements.\n\n"
    "For most non-trivial user requests, delegate in sequence: "
    "research -> write -> critique. Pass the relevant facts/draft "
    "through the `task` argument of each tool. Keep your own messages "
    "short — explain the plan once, delegate, then return a concise "
    "summary once done. The UI shows the user a live log of every "
    "sub-agent delegation, including the in-flight 'running' state."
)


# The supervisor delegates by calling tools. Each entry in
# `SUPERVISOR_TOOLS` is an Anthropic tool schema that the supervisor LLM
# "calls" to delegate work; the run loop in `run_subagents_agent` (see
# the subagents-delegation-flow region) runs the matching sub-agent
# synchronously, records the delegation into shared agent state, and
# returns the sub-agent's output as a tool_result the supervisor can
# read on its next step.
def _delegation_tool_schema(name: str, description: str) -> dict[str, Any]:
    return {
        "name": name,
        "description": description,
        "input_schema": {
            "type": "object",
            "properties": {
                "task": {
                    "type": "string",
                    "description": (
                        "The full task description to hand to the "
                        "sub-agent. Pass relevant prior facts/drafts "
                        "verbatim — the sub-agent has no shared memory "
                        "with the supervisor."
                    ),
                }
            },
            "required": ["task"],
        },
    }


SUPERVISOR_TOOLS: list[dict[str, Any]] = [
    _delegation_tool_schema(
        "research_agent",
        "Delegate a research task. Returns a bulleted list of key facts.",
    ),
    _delegation_tool_schema(
        "writing_agent",
        (
            "Delegate a drafting task. Pass relevant facts in `task`. "
            "Returns a polished paragraph."
        ),
    ),
    _delegation_tool_schema(
        "critique_agent",
        "Delegate a critique task. Returns 2-3 actionable critiques.",
    ),
]


async def _invoke_sub_agent(
    client: anthropic.AsyncAnthropic,
    sub_agent: str,
    task: str,
) -> str:
    """Issue a single-shot Anthropic call as the named sub-agent.

    Returns the concatenated text content of the response. Raises any
    SDK exception so the caller can mark the delegation as ``failed``.
    """
    response = await client.messages.create(
        model=normalize_claude_model(
            os.getenv("ANTHROPIC_SUBAGENT_MODEL", DEFAULT_ANTHROPIC_MODEL)
        ),
        max_tokens=1024,
        system=SUB_AGENT_PROMPTS[sub_agent],
        messages=[{"role": "user", "content": task}],
    )
    parts: list[str] = []
    for block in response.content:
        if getattr(block, "type", None) == "text":
            parts.append(getattr(block, "text", ""))
    text = "".join(parts).strip()
    if not text:
        raise RuntimeError("sub-agent returned empty response")
    return text

# --- end of doc code ---------------------------------------------------------


# --- Harness glue: mount the agent at POST /subagents. -----------------------
# main.py auto-mounts this `router`. The Copilot Runtime registers it as
# `subagents` (frontend/runtime/agents/built-in-agent.ts). The endpoint hands
# the request to the run loop the doc names, `run_subagents_agent`, which the
# doc never shows, so the call raises NameError and the client gets RUN_ERROR.
from ag_ui.core import EventType, RunAgentInput, RunErrorEvent  # noqa: E402
from ag_ui.encoder import EventEncoder  # noqa: E402
from fastapi import APIRouter, Request  # noqa: E402
from fastapi.responses import StreamingResponse  # noqa: E402

from main import sse_response  # noqa: E402

logger = logging.getLogger("subagents_agent")
router = APIRouter()


@router.post("/subagents")
async def run_subagents(request: Request) -> StreamingResponse:
    encoder = EventEncoder()
    input_data = RunAgentInput(**(await request.json()))

    async def event_stream():
        try:
            async for event in run_subagents_agent(input_data):  # noqa: F821 (never defined by the doc)
                yield encoder.encode(event)
        except Exception as error:
            logger.exception("Sub-agents run failed")
            yield encoder.encode(
                RunErrorEvent(type=EventType.RUN_ERROR, message=str(error))
            )

    return sse_response(event_stream())
