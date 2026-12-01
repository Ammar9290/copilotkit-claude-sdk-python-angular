import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { EndpointProbeList, type EndpointProbe } from '../features/runtime-endpoints/endpoint-probe';
import { RUNTIME_URL } from '../features/runtime-endpoints/probes';

/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/ag-ui
 * ("Connect AG-UI agents"). Panels follow the doc's headings in order.
 *
 * Live: both Angular snippets (injectAgentStore, subscribe) mounted beside a
 * chat on `backend_my_agent`, the doc's `my_agent` HttpAgent pointed at the
 * Claude Agent SDK Python agent.
 */
@Component({
  selector: 'app-ag-ui-agents-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample, EndpointProbeList],
  template: `
    <app-route-header path="/ag-ui-agents" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo with the browser devtools console open, and send
          <em>What's the weather in Paris?</em>
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the status bar reads "Agent is running…" while the reply streams, and the
          message count goes from 0 to 2 or more. The console logs <code>Streaming text:</code> with a
          growing buffer, and <code>Tool called:</code> if the agent calls its weather tool.
          <strong>Fail:</strong> the count stays at 0, or nothing is logged (the store resolved a
          different agent instance than the chat).
        </p>
      </ui-try-it>

      <ui-panel heading="Accessing your agent with injectAgentStore">
        <p class="mb-3 text-sm">Verbatim except the agent id (<code>"research-agent"</code> → <code>"backend_my_agent"</code>):</p>
        <ui-source path="src/app/features/ag-ui-agents/agent-status.component.ts" />
      </ui-panel>

      <ui-panel heading="Subscribing to AG-UI events">
        <p class="mb-3 text-sm">
          The doc gives class members only; the decorator and class line are glue. The callbacks
          <code>console.log</code>, as published.
        </p>
        <ui-source path="src/app/features/ag-ui-agents/agent-events.component.ts" />
        <p class="mt-3 text-sm">
          Callbacks per event: run lifecycle (<code>onRunStartedEvent</code>, <code>onRunFinishedEvent</code>,
          <code>onRunErrorEvent</code>), steps, text messages, tool calls, state
          (<code>onStateSnapshotEvent</code>, <code>onStateDeltaEvent</code>), <code>onMessagesSnapshotEvent</code>,
          <code>onCustomEvent</code>/<code>onRawEvent</code>, and the high-level
          <code>onMessagesChanged</code>/<code>onStateChanged</code>.
        </p>
        <ui-source path="src/app/features/ag-ui-agents/ag-ui-demo.ts" note="glue: mounts both next to a chat" />
      </ui-panel>

      <ui-panel heading="The proxy pattern">
        <p class="mb-3 text-sm">
          The frontend never talks to <code>http://localhost:8000/</code>. It discovers agents through
          <code>/info</code> and gets a proxy per key; runs go to the runtime's
          <code>/agent/:agentId/run</code>.
        </p>
        <ui-doc-sample caption="What your component sees" [code]="sees" />
        <ui-doc-sample caption="What happens underneath" [code]="underneath" />
        <app-endpoint-probe [probes]="proxyProbes" />
      </ui-panel>

      <ui-panel heading="How agents slot into the runtime">
        <ui-doc-sample caption="doc" [code]="slot" />
        <p class="mt-3 mb-3 text-sm">Registered verbatim except the key, <code>backend_my_agent</code>:</p>
        <ui-source path="runtime/agents/backend.ts" />
        <ol class="mt-3 list-decimal space-y-1 pl-5 text-sm">
          <li>The runtime resolves the agent by id (the probe above: <code>backend_my_agent</code> in <code>/info</code>).</li>
          <li>It clones the agent per request (see <a routerLink="/custom-ag-ui-agent" class="underline">Write your own AG-UI agent</a> for why that matters).</li>
          <li><code>AgentRunner</code> executes it (<a routerLink="/agent-runner" class="underline">AgentRunner</a>).</li>
          <li>Events go back to the proxy as SSE.</li>
        </ol>
      </ui-panel>

      <ui-callout title="Same contract, any backend">
        A framework adapter, an <code>HttpAgent</code> and a custom subclass all follow that path, so the
        backend can change without changing the frontend's AG-UI contract.
      </ui-callout>
    </div>
  `,
})
export default class AgUiAgentsPage {
  protected readonly proxyProbes: EndpointProbe[] = [
    {
      label: 'Agent discovery',
      method: 'GET',
      url: `${RUNTIME_URL}/info`,
      expect: 'The registry checks /info; backend_my_agent is one of the agents the proxy can resolve.',
    },
  ];

  protected readonly sees = `const store = injectAgentStore("default");
const agent = store().agent;
store().messages();
store().state();
agent.subscribe({ /* … */ });`;

  protected readonly underneath = `// injectAgentStore() → registry checks /info → resolves a proxy agent
// core.runAgent({ agent }) → runtime POST → agent execution → SSE events`;

  protected readonly slot = `import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { HttpAgent } from "@ag-ui/client";

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new HttpAgent({ url: "http://localhost:8000/" }),
  },
});`;
}
