import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { EndpointProbeList, runAgentInput, type EndpointProbe } from '../features/runtime-endpoints/endpoint-probe';
import { RUNTIME_URL } from '../features/runtime-endpoints/probes';

/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/custom-ag-ui-agent
 * ("Write your own AG-UI agent"). Panels follow the doc's headings in order.
 *
 * Live: EchoAgent (`backend-echo`) and SupportAgent (`backend-support`),
 * both verbatim, registered in runtime/agents/backend.ts. The remote-agent
 * HttpAgent section is live as `backend_my_agent` (see /ag-ui-agents).
 */
@Component({
  selector: 'app-custom-ag-ui-agent-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample, EndpointProbeList],
  template: `
    <app-route-header path="/custom-ag-ui-agent" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. On <code>backend-echo</code> send <em>hello</em>; switch to
          <code>backend-support</code> and ask <em>how long does a refund take?</em>
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the echo agent replies exactly "You said: hello" (the doc's expected
          result). The support agent replies "[support client] Refunds are processed within 5 business
          days of approval.", which proves its constructor field survived the runtime's
          <code>clone()</code>. The probes below show the same over raw HTTP.
          <strong>Fail:</strong> no reply, or a run error naming <code>answer</code> (the missing-clone
          symptom).
        </p>
      </ui-try-it>

      <ui-panel heading="Install">
        <ui-doc-sample caption="npm" [code]="install" language="bash" />
        <p class="mt-3 text-sm">
          Not run (the packages are installed). <code>npm ls &#64;ag-ui/client</code> here shows
          <code>&#64;ag-ui/client</code> 1.0.5, which is what <code>&#64;copilotkit/runtime</code> 1.89.0
          depends on, so the agents above share one copy with the runtime.
        </p>
        <ui-callout title="Inconsistent: the pinned version is not the runtime's" tone="warn">
          The doc says <code>&#64;ag-ui/client</code> "must be the version your
          <code>&#64;copilotkit/runtime</code> depends on", then pins <code>&#64;ag-ui/client&#64;1.0.2</code>.
          The installed runtime (1.89.0) depends on 1.0.5, so following step 1 literally produces
          the two-version tree that steps 2 and 3 tell you to fix.
        </ui-callout>
      </ui-panel>

      <ui-panel heading="A minimal agent">
        <p class="mb-3 text-sm">Verbatim, the only change being the file path:</p>
        <ui-source path="runtime/backend/echo-agent.ts" />
      </ui-panel>

      <ui-panel heading="Register it in the runtime">
        <p class="mb-3 text-sm">
          The doc registers it as <code>default</code> in a Next.js route; here it is the key
          <code>backend-echo</code> in this section's runtime file, merged into server.ts. Like the doc
          says, it runs inside the runtime process with no URL.
        </p>
        <ui-doc-sample caption="app/api/copilotkit/[[...slug]]/route.ts (doc)" [code]="register" />
        <ui-source path="runtime/agents/backend.ts" />
        <p class="mt-3 mb-2 text-sm font-semibold">"Send hello, the agent replies You said: hello", over HTTP:</p>
        <app-endpoint-probe [probes]="echoProbe" />
      </ui-panel>

      <ui-panel heading="Override clone when the agent has its own fields">
        <p class="mb-3 text-sm">
          Verbatim. The doc leaves <code>SupportClient</code> abstract; the client passed in is
          harness glue that answers from a fixed table without a key.
        </p>
        <ui-source path="runtime/backend/support-agent.ts" />
        <ui-source path="runtime/backend/support-client.ts" note="glue: the doc's SupportClient, implemented" />
        <p class="mt-3 mb-2 text-sm font-semibold">A run through the runtime's per-request clone:</p>
        <app-endpoint-probe [probes]="supportProbe" />
      </ui-panel>

      <ui-callout title="Do not return a new instance from clone" tone="warn">
        <code>new SupportAgent(this.client)</code> starts with no middleware, so anything attached with
        <code>agent.use(...)</code> silently stops running. Start from <code>super.clone()</code>.
      </ui-callout>

      <ui-panel heading="The symptom when clone is missing">
        <ui-doc-sample caption="server log (doc)" [code]="symptom" language="bash" />
        <p class="mt-3 text-sm">
          Checked outside the harness with the same SupportAgent minus its <code>clone</code> override,
          on this repo's runtime: the server logged exactly that line, and the run's SSE stream ended
          with <code>RUN_ERROR</code> "Cannot read properties of undefined (reading 'answer')", code
          <code>INCOMPLETE_STREAM</code>, as the doc says. That broken variant is not registered here.
        </p>
      </ui-panel>

      <ui-panel heading="Remote agents: use HttpAgent">
        <ui-doc-sample caption="app/api/copilotkit/[[...slug]]/route.ts" [code]="remote" />
        <p class="mt-3 text-sm">
          Not mounted as written: it needs <code>AGENT_URL</code> and would replace
          <code>default</code>. The same pattern is live as <code>backend_my_agent</code>, an
          <code>HttpAgent</code> on <code>http://localhost:8000/</code> (see
          <a routerLink="/ag-ui-agents" class="underline">Connect AG-UI agents</a>), and server.ts's own
          <code>default</code> is one too.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class CustomAgUiAgentPage {
  protected readonly echoProbe: EndpointProbe[] = [
    {
      label: 'Run backend-echo with "hello"',
      method: 'POST',
      url: `${RUNTIME_URL}/agent/backend-echo/run`,
      body: runAgentInput('hello'),
      expect: 'RUN_STARTED, TEXT_MESSAGE_START, TEXT_MESSAGE_CONTENT "You said: hello", TEXT_MESSAGE_END, RUN_FINISHED.',
    },
  ];

  protected readonly supportProbe: EndpointProbe[] = [
    {
      label: 'Run backend-support',
      method: 'POST',
      url: `${RUNTIME_URL}/agent/backend-support/run`,
      body: runAgentInput('how long does a refund take?'),
      expect: 'The client’s answer as TEXT_MESSAGE_CONTENT, then RUN_FINISHED; no RUN_ERROR.',
    },
  ];

  protected readonly install = `npm install @copilotkit/runtime @ag-ui/client@1.0.2 rxjs`;

  protected readonly register = `import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { EchoAgent } from "@/lib/echo-agent";

const runtime = new CopilotRuntime({
  agents: { default: new EchoAgent() },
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

  protected readonly symptom = `Agent execution failed: TypeError: Cannot read properties of undefined (reading 'answer')`;

  protected readonly remote = `import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: new HttpAgent({ url: process.env.AGENT_URL! }) },
  runner: new InMemoryAgentRunner(),
});`;
}
