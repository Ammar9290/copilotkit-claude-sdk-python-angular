/**
 * ADDED: the runtime behind the Components and surfaces SUB-pages
 * (https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/<sub>, React sidebar,
 * Angular tab; owner's request 2026-12-08).
 *
 * The sub-pages publish no server code. As the React harness does
 * (react/frontend/src/app/api/copilotkit-components/[[...slug]]/route.ts), they run on this
 * repo's own Claude agents over AG-UI, one per page (backend/agents/genui_components.py),
 * on a separate endpoint, `/api/copilotkit-components`, served by server.ts on the same port.
 * `generativeUI: true` is the Transports page's runtime option, as in the React harness.
 * NOT spread into the main runtime: these agents and the option stay off /api/copilotkit.
 */
import { HttpAgent, type AbstractAgent } from '@ag-ui/client';
import { CopilotRuntime, InMemoryAgentRunner } from '@copilotkit/runtime/v2';

const agentBase = new URL(process.env['CLAUDE_AGENT_URL'] ?? 'http://localhost:8000/');

export const COMPONENTS_AGENT_IDS = [
  'gen-ui-surfaces',
  'gen-ui-catalogs',
  'gen-ui-standard-catalog',
  'gen-ui-state-actions',
  'gen-ui-theming',
  'gen-ui-transports',
  'gen-ui-transports-plain',
  'gen-ui-markdown',
  'gen-ui-from-a2ui',
] as const;

const agents: Record<string, AbstractAgent> = Object.fromEntries(
  COMPONENTS_AGENT_IDS.map((id) => [
    id,
    new HttpAgent({ url: new URL(`gen-ui-components/${id}`, agentBase).toString() }),
  ]),
);

export const COMPONENTS_BASE_PATH = '/api/copilotkit-components';

export const componentsRuntime = new CopilotRuntime({
  agents,
  generativeUI: true,
  runner: new InMemoryAgentRunner(),
});
