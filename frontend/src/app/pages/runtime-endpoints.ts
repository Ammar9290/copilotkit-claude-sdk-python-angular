import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { EndpointProbeList } from '../features/runtime-endpoints/endpoint-probe';
import {
  failureProbes,
  multiRouteProbes,
  threadRouteProbes,
} from '../features/runtime-endpoints/probes';

/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/runtime-endpoints
 * ("Runtime HTTP endpoints"). Panels follow the doc's headings in order.
 *
 * Self-testing: the probe lists call the harness runtime's real routes from
 * the browser and show URL, status and body next to what the doc says. The
 * Express, Next.js, single-route and Intelligence snippets are doc samples:
 * this runtime is the multi-route Node listener in server.ts, and switching
 * mode or adding Intelligence would change every page.
 */
@Component({
  selector: 'app-runtime-endpoints-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample, EndpointProbeList],
  template: `
    <app-route-header path="/runtime-endpoints" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          The probes below run when the page loads, against <code>http://localhost:8200/api/copilotkit</code>.
          Only the in-process <code>backend-echo</code> agent is ever run, so no model is called.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> every status matches its "Doc says" line: <code>/info</code> 200
          JSON; <code>/inspector-metadata</code> 204; run and connect 200 <code>text/event-stream</code>
          with "You said: hello"; stop with a foreign key 400; <code>/threads</code> and
          <code>/threads/clear</code> 403; the thread's messages, events and state 200; the
          unregistered agent 404 "Agent not found".
          <strong>Fail:</strong> any other status, or "network error" (start the runtime with
          <code>npm run runtime</code>).
        </p>
      </ui-try-it>

      <ui-callout title="Other runtime languages">
        Python, Go, Ruby and C#/.NET runtimes need Intelligence and serve multi-route endpoints.
        Everything below is the TypeScript runtime.
      </ui-callout>

      <ui-panel heading="Provider and handler pairs">
        <p class="text-sm">
          Angular has no provider half: <code>provideCopilotKit</code> discovers the transport from
          <code>/info</code> and has no <code>useSingleEndpoint</code>. Only the handler half applies.
        </p>
      </ui-panel>

      <ui-panel heading="Which handlers serve which mode">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li><strong>Multi-route (default):</strong> <code>createCopilotRuntimeHandler</code>, <code>createCopilotHonoHandler</code>, <code>createCopilotExpressHandler</code>, <code>createCopilotNodeHandler</code>, <code>createCopilotNodeListener</code>. This repo uses the last one.</li>
          <li><strong>Single-route:</strong> any of the above with <code>mode: "single-route"</code>.</li>
          <li><strong>Single-route only (deprecated v1):</strong> the <code>copilotRuntime*Endpoint</code> wrappers.</li>
        </ul>
        <p class="mt-3 text-sm">
          Deprecated aliases: <code>createCopilotEndpoint</code> → <code>createCopilotHonoHandler</code>;
          <code>createCopilotEndpointSingleRoute</code> → the same with single-route;
          <code>createCopilotEndpointExpress</code> → <code>createCopilotExpressHandler</code>;
          <code>createCopilotEndpointSingleRouteExpress</code> → the same with single-route.
        </p>
        <ui-source path="server.ts" note="multi-route: createCopilotNodeListener, no mode" />
      </ui-panel>

      <ui-callout title="The framework wrappers support Intelligence resources">
        Every <code>copilotRuntime*Endpoint</code> wrapper builds a single-route handler; pointing a
        browser at REST routes still fails against them.
      </ui-callout>

      <ui-callout title="A mismatched pair fails at discovery">
        A multi-route provider against a single-route runtime 404s on <code>GET /info</code>; a
        single-route envelope against a multi-route runtime is refused. The last probe on this page
        sends that envelope.
      </ui-callout>

      <ui-panel heading="Multi-route mode (default)">
        <p class="mb-3 text-sm">
          The doc's route table, called live. <code>:agentId</code> is the agents-map key;
          <code>:threadId</code> is the probe's thread.
        </p>
        <app-endpoint-probe [probes]="multiRoute" />
      </ui-panel>

      <ui-callout title="GET /info is the discovery endpoint">
        If it is unreachable, the frontend reports <code>runtime_info_fetch_failed</code>. An
        Intelligence runtime also returns <code>runtimeEntitlements</code> (<code>ready</code>,
        <code>degraded</code>, <code>misconfigured</code>, <code>unavailable</code>); this one does
        not have it.
      </ui-callout>

      <ui-panel heading="Run and connect with Intelligence">
        <p class="mb-3 text-sm">
          With an <code>intelligence</code> client, run and connect return JSON pointing to a
          websocket instead of SSE. Not reproducible here (no Intelligence); the run probe above
          shows the SSE form instead.
        </p>
        <ui-doc-sample caption="run / connect response with Intelligence" [code]="intelligenceRun" language="json" />
      </ui-panel>

      <ui-panel heading="Inspector metadata">
        <p class="mb-3 text-sm">
          Requested only when <code>/info</code> carries <code>inspectorMetadata: true</code>. A
          runtime without Intelligence answers 204 with <code>Cache-Control: no-store, private</code>
          (the second probe above).
        </p>
        <ui-doc-sample caption="InspectorMetadataV1" [code]="inspectorJson" language="json" />
        <ui-doc-sample caption="curl" [code]="inspectorCurl" language="bash" />
      </ui-panel>

      <ui-panel heading="Thread routes">
        <p class="mb-3 text-sm">
          The thread routes on the default <code>InMemoryAgentRunner</code>, without
          <code>identifyUser</code>. The first probe creates a thread; the rest read it.
          <code>PATCH</code>/<code>DELETE</code>, <code>/archive</code> and <code>/subscribe</code>
          are Intelligence-only and not probed.
        </p>
        <app-endpoint-probe [probes]="threadRoutes" />
        <ui-doc-sample caption="curl (Intelligence)" [code]="threadsCurl" language="bash" />
      </ui-panel>

      <ui-callout title="Thread routes are scoped to a user only with identifyUser" tone="warn">
        Without <code>identifyUser</code>, a thread id works as a capability: the probes above read a
        thread they only know the id of. <code>GET /threads</code> and <code>/threads/clear</code>
        return 403 unless <code>threads: &#123; access: "open" &#125;</code> is set. On
        <code>SqliteAgentRunner</code> the read routes answer 422 instead (probed on
        <a routerLink="/agent-runner" class="underline">AgentRunner</a>).
      </ui-callout>

      <ui-panel heading="Probing the runtime with curl">
        <ui-doc-sample caption="curl (the doc's port 4000; this repo's runtime is on 8200)" [code]="infoCurl" language="bash" />
        <p class="mt-3 text-sm">
          A 404 means <code>basePath</code> does not match the URL; a connection error means nothing is
          listening. The first probe on this page is this request.
        </p>
      </ui-panel>

      <ui-panel heading="Enable AG-UI Streams routes">
        <p class="text-sm">
          For Intelligence users whose Inspector shows the Rich Threads setup view. Intelligence is
          off in this repo, so every step is a doc sample. <code>/info</code> above reports
          <code>threadEndpoints</code> with <code>list: false</code>, which is why that view appears
          here.
        </p>
      </ui-panel>

      <ui-panel heading="Start with your coding agent">
        <p class="text-sm">The doc embeds a setup prompt widget; there is no text to reproduce.</p>
      </ui-panel>

      <ui-panel heading="Choose a Runtime route mode">
        <ui-doc-sample caption="single-route" [code]="singleRouteHandler" />
      </ui-panel>

      <ui-panel heading="Construct the Intelligence client">
        <ui-doc-sample caption="CopilotKitIntelligence" [code]="intelligenceClient" />
        <ui-doc-sample caption="self-hosted (override both URLs)" [code]="intelligenceUrls" />
      </ui-panel>

      <ui-panel heading="Identify the signed-in application user">
        <ui-doc-sample caption="identifyUser" [code]="identifyUser" />
        <p class="mt-3 text-sm"><code>authenticateApplicationUser</code> is the reader's own function; the doc does not define it.</p>
      </ui-panel>

      <ui-panel heading="Mount the Runtime handler">
        <ui-doc-sample caption="app/api/copilotkit/route.ts (single-route)" [code]="mountSingle" />
        <ui-doc-sample caption="app/api/copilotkit/[[...slug]]/route.ts (multi-route)" [code]="mountMulti" />
      </ui-panel>

      <ui-panel heading="Verify the advertised capabilities">
        <ui-doc-sample caption="multi-route" [code]="infoCurl" language="bash" />
        <ui-doc-sample caption="expected with Intelligence" [code]="threadEndpointsJson" language="json" />
        <ui-doc-sample caption="single-route" [code]="singleInfoCurl" language="bash" />
        <ui-doc-sample caption="expected with Intelligence (single-route)" [code]="singleInfoJson" language="json" />
      </ui-panel>

      <ui-panel heading="Single-route mode">
        <p class="mb-3 text-sm">
          The doc's Express server. Not mounted: this runtime is multi-route, and the snippet's
          <code>BuiltInAgent</code> <code>default</code> would replace the Claude agent. It type-checks
          against the installed packages.
        </p>
        <ui-doc-sample caption="server.ts (Express)" [code]="expressSingle" />
        <ui-doc-sample caption="inspector metadata envelope" [code]="inspectorEnvelope" language="json" />
        <ui-doc-sample caption="src/app/app.config.ts" [code]="provider" />
      </ui-panel>

      <ui-callout title="Install express yourself">
        <code>express</code> is an optional peer dependency; it is already in this repo's
        <code>package.json</code>.
      </ui-callout>
      <ui-callout title="createCopilotExpressHandler requires basePath" tone="warn">
        Without it the handler throws <code>basePath must be provided for Express endpoint</code> at mount time.
      </ui-callout>
      <ui-callout title="Keep every runtime import on /v2" tone="warn">
        A <code>CopilotRuntime</code> from the package root is the v1 surface and 404s on these routes.
        Every runtime import in this repo uses <code>&#64;copilotkit/runtime/v2</code>.
      </ui-callout>
      <ui-callout title="Runtime info must stay reachable" tone="warn">
        The Angular client discovers the transport and agents from it.
      </ui-callout>

      <ui-panel heading="CORS">
        <p class="mb-3 text-sm">
          The Node listener here passes <code>cors: true</code> (server.ts), which is why these
          browser probes from :4200 work. The doc's Express example:
        </p>
        <ui-doc-sample caption="Express CORS" [code]="cors" />
      </ui-panel>

      <ui-panel heading="Authenticating requests">
        <p class="mb-3 text-sm">
          Hooks are per handler, and adding them to server.ts would lock every page. Shown, not mounted.
        </p>
        <ui-doc-sample caption="onRequest" [code]="onRequest" />
        <ui-doc-sample caption="onBeforeHandler" [code]="onBeforeHandler" />
        <p class="mt-3 text-sm">
          <code>resolveUser</code> and <code>userOwnsThread</code> are left to the reader.
          <code>route.threadId</code> exists on <code>agent/stop</code> and the thread read/update
          routes; <code>threads/list</code>, <code>threads/clear</code> and
          <code>threads/subscribe</code> carry no thread.
        </p>
      </ui-panel>

      <ui-panel heading="Connect route 404 on a fresh thread">
        <p class="mb-3 text-sm">
          Cause 1, an unregistered <code>agentId</code>, is probed below. Cause 2, a custom runner whose
          <code>connect()</code> does not handle an unseen thread, does not occur here: the default
          runner answers connect on a new thread with an empty 200 stream.
        </p>
        <app-endpoint-probe [probes]="failures" />
      </ui-panel>
    </div>
  `,
})
export default class RuntimeEndpointsPage {
  protected readonly multiRoute = multiRouteProbes;
  protected readonly threadRoutes = threadRouteProbes;
  protected readonly failures = failureProbes;

