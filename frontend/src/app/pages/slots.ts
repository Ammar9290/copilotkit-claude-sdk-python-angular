import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * Slots (Subcomponents).
 * https://docs.copilotkit.ai/angular/claude-sdk-python/custom-look-and-feel/slots
 */
@Component({
  selector: 'app-slots-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/slots" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">Open the demo and send <em>Tell me a one-line joke.</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> the reply shows as an <code>&lt;article class="answer"&gt;</code>
          with a plain "Assistant" label above a paragraph of unformatted text (no markdown). It
          has no copy, thumbs, or regenerate toolbar, and the text updates as it streams. Your own
          message and the composer look like the stock chat.
          <strong>Fail:</strong> the reply renders as the stock assistant message, with its toolbar
          and no "Assistant" label. Or the slot throws for an unknown input
          (<code>NG0303</code>).
        </p>
      </ui-try-it>

      <ui-panel heading="Replace an assistant message">
        <p class="mb-3 text-sm">
          Pass a standalone component class to <code>assistantMessageComponent</code>. CopilotKit
          creates it for each assistant message and binds its <code>message</code> input. Both
          files are verbatim from the doc.
        </p>
        <ui-source path="src/app/features/slots/custom-assistant-message.component.ts" />
        <div class="mt-4">
          <ui-source path="src/app/features/slots/support-chat.component.ts" />
        </div>
        <p class="mt-4 text-sm">
          The slot passes <code>message</code>, <code>messages</code>, <code>isLoading</code> and
          <code>inputClass</code>, but binds only the inputs the component declares. So the
          component's single <code>message</code> input is enough.
        </p>
      </ui-panel>

      <ui-callout title="assistantMessageClass does nothing here">
        <p>
          The doc also sets <code>assistantMessageClass="support-answer"</code>. With a custom
          component, the package forwards that class as an <code>inputClass</code> input.
          <code>CustomAssistantMessageComponent</code> doesn't declare one, so
          <code>support-answer</code> never reaches the DOM. Nothing errors, and the doc doesn't
          say what it should do.
        </p>
      </ui-callout>

      <ui-callout title="What the custom message drops">
        <p>
          The replacement renders only <code>message().content</code>. Markdown, the toolbar, and
          the stock tool-call rendering (for example, a <code>getWeather</code> call) are gone for
          assistant messages. A tool-only turn shows an empty "Assistant" card.
        </p>
      </ui-callout>

      <ui-callout title="Other slots (doc)">
        <code>CopilotChat</code> also accepts component or template slots for reasoning messages,
        the composer, and content after the transcript. Use <code>CopilotChatView</code> directly
        for its scroll view, disclaimer, feather, input-container, or scroll-to-bottom slots. The
        doc shows no code for these, so none is mounted.
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          <a routerLink="/custom-look-and-feel" class="underline">CSS customization</a>.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
