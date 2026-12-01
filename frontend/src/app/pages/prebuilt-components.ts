import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * Prebuilt Components.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/prebuilt-components
 */
@Component({
  selector: 'app-prebuilt-components-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/prebuilt-components" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. It mounts both doc snippets: the inline chat fills the page, and the
          popup and sidebar launchers sit in the bottom-right corner.
        </p>
        <p class="mt-2">
          <strong>Pass (inline):</strong> send <em>What's the weather in Paris?</em> in the bordered
          inline chat. The reply streams in and quotes the <code>getWeather</code> result. That
          proves <code>agentId="support"</code> resolved.
          <strong>Fail:</strong> nothing streams, or the console reports that agent
          <code>support</code> was not found.
        </p>
        <p class="mt-2">
          <strong>Pass (doc's run step):</strong> click the popup launcher. The "Support assistant"
          popup opens, and a message sent there gets its reply in the popup.
          <strong>Fail (expected):</strong> the visible ✦ button opens the docked "Workspace
          assistant" sidebar instead. Both launchers are <code>position: fixed</code> in the same
          corner, so the sidebar's launcher covers the popup's. Tab through the page to reach the
          hidden popup launcher with the keyboard.
        </p>
        <p class="mt-2">
          <strong>Pass (sidebar):</strong> the sidebar docks on the right at 480px wide and pushes
          the page over. Escape does not close a docked sidebar, but the × button does. Narrow the
          window below 48rem and reopen it: it renders as a modal with a backdrop.
        </p>
      </ui-try-it>

      <ui-panel heading="Choose a chat surface">
        <p class="text-sm">
          The doc lists four standalone surfaces. <code>CopilotChat</code> goes inline in a page
          or panel. <code>CopilotPopup</code> opens from a floating launcher.
          <code>CopilotSidebar</code> sits beside the app or opens as an overlay.
          <code>CopilotChatView</code> is the layout alone, for when you own the agent wiring.
          This page mounts the first three. The doc gives no <code>CopilotChatView</code> snippet.
        </p>
      </ui-panel>

      <ui-panel heading="Add an inline chat">
        <p class="mb-3 text-sm">
          Verbatim from the doc. The host gets a real height from <code>.chat-shell</code>.
        </p>
        <ui-source path="src/app/features/prebuilt-components/support-chat.component.ts" />
        <p class="mt-4 mb-3 text-sm">
          The doc never registers a <code>support</code> agent, so this section's runtime file adds
          one. It is the same Claude Agent SDK Python backend as <code>default</code>.
        </p>
        <ui-source path="runtime/agents/chat.ts" />
        <p class="mt-4 mb-3 text-sm">
          The doc's stylesheet step, <code>&#64;import "&#64;copilotkit/angular/styles.css";</code>,
          is already in the global stylesheet from the quickstart:
        </p>
        <ui-source path="src/styles.css" note="see the second import" />
      </ui-panel>

      <ui-panel heading="Use a popup or sidebar">
        <p class="mb-3 text-sm">
          Verbatim from the doc's <code>src/app/app.component.ts</code>. Only the selector changed,
          from <code>app-root</code> to <code>app-popup-sidebar</code>, so the demo can mount it.
          <code>[(open)]</code> is two-way bound to the two signals.
        </p>
        <ui-source path="src/app/features/prebuilt-components/popup-sidebar.component.ts" />
        <ui-callout title="Broken: the two launchers overlap" tone="warn">
          <p>
            The snippet mounts a popup and a sidebar together. The package styles put both
            launchers in the same spot (<code>.copilot-modal-toggle</code> and
            <code>.copilot-sidebar-toggle</code> are both <code>position: fixed</code>,
            <code>right: 1.5rem</code>, <code>bottom: 1.5rem</code>, <code>z-index: 1202</code>).
            The sidebar comes later in the DOM, so its launcher covers the popup's. The doc's own
            check, "Click the popup launcher button. The popup opens", cannot be done with the
            mouse. Following the ground rules, the snippet is left as published.
          </p>
        </ui-callout>
      </ui-panel>

      <ui-callout title="Doc gotchas">
        <ul class="list-disc space-y-1 pl-5">
          <li>
            Both modal surfaces manage focus, close on Escape, and return focus to the launcher.
          </li>
          <li>Compact viewports render the sidebar as a modal, even with <code>mode="docked"</code>.</li>
          <li>Only one open docked sidebar can own the page margin at a time.</li>
          <li>
            <code>&lt;copilot-chat&gt;</code> needs a host with a real height, or it collapses.
          </li>
        </ul>
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          <a routerLink="/slots" class="underline">Slots</a> replaces an assistant message.
          <a routerLink="/custom-look-and-feel" class="underline">CSS customization</a> restyles
          the chat classes.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
