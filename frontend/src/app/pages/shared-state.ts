/**
 * Route /shared-state: "Shared State".
 * https://docs.copilotkit.ai/angular/claude-sdk-python/shared-state
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

@Component({
  selector: 'app-shared-state-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/shared-state" />

    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo in a fresh tab. <strong>Before sending any message</strong>, click
          <strong>Mark high priority</strong>. Then ask <em>What is the current priority?</em> Next,
          ask <em>Add a note "call Bob"</em>.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the agent answers <code>high</code> (the doc's own check), and
          <code>call Bob</code> appears in the list on the left.
          <strong>Fail:</strong> the agent answers <code>normal</code> or says it can't see any state, or
          the list doesn't update.
        </p>
        <p class="mt-2">
          <strong>Known partial:</strong> refresh, send one message first, then click
          <strong>Mark high priority</strong> and ask again. The agent still answers
          <code>normal</code>, or says no state is set. See the callout below.
        </p>
      </ui-try-it>

      <ui-panel heading="Shared state vs. agent context">
        <p class="mb-3 text-sm">
          The doc separates two data flows. This page covers the first one. The second one is on
          the <a class="underline" routerLink="/agent-readonly-context">Agent Read-Only Context</a> route.
        </p>
        <table class="w-full text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--line)]">
              <th class="py-2 pr-4 font-semibold">Data flow</th>
              <th class="py-2 font-semibold">Use</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-[var(--line)]">
              <td class="py-2 pr-4">Agent and application both read and write the value</td>
              <td class="py-2"><code>injectAgentStore</code> and <code>agent.setState</code></td>
            </tr>
            <tr>
              <td class="py-2 pr-4">The application owns the value and the agent only reads it</td>
              <td class="py-2"><code>connectAgentContext</code> or <code>CopilotKitAgentContext</code></td>
            </tr>
          </tbody>
        </table>
      </ui-panel>

      <ui-panel heading="Read agent state">
        <p class="mb-3 text-sm">
          <code>injectAgentStore</code> returns a signal for one agent. Read through
          <code>store().state()</code> so Angular tracks changes, write through the plain AG-UI agent at
          <code>store().agent</code>, and replace the object instead of mutating it. The component
          below is the doc's file verbatim.
        </p>
        <ui-source path="src/app/features/shared-state/workspace.component.ts" />
        <p class="mt-4 mb-3 text-sm">
          The doc doesn't say where to put the component. The demo puts it beside a
          <code>default</code> chat, so you can ask the agent about it:
        </p>
        <ui-source
          path="src/app/features/shared-state/shared-state-demo.ts"
          note="glue, not from the doc"
        />
        <p class="mt-4 text-sm">
          The doc also lists <code>store().messages()</code>, <code>store().isRunning()</code> and
          <code>store().agent</code> (<code>setState</code>, <code>addMessage</code>,
          <code>abortRun</code>). It says to start a run with
          <code>inject(CopilotKit).core.runAgent(&#123; agent &#125;)</code>, as in the headless chat.
          The demo starts runs from <code>&lt;copilot-chat /&gt;</code> instead.
        </p>
      </ui-panel>

      <ui-callout title="What makes this work on the Claude agent" tone="info">
        No backend change is needed. When a run carries <code>state</code>,
        <code>ClaudeAgentAdapter</code> adds an <code>ag_ui_update_state</code> tool and writes the state
        into the system prompt. When Claude calls that tool, the adapter emits a
        <code>STATE_SNAPSHOT</code>, and that updates <code>store().state()</code>.
      </ui-callout>

      <ui-callout title="Partial: Claude only sees the state from the thread's first run" tone="warn">
        <code>ClaudeAgentAdapter.build_options()</code> writes the state into the system prompt
        ("## Current Shared State"), but it only runs when the per-thread worker is created, on the
        thread's first run. On later runs the adapter echoes the new state back as
        <code>STATE_SNAPSHOT</code>, so the UI is correct, but Claude keeps the first system prompt.
        Observed with <code>POST /</code>: run 1 sent <code>priority: "normal"</code> and run 2, on the
        same thread, sent <code>priority: "high"</code>. Claude answered
        <em>"The current priority is normal"</em>. When the state is set before the first message,
        Claude answers <code>high</code> and its own <code>ag_ui_update_state</code> writes come back
        to the panel. This is adapter behaviour (<code>ag_ui_claude_sdk</code>), not something in
        this repo.
      </ui-callout>

      <ui-panel heading="Keep ownership clear">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li>Use shared state for data that the agent may change.</li>
          <li>Use context for application-owned facts.</li>
          <li>
            Keep durable user preferences in your own data store. Publish only the part the current
            agent needs.
          </li>
          <li>
            Scope <code>injectAgentStore</code> to the same agent id as the chat or workflow that reads
            the state. Here both use <code>default</code>.
          </li>
        </ul>
      </ui-panel>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          The doc links the <code>injectAgentStore</code> API reference and
          <a class="underline" routerLink="/agent-readonly-context">Agent Read-Only Context</a>.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
