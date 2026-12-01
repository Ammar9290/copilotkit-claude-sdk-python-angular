/**
 * Tool Call Rendering, "Render a tool result": the browser-tool variant.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-rendering#render-a-tool-result
 *
 * The `registerFrontendTool({...})` call is the doc's snippet, verbatim,
 * including `fetch("/api/weather?...")`, an app endpoint the doc never
 * defines. Glue: the imports, a constructor as the injection context, and a
 * chat on `tool-rendering-frontend` (runtime/agents/threads-genui.ts), a
 * Claude agent with no backend tools, so this browser `getWeather` is the
 * only tool of that name the model sees.
 */
import { Component } from "@angular/core";
import { CopilotChat, registerFrontendTool } from "@copilotkit/angular";
import { z } from "zod";

import { WeatherCardComponent } from "./weather-card.component";

@Component({
  selector: "app-weather-frontend-tool",
  imports: [CopilotChat],
  template: `<copilot-chat agentId="tool-rendering-frontend" />`,
})
export class WeatherFrontendToolComponent {
  constructor() {
    registerFrontendTool({
      name: "getWeather",
      description: "Get the current weather for a city",
      parameters: z.object({ city: z.string() }),
      component: WeatherCardComponent,
      handler: async ({ city }, { signal }) => {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`, {
          signal,
        });
        return response.text();
      },
    });
  }
}
