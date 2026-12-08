import { Component, inject } from "@angular/core";
import { connectAgentContext } from "@copilotkit/angular";
import { DemoShell } from "../_shared/demo-shell";
import { CartActions } from "./cart-actions.component";
import { CartState } from "./cart-state.component";
import { CartStore } from "./cart.store";

/** ADDED (harness root for /state-and-actions): mounts the page's CartState and CartActions, shows the cart. */
@Component({
  selector: "app-root",
  imports: [DemoShell, CartState, CartActions],
  template: `
    <app-cart-state />
    <app-cart-actions />
    <app-demo-shell title="State and actions · acme/shop@1" [agentIds]="['gen-ui-state-actions']">
      <section class="demo-section" data-testid="cart">
        <h2>Cart (CartStore)</h2>
        @if (cart.items().length === 0) {
          <p style="font-size: 12px; color: #94a3b8">Empty.</p>
        }
        @for (item of cart.items(); track item.productId) {
          <p style="font: 12px monospace; margin: 0">{{ item.productId }} × {{ item.quantity }}</p>
        }
      </section>
    </app-demo-shell>
  `,
})
export class Root {
  protected readonly cart = inject(CartStore);

  constructor() {
    // NOT DOC CODE: products the agent can show (ids for productId).
    connectAgentContext({
      description: "Products in the shop (productId, name). Plans: Starter, Team, Enterprise.",
      value: JSON.stringify([
        { productId: "p-lamp", name: "Arc Desk Lamp" },
        { productId: "p-chair", name: "Oak Lounge Chair" },
        { productId: "p-mug", name: "Stoneware Mug" },
      ]),
    });
  }
}
