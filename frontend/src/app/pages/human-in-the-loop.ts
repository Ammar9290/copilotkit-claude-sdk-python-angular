/**
 * Route /human-in-the-loop: "HITL Overview".
 * https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

@Component({
  selector: 'app-human-in-the-loop-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/human-in-the-loop" />

    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo and ask for a consequential action, for example <em>Send the quarterly report
          email to the whole company.</em> An approval card ("Approve … ?" with a reason) appears in
          the chat. Click <strong>Reject</strong>. In a fresh tab, try again and click
          <strong>Approve</strong>.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the card renders inside the chat's tool-call flow. Its buttons
          disappear once you answer, and the agent's next reply matches your decision ("cancelled,
          no email sent" vs. proceeding).
          <strong>Fail:</strong> no card appears, the buttons stay after you answer, the run never
          continues, or the agent's reply ignores your decision.
        </p>
      </ui-try-it>

      <ui-panel heading="Two paths, two owners">
        <table class="w-full text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--line)]">
              <th class="py-2 pr-4 font-semibold">Pattern</th>
              <th class="py-2 pr-4 font-semibold">Who chooses the pause?</th>
              <th class="py-2 font-semibold">Angular API</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-[var(--line)]">
              <td class="py-2 pr-4">Human-in-the-loop tool</td>
              <td class="py-2 pr-4">The agent calls a registered browser tool</td>
              <td class="py-2"><code>registerHumanInTheLoop</code></td>
            </tr>
            <tr>
              <td class="py-2 pr-4">Interrupt</td>
              <td class="py-2 pr-4">The backend agent emits an AG-UI interrupt</td>
              <td class="py-2">
                <code>AgentStore.interruptController</code>, <code>injectInterrupt</code>
              </td>
            </tr>
          </tbody>
        </table>
        <p class="mt-3 text-sm">
          Use a tool when the model should decide whether to ask, and an interrupt when the backend
          workflow must stop at a fixed checkpoint. This route covers the tool. Interrupts are on
          <a routerLink="/headless-interrupts" class="underline">Headless Interrupts</a> and
          <a routerLink="/pausing-for-input" class="underline">Pausing the Agent for Input</a>.
        </p>
      </ui-panel>

      <ui-panel heading="Register a decision tool">
        <p class="mb-3 text-sm">
          The renderer receives a <code>toolCall</code> signal and calls
          <code>respond(result)</code> once the user has chosen. Both files are the doc's, verbatim.
        </p>
        <ui-source path="src/app/features/human-in-the-loop/approval-card.component.ts" />
        <div class="mt-4">
          <ui-source path="src/app/features/human-in-the-loop/approval-tools.service.ts" />
        </div>
        <p class="mt-3 text-sm">
          There is no handler. CopilotKit supplies one that waits for <code>respond</code>, returns
          the decision to the agent, and continues the run. The registration is removed when the
          owning injector is destroyed.
        </p>
      </ui-panel>

      <ui-panel heading="Place the decision UI">
        <p class="mb-3 text-sm">
          The tool renderer appears in the tool-call flow inside the chat. The doc says to register
          from "the component or service that owns the decision UI" but doesn't show the owner.
          Here it's the demo component, which provides and injects the service, and that runs the
          registration.
        </p>
        <ui-source
          path="src/app/features/human-in-the-loop/hitl-demo.ts"
          note="glue, not from the doc"
        />
      </ui-panel>

      <ui-callout title="Partial: Claude doesn't wait for the decision" tone="warn">
        The <code>default</code> agent needs no change: CopilotKit forwards
        <code>requestApproval</code>, and <code>ClaudeAgentAdapter</code> exposes it to Claude as
        <code>mcp__ag_ui__requestApproval</code>. When Claude calls it, the adapter ends the AG-UI run
        so the card can render. But inside the Claude session the tool returns a stub result at
        once (<code>"Tool call forwarded to client"</code>), and Claude may keep going. The decision
        then arrives as the next prompt. Observed with <code>POST /</code> ("Delete all my archived
        projects", then <code>&#123;"approved":true&#125;</code>): the resumed reply said <em>"The
        action was already completed successfully in the previous step"</em>. Claude had acted before
        the user answered. In another run, <code>&#123;"approved":false&#125;</code> was honored
        ("cancelled, no email has been sent"). The card, <code>respond</code> and the resumed run
        work as the doc describes, but the adapter doesn't reliably hold the action until the user
        decides.
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          The doc links the <code>registerHumanInTheLoop</code> API reference,
          <a routerLink="/headless-interrupts" class="underline">Headless Interrupts</a> and
          <a routerLink="/pausing-for-input" class="underline">Pausing the Agent for Input</a>.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
