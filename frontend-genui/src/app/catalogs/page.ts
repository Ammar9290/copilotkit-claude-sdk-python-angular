import { Component } from "@angular/core";
import { connectAgentContext } from "@copilotkit/angular";
import { exportA2UICatalog } from "@copilotkit/angular/generative-ui";
import { DemoShell } from "../_shared/demo-shell";
import { PRODUCTS } from "../_shared/products";
import { shopUI } from "./shop-ui";

/**
 * ADDED (harness root for /catalogs): the chat renders the page's ProductGrid / ProductCard.
 * The exported catalog is the page's `exportA2UICatalog` call on `shopUI` (the page's `appUI` is
 * the undefined Combine-catalogs sample); shown as JSON instead of written with `fs` (browser).
 */
@Component({
  selector: "app-root",
  imports: [DemoShell],
  template: `
    <app-demo-shell title="Catalogs · acme/shop@1" [agentIds]="['gen-ui-catalogs']">
      <section class="demo-section">
        <h2>exportA2UICatalog(shopUI, {{ '{' }} title: "Acme shop" {{ '}' }})</h2>
        <pre style="font-size: 11px; max-height: 70vh; overflow: auto">{{ catalog }}</pre>
      </section>
    </app-demo-shell>
  `,
})
export class Root {
  protected readonly catalog = JSON.stringify(exportA2UICatalog(shopUI, { title: "Acme shop" }), null, 2);

  constructor() {
    // NOT DOC CODE: the products the catalog tells the agent to copy (see _shared/products.ts).
    connectAgentContext({
      description: "The products in the shop. Copy values from here into ProductCard.",
      value: JSON.stringify(PRODUCTS),
    });
  }
}
