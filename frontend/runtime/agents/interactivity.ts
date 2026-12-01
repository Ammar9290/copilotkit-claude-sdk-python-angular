/**
 * Runtime agents and options for the sidebar section: Interactivity (Shared state, Human-in-the-loop).
 *
 * server.ts merges `agents` into the runtime's agents map and spreads
 * `runtimeOptions` into the `CopilotRuntime` constructor. Keys must not
 * collide with `default` or with another section's keys.
 *
 * Shared State, Agent Read-Only Context and HITL Overview run against
 * `default`, as their doc snippets do. The two interrupt pages need an agent
 * that emits AG-UI interrupts, which the `default` Claude adapter never does.
 * Both are glue, served by backend/agents/interactivity.py:
 *
 * - `ticketing`: the agent id the Headless Interrupts snippet already uses
 *   (`injectAgentStore("ticketing")`). It emits a standard AG-UI interrupt.
 *   https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/headless#handle-an-interrupt-from-the-store
 * - `interactivity-review`: for Pausing the Agent for Input. It emits the
 *   legacy `on_interrupt` event carrying `{ title, choices }`.
 *   https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/useInterrupt#handle-an-interrupt-with-a-typed-controller
 */
import { HttpAgent, type AbstractAgent } from '@ag-ui/client';
import type { CopilotRuntime } from '@copilotkit/runtime/v2';

const agentBase = new URL(process.env['CLAUDE_AGENT_URL'] ?? 'http://localhost:8000/');

export const agents: Record<string, AbstractAgent> = {
  ticketing: new HttpAgent({
    url: new URL('interactivity/ticketing', agentBase).toString(),
  }),
  'interactivity-review': new HttpAgent({
    url: new URL('interactivity/review', agentBase).toString(),
  }),
};

export const runtimeOptions: Partial<ConstructorParameters<typeof CopilotRuntime>[0]> = {};