  protected readonly intelligenceRun = `{
  "threadId": "<thread id>",
  "runId": "<run id>",
  "joinToken": "<join token>",
  "realtime": {
    "clientUrl": "<Intelligence websocket URL>",
    "topic": "thread:<thread id>"
  }
}`;

  protected readonly inspectorJson = `{
  "schemaVersion": 1,
  "identity": {
    "organizationName": "Acme",
    "projectName": "Support"
  },
  "plan": {
    "code": "team",
    "label": "Team"
  },
  "license": {
    "state": "valid"
  },
  "action": {
    "kind": "manage_plan",
    "url": "https://ops.example.com/account/organization/org_123/organization-billing"
  },
  "usage": {
    "used": 42,
    "limit": {
      "kind": "finite",
      "value": 1000
    },
    "expiringSoonCount": 7
  }
}`;

  protected readonly inspectorCurl = `curl -i http://localhost:4000/api/copilotkit/inspector-metadata`;

  protected readonly threadsCurl = `curl -s "http://localhost:4000/api/copilotkit/threads?agentId=default"`;

  protected readonly infoCurl = `curl -s http://localhost:4000/api/copilotkit/info`;

  protected readonly singleRouteHandler = `const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
  mode: "single-route",
});`;

  protected readonly intelligenceClient = `import { CopilotKitIntelligence } from "@copilotkit/runtime/v2";

const intelligence = new CopilotKitIntelligence({
  apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
});`;

