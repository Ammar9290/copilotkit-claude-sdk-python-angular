import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * Fully Headless UI.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/custom-look-and-feel/headless-ui
 */
@Component({
  selector: 'app-headless-ui-page',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/headless-ui" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. You see an unstyled textarea and a <strong>Send</strong> button, which is
          disabled while the textarea is empty. Type <em>What's the weather in Tokyo?</em> and
          click <strong>Send</strong>.
        </p>
        <p class="mt-2">
          <strong>Pass (doc's check):</strong> your message appears and the textarea clears. Then
          "Agent is working…" shows and <strong>Send</strong> is disabled. Then the agent's reply
          appears as plain text and the working line goes away. In DevTools, each
          <code>&lt;article&gt;</code> has <code>data-role="user"</code> or
          <code>"assistant"</code>.
          <strong>Fail:</strong> the message appears but no reply comes, "Agent is working…" never
          clears, or the console shows an error from <code>runAgent</code>.
        </p>
      </ui-try-it>

      <ui-panel heading="Build a headless chat">
        <p class="mb-3 text-sm">
          <code>injectAgentStore("default")</code> gives a signal of the agent store, with
          <code>messages()</code>, <code>isRunning()</code> and the <code>agent</code>. The
          component adds the user message to that agent, then runs the same agent through
          <code>CopilotKit.core.runAgent</code>. Verbatim from the doc:
        </p>
        <ui-source path="src/app/features/headless-ui/headless-chat.component.ts" />
      </ui-panel>

      <ui-callout title="Doc gotchas">
        <ul class="list-disc space-y-1 pl-5">
          <li>
            The doc says to add error handling around <code>runAgent</code> in production. The
            snippet has none, so a failed run is an unhandled promise rejection in the console.
          </li>
          <li>Disable repeated sends while <code>isRunning()</code> is true. The snippet does.</li>
          <li>The store tears down its agent subscription with the owning injector.</li>
        </ul>
      </ui-callout>

      <ui-callout title="What renders">
        Every message is printed with <code>{{ interpolation }}</code>. A
        turn where Claude only calls <code>getWeather</code> leaves an empty assistant article, and
        any tool-result message is printed as its raw content. The doc's snippet doesn't filter by
        role.
      </ui-callout>
    </div>
  `,
})
export default class Page {
  protected readonly interpolation = '{{ message.content }}';
}
