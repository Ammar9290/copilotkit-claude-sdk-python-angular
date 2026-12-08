/**
 * Copilot Runtime for this harness — a plain Node HTTP server on port 8200.
 *
 * Shape: the Angular quickstart (https://docs.copilotkit.ai/angular/claude-sdk-python)
 * says to "register this backend as the `default` agent at `/api/copilotkit`",
 * and the Copilot Runtime guide names `createCopilotNodeListener` from
 * `@copilotkit/runtime/v2/node` for a plain Node.js HTTP server.
 *
 * `default` is the Claude Agent SDK Python agent in ../backend (POST /, AG-UI
 * over SSE), bound with `HttpAgent` from `@ag-ui/client` — the binding the
 * Copilot Runtime guide prescribes for an external agent. Its URL is the
 * agent's own server, never `/api/copilotkit`.
 *
 * The other agents and options belong to individual doc pages and live in
 * ./runtime/agents/, one file per sidebar section.
 */
import { createServer } from 'node:http';
import { HttpAgent } from '@ag-ui/client';
import { CopilotRuntime } from '@copilotkit/runtime/v2';
import { createCopilotNodeListener } from '@copilotkit/runtime/v2/node';

import * as backend from './runtime/agents/backend';
import * as builtInAgent from './runtime/agents/built-in-agent';
import * as chat from './runtime/agents/chat';
import * as interactivity from './runtime/agents/interactivity';
import * as threadsGenui from './runtime/agents/threads-genui';
import * as genuiComponents from './runtime/agents/generative-ui-components'; // ADDED

const sections = [chat, threadsGenui, interactivity, builtInAgent, backend];

// backend/main.py serves the Claude Agent SDK Python agent on POST / at port 8000.
const agentUrl = process.env['CLAUDE_AGENT_URL'] ?? 'http://localhost:8000/';

const agents = {
  default: new HttpAgent({ url: agentUrl }),
  ...Object.assign({}, ...sections.map((s) => s.agents)),
};

const runtime = new CopilotRuntime({
  ...Object.assign({}, ...sections.map((s) => s.runtimeOptions)),
  agents,
});

const port = Number(process.env['PORT'] ?? 8200);

const mainListener = createCopilotNodeListener({
  runtime,
  basePath: '/api/copilotkit',
  cors: true,
});
// ADDED: the Components and surfaces sub-pages' own endpoint on the same port
// (see runtime/agents/generative-ui-components.ts).
const componentsListener = createCopilotNodeListener({
  runtime: genuiComponents.componentsRuntime,
  basePath: genuiComponents.COMPONENTS_BASE_PATH,
  cors: true,
});

createServer((req, res) =>
  (req.url ?? '').startsWith(genuiComponents.COMPONENTS_BASE_PATH)
    ? componentsListener(req, res)
    : mainListener(req, res),
).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
  console.log(`Claude Agent SDK Python agent: ${agentUrl}`);
  console.log(`Agents: ${Object.keys(agents).join(', ')}`);
});
