"""Claude Agent SDK Python agents for the Tool Call Rendering route.

Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-rendering
Section: "Render a tool result"

The doc shows two registrations for one tool, `getWeather` with a `{ city }`
argument:

- `registerRenderToolCall` "when the tool runs on the server and the browser
  only renders its call". The doc assumes the agent already has that tool.
  The `default` agent's `getWeather` takes `location`, not `city`, so
  `POST /threads-genui/weather` is a Claude agent with a server-side
  `getWeather(city)` tool, matching the doc's `z.object({ city: z.string() })`.
- `registerFrontendTool` "when the tool runs in the browser". That needs an
  agent with NO server-side `getWeather`: the adapter strips the `mcp__<server>__`
  prefix from tool names, so a backend `getWeather` and a browser `getWeather`
  would share one name. `POST /threads-genui/no-tools` is a Claude agent with
  no backend tools; only browser-registered tools reach it.

Both are registered in frontend/runtime/agents/threads-genui.ts.
"""

import json
import logging
import os
from collections.abc import AsyncIterator

from ag_ui.core import EventType, RunAgentInput, RunErrorEvent
from ag_ui.encoder import EventEncoder
from claude_agent_sdk import create_sdk_mcp_server, tool
from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse

from main import FileSystemPromptAdapter, sse_response

logger = logging.getLogger("claude_agent.threads_genui")
router = APIRouter(prefix="/threads-genui")

MODEL = os.getenv("ANTHROPIC_MODEL", "claude-sonnet-4-6")


@tool("getWeather", "Get the current weather for a city", {"city": str})
async def getWeather(args: dict) -> dict:
    return {
        "content": [
            {
                "type": "text",
                "text": json.dumps(
                    {
                        "city": args["city"],
                        "temperature": 68,
                        "humidity": 55,
                        "wind_speed": 10,
                        "conditions": "Sunny",
                    }
                ),
            }
        ]
    }


weather_server = create_sdk_mcp_server(
    name="weather_tools", version="1.0.0", tools=[getWeather],
)

# Module-scope singletons, for the same reason as main.py's adapter.
weather_adapter = FileSystemPromptAdapter(
    name="tool_rendering_server",
    options={
        "model": MODEL,
        "system_prompt": "You are a helpful assistant embedded in a CopilotKit app.",
        "mcp_servers": {"weather_tools": weather_server},
        "allowed_tools": ["mcp__weather_tools__getWeather"],
        "tools": [],
        "permission_mode": "dontAsk",
        "max_turns": 10,
    },
)

no_tools_adapter = FileSystemPromptAdapter(
    name="tool_rendering_frontend",
    options={
        "model": MODEL,
        "system_prompt": "You are a helpful assistant embedded in a CopilotKit app.",
        "tools": [],
        "permission_mode": "dontAsk",
        "max_turns": 10,
    },
)


def _run(adapter: FileSystemPromptAdapter, input_data: RunAgentInput) -> StreamingResponse:
    encoder = EventEncoder()

    async def event_stream() -> AsyncIterator[str]:
        try:
            async for event in adapter.run(input_data):
                yield encoder.encode(event)
        except Exception as error:
            logger.exception("Claude agent run failed")
            yield encoder.encode(
                RunErrorEvent(type=EventType.RUN_ERROR, message=str(error))
            )

    return sse_response(event_stream())


@router.post("/weather")
async def run_weather_agent(request: Request) -> StreamingResponse:
    return _run(weather_adapter, RunAgentInput(**(await request.json())))


@router.post("/no-tools")
async def run_no_tools_agent(request: Request) -> StreamingResponse:
    return _run(no_tools_adapter, RunAgentInput(**(await request.json())))
