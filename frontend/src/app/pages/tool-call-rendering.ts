import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * Tool Call Rendering.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-rendering
 */
@Component({
  selector: 'app-tool-call-rendering-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/tool-call-rendering" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. Two tabs mount the doc's two registrations of <code>getWeather</code>, one
          at a time, so the two never register together.
        </p>
        <p class="mt-2">
          <strong>Pass (Server tool tab, the doc's own check):</strong> send
          <em>What's the weather in Paris?</em> The card first reads "Loading weather for Paris".
          It then shows <strong>Paris</strong> and the tool result, a JSON string with
          <code>"conditions": "Sunny"</code> and <code>"temperature": 68</code>.
          <strong>Fail:</strong> no card appears (a plain text reply or a generic tool block),
          or the card never leaves the loading state.
        </p>
        <p class="mt-2">
          <strong>Browser tool tab (expected failure):</strong> send the same message. The card
          shows "Loading weather for Paris", then <strong>Paris</strong>. Its result is
          <em>not</em> weather: it is the body the app server returns for
          <code>/api/weather</code>, an endpoint the doc calls but never defines. You will most
          likely see this app's HTML. <strong>Pass:</strong> the card renders and finishes.
          <strong>Fail:</strong> no card, or the run errors before the handler runs.
        </p>
      </ui-try-it>

      <ui-panel heading="Render a tool result">
        <p class="mb-3 text-sm">
          A renderer is a standalone component with a required <code>toolCall</code> signal input.
          Its status moves through <code>"in-progress"</code>, <code>"executing"</code>, and
          <code>"complete"</code>. It is verbatim from the doc.
        </p>
        <ui-source path="src/app/features/tool-call-rendering/weather-card.component.ts" />

        <h3 class="mt-6 mb-2 text-sm font-semibold text-[var(--ink)]">When the tool runs in the browser</h3>
        <p class="mb-3 text-sm">
          Pass the class as <code>component</code> to <code>registerFrontendTool</code>. The call
          is verbatim. The chat targets <code>tool-rendering-frontend</code>, a Claude agent with no
          backend tools. On <code>default</code>, the backend <code>getWeather</code> would share
          the name, because <code>ag_ui_claude_sdk</code> strips the <code>mcp__&lt;server&gt;__</code>
          prefix from tool names.
        </p>
        <ui-source path="src/app/features/tool-call-rendering/weather-frontend-tool.component.ts" />
        <ui-callout title="Incomplete: /api/weather is never defined" tone="warn">
          <p>
            The handler fetches <code>/api/weather?city=…</code> relative to the Angular app.
            The doc never shows that endpoint, and this app's server (<code>src/server.ts</code>)
            has none. The request falls through to Angular SSR, whose <code>**</code> route
            redirects to the home page. So the handler most likely returns this app's HTML as
            the tool result. The rendering itself still works: the card goes through all three
            statuses and prints whatever <code>result</code> it gets.
          </p>
        </ui-callout>

        <h3 class="mt-6 mb-2 text-sm font-semibold text-[var(--ink)]">When the tool runs on the server</h3>
        <p class="mb-3 text-sm">
          Use <code>registerRenderToolCall</code> when the tool runs on the agent and the browser
          only renders its call. The call is verbatim:
        </p>
        <ui-source path="src/app/features/tool-call-rendering/weather-render-tool-call.component.ts" />
        <p class="mt-4 mb-3 text-sm">
          The doc assumes the agent already has <code>getWeather(&#123; city &#125;)</code>.
          The <code>default</code> agent's tool takes <code>location</code>, so this section adds
          a Claude agent with the tool the doc describes:
        </p>
        <ui-source path="../backend/agents/threads_genui.py" />
        <ui-source path="runtime/agents/threads-genui.ts" />
      </ui-panel>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          <a routerLink="/frontend-tools" class="underline">Frontend Tools</a> ·
          <a routerLink="/components-as-tools" class="underline">Components as Tools</a>
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
