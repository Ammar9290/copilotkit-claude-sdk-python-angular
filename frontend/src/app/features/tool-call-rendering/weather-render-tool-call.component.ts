/**
 * Tool Call Rendering, "Render a tool result": the server-tool variant.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-rendering#render-a-tool-result
 *
 * The `registerRenderToolCall({...})` call is the doc's snippet, verbatim.
 * Glue: the imports, a constructor as the injection context, and a chat on
 * `tool-rendering-server` (runtime/agents/threads-genui.ts), the Claude agent
 * in backend/agents/threads_genui.py whose server-side `getWeather` takes the
 * `city` argument the doc's schema names.
 */
import { Component } from "@angular/core";
import { CopilotChat, registerRenderToolCall } from "@copilotkit/angular";
import { z } from "zod";

import { WeatherCardComponent } from "./weather-card.component";

@Component({
  selector: "app-weather-render-tool-call",
  imports: [CopilotChat],
  template: `<copilot-chat agentId="tool-rendering-server" />`,
})
export class WeatherRenderToolCallComponent {
  constructor() {
    registerRenderToolCall({
      name: "getWeather",
      args: z.object({ city: z.string() }),
      component: WeatherCardComponent,
    });
  }
}
