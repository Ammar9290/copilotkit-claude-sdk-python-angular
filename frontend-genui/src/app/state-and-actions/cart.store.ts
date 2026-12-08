import { Injectable, signal } from "@angular/core";

/**
 * ADDED: `CartStore` (./cart.store), injected by the page's CartState and CartActions and never
 * shown. The smallest store their calls need: `items()` and `addItem(productId, quantity)`.
 */
@Injectable({ providedIn: "root" })
export class CartStore {
  readonly items = signal<{ productId: string; quantity: number }[]>([]);

  addItem(productId: string, quantity: number) {
    this.items.update((items) => {
      const found = items.find((item) => item.productId === productId);
      return found
        ? items.map((item) => (item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item))
        : [...items, { productId, quantity }];
    });
  }
}
