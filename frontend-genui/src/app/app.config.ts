import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";
// The doc's optional "Charts, maps and icons" step names these three providers and their
// `/chart`, `/map` and `/icons` entries of `@copilotkit/angular/generative-ui` (prose only, no snippet).
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart";
import { provideGenerativeUIMap } from "@copilotkit/angular/generative-ui/map";
import { provideGenerativeUIIcons } from "@copilotkit/angular/generative-ui/icons";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8573/api/copilotkit" /* CHANGED: harness port (doc: 8200), QA-RULES §4 */ }),
    provideGenerativeUI({ ui: standardUI }),
    provideGenerativeUIChart(),
    provideGenerativeUIMap(),
    provideGenerativeUIIcons(),
  ],
};
