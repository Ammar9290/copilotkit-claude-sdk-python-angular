"""ADDED: Claude Agent SDK Python agents for the Components and surfaces sub-pages.

Docs (React sidebar, Angular tab; owner's request 2026-12-08):
https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/<sub>

The sub-pages publish no server code: they build on the main page's app. As
the React harness of this framework does (react/backend/src/agents/registry.py,
"Components and surfaces"), each sub-page gets its own Claude agent, all on the
main page's system prompt, so each route keeps its own conversation. None needs
a backend tool: `render_ui` is added to the run by the runtime's generativeUI
middleware and reaches Claude as a frontend tool; markdown mode needs no tool.

`POST /gen-ui-components/<agent id>`; registered in
frontend/runtime/agents/generative-ui-components.ts.
"""

import logging
import os
from collections.abc import AsyncIterator

from ag_ui.core import EventType, RunAgentInput, RunErrorEvent
from ag_ui.encoder import EventEncoder
from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import StreamingResponse

from main import FileSystemPromptAdapter, sse_response

logger = logging.getLogger("claude_agent.genui_components")
router = APIRouter(prefix="/gen-ui-components")

MODEL = os.getenv("ANTHROPIC_MODEL", "claude-sonnet-4-6")

# The main page's system prompt (its server.ts), as published.
GENERATIVE_UI_SYSTEM_PROMPT = (
    "You are a helpful assistant. When a visual answer helps, render it with generative UI."
)

AGENT_IDS = (
    "gen-ui-surfaces",
    "gen-ui-catalogs",
    "gen-ui-standard-catalog",
    "gen-ui-state-actions",
    "gen-ui-theming",
    "gen-ui-transports",
    # Deliberately left OUT of the Transports page's `agentIds` (as in the React harness).
    "gen-ui-transports-plain",
    "gen-ui-markdown",
    "gen-ui-from-a2ui",
)

# Module-scope singletons, for the same reason as main.py's adapter.
adapters = {
    agent_id: FileSystemPromptAdapter(
        name=agent_id.replace("-", "_"),
        options={
            "model": MODEL,
            "system_prompt": GENERATIVE_UI_SYSTEM_PROMPT,
            "tools": [],
            "permission_mode": "dontAsk",
            "max_turns": 10,
        },
    )
    for agent_id in AGENT_IDS
}


@router.post("/{agent_id}")
async def run_agent(agent_id: str, request: Request) -> StreamingResponse:
    adapter = adapters.get(agent_id)
    if adapter is None:
        raise HTTPException(status_code=404, detail=f"unknown agent {agent_id}")
    input_data = RunAgentInput(**(await request.json()))
    encoder = EventEncoder()

    async def event_stream() -> AsyncIterator[str]:
        try:
            async for event in adapter.run(input_data):
                yield encoder.encode(event)
        except Exception as error:
            logger.exception("Claude agent run failed")
            yield encoder.encode(RunErrorEvent(type=EventType.RUN_ERROR, message=str(error)))

    return sse_response(event_stream())
