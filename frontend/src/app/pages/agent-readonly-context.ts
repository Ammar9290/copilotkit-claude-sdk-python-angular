/**
 * Route /agent-readonly-context: "Agent Read-Only Context".
 * https://docs.copilotkit.ai/angular/claude-sdk-python/shared-state/agent-readonly
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

@Component({
  selector: 'app-agent-readonly-context-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/agent-readonly-context" />

    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo in a fresh tab. Ask <em>What is my name, what timezone am I in, and which
          record is selected?</em>
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the agent answers <code>Ada</code>,
          <code>America/Los_Angeles</code> and <code>record-42</code>. In a <strong>new</strong> tab,
          click <strong>Use London time</strong> before sending anything, then ask for the timezone.
          It answers <code>Europe/London</code>.
          <strong>Fail:</strong> the agent says it has no account, timezone, or selection
          information.
        </p>
        <p class="mt-2">
          <strong>Known partial:</strong> click <strong>Use London time</strong>
          <em>after</em> the first message and ask again. The agent still answers
          <code>America/Los_Angeles</code>. See the callout below.
        </p>
      </ui-try-it>

      <ui-panel heading="Send read-only application context">
        <p class="mb-3 text-sm">
          <code>connectAgentContext</code> takes an accessor, so signal reads stay reactive. The
          internal effect removes the old context and registers the new value whenever a read signal
          changes. It removes the final registration when the owning injector is destroyed. If you
          already have an <code>Injector</code>, pass it as <code>&#123; injector &#125;</code>; that
          injector takes precedence over the ambient one.
        </p>
        <ui-source path="src/app/features/agent-readonly-context/account-context.component.ts" />
      </ui-panel>

      <ui-panel heading="Bind context in a template">
        <p class="mb-3 text-sm">
          <code>CopilotKitAgentContext</code> is the directive form, for context that's already
          shaped in the template.
        </p>
        <ui-source path="src/app/features/agent-readonly-context/selection-context.component.ts" />
      </ui-panel>

      <ui-callout title="Render the directive only after the context is complete" tone="warn">
        The doc says that if the directive starts without a context, later input changes don't
        create the first registration. The doc's component binds a <code>computed</code> that is
        complete from the start, so the demo doesn't hit this.
      </ui-callout>

      <ui-panel heading="Mounting (glue)">
        <p class="mb-3 text-sm">
          The doc shows both components on their own. The demo puts them beside a
          <code>default</code> chat. Nothing on the agent side is needed: the Claude adapter writes
          each <code>context</code> entry into the system prompt as
          <code>- description: value</code>, under "## Context from the application".
        </p>
        <ui-source
          path="src/app/features/agent-readonly-context/readonly-context-demo.ts"
          note="glue, not from the doc"
        />
      </ui-panel>

      <ui-callout title="Partial: Claude only sees the context from the thread's first run" tone="warn">
        The context is reactive in the browser. Every run sends the current value, but
        <code>ClaudeAgentAdapter</code> builds the system prompt (with the context addendum) only once,
        when it creates the thread's worker on the first run. Observed with <code>POST /</code>: run 1
        sent <code>timezone: "America/Los_Angeles"</code> and run 2, on the same thread, sent
        <code>"Europe/London"</code>. Claude answered <em>"you are in the America/Los_Angeles
        timezone"</em>. So the doc's "removes the old context and registers the new value" happens
        in CopilotKit, but the Claude agent never sees the change. The cause is in
        <code>ag_ui_claude_sdk</code>, not in this repo.
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          The doc links the <code>connectAgentContext</code> and <code>CopilotKitAgentContext</code>
          API references and <a routerLink="/shared-state" class="underline">Shared State</a>.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
