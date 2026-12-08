import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode } from '../components/ui';

/**
 * ADDED (2026-12-08, owner's request): the Components and surfaces SUB-pages
 * (https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/<sub>, React sidebar),
 * built from their Angular tabs in frontend-genui/src/app/<sub>/ and run on this repo's own
 * runtime (/api/copilotkit-components on 8570) and Claude agents, as the React harness does.
 */
@Component({
  selector: 'app-generative-ui-components-sub-page',
  imports: [RouteHeader, Panel, Callout, SourceCode],
  template: `
    <app-route-header [path]="'/generative-ui-components-' + sub" />
    <div class="space-y-6">
      <ui-callout title="Runs in frontend-genui/" tone="info">
        provideGenerativeUI is root-only, so this page boots its own root in
        <code>frontend-genui/</code> at <code>:4371/{{ sub }}</code>, on this repo's Claude agents
        (<code>/api/copilotkit-components</code>, 8570), not the main page's TanStack server.
      </ui-callout>
      <ui-panel heading="Sources">
        @for (file of files; track file) {
          <ui-source [path]="'../frontend-genui/src/app/' + sub + '/' + file" />
          <div class="mt-3"></div>
        }
      </ui-panel>
    </div>
  `,
})
export default class Page {
  readonly #data = inject(ActivatedRoute).snapshot.data;
  protected readonly sub = this.#data['sub'] as string;
  protected readonly files = this.#data['files'] as string[];
}
