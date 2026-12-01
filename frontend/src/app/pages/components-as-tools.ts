import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * Components as Tools.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-based
 */
@Component({
  selector: 'app-components-as-tools-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/components-as-tools" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. It is a plain chat on the <code>default</code> Claude agent with the doc's
          <code>show_incident</code> component registered.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> send <em>Show incident INC-4711, severity sev1.</em> A small
          card appears in the chat with <strong>INC-4711</strong> in bold and <code>sev1</code>
          next to it. While the arguments stream, it may briefly read "Loading incident…". The
          turn then finishes without errors.
          <strong>Fail:</strong> the agent only answers in text, a generic tool-call block
          appears instead of the card, or the run ends with an error.
        </p>
        <p class="mt-2">
          The card shows whatever the model put in the props. Ask for <em>INC-9999</em> and it
          renders just as confidently. That is the doc's own warning, below, not a bug.
        </p>
      </ui-try-it>

      <ui-panel heading="Let the agent display one of your components">
        <p class="mb-3 text-sm">
          <code>registerComponent</code> registers a standalone component as a tool the agent can
          call to show it. The agent decides when to call it and fills in the props. The
          component is a <code>ToolRenderer</code> with a required <code>toolCall</code> signal
          input. It is verbatim from the doc.
        </p>
        <ui-source path="src/app/features/components-as-tools/incident-card.component.ts" />
        <p class="mt-4 mb-3 text-sm">
          The registration is also verbatim. The imports and the constructor that gives it an
          injection context are glue.
        </p>
        <ui-source path="src/app/features/components-as-tools/incident-chat.component.ts" />
        <p class="mt-4 text-sm">
          There is no <code>handler</code>, and nothing changes in the agent. The frontend
          declares the tool and forwards it over AG-UI. <code>ag_ui_claude_sdk</code> exposes it to
          Claude as <code>mcp__ag_ui__show_incident</code> and halts the stream when Claude calls
          it. CopilotKit then records an empty result for the handler-less tool.
        </p>
      </ui-panel>

      <ui-callout title="A well-formed component is not a correct one" tone="warn">
        <p>
          The model fills these props from what it knows. A card rendered over records your
          application does not hold looks the same as a correct one, in the browser, in a
          screenshot, and in a video. Share the page's data with the agent using
          <code>CopilotKitAgentContext</code> (see
          <a routerLink="/agent-readonly-context" class="underline">Agent Read-Only Context</a>), then
          check the rendered fields against the records you hold.
        </p>
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          <a routerLink="/tool-call-rendering" class="underline">Tool Call Rendering</a> draws a
          tool that runs in the browser or on the agent.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
