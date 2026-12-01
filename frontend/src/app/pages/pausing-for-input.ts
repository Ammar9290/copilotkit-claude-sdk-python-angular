/**
 * Route /pausing-for-input: "Pausing the Agent for Input".
 * https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/useInterrupt
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

@Component({
  selector: 'app-pausing-for-input-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/pausing-for-input" />

    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo and ask <em>Pick a color theme for my dashboard.</em> The agent pauses, and
          the panel above the chat shows a heading with one button per choice, plus
          <strong>Cancel</strong>. Click a choice.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the panel shows the agent's question as its heading (not the
          fallback "Review required") and two to four choice buttons. After you click one, the panel
          disappears, a new run starts, and the agent continues with the option you picked, by name.
          <strong>Fail:</strong> no panel appears, it shows "Review required" with no choices, the
          panel stays after a click, or the agent doesn't name your choice.
          <strong>Cancel</strong> only hides the panel and the agent is not told (see the callout
          below).
        </p>
      </ui-try-it>

      <ui-panel heading="Handle an interrupt with a typed controller">
        <p class="mb-3 text-sm">
          <code>injectInterrupt</code> subscribes to one agent and exposes the pending decision as
          signals. It supports standard AG-UI interrupts and the legacy <code>on_interrupt</code>
          custom event. The doc suggests it when the store default isn't enough: a typed payload, an
          <code>enabled</code> filter, or a <code>handler</code> that prepares data for the view.
        </p>
        <ui-source
          path="src/app/features/pausing-for-input/interrupt-panel.component.ts"
          note="verbatim except the agent id"
        />
      </ui-panel>

      <ui-callout title="Don't render two controllers for one decision" tone="warn">
        From the doc: an <code>injectInterrupt</code> controller and
        <code>store().interruptController</code> each observe the agent on their own, so the same
        interrupt shows up in both and two UI actions could try to resume it. The demo renders only
        this panel. <code>&lt;copilot-chat&gt;</code> doesn't render interrupts itself.
      </ui-callout>

      <ui-callout title="Changed: the agent id" tone="warn">
        The doc's snippet calls <code>injectInterrupt&lt;ReviewRequest&gt;("default")</code>. The
        <code>default</code> agent (<code>backend/main.py</code>, <code>ClaudeAgentAdapter</code>)
        never emits an interrupt, so on <code>default</code> the panel would never appear. The literal
        is <code>"interactivity-review"</code> here, and the chat uses the same id. Nothing else in
        the file differs.
      </ui-callout>

      <ui-panel heading="The Claude side (glue)">
        <p class="mb-3 text-sm">
          The doc doesn't show a backend for this page, and the Claude adapter has no interrupt
          support. <code>backend/agents/interactivity.py</code> wraps the adapter. When Claude calls
          its <code>requestReview(title, choices)</code> tool, the wrapper emits the legacy
          <code>on_interrupt</code> event with <code>&#123; title, choices &#125;</code> as its value.
          On resume it reads <code>forwardedProps.command.resume</code> (here
          <code>&#123; choiceId &#125;</code>) and passes it to Claude as the next message.
        </p>
        <ui-source path="../backend/agents/interactivity.py" />
        <div class="mt-4">
          <ui-source path="runtime/agents/interactivity.ts" />
        </div>
        <div class="mt-4">
          <ui-source
            path="src/app/features/pausing-for-input/pausing-demo.ts"
            note="glue, not from the doc"
          />
        </div>
      </ui-panel>

      <ui-callout title="The typed payload only fits the legacy event" tone="warn">
        <code>controller.event().value</code> isn't the same for the two interrupt kinds the doc says
        it supports. For a legacy <code>on_interrupt</code> event it is the event's value. For a
        standard AG-UI interrupt (<code>RUN_FINISHED.outcome.type === "interrupt"</code>), CopilotKit
        sets it to the whole <code>Interrupt</code> object
        (<code>&#123; id, reason, message, metadata &#125;</code>). That object has no
        <code>title</code> or <code>choices</code>, so the doc's panel would show "Review required"
        and only Cancel. That's why the Claude side of this route sends the legacy event.
      </ui-callout>

      <ui-callout title="Cancel doesn't reach the agent on a legacy event" tone="warn">
        For a legacy <code>on_interrupt</code> event, <code>controller.cancel()</code> only dismisses
        the panel. CopilotKit logs <em>"legacy on_interrupt events cannot be cancelled;
        dismissing."</em> and starts no run, so the agent is never told. <code>resolve()</code> does
        resume the run, with <code>forwardedProps.command.resume</code>.
      </ui-callout>

      <ui-panel heading="Controller behaviour the doc states">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li>The controller clears stale decisions when the thread changes.</li>
          <li>
            Calls to <code>resolve</code> or <code>cancel</code> share one in-flight resume promise,
            so a double click doesn't start two resume runs.
          </li>
          <li>
            Use the <code>enabled</code> option when several components listen to the same agent and
            each should accept only certain payloads. Use <code>handler</code> when the view needs
            async data prepared first. The doc's snippet uses neither.
          </li>
        </ul>
      </ui-panel>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          The doc links the <code>injectInterrupt</code> API reference and the
          <a routerLink="/human-in-the-loop" class="underline">HITL Overview</a>.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
