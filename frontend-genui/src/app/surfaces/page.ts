import { Component, ViewEncapsulation, signal } from "@angular/core";
import { connectAgentContext } from "@copilotkit/angular";
import { CopilotGenerativeUISurface } from "@copilotkit/angular/generative-ui";
import { DemoShell } from "../_shared/demo-shell";
import { PRODUCTS, type Product } from "../_shared/products";
import { errors } from "./error-log";
import { FeaturedProducts } from "./featured-products.component";
import { ProductPage } from "./product-page.component";

/**
 * ADDED (harness root for /surfaces), mirroring the React harness's shop page: the `featured`
 * target (FeaturedProducts), one `recommendations-<id>` target per selected product (ProductPage),
 * the `sidebar-notes` target with autoScroll off, and the onError log.
 */
@Component({
  selector: "app-root",
  imports: [DemoShell, FeaturedProducts, ProductPage, CopilotGenerativeUISurface],
  encapsulation: ViewEncapsulation.None,
  template: `
    <app-demo-shell title="Surfaces · Acme Store" [agentIds]="['gen-ui-surfaces']">
      <section class="demo-section" data-testid="featured-section">
        <h2>Featured · surface <code>featured</code></h2>
        <app-featured-products [products]="products" />
      </section>

      <section class="demo-section" data-testid="recommendations-section">
        <h2>Product pages · one <code>recommendations-*</code> surface each</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.5rem">
          @for (p of products; track p.id) {
            <button type="button" (click)="toggle(p)" [style.fontWeight]="isSelected(p) ? 700 : 400">{{ p.name }}</button>
          }
        </div>
        @for (product of selected(); track product.id) {
          <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.5rem; margin-bottom: 0.5rem">
            <strong>{{ product.name }}</strong>
            <p style="font-size: 12px; color: #64748b; margin: 0.25rem 0">You might also like</p>
            <app-product-page [product]="product" />
          </div>
        }
      </section>

      <section class="demo-section">
        <h2>Notes · surface <code>sidebar-notes</code>, autoScroll off</h2>
        <!-- "Scroll to the surface" (Angular tab), verbatim -->
        <copilot-generative-ui-surface id="sidebar-notes" [autoScroll]="false" />
      </section>

      <section class="demo-section">
        <h2>onError</h2>
        @if (errors().length === 0) {
          <p style="font-size: 12px; color: #94a3b8">No errors reported.</p>
        }
        @for (e of errors(); track $index) {
          <p style="font: 11px monospace; color: #e11d48; margin: 0">{{ e }}</p>
        }
      </section>
    </app-demo-shell>
  `,
  // "Scroll to the surface": the page's CSS for a sticky header, verbatim.
  styles: `
    [data-generative-ui-surface] {
      scroll-margin-top: 6rem;
    }
  `,
})
export class Root {
  protected readonly products = PRODUCTS;
  protected readonly selected = signal<Product[]>(PRODUCTS.slice(0, 2));
  protected readonly errors = errors;

  constructor() {
    // NOT DOC CODE: the products the catalog tells the agent to copy (see _shared/products.ts).
    connectAgentContext({
      description: "The products in the shop. Copy values from here into ProductCard.",
      value: JSON.stringify(PRODUCTS),
    });
  }

  protected isSelected(p: Product) {
    return this.selected().some((s) => s.id === p.id);
  }

  protected toggle(p: Product) {
    this.selected.update((prev) => (this.isSelected(p) ? prev.filter((s) => s.id !== p.id) : [...prev, p]));
  }
}
