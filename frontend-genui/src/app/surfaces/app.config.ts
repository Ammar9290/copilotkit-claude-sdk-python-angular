// The Surfaces page's src/app/app.config.ts (Angular tab), "When a component fails".
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is the provider call only
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { COMPONENTS_RUNTIME_URL } from "../_shared/runtime"; // ADDED
import { shopUI } from "../catalogs/shop-ui"; // ADDED: the Catalogs page's catalog
import { MyFallback } from "./my-fallback.component"; // ADDED: never defined on the page
import { reportError } from "./error-log"; // ADDED: harness on-page log (see below)

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: COMPONENTS_RUNTIME_URL /* ADDED: the snippet shows no provideCopilotKit; CHANGED URL, see _shared/runtime.ts */ }),
    provideGenerativeUI({
      ui: shopUI,
      onError: (info) => { console.warn(info.kind, info.surfaceId, info.error.message); reportError(info); /* ADDED: on-page log */ },
      // A component with the inputs `message` and `componentId`, and
      // `retry` if it declares it.
      errorFallback: MyFallback,
    }),
  ],
};
