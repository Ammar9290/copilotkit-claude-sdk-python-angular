/**
 * Agent Read-Only Context, "Bind context in a template", verbatim.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/shared-state/agent-readonly#bind-context-in-a-template
 *
 * Nothing differs from the doc's src/app/selection-context.component.ts
 * except this comment.
 */
import { Component, computed, signal } from "@angular/core";
import { CopilotKitAgentContext } from "@copilotkit/angular";

@Component({
  selector: "app-selection-context",
  imports: [CopilotKitAgentContext],
  template: `
    <div [copilotkitAgentContext]="selectionContext()"></div>
  `,
})
export class SelectionContextComponent {
  readonly selectedId = signal("record-42");
  readonly selectionContext = computed(() => ({
    description: "The record selected in the application",
    value: this.selectedId(),
  }));
}
