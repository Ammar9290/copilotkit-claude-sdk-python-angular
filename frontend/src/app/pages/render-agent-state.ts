/**
 * Route /render-agent-state: "Render agent state in your app". REFERENCE.
 * https://docs.copilotkit.ai/shared-state/rendering-in-app
 *
 * There is no Angular page for this. The docs sidebar links the shared page,
 * which ships only React (TSX). Per the user's decision, the snippets are shown
 * as published, with no Angular port and no demo.
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel } from '../components/ui';

@Component({
  selector: 'app-render-agent-state-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, DocSample],
  template: `
    <app-route-header path="/render-agent-state" />

    <div class="space-y-6">
      <ui-callout title="Reference only: the docs ship only React for this page" tone="warn">
        The Angular sidebar links a framework-neutral page whose snippets are React
        (<code>&#64;copilotkit/react-core/v2</code>, <code>useAgent</code>, JSX). They are quoted
        below as published. Nothing here is mounted or ported. For the Angular API that covers the
        same ground (<code>injectAgentStore</code>, <code>store().state()</code>,
        <code>agent.setState</code>), see <a routerLink="/shared-state" class="underline">Shared State</a>.
      </ui-callout>

      <ui-panel heading="The pattern">
        <p class="mb-3 text-sm">
          <code>useAgent</code> works in any component under <code>&lt;CopilotKit&gt;</code>. Call
          it in the main view, read <code>agent.state</code>, and render. The component seeds only
          the fields that are <code>undefined</code> from <code>INITIAL_CANVAS_STATE</code> and keeps
          the rest of the state.
        </p>
        <ui-doc-sample caption="components/Canvas.tsx" [code]="canvas" language="typescript" />
        <p class="mt-3 text-sm">
          Every time the agent changes its state (a tool call, a node transition, or a streamed
          update), <code>useAgent</code> re-renders the component. The chat can be in a sidebar, a
          popup, or not on the page at all.
        </p>
      </ui-panel>

      <ui-panel heading="Put it anywhere in your layout">
        <ui-doc-sample caption="app/page.tsx" [code]="page" language="typescript" />
      </ui-panel>

      <ui-callout title="One agent, two consumers">
        <code>&lt;Canvas&gt;</code> and <code>&lt;CopilotSidebar&gt;</code> both call
        <code>useAgent()</code> for the same <code>agentId</code>, so they share one agent instance
        and one state object. The sidebar is not special.
      </ui-callout>

      <ui-panel heading="Writing back from the main view">
        <p class="mb-3 text-sm">
          The same <code>agent</code> exposes <code>setState</code>, so a click handler in the
          main view can push a value that the agent reads on its next turn.
        </p>
        <ui-doc-sample caption="toggleItem (inline in the doc)" [code]="toggle" language="typescript" />
        <p class="mt-3 text-sm">
          If the agent must only read a UI value, the doc points to
          <a routerLink="/agent-readonly-context" class="underline">agent read-only context</a>.
        </p>
      </ui-panel>

      <ui-panel heading="Tips">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li>
            Target a specific agent with <code>useAgent(&#123; agentId: "research-agent" &#125;)</code>.
            The default is the agent named <code>"default"</code>.
          </li>
          <li>
            Throttle high-frequency updates with <code>useAgent(&#123; throttleMs &#125;)</code>.
          </li>
          <li>
            Treat <code>agent.state</code> as possibly partial while a run is in progress, and guard
            with defaults.
          </li>
        </ul>
      </ui-panel>

      <ui-panel heading="Try it (as the doc states it)">
        <p class="text-sm">
          The doc's check: ask the agent to add a task called "Write the launch post", and it
          appears in the canvas. Then mark an item done with <code>toggleItem</code> and ask which
          tasks are done. This repo doesn't run it, because the snippets are React.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {
  protected readonly canvas = `import { useEffect } from "react";
import { useAgent } from "@copilotkit/react-core/v2";

type CanvasState = {
  title: string;
  items: { id: string; label: string; done: boolean }[];
};

const INITIAL_CANVAS_STATE: CanvasState = {
  title: "Project launch",
  items: [
    { id: "research", label: "Research user needs", done: true },
    { id: "prototype", label: "Build a prototype", done: false },
  ],
};

export function Canvas() {
  // No agentId means the "default" agent. Pass { agentId } to target another.
  const { agent, isReady } = useAgent();
  const state = (agent.state ?? {}) as Partial<CanvasState>;

  useEffect(() => {
    if (!isReady) return;

    const current = (agent.state ?? {}) as Partial<CanvasState>;
    const updates: Partial<CanvasState> = {};

    if (current.title === undefined) {
      updates.title = INITIAL_CANVAS_STATE.title;
    }
    if (current.items === undefined) {
      updates.items = INITIAL_CANVAS_STATE.items;
    }

    if (Object.keys(updates).length > 0) {
      agent.setState({ ...(agent.state ?? {}), ...updates });
    }
  }, [agent, isReady, state.title, state.items]);

  return (
    <main className="canvas">
      <h1>{state.title ?? "Untitled"}</h1>
      <ul>
        {(state.items ?? []).map((item) => (
          <li key={item.id} data-done={item.done}>
            {item.label}
          </li>
        ))}
      </ul>
    </main>
  );
}`;

  protected readonly page = `import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import { Canvas } from "../components/Canvas";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit">
      <div className="app-shell">
        {/* Your app UI, driven by agent.state */}
        <Canvas />
        {/* Chat is just another consumer of the same agent */}
        <CopilotSidebar />
      </div>
    </CopilotKit>
  );
}`;

  protected readonly toggle = `function toggleItem(id: string) {
  agent.setState({
    ...agent.state,
    items: (agent.state?.items ?? []).map((it) =>
      it.id === id ? { ...it, done: !it.done } : it,
    ),
  });
}`;
}
