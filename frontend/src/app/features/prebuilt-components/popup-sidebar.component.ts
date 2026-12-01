/**
 * Prebuilt Components, "Use a popup or sidebar", verbatim.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/prebuilt-components#use-a-popup-or-sidebar
 *
 * Doc file: src/app/app.component.ts. Only change: the selector `app-root`
 * is renamed to `app-popup-sidebar` so it can be mounted inside the demo
 * route instead of replacing the harness's own root component.
 */
import { Component, signal } from "@angular/core";
import { CopilotPopup, CopilotSidebar } from "@copilotkit/angular";

@Component({
  selector: "app-popup-sidebar",
  imports: [CopilotPopup, CopilotSidebar],
  template: `
    <copilot-popup
      [(open)]="popupOpen"
      title="Support assistant"
      [clickOutsideToClose]="true"
    />

    <copilot-sidebar
      [(open)]="sidebarOpen"
      mode="docked"
      position="right"
      title="Workspace assistant"
      [width]="480"
    />
  `,
})
export class AppComponent {
  readonly popupOpen = signal(false);
  readonly sidebarOpen = signal(false);
}
