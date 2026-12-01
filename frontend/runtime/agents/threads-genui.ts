/**
 * Runtime agents and options for the sidebar section: Chat · Threads, Chat · Tools, and Generative UI · Controlled.
 *
 * server.ts merges `agents` into the runtime's agents map and spreads
 * `runtimeOptions` into the `CopilotRuntime` constructor. Keys must not
 * collide with `default` or with another section's keys.
 *
 * Threads Drawer and Headless Threads use `agentId: "support"`, which
 * runtime/agents/chat.ts already registers, so it is not repeated here.
 *
 * Tool Call Rendering
 * (https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-rendering#render-a-tool-result)
 * registers `getWeather({ city })` two ways. Both agents are glue, served by
 * backend/agents/threads_genui.py:
 *
 * - `tool-rendering-server`: a Claude agent whose server-side `getWeather`
 *   takes `city`, for the `registerRenderToolCall` snippet, which assumes the
 *   tool exists on the agent.
 * - `tool-rendering-frontend`: a Claude agent with no backend tools, for the
 *   `registerFrontendTool` snippet, so the browser `getWeather` is the only
 *   tool of that name the model sees.
 */
import { HttpAgent, type AbstractAgent } from '@ag-ui/client';
import type { CopilotRuntime } from '@copilotkit/runtime/v2';

const agentBase = new URL(process.env['CLAUDE_AGENT_URL'] ?? 'http://localhost:8000/');

export const agents: Record<string, AbstractAgent> = {
  'tool-rendering-server': new HttpAgent({
    url: new URL('threads-genui/weather', agentBase).toString(),
  }),
  'tool-rendering-frontend': new HttpAgent({
    url: new URL('threads-genui/no-tools', agentBase).toString(),
  }),
};

export const runtimeOptions: Partial<ConstructorParameters<typeof CopilotRuntime>[0]> = {};