  protected readonly intelligenceUrls = `const intelligence = new CopilotKitIntelligence({
  apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  apiUrl: process.env.INTELLIGENCE_API_URL,
  wsUrl: process.env.INTELLIGENCE_GATEWAY_WS_URL,
});`;

  protected readonly identifyUser = `const runtime = new CopilotRuntime({
  agents,
  intelligence,
  identifyUser: async (request) => {
    const user = await authenticateApplicationUser(request);
    if (!user) throw new Error("Unauthorized");
    return { id: user.id, name: user.name };
  },
});`;

  protected readonly mountSingle = `export { handler as POST };`;

  protected readonly mountMulti = `export { handler as GET, handler as POST, handler as PATCH, handler as DELETE };`;

  protected readonly threadEndpointsJson = `{
  "threadEndpoints": {
    "list": true,
    "inspect": true,
    "mutations": true,
    "realtimeMetadata": true
  }
}`;

  protected readonly singleInfoCurl = `curl -s http://localhost:4000/api/copilotkit \\
  -H 'content-type: application/json' \\
  -d '{"method":"info"}'`;

  protected readonly singleInfoJson = `{
  "singleRoute": {
    "resourceOperations": true,
    "threadEndpoints": {
      "list": true,
      "inspect": true,
      "mutations": true,
      "realtimeMetadata": true
    }
  }
}`;

