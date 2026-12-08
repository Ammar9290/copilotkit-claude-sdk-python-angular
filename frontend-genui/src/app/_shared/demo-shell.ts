import { Component, ViewEncapsulation, input } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

/**
 * ADDED (harness layout, not doc code): the page area on the left, one chat per agent on the right.
 * The doc's chat is a plain `<copilot-chat />`; `agentId` picks this sub-page's own Claude agent
 * (CHANGED, as the React harness does per sub-page).
 */
@Component({
  selector: "app-demo-shell",
  imports: [CopilotChat],
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="demo-shell">
      <main class="demo-page">
        <h1 class="demo-title">{{ title() }}</h1>
        <ng-content />
      </main>
      @for (id of agentIds(); track id) {
        <aside class="demo-chat">
          @if (agentIds().length > 1) {
            <p class="demo-chat-label">agent: {{ id }}</p>
          }
          <copilot-chat [agentId]="id" />
        </aside>
      }
    </div>
  `,
  styles: `
    html, body { margin: 0; height: 100%; font-family: system-ui, sans-serif; }
    .demo-shell { display: flex; height: 100vh; }
    .demo-page { flex: 1; min-width: 0; overflow-y: auto; padding: 1.25rem; }
    .demo-title { font-size: 1.1rem; margin: 0 0 1rem; }
    .demo-chat { width: 440px; flex-shrink: 0; border-left: 1px solid #e2e8f0; display: flex; flex-direction: column; min-height: 0; }
    .demo-chat > copilot-chat { flex: 1; min-height: 0; display: block; }
    .demo-chat-label { margin: 0; padding: 4px 8px; font: 11px monospace; color: #64748b; border-bottom: 1px solid #e2e8f0; }
    .demo-section { border: 1px solid #e2e8f0; border-radius: 10px; padding: 0.75rem; margin-bottom: 1rem; }
    .demo-section h2 { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; margin: 0 0 0.5rem; }
  `,
})
export class DemoShell {
  readonly title = input.required<string>();
  readonly agentIds = input.required<string[]>();
}
