import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * Custom Look and Feel: CSS Customization.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/custom-look-and-feel/css
 */
@Component({
  selector: 'app-custom-look-and-feel-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample],
  template: `
    <app-route-header path="/custom-look-and-feel" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">Open the demo and send <em>Hello</em>.</p>
        <p class="mt-2">
          <strong>Pass:</strong> the assistant reply sits in a light-blue (<code>#eff6ff</code>)
          rounded box with dark-blue (<code>#172554</code>) text and 0.75rem padding. Your own
          message row has a solid blue (<code>#2563eb</code>) rounded background. In DevTools,
          the computed styles come from <code>.support-chat .copilotKitUserMessage</code> /
          <code>.copilotKitAssistantMessage</code> in <code>styles.css</code>.
          <strong>Fail:</strong> both messages look like the stock chat on
          <a routerLink="/prebuilt-components/demo" class="underline">/prebuilt-components/demo</a>.
        </p>
        <p class="mt-2">
          <strong>Scope check:</strong> open
          <a routerLink="/prebuilt-components/demo" class="underline">/prebuilt-components/demo</a>.
          Its chat has no <code>.support-chat</code> ancestor, so it must stay unstyled.
        </p>
      </ui-try-it>

      <ui-panel heading="Scope CSS changes">
        <p class="mb-3 text-sm">
          The doc's CSS, for <code>src/styles.css</code>:
        </p>
        <ui-doc-sample caption="src/styles.css (doc)" [code]="cssSample" language="css" />
        <p class="mt-4 mb-3 text-sm">
          It is copied verbatim into the global stylesheet, after the package import. See the
          last block, under "Guide CSS":
        </p>
        <ui-source path="src/styles.css" />
        <p class="mt-4 mb-3 text-sm">
          The doc says to "put a scope class on your feature host" but shows no host. This glue
          wraps the prebuilt <code>&lt;copilot-chat /&gt;</code> in an element with the
          <code>support-chat</code> class:
        </p>
        <ui-source path="src/app/features/custom-look-and-feel/scoped-chat.component.ts" />
      </ui-panel>

      <ui-callout title="What the selectors actually hit">
        <p>
          Both classes exist in &#64;copilotkit/angular 0.6.0. <code>copilotKitAssistantMessage</code>
          is on the assistant message's prose box. <code>copilotKitUserMessage</code> is on the
          whole user-message row (a full-width flex column with <code>padding-top: 2.5rem</code>),
          not the bubble. So the blue fills the full row behind the stock grey
          (<code>bg-muted</code>) bubble, and <code>color: white</code> may not reach the bubble
          text. The doc doesn't say what the result should look like, so this route stays
          working. The package utilities sit in <code>&#64;layer utilities</code>, so the
          unlayered global rules win with no <code>!important</code>.
        </p>
      </ui-callout>

      <ui-callout title="Doc prerequisite">
        Import the package stylesheet first, as Prebuilt Components' "Add an inline chat" shows.
        Here it comes from the quickstart import at the top of <code>styles.css</code>.
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          <a routerLink="/slots" class="underline">Slots</a> replaces a part of the chat with your
          own component.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {
  protected readonly cssSample = `.support-chat .copilotKitUserMessage {
  color: white;
  background: #2563eb;
  border-radius: 0.75rem;
}

.support-chat .copilotKitAssistantMessage {
  padding: 0.75rem;
  color: #172554;
  background: #eff6ff;
  border-radius: 0.75rem;
}`;
}
