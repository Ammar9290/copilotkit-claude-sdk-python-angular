// The Theming page's src/app/app.config.ts (Angular tab).
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is the provider call only
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { COMPONENTS_RUNTIME_URL } from "../_shared/runtime"; // ADDED

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: COMPONENTS_RUNTIME_URL /* ADDED: not in the snippet; see _shared/runtime.ts */ }),
    provideGenerativeUI({
      ui: standardUI,
      theme: {
        "--a2ui-color-accent": "#d97706",
        "--a2ui-font-family": "Inter, sans-serif",
        "--a2ui-radius-md": "10px",
        // "Colors for each mode", verbatim (shared code block).
        dark: {
          "--a2ui-color-panel": "#1f2937",
          "--a2ui-color-surface": "#111827",
        },
      },
    }),
  ],
};
