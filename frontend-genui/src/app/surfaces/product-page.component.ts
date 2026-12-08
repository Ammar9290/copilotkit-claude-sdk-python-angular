import { Component, input } from "@angular/core"; // ADDED: imports not shown in the snippet
import { CopilotGenerativeUISurface } from "@copilotkit/angular/generative-ui"; // ADDED
import type { Product } from "../_shared/products"; // ADDED

// "One target for each item" (Angular tab), verbatim.
@Component({
  selector: "app-product-page",
  imports: [CopilotGenerativeUISurface],
  template: `
    <copilot-generative-ui-surface
      [id]="'recommendations-' + product().id"
      [description]="recommendationsDescription(product())"
    />
  `,
})
export class ProductPage {
  readonly product = input.required<Product>();

  protected recommendationsDescription({ name }: Product) {
    return `The "You might also like" row under ${name}. Show related products here. Never include ${name} itself.`;
  }
}
