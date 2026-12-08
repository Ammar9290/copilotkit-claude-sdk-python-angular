// "Before and after" (Angular tab), "After".
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is the provider calls only
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { COMPONENTS_RUNTIME_URL } from "../_shared/runtime"; // ADDED
import { appUI } from "./app-ui"; // ADDED

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: COMPONENTS_RUNTIME_URL /* CHANGED: doc "/api/copilotkit"; see _shared/runtime.ts */ }),
    provideGenerativeUI({ ui: appUI }),
  ],
};
