import { Component, input } from "@angular/core";

/**
 * ADDED: stand-ins for the reader's existing `Airport` and `Arrow` renderers. The page is a
 * migration guide ("Your renderers stay as they are") and never shows them.
 */
@Component({
  selector: "app-airport",
  template: `
    <div data-testid="airport" style="display: inline-flex; flex-direction: column; align-items: center; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.4rem 1rem">
      <strong style="font-size: 1.4rem; letter-spacing: 0.05em">{{ code() }}</strong>
      <span style="font-size: 12px; color: #64748b">{{ city() }}</span>
    </div>
  `,
})
export class Airport {
  readonly code = input<string>();
  readonly city = input<string>();
}

@Component({
  selector: "app-arrow",
  template: `<span data-testid="arrow" aria-label="to" style="margin: 0 0.75rem; font-size: 1.5rem; color: #ea580c">→</span>`,
})
export class Arrow {}
