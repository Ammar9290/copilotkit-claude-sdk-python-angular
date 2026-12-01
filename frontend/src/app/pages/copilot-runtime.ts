import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { EndpointProbeList, type EndpointProbe } from '../features/runtime-endpoints/endpoint-probe';
import { RUNTIME_URL } from '../features/runtime-endpoints/probes';

/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/copilot-runtime
 * ("Copilot Runtime"). Panels follow the doc's headings in order.
 *
 * Live: the `backend_my_agent` HttpAgent ("Which name identifies an agent"),
 * the `/info` probe the doc recommends, and server.ts itself (the doc's setup,
 * on the plain Node.js handler). Everything runtime-wide (`runner`, `a2ui`,
 * `mcpApps`, `forwardHeaders`, `sseKeepAliveIntervalSeconds`) is a doc sample,
 * because it would change every other page's agents.
 */
@Component({
  selector: 'app-copilot-runtime-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample, EndpointProbeList],
  template: `
    <app-route-header path="/copilot-runtime" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. It is a <code>&lt;copilot-chat agentId="backend_my_agent" /&gt;</code>; send
          <em>What's the weather in Paris?</em>
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the Claude Agent SDK Python agent answers (the same agent as
          <code>default</code>, reached under a different key), and the probe below lists
          <code>backend_my_agent</code> among the <code>/info</code> agents, while the unregistered
          key gets a 404.
          <strong>Fail:</strong> the chat never connects, or <code>/info</code> does not list the
          key. Start <code>backend/</code> on :8000 and <code>npm run runtime</code> on :8200.
        </p>
      </ui-try-it>

      <ui-panel heading="Runtime languages">
        <p class="text-sm">
          TypeScript is the only runtime that runs without CopilotKit Intelligence. Python, Go,
          Ruby and C#/.NET need an Intelligence project and have no in-memory or SQLite runner.
          The runtime language does not have to match the agent language: this repo is a
          TypeScript runtime in front of a Python agent.
        </p>
      </ui-panel>

      <ui-panel heading="Setting up the runtime">
        <p class="mb-3 text-sm">The doc's minimal Next.js route. Angular has no server route, so it is not mounted:</p>
        <ui-doc-sample caption="app/api/copilotkit/[[...slug]]/route.ts" [code]="nextRoute" />
        <p class="mt-3 mb-3 text-sm">
          What runs here is the same runtime on <code>createCopilotNodeListener</code>, the
          plain-Node.js handler the doc points to. It passes no <code>runner</code>, so the
          runtime uses its default, <code>InMemoryAgentRunner</code> (see
          <a routerLink="/agent-runner" class="underline">AgentRunner</a>).
        </p>
        <ui-source path="server.ts" />
        <p class="mt-3 mb-3 text-sm">Step 2, the frontend, is this repo's provider (absolute URL, because the runtime is a separate process):</p>
        <ui-source path="src/app/app.config.ts" />
        <ui-doc-sample caption="src/app/app.config.ts (doc)" [code]="appConfig" />
      </ui-panel>

      <ui-callout title="Migrating from the v1 endpoint factories">
        <code>copilotRuntimeNextJSAppRouterEndpoint</code>, <code>copilotRuntimeNodeHttpEndpoint</code>,
        <code>copilotRuntimeNodeExpressEndpoint</code> and <code>copilotRuntimeNestEndpoint</code> are
        deprecated since 1.68.2. Use <code>createCopilotRuntimeHandler</code>,
        <code>createCopilotExpressHandler</code> or <code>createCopilotNodeListener</code>, all from
        <code>/v2</code>.
      </ui-callout>

      <ui-panel heading="Agents">
        <p class="text-sm">
          <code>BuiltInAgent</code> simple mode is covered by the quickstart and the Built-in Agent
          pages; factory mode by <a routerLink="/model-router" class="underline">Model router</a>;
          an <code>AbstractAgent</code> subclass by
          <a routerLink="/custom-ag-ui-agent" class="underline">Write your own AG-UI agent</a>.
        </p>
      </ui-panel>

      <ui-callout title="Wiring an external agent: what to pass, and which URL" tone="warn">
        <code>agents</code> takes <code>AbstractAgent</code> instances (an <code>&#64;ag-ui/&lt;framework&gt;</code>
        wrapper or <code>HttpAgent</code>), not a framework SDK client. The agent URL is the agent's
        own server (here <code>http://localhost:8000/</code>), never <code>/api/copilotkit</code>.
      </ui-callout>

      <ui-panel heading="Which name identifies an agent">
        <p class="mb-3 text-sm">
          The doc's <code>my_agent</code> HttpAgent is registered as <code>backend_my_agent</code>
          (keys must be unique across this harness). The demo addresses it by that key:
        </p>
        <ui-doc-sample caption="app/api/copilotkit/[[...slug]]/route.ts (doc)" [code]="myAgent" />
        <ui-source path="runtime/agents/backend.ts" note="backend_my_agent" />
        <ui-source path="src/app/features/copilot-runtime/named-agent-chat.ts" />
        <p class="mt-3 text-sm">
          The doc's Mastra and LangGraph notes (record key vs <code>id</code>; <code>graphId</code> as a
          separate binding) do not apply to this stack.
        </p>
      </ui-panel>

      <ui-callout title="An agent's declared name is not its routing key" tone="warn">
        Asking for an unregistered name resolves no agent. The doc quotes React's
        <code>useAgent</code> error; on the wire it is a 404 from the connect route, which the
        second probe below shows.
      </ui-callout>

      <ui-panel heading="Read the registered keys: GET /info">
        <app-endpoint-probe [probes]="keyProbes" />
      </ui-panel>

      <ui-panel heading="The default agent">
        <p class="mb-3 text-sm">
          <code>default</code> here is the Claude Agent SDK Python agent (server.ts), which is why the
          quickstart's bare <code>&lt;copilot-chat /&gt;</code> needs no <code>agentId</code>. The doc's
          <code>BuiltInAgent</code> default is not mounted, since it would replace that agent:
        </p>
        <ui-doc-sample caption="app/api/copilotkit/[[...slug]]/route.ts (doc)" [code]="defaultAgent" />
        <p class="mt-3 text-sm">
          Note the model string <code>"openai:gpt-6-luna"</code> uses a colon where every other page
          writes <code>"openai/gpt-6-luna"</code>. Both construct and resolve with the installed
          runtime (checked with <code>resolveModel</code>), so this is not a failure. The snippet
          also uses <code>CopilotRuntime</code> without importing it.
        </p>
      </ui-panel>

      <ui-panel heading="What the runtime provides">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li><strong>Authentication &amp; security:</strong> the runtime rejects nothing on its own. Use the handler's <code>onRequest</code> hook and pass <code>identifyUser</code> (see <a routerLink="/runtime-endpoints" class="underline">Runtime endpoints</a>).</li>
          <li><strong>AG-UI middleware:</strong> <code>agent.use(...)</code> runs server-side.</li>
          <li><strong>Agent routing:</strong> the probe above is the discovery the frontend does.</li>
          <li><strong>CopilotKit Intelligence:</strong> off in this repo.</li>
        </ul>
      </ui-panel>

      <ui-panel heading="Built-in middleware · A2UI">
        <p class="mb-3 text-sm">Runtime-wide, so shown, not mounted:</p>
        <ui-doc-sample caption="app/api/copilotkit/route.ts" [code]="a2ui" />
        <ui-doc-sample caption="scoped" [code]="a2uiScoped" />
        <ui-doc-sample caption="src/app/app.config.ts" [code]="a2uiAngular" />
      </ui-panel>

      <ui-panel heading="Built-in middleware · mcpApps">
        <ui-doc-sample caption="app/api/copilotkit/route.ts" [code]="mcpApps" />
        <p class="mt-3 text-sm">
          <code>includeTools</code> / <code>excludeTools</code> on a server entry throw a configuration
          error.
        </p>
      </ui-panel>

      <ui-panel heading="Forwarding request headers to your agent">
        <p class="text-sm">
          By default <code>authorization</code> and <code>x-*</code> headers forward to the agent's
          <code>/run</code> call, minus a denylist (<code>x-forwarded-*</code>, <code>x-real-ip</code>,
          cloud tracing, <code>x-vercel-*</code>, <code>x-middleware-*</code>,
          <code>x-copilotcloud-*</code>). Headers set on the agent itself win over forwarded ones.
        </p>
      </ui-panel>

      <ui-callout title="Upgrade note: x-request-id is now stripped" tone="warn">
        Re-enable it with <code>forwardHeaders: &#123; allow: [...] &#125;</code> or
        <code>useDefaultDenylist: false</code>.
      </ui-callout>

      <ui-panel heading="Configuring the policy">
        <p class="mb-3 text-sm">
          <code>forwardHeaders</code> is runtime-wide and the default policy is what the Claude agent
          needs, so it is not changed here:
        </p>
        <ui-doc-sample caption="app/api/copilotkit/route.ts" [code]="forwardHeaders" />
        <ui-doc-sample caption="allowlist mode" [code]="allowlist" />
      </ui-panel>

      <ui-callout title="Allowlist mode bypasses the default denylist" tone="warn">
        With <code>allow</code>, only your list (minus your <code>deny</code>) forwards; the built-in
        denylist does not apply.
      </ui-callout>

      <ui-panel heading="Keeping quiet streams alive">
        <p class="text-sm">
          After 15 s without output the runtime writes a <code>: keep-alive</code> SSE comment.
          <code>sseKeepAliveIntervalSeconds</code> tunes it (<code>0</code> disables). Left at the
          default here, since the Claude agent's tool calls can be quiet for a while.
        </p>
      </ui-panel>

      <ui-panel heading="Connecting to an AG-UI agent directly">
        <p class="mb-3 text-sm">
          Not mounted: <code>agents</code> on the root provider would apply to every page, and the doc
          marks this path as development-only and unsupported.
        </p>
        <ui-doc-sample caption="src/app/app.config.ts" [code]="direct" />
        <ui-callout title="Broken against the installed packages" tone="warn">
          <p>
            Type-checked against this repo's packages, the snippet does not compile:
            <code>&#64;copilotkit/angular</code> 0.6.0 bundles its own <code>&#64;ag-ui/client</code> 1.0.2,
            while the app's <code>&#64;ag-ui/client</code> is 1.0.5 (the version
            <code>&#64;copilotkit/runtime</code> 1.89.0 needs).
          </p>
          <pre class="mt-2 overflow-x-auto rounded bg-amber-100/70 p-2 text-xs">error TS2322: Type 'HttpAgent' is not assignable to type 'AbstractAgent'.
  Types have separate declarations of a private property '_debug'.</pre>
        </ui-callout>
      </ui-panel>

      <ui-callout title="Direct connections are for development" tone="warn">
        Not recommended for production and not officially supported. For a secured, self-managed
        connection the doc points to <code>selfManagedAgents</code>.
      </ui-callout>

      <ui-panel heading="Comparison">
        <p class="text-sm">
          With the runtime: auth hooks, server-side middleware, automatic routing, full ecosystem
          support. Direct: you manage auth, no middleware, manual routing, limited features,
          unsupported, but frontend-only.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class CopilotRuntimePage {
  protected readonly keyProbes: EndpointProbe[] = [
    {
      label: 'Registered agent keys',
      method: 'GET',
      url: `${RUNTIME_URL}/info`,
      expect: 'The agents the runtime advertises, under exactly the names the frontend must use (backend_my_agent among them).',
    },
    {
      label: 'Connect to the doc’s literal key, my_agent (not registered here)',
      method: 'POST',
      url: `${RUNTIME_URL}/agent/my_agent/connect`,
      body: { threadId: '{threadId}', runId: '{uuid}', messages: [], tools: [], context: [], state: {}, forwardedProps: {} },
      expect: 'Asking for a name the runtime did not register resolves no agent.',
    },
  ];

  protected readonly nextRoute = `import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // your agents go here
  },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;`;

  protected readonly appConfig = `import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({
      runtimeUrl: "/api/copilotkit",
    }),
  ],
};`;

  protected readonly myAgent = `const runtime = new CopilotRuntime({
  agents: {
    // \`my_agent\` is the key — the one string the frontend may ask for.
    my_agent: new HttpAgent({ url: "http://localhost:8000/" }),
  },
});

