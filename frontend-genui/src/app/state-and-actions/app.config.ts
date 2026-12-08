// The State and actions page shows no provider; the Catalogs page's app.config.ts shape with this page's shopUI.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { COMPONENTS_RUNTIME_URL } from "../_shared/runtime"; // ADDED
import { shopUI } from "./shop-ui"; // ADDED

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: COMPONENTS_RUNTIME_URL /* CHANGED: see _shared/runtime.ts */ }),
    provideGenerativeUI({ ui: shopUI }),
  ],
};
