import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

/**
 * ADDED (2026-12-08): demos of the Components and surfaces SUB-pages. Each needs its own ROOT
 * provideGenerativeUI, so each runs in frontend-genui/ (:4371) at /<sub> (frontend-genui/src/main.ts
 * picks the root by path). This route only forwards there, like generative-ui-components.demo.ts.
 */
@Component({
  selector: 'app-generative-ui-components-sub-demo',
  template: `<p class="p-4">This demo runs in <code>frontend-genui/</code> (:4371/{{ sub }}).</p>`,
})
export default class Demo {
  protected readonly sub = inject(ActivatedRoute).snapshot.data['sub'] as string;

  constructor() {
    if (typeof window !== 'undefined') window.location.replace(`http://localhost:4371/${this.sub}`);
  }
}
