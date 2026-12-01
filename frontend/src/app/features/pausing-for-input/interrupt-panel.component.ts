/**
 * Pausing the Agent for Input, "Handle an interrupt with a typed controller".
 * https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/useInterrupt#handle-an-interrupt-with-a-typed-controller
 *
 * Verbatim except for ONE literal: the doc calls
 * `injectInterrupt<ReviewRequest>("default")`. The `default` Claude agent
 * (backend/main.py, ClaudeAgentAdapter) never emits an interrupt, so the panel
 * would never appear. Here the id is "interactivity-review", a Claude agent
 * that does pause (backend/agents/interactivity.py). The rest of the file is
 * unchanged.
 */
import { Component } from "@angular/core";
import { injectInterrupt } from "@copilotkit/angular";

type ReviewRequest = {
  title?: string;
  choices?: Array<{ id: string; label: string }>;
};

@Component({
  selector: "app-interrupt-panel",
  template: `
    @if (controller.event(); as event) {
      @let request = asReviewRequest(event.value);
      <section aria-labelledby="review-title">
        <h2 id="review-title">{{ request.title ?? "Review required" }}</h2>

        @for (choice of request.choices ?? []; track choice.id) {
          <button type="button" (click)="resolve(choice.id)">
            {{ choice.label }}
          </button>
        }

        <button type="button" (click)="cancel()">Cancel</button>
      </section>
    }

    @if (controller.error()) {
      <p role="alert">The decision could not be submitted.</p>
    }
  `,
})
export class InterruptPanelComponent {
  protected readonly controller =
    injectInterrupt<ReviewRequest>("interactivity-review");

  protected asReviewRequest(value: unknown): ReviewRequest {
    return typeof value === "object" && value !== null
      ? (value as ReviewRequest)
      : {};
  }

  protected resolve(choiceId: string): void {
    this.controller.resolve({ choiceId }).catch(() => undefined);
  }

  protected cancel(): void {
    this.controller.cancel().catch(() => undefined);
  }
}