<!-- src/app/app.component.html -->
<copilot-chat agentId="my_agent" />`;

  protected readonly defaultAgent = `import { BuiltInAgent } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // Frontend components use this agent unless given another agentId.
    default: new BuiltInAgent({ model: "openai:gpt-6-luna" }),
  },
});`;

  protected readonly a2ui = `const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  a2ui: {}, // enables A2UI rendering for all agents
});`;

  protected readonly a2uiScoped = `a2ui: { agents: ["my-agent"] }`;

  protected readonly a2uiAngular = `import { basicCatalog } from "@copilotkit/angular/a2ui";

provideCopilotKit({
  runtimeUrl: "/api/copilotkit",
  a2ui: { catalog: basicCatalog, theme: myCustomTheme },
})`;

  protected readonly mcpApps = `const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  mcpApps: {
    servers: [
      { type: "http", url: "http://localhost:3108/mcp" },
    ],
  },
});`;

  protected readonly forwardHeaders = `const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  forwardHeaders: {
    // Strip additional headers on top of the default denylist:
    deny: ["x-internal-debug"],
    denyPrefixes: ["x-acme-"],
  },
});`;

  protected readonly allowlist = `// Allowlist mode: forward ONLY these two, nothing else.
forwardHeaders: { allow: ["authorization", "x-tenant-id"] }`;

  protected readonly direct = `import { ApplicationConfig } from "@angular/core";
import { HttpAgent } from "@ag-ui/client";
import { provideCopilotKit } from "@copilotkit/angular";

const localAgent = new HttpAgent({
  url: "http://localhost:8000",
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({
      agents: { "my-agent": localAgent },
    }),
  ],
};`;
}
