import { Component, model } from "@angular/core";

@Component({
  selector: "app-checkout-form",
  template: `<input [value]="email() ?? ''" (input)="email.set($any($event.target).value)" />`,
})
export class CheckoutForm {
  readonly email = model<string>();
}
