import { Component, input, signal } from "@angular/core";
import type { GenerativeUIEventHandler } from "@copilotkit/angular/generative-ui";
import { shopUI } from "./shop-ui";

@Component({
  selector: "app-product-card",
  template: `
    <article data-testid="product-card">
      <h4>{{ name() }}</h4>
      <p data-testid="in-cart">in cart: {{ inCart() }}</p><!-- ADDED: shows the bound inCart input -->
      @if (onAddToCart(); as addToCart) {
        <button (click)="add(addToCart)">Add to cart</button>
      }
      @if (error(); as error) {
        <p role="alert">{{ error }}</p>
      }
    </article>
  `,
})
export class ProductCard {
  readonly productId = input.required<string>();
  readonly name = input.required<string>();
  // "The component reads the bound prop as a normal input" (the state section), verbatim.
  readonly inCart = input.required<number>();
  readonly onAddToCart = input<GenerativeUIEventHandler<typeof shopUI, "onAddToCart">>();
  protected readonly error = signal<string | undefined>(undefined);

  protected async add(addToCart: GenerativeUIEventHandler<typeof shopUI, "onAddToCart">) {
    const result = await addToCart({ productId: this.productId() });
    this.error.set(result.ok ? undefined : result.error.message);
  }
}
