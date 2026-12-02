"""Claude Agent SDK Python agent for the Angular harness.

`POST /` is the `default` agent the Copilot Runtime (frontend/server.ts)
registers. It bridges Claude Agent SDK to AG-UI with `ClaudeAgentAdapter` from
`ag_ui_claude_sdk`, which is the adapter the Angular quickstart names:
https://docs.copilotkit.ai/angular/claude-sdk-python

The quickstart's own Python snippet (`run_with_claude_agent_sdk`) is copied
verbatim into `claude_agent_sdk_adapter.py`. It is not imported here, because it
calls helpers the doc never defines and cannot run as published. See the
Quickstart route.

Other doc pages that need their own Python endpoint put a module in
`backend/agents/`. Every module there that exposes a FastAPI `router` is
mounted below, so those pages never need to edit this file.
"""

import hashlib
import importlib
import json
import logging
import os
import pkgutil
import tempfile
from collections.abc import AsyncIterator
from pathlib import Path

from ag_ui.core import EventType, RunAgentInput, RunErrorEvent
from ag_ui.encoder import EventEncoder
from ag_ui_claude_sdk import ClaudeAgentAdapter
from claude_agent_sdk import create_sdk_mcp_server, tool
from dotenv import load_dotenv
from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse

load_dotenv()

app = FastAPI(title="Claude Agent SDK Agent")
logger = logging.getLogger("claude_agent")


@tool("getWeather", "Get current weather for a location.", {"location": str})
async def getWeather(args: dict) -> dict:
    return {
        "content": [
            {
                "type": "text",
                "text": json.dumps(
                    {
                        "city": args["location"],
                        "temperature": 68,
                        "humidity": 55,
                        "wind_speed": 10,
                        "conditions": "Sunny",
                    }
                ),
            }
        ]
    }


agent_tools_server = create_sdk_mcp_server(
    name="agent_tools", version="1.0.0", tools=[getWeather],
)


PROMPT_DIR = Path(tempfile.gettempdir()) / "claude_agent_prompts"


class FileSystemPromptAdapter(ClaudeAgentAdapter):
    """Pass the system prompt to the Claude CLI as a file, not an argument.

    The adapter appends AG-UI state and CopilotKit context to the system
    prompt, and the SDK hands it to the CLI as `--system-prompt <text>`.
    On Windows a command line is capped at ~32K chars; past that,
    CreateProcess fails with WinError 206, which the SDK misreports as
    "Claude Code not found". `--system-prompt-file` keeps it off the
    command line.
    """

    # CHANGED: pass through any extra kwargs — ag-ui-claude-sdk 0.3.0 calls
    # build_options(..., profile_options=..., resolve_frontend_result=...) on
    # every run with frontend tools, and the old fixed signature raised TypeError.
    def build_options(self, input_data=None, thread_id=None, **kwargs):
        options = super().build_options(input_data, thread_id=thread_id, **kwargs)
        if isinstance(options.system_prompt, str):
            PROMPT_DIR.mkdir(exist_ok=True)
            # One file per thread: options are built once per worker, and
            # the CLI reads the file when it starts.
            key = hashlib.sha256((thread_id or "default").encode()).hexdigest()[:16]
            path = PROMPT_DIR / f"{key}.txt"
            path.write_text(options.system_prompt, encoding="utf-8")
            options.system_prompt = {"type": "file", "path": str(path)}
        return options


# Build the adapter once, at module scope. ClaudeAgentAdapter is a
# long-lived singleton that caches a worker (and its Claude SDK
# subprocess) per thread; constructing it per request would leak those
# workers and their subprocesses.
adapter = FileSystemPromptAdapter(
    name="claude_agent",
    options={
        "model": os.getenv("ANTHROPIC_MODEL", "claude-sonnet-4-6"),
        "system_prompt": "You are a helpful assistant embedded in a CopilotKit app.",
        "mcp_servers": {"agent_tools": agent_tools_server},
        "allowed_tools": ["mcp__agent_tools__getWeather"],
        "tools": [],
        "permission_mode": "dontAsk",
        "max_turns": 10,
    },
)


def sse_response(events: AsyncIterator[str]) -> StreamingResponse:
    """Stream pre-encoded AG-UI events as SSE. Shared by `backend/agents/`."""
    return StreamingResponse(
        events,
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/")
async def run_agent(request: Request) -> StreamingResponse:
    encoder = EventEncoder()
    input_data = RunAgentInput(**(await request.json()))

    async def event_stream() -> AsyncIterator[str]:
        try:
            async for event in adapter.run(input_data):
                yield encoder.encode(event)
        except Exception as error:
            # Every failure becomes a graceful RUN_ERROR, and the full detail
            # is logged server-side rather than only sent to the client.
            logger.exception("Claude agent run failed")
            yield encoder.encode(
                RunErrorEvent(type=EventType.RUN_ERROR, message=str(error))
            )

    return sse_response(event_stream())


# Mount every `backend/agents/<module>.py` that exposes a FastAPI `router`.
_AGENTS_DIR = Path(__file__).parent / "agents"
if _AGENTS_DIR.is_dir():
    for _module in pkgutil.iter_modules([str(_AGENTS_DIR)]):
        _mod = importlib.import_module(f"agents.{_module.name}")
        _router = getattr(_mod, "router", None)
        if _router is not None:
            app.include_router(_router)
            logger.info("Mounted backend/agents/%s.py", _module.name)
