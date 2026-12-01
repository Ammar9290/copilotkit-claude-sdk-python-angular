/**
 * Every code block on https://docs.copilotkit.ai/angular/server-tools, in page order, copied verbatim from the
 * published page by a script (one entry per fence, `s0` first). The only
 * change is that docs-site `// [!code highlight]` markers are dropped: they
 * are rendering hints, not code. The route page binds these to
 * `<ui-doc-sample [code]>` for snippets that are not mounted.
 */
import type { CodeLanguage } from '../../lib/highlight';

export interface DocSampleEntry {
  heading: string;
  caption: string;
  language: CodeLanguage;
  code: string;
}

export const DOC_SAMPLES = {
  s0: {
    heading: "Defining a tool",
    caption: "src/copilotkit.ts",
    language: "typescript",
    code: "import { BuiltInAgent, defineTool } from \"@copilotkit/runtime/v2\";\nimport { z } from \"zod\";\n\nconst getWeather = defineTool({\n  name: \"getWeather\",\n  description: \"Get the current weather for a location\",\n  parameters: z.object({\n    location: z.string().describe(\"The location's name\"),\n  }),\n  execute: async ({ location }) => {\n    // Your implementation here\n    return { temperature: 72, condition: \"sunny\", location };\n  },\n});\n\nconst builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  tools: [getWeather],\n  maxSteps: 2                   //Important for tool calls\n});",
  },
  s1: {
    heading: "Multiple tools",
    caption: "src/copilotkit.ts",
    language: "typescript",
    code: "const searchDocs = defineTool({\n  name: \"searchDocs\",\n  description: \"Search the documentation for relevant articles\",\n  parameters: z.object({\n    query: z.string().describe(\"The search query\"),\n  }),\n  execute: async ({ query }) => {\n    const results = await search(query);\n    return { results, count: results.length };\n  },\n});\n\nconst createTicket = defineTool({\n  name: \"createTicket\",\n  description: \"Create a support ticket\",\n  parameters: z.object({\n    title: z.string().describe(\"Ticket title\"),\n    priority: z.enum([\"low\", \"medium\", \"high\"]).describe(\"Ticket priority\"),\n    description: z.string().describe(\"Detailed description of the issue\"),\n  }),\n  execute: async ({ title, priority, description }) => {\n    const ticket = await db.tickets.create({ title, priority, description });\n    return { ticketId: ticket.id, status: \"created\" };\n  },\n});\n\nconst builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  tools: [searchDocs, createTicket],\n  maxSteps: 2                        \n});",
  },
  s2: {
    heading: "Complex Zod schemas",
    caption: "Complex Zod schemas",
    language: "typescript",
    code: "const bookFlight = defineTool({\n  name: \"bookFlight\",\n  description: \"Search for and book flights\",\n  parameters: z.object({\n    trip: z.object({\n      origin: z.string().describe(\"Origin airport code (e.g., SFO)\"),\n      destination: z.string().describe(\"Destination airport code (e.g., JFK)\"),\n      date: z.string().describe(\"Departure date in YYYY-MM-DD format\"),\n    }),\n    passengers: z.array(\n      z.object({\n        name: z.string(),\n        seatPreference: z.enum([\"window\", \"middle\", \"aisle\"]).optional(),\n      })\n    ).describe(\"List of passengers\"),\n    class: z.enum([\"economy\", \"business\", \"first\"]).default(\"economy\"),\n  }),\n  execute: async ({ trip, passengers, class: seatClass }) => {\n    const flights = await searchFlights(trip, seatClass);\n    return { flights, passengerCount: passengers.length };\n  },\n});",
  },
  s3: {
    heading: "Error handling",
    caption: "Error handling",
    language: "typescript",
    code: "const getUser = defineTool({\n  name: \"getUser\",\n  description: \"Look up a user by email\",\n  parameters: z.object({\n    email: z.string().email().describe(\"The user's email address\"),\n  }),\n  execute: async ({ email }) => {\n    const user = await db.users.findByEmail(email);\n    if (!user) {\n      throw new Error(`No user found with email: ${email}`);\n    }\n    return { id: user.id, name: user.name, role: user.role };\n  },\n});",
  },
  s4: {
    heading: "Multi-step tool calling",
    caption: "Multi-step tool calling",
    language: "typescript",
    code: "const builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  maxSteps: 5,\n  tools: [searchDocs, createTicket, getUser],\n});",
  },
} satisfies Record<string, DocSampleEntry>;
