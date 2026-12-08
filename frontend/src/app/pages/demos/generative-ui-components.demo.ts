import { Component } from '@angular/core';

/**
 * ADDED: "Components and surfaces" demo. The page's Angular tab puts provideGenerativeUI in the
 * ROOT providers, so it runs as its own app (frontend-genui/, ng serve 4371) instead of changing
 * this app's root for every other page. This route only forwards there (same pattern as the
 * Built-in Agent Angular harness's frontend-headless/).
 */
@Component({
  selector: 'app-generative-ui-components-demo',
  template: `
    <p class="p-4">This demo runs in <code>frontend-genui/</code> (:4371), its own Angular app.</p>
  `,
})
export default class Demo {
  constructor() {
    if (typeof window !== 'undefined') window.location.replace('http://localhost:4371/');
  }
}
