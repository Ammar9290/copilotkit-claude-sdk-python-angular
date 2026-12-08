/**
 * The State and actions page publishes `shopUI` twice (state + bind; functions + events) plus the
 * `writable` CheckoutForm and the `onChoose` agent event. As in the React harness they are merged
 * into one catalog here, every key as published, so the demo shows them together.
 */
import { z } from "zod"; // ADDED: imports not shown in the snippets
import { createGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { ProductCard } from "./product-card.component"; // ADDED
import { CheckoutForm } from "./checkout-form.component"; // ADDED
import { PlanButton } from "./plan-button.component"; // ADDED

// "Show live app state", verbatim.
const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  // "Run your code on a click", verbatim.
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      // MERGED: the state version's props (with `inCart`) + its `bind`, and the events version's `events`.
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
      events: { onAddToCart: {} },
    },
    // ADDED: "Send a click to the agent" gives the `events` block only; a component to carry it.
    PlanButton: {
      component: PlanButton,
      description: "A button that lets the user pick a plan.",
      props: z.object({ plan: z.string() }),
      events: {
        onChoose: {
          description: "The user picked a plan",
          parameters: z.object({ plan: z.string() }),
        },
      },
    },
    // "Keep what the user types", verbatim (shared code block).
    CheckoutForm: {
      component: CheckoutForm,
      props: z.object({ email: z.string().optional() }),
      writable: ["email"],
    },
  },
});
