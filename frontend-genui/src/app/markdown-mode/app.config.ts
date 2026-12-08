// The Markdown mode page's src/app/app.config.ts (Angular tab, "Turn it on").
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is the providers array only
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";
import { COMPONENTS_RUNTIME_URL } from "../_shared/runtime"; // ADDED

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: COMPONENTS_RUNTIME_URL /* CHANGED: doc "/api/copilotkit"; see _shared/runtime.ts */ }),
    provideGenerativeUI({ ui: standardUI, transport: "markdown" }),
    // "Build your own prompt": provideGenerativeUI({ ui: standardUI, transport: "markdown", sendContext: false }),
    // not run, as in the React harness: its backend half (reading forwarded_props["copilotkit"]["ui"])
    // has no place in ClaudeAgentAdapter, which filters forwarded props.
  ],
};
