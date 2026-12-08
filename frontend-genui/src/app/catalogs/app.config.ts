// The Catalogs page's src/app/app.config.ts (Angular tab), "Then give it to the provider".
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is the providers array only
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: import not shown in the snippet
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED: import not shown
import { COMPONENTS_RUNTIME_URL } from "../_shared/runtime"; // ADDED
import { shopUI } from "./shop-ui"; // ADDED

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: COMPONENTS_RUNTIME_URL /* CHANGED: doc "/api/copilotkit"; see _shared/runtime.ts */ }),
    provideGenerativeUI({ ui: shopUI }),
  ],
};
