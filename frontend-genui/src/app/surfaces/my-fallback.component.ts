import { Component, input } from "@angular/core";

/**
 * ADDED: `MyFallback`, named by the page's errorFallback and never shown. Built from the page's
 * comment: "A component with the inputs `message` and `componentId`, and `retry` if it declares it."
 */
@Component({
  selector: "app-my-fallback",
  template: `
    <p role="alert">{{ componentId() }}: {{ message() }}</p>
    @if (retry(); as retry) {
      <button (click)="retry()">Try again</button>
    }
  `,
})
export class MyFallback {
  readonly message = input<string>();
  readonly componentId = input<string>();
  readonly retry = input<() => void>();
}