  protected readonly expressSingle = `import express from "express";
import { CopilotRuntime, BuiltInAgent } from "@copilotkit/runtime/v2";
import { createCopilotExpressHandler } from "@copilotkit/runtime/v2/express";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
});

const app = express();
app.use(
  createCopilotExpressHandler({
    runtime,
    basePath: "/api/copilotkit",
    mode: "single-route",
  }),
);`;

  protected readonly inspectorEnvelope = `{ "method": "inspector/metadata" }`;

  protected readonly provider = `provideCopilotKit({
  runtimeUrl: "/api/copilotkit",
});`;

  protected readonly cors = `createCopilotExpressHandler({
  runtime,
  basePath: "/api/copilotkit",
  cors: {
    origin: "https://app.example.com",
    methods: ["GET", "POST", "OPTIONS"],
  },
});`;

  protected readonly onRequest = `createCopilotExpressHandler({
  runtime,
  basePath: "/api/copilotkit",
  hooks: {
    onRequest: ({ request }) => {
      if (!request.headers.get("authorization")) {
        throw new Response("Unauthorized", { status: 401 });
      }
    },
  },
});`;

  protected readonly onBeforeHandler = `createCopilotExpressHandler({
  runtime,
  basePath: "/api/copilotkit",
  hooks: {
    onBeforeHandler: async ({ request, route }) => {
      const user = await resolveUser(request);

      // Routes that name a thread on \`route\`.
      if ("threadId" in route) {
        if (!(await userOwnsThread(user.id, route.threadId))) {
          throw new Response("Forbidden", { status: 403 });
        }
        return;
      }

      // agent/run and agent/connect carry the thread in the body instead.
      if (route.method === "agent/run" || route.method === "agent/connect") {
        // Clone: the handler still needs to read the original body.
        const { threadId } = await request.clone().json();
        if (threadId && !(await userOwnsThread(user.id, threadId))) {
          throw new Response("Forbidden", { status: 403 });
        }
      }
    },
  },
});`;
}
