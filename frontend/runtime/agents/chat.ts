/**
 * Runtime agents and options for the sidebar section: Chat (Prebuilt Components, Custom Look and Feel, Slots, Fully Headless UI).
 *
 * server.ts merges `agents` into the runtime's agents map and spreads
 * `runtimeOptions` into the `CopilotRuntime` constructor. Keys must not
 * collide with `default` or with another section's keys.
 *
 * `support`: Prebuilt Components, "Add an inline chat"
 * (https://docs.copilotkit.ai/angular/claude-sdk-python/prebuilt-components#add-an-inline-chat)
 * mounts `<copilot-chat agentId="support" />`. The doc never shows a `support`
 * agent being registered, so this is glue: the same Claude Agent SDK Python
 * backend as `default`, under the id the snippet asks for.
 */
import { HttpAgent, type AbstractAgent } from '@ag-ui/client';
import type { CopilotRuntime } from '@copilotkit/runtime/v2';

const agentUrl = process.env['CLAUDE_AGENT_URL'] ?? 'http://localhost:8000/';

export const agents: Record<string, AbstractAgent> = {
  support: new HttpAgent({ url: agentUrl }),
};

export const runtimeOptions: Partial<ConstructorParameters<typeof CopilotRuntime>[0]> = {};
