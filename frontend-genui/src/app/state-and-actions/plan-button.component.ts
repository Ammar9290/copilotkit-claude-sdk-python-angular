import { Component, input } from "@angular/core";
import type { GenerativeUIEventHandler } from "@copilotkit/angular/generative-ui";
import { shopUI } from "./shop-ui";

/** ADDED (NOT DOC CODE): carries the page's `onChoose` event, which it gives without a component. */
@Component({
  selector: "app-plan-button",
  template: `
    @if (onChoose(); as choose) {
      <button (click)="choose({ plan: plan() })">Choose {{ plan() }}</button>
    }
  `,
})
export class PlanButton {
  readonly plan = input.required<string>();
  readonly onChoose = input<GenerativeUIEventHandler<typeof shopUI, "onChoose">>();
}
