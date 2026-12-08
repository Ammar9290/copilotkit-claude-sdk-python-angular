import { Component, input } from "@angular/core";
import type { Product } from "../_shared/products";

/**
 * ADDED: `ProductRow` (./product-row.component), imported by the page's FeaturedProducts and never
 * shown: the reader's own static row, the fallback until the agent renders into `featured`.
 */
@Component({
  selector: "app-product-row",
  template: `
    <div style="display: flex; gap: 0.75rem; overflow-x: auto">
      @for (p of products(); track p.id) {
        <div data-testid="fallback-product" style="width: 9rem; flex-shrink: 0; border: 1px dashed #cbd5e1; border-radius: 6px; padding: 0.5rem; font-size: 12px">
          <strong>{{ p.name }}</strong><br />{{ "$" + p.price }}
        </div>
      }
    </div>
  `,
})
export class ProductRow {
  readonly products = input.required<Product[]>();
}
