/**
 * Server Tools · "Defining a tool", verbatim.
 * https://docs.copilotkit.ai/angular/server-tools#defining-a-tool
 *
 * The doc's file is `src/copilotkit.ts`. The only addition is the `export`
 * on the last line, so runtime/agents/built-in-agent.ts can register this
 * agent as `builtin-server-tools`. Everything above it is the doc's code,
 * model string included.
 */
import { BuiltInAgent, defineTool } from "@copilotkit/runtime/v2";
import { z } from "zod";

const getWeather = defineTool({
  name: "getWeather",
  description: "Get the current weather for a location",
  parameters: z.object({
    location: z.string().describe("The location's name"),
  }),
  execute: async ({ location }) => {
    // Your implementation here
    return { temperature: 72, condition: "sunny", location };
  },
});

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  tools: [getWeather],
  maxSteps: 2                   //Important for tool calls
});

// Harness glue: export the agent for the runtime.
export { builtInAgent };
