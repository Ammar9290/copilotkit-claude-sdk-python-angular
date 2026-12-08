// The Transports page's Angular samples. Tool transport (the default) scoped with "Only some agents".
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { COMPONENTS_RUNTIME_URL } from "../_shared/runtime"; // ADDED

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: COMPONENTS_RUNTIME_URL /* ADDED; see _shared/runtime.ts */ }),
    // "Tool transport": provideGenerativeUI({ ui: standardUI }),
    // "Markdown transport": provideGenerativeUI({ ui: standardUI, transport: "markdown" }), (its own route: Markdown mode)
    // "Only some agents", with the page's "shop" CHANGED to this route's agent id (as in the React harness):
    provideGenerativeUI({ ui: standardUI, agentIds: ["gen-ui-transports" /* CHANGED: doc "shop" */] }),
  ],
};
