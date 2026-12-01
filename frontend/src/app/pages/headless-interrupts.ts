/**
 * Route /headless-interrupts: "Headless Interrupts".
 * https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/headless
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

@Component({
  selector: 'app-headless-interrupts-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/headless-interrupts" />

    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo and ask <em>File a ticket: the login page times out.</em> The agent pauses,
          and the bar above the chat shows its one-line request with <strong>Approve</strong> and
          <strong>Reject</strong>. Click <strong>Approve</strong>. Then ask for a second ticket and
          click <strong>Reject</strong>.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the bar shows the interrupt's <code>message</code> text (for
          example "File a ticket: the login page times out?"). Approve hides it, and the agent files
          the ticket and replies with an id like <code>TCK-65E170</code>. Reject hides it, and the
          agent says the ticket was not filed.
          <strong>Fail:</strong> nothing appears above the chat, the bar shows no text, it stays
          after a click, or the agent files a ticket you rejected.
        </p>
      </ui-try-it>

      <ui-panel heading="Handle an interrupt from the store">
        <p class="mb-3 text-sm">
          An interrupt is a state of one conversation, so the store that already exposes the
          conversation's messages and state exposes its pending interrupt too. The component is the
          doc's file verbatim, including its agent id <code>"ticketing"</code>.
        </p>
        <ui-source path="src/app/features/headless-interrupts/ticket-approval.component.ts" />
        <p class="mt-3 text-sm">
          From the doc: the controller is created and connected with the store, and destroyed when
          the store is torn down or replaced. Standard AG-UI interrupts the agent already retained
          are visible at once, and legacy <code>on_interrupt</code> events are observed for the
          store's whole lifetime.
        </p>
      </ui-panel>

      <ui-panel heading="The Claude side and the mount (glue)">
        <p class="mb-3 text-sm">
          The doc assumes an agent called <code>ticketing</code> that emits an AG-UI interrupt. The
          Claude adapter never does that, so <code>backend/agents/interactivity.py</code> wraps it.
          When Claude calls <code>requestTicketApproval(message)</code>, the wrapper ends the run
          with a standard interrupt outcome,
          <code>&#123; type: "interrupt", interrupts: [&#123; id, reason, message, metadata &#125;] &#125;</code>.
          The doc's template reads <code>interrupt()?.message</code>, which only a standard
          interrupt fills. The resume run's <code>resume[]</code> entry (<code>resolved</code> with
          <code>&#123; approved: true &#125;</code>, or <code>cancelled</code>) goes to Claude as the
          next message. On approval Claude calls <code>fileTicket</code>. The runtime registers the
          agent under the doc's own id, <code>ticketing</code>.
        </p>
        <ui-source path="../backend/agents/interactivity.py" />
        <div class="mt-4">
          <ui-source path="runtime/agents/interactivity.ts" />
        </div>
        <div class="mt-4">
          <ui-source
            path="src/app/features/headless-interrupts/headless-interrupts-demo.ts"
            note="glue, not from the doc"
          />
        </div>
      </ui-panel>

      <ui-callout title="Reject is a real cancel here" tone="info">
        On a standard interrupt, <code>interrupts.cancel()</code> starts a resume run with
        <code>status: "cancelled"</code>, unlike the legacy event on
        <a routerLink="/pausing-for-input" class="underline">Pausing the Agent for Input</a>. Checked
        through the Copilot Runtime with curl: the cancel resume reached the agent, and Claude
        replied <em>"The ticket was not filed — you cancelled the request."</em>
      </ui-callout>

      <ui-callout title="While the interrupt is open, the thread is blocked" tone="warn">
        From <code>&#64;ag-ui/client</code>, not the doc: while a standard interrupt is pending, any
        run that doesn't address it throws
        <em>"Thread has N pending interrupt(s) not addressed by resume: …"</em> (read from the
        package source, not observed in the browser). A chat message sent before you answer would
        hit that check, so answer the bar first.
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          The doc links
          <a routerLink="/pausing-for-input" class="underline">Pausing the Agent for Input</a> (a
          typed controller with filtering and a handler) and the <code>injectAgentStore</code> API
          reference.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
