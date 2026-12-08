import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * Components and surfaces (Angular tab):
 * https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components
 *
 * ADDED 2026-12-08 on the owner's request: the page is in the React sidebar and carries an
 * Angular tab. Built from that tab, verbatim, as its own app in frontend-genui/ with the doc's
 * own runtime (BuiltInAgent + TanStack AI + OpenAI), not this harness's Claude agent.
 */
@Component({
  selector: 'app-generative-ui-components-page',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/generative-ui-components" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Start <code>frontend-genui/</code> (<code>ng serve</code> on 4371 and
          <code>npx tsx server.ts</code> on 8573, with <code>OPENAI_API_KEY</code>), open the demo and send
          <em>Compare the Starter, Team, and Enterprise plans in a table</em>.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> a real table component (not markdown) fills in inside the chat.
          <strong>Fail:</strong> a markdown table or plain text means <code>render_ui</code> was never offered.
        </p>
      </ui-try-it>

      <ui-callout title="Its own app" tone="warn">
        The doc says <code>provideGenerativeUI</code> must be in the root providers. Adding it to this
        app's root would change every other page, so the Angular tab runs in
        <code>frontend-genui/</code>. Only the ports are changed (doc: 8200).
      </ui-callout>

      <ui-panel heading="Step 2: server.ts">
        <ui-source path="../frontend-genui/server.ts" note="Node runtime · 8573" />
      </ui-panel>

      <ui-panel heading="Step 3: app.config.ts, styles.css, app.ts">
        <ui-source path="../frontend-genui/src/app/app.config.ts" />
        <div class="mt-3"></div>
        <ui-source path="../frontend-genui/src/styles.css" />
        <div class="mt-3"></div>
        <ui-source path="../frontend-genui/src/app/app.ts" />
      </ui-panel>
    </div>
  `,
})
export default class Page {}
