/**
 * Runtime agents and options for the sidebar section: Backend · Runtime (Copilot Runtime, endpoints, model router, custom AG-UI agent, AgentRunner, Connect AG-UI agents).
 *
 * server.ts merges `agents` into the runtime's agents map and spreads
 * `runtimeOptions` into the `CopilotRuntime` constructor. Keys must not
 * collide with `default` or with another section's keys.
 *
 * Every agent below is a doc snippet; each helper file names its doc page and
 * section. Only the agents-map keys are this harness's choice (prefixed
 * `backend` so they stay unique).
 */
import { HttpAgent } from '@ag-ui/client';
import type { AbstractAgent } from '@ag-ui/client';
import type { CopilotRuntime } from '@copilotkit/runtime/v2';

import { EchoAgent } from '../backend/echo-agent';
import { aiSdkReasoningFactoryAgent } from '../backend/factory-aisdk-reasoning';
import { aiSdkFactoryAgent } from '../backend/factory-aisdk';
import { customToolsFactoryAgent } from '../backend/factory-custom-tools';
import { startSqliteRuntime } from '../backend/sqlite-runtime';
import { SupportAgent } from '../backend/support-agent';
import { cannedSupportClient } from '../backend/support-client';

export const agents: Record<string, AbstractAgent> = {
  // /copilot-runtime "Which name identifies an agent" and /ag-ui-agents
  // "How agents slot into the runtime": the doc's `my_agent` HttpAgent. The
  // key is the only name the frontend can ask for; the URL is the agent's own
  // server (backend/main.py), never /api/copilotkit.
  backend_my_agent: new HttpAgent({ url: 'http://localhost:8571/' }), // CHANGED: harness port (doc: 8000), QA-RULES §4

  // /custom-ag-ui-agent: AbstractAgent subclasses running in this process.
  'backend-echo': new EchoAgent(),
  'backend-support': new SupportAgent(cannedSupportClient),

  // /model-router: BuiltInAgent factory mode.
  'backend-factory-aisdk': aiSdkFactoryAgent, // OPENAI_API_KEY
  'backend-factory-reasoning': aiSdkReasoningFactoryAgent, // ANTHROPIC_API_KEY
  'backend-factory-custom-tools': customToolsFactoryAgent, // no key
};

// Nothing runtime-wide: `runner`, `forwardHeaders`, `a2ui`, `mcpApps` and
// `sseKeepAliveIntervalSeconds` would change every section's agents, so the
// pages show them as doc samples. The SQLite runner runs live in a separate
// runtime instead (see ../backend/sqlite-runtime.ts).
export const runtimeOptions: Partial<ConstructorParameters<typeof CopilotRuntime>[0]> = {};

// /agent-runner: the doc's SqliteAgentRunner runtime, on the port after the
// main runtime's (8201 next to the usual 8200).
startSqliteRuntime(Number(process.env['BACKEND_SQLITE_PORT'] ?? Number(process.env['PORT'] ?? 8200) + 1));
