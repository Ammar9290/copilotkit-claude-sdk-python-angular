// The Standard catalog page's src/app/app.config.ts (Angular tab, "Use it as it is"), with the
// "Replace a component" appUI in place of standardUI (CHANGED, as the React harness does).
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is the providers array only
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart"; // "Chart ... add provideGenerativeUIChart()"
import { provideGenerativeUIMap } from "@copilotkit/angular/generative-ui/map"; // "Map ... add provideGenerativeUIMap()"
import { provideGenerativeUIIcons } from "@copilotkit/angular/generative-ui/icons"; // "Icon ... add provideGenerativeUIIcons()"
import { COMPONENTS_RUNTIME_URL } from "../_shared/runtime"; // ADDED
import { appUI } from "./app-ui"; // ADDED

void standardUI; // the page's import; "Use it as it is" passes standardUI, this route passes appUI (which extends it)

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: COMPONENTS_RUNTIME_URL /* CHANGED: doc "/api/copilotkit"; see _shared/runtime.ts */ }),
    provideGenerativeUI({ ui: appUI /* CHANGED: doc standardUI, see above */ }),
    provideGenerativeUIChart(),
    provideGenerativeUIMap(),
    provideGenerativeUIIcons(),
  ],
};
