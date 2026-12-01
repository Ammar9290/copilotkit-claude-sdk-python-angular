import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { EndpointProbeList, runAgentInput, type EndpointProbe } from '../features/runtime-endpoints/endpoint-probe';
import { RUNTIME_URL } from '../features/runtime-endpoints/probes';

/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/custom-agent
 * ("Use your own LLM backend (factory mode)"). Panels follow the doc's
 * headings in order.
 *
 * Live (runtime/backend/factory-*.ts, registered in runtime/agents/backend.ts):
 *   backend-factory-custom-tools  "With Tools" · Custom   (no key)
 *   backend-factory-aisdk         "Quick Start" · AI SDK  (OPENAI_API_KEY)
 *   backend-factory-reasoning     "With Reasoning" · AI SDK (ANTHROPIC_API_KEY)
 * Every TanStack AI snippet fails to type-check against the installed
 * @tanstack/ai, so none is mounted.
 */
@Component({
  selector: 'app-model-router-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample, EndpointProbeList],
  template: `
    <app-route-header path="/model-router" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. It starts on <code>backend-factory-custom-tools</code>; send anything.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> a <code>getWeather</code> tool call for San Francisco appears, followed
          by "The weather in San Francisco is 72°F." With <code>OPENAI_API_KEY</code> set in the runtime's
          environment, <code>backend-factory-aisdk</code> streams a gpt-6-luna reply; with
          <code>ANTHROPIC_API_KEY</code>, <code>backend-factory-reasoning</code> streams reasoning, then
          an answer.
          <strong>Fail:</strong> the custom agent shows nothing or an error. A missing key shows as a
          run error ("OpenAI API key is missing…") in the probe below; that is the key, not the doc.
        </p>
      </ui-try-it>

      <ui-panel heading="When to use Simple Mode vs Factory Mode">
        <p class="text-sm">
          Simple mode: pass a model string, and tools, MCP and state tools are wired for you (AI SDK
          only). Factory mode: you own the LLM call and stream, and you wire tools yourself, with
          AI SDK, TanStack AI or anything else. Use factory mode only when simple mode cannot do it.
          To write the whole agent, see
          <a routerLink="/custom-ag-ui-agent" class="underline">Write your own AG-UI agent</a>.
        </p>
      </ui-panel>

      <ui-panel heading="Quick Start · AI SDK">
        <p class="mb-3 text-sm">
          Mounted as <code>backend-factory-aisdk</code>. The agent is verbatim; the snippet's own
          <code>CopilotRuntime</code>/handler half is this repo's server.ts.
        </p>
        <ui-source path="runtime/backend/factory-aisdk.ts" />
        <ui-doc-sample caption="src/copilotkit.ts (doc, full)" [code]="aiSdkQuick" />
      </ui-panel>

      <ui-panel heading="Quick Start · TanStack AI">
        <ui-doc-sample caption="src/copilotkit.ts" [code]="tanstackQuick" />
        <ui-callout title="Broken: does not compile against @tanstack/ai 1.7" tone="warn">
          <p>Type-checked as published, <code>chat(...)</code> rejects the options object:</p>
          <pre class="mt-2 overflow-x-auto rounded bg-amber-100/70 p-2 text-xs">{{ tanstackError }}</pre>
          <p class="mt-2">
            The same error hits every TanStack tab on this page (With Tools, With System Prompt,
            With forwardedProps), so none is mounted.
          </p>
        </ui-callout>
      </ui-panel>

      <ui-panel heading="Quick Start · Custom">
        <p class="mb-3 text-sm">
          Not mounted: it posts to the placeholder <code>https://your-llm-api.com/chat</code>, which is
          the reader's own backend. It type-checks. The "With Tools" custom tab below is the
          runnable custom factory.
        </p>
        <ui-doc-sample caption="src/copilotkit.ts" [code]="customQuick" />
        <p class="mt-3 text-sm">The doc's "frontend setup" is the quickstart's provider plus a chat component; the demo picks the agent by key.</p>
        <ui-source path="src/app/features/model-router/factory-agent-chat.ts" />
      </ui-panel>

      <ui-panel heading="How It Works">
        <p class="mb-3 text-sm">
          <code>type</code> is <code>"aisdk"</code>, <code>"tanstack"</code> or <code>"custom"</code>;
          <code>factory</code> returns a backend-native stream. CopilotKit adds
          <code>RUN_STARTED</code>/<code>RUN_FINISHED</code>: the probe below shows them around the
          custom factory's events, though the factory never yields them.
        </p>
        <ui-doc-sample caption="BuiltInAgentFactoryContext" [code]="factoryContext" />
      </ui-panel>

      <ui-callout title="Don't call .abort() on the controller you were handed" tone="warn">
        Pass <code>abortController</code> to backends that need one (TanStack AI); use
        <code>abortSignal</code> everywhere else. To cancel a run, call <code>abortRun()</code> on the
        agent.
      </ui-callout>

      <ui-panel heading="The runner">
        <p class="text-sm">
          The snippets pass <code>runner: new InMemoryAgentRunner()</code>. That is the default, and
          server.ts passes none, so the factory agents here run on it too. See
          <a routerLink="/agent-runner" class="underline">AgentRunner</a>.
        </p>
      </ui-panel>

      <ui-callout title="Using CopilotKit Intelligence? Replace runner with intelligence">
        Remove <code>runner</code>, pass <code>intelligence</code> and <code>identifyUser</code>; the
        factory does not change.
      </ui-callout>

      <ui-panel heading="An async factory">
        <ui-doc-sample caption="factory (fragment)" [code]="asyncFactory" />
        <ui-callout title="Incomplete: not runnable as published" tone="warn">
          It is a fragment: <code>...</code> stands for the rest of the options,
          <code>getApiKeyFromVault</code> is not defined, and
          <code>openai("gpt-6-luna", &#123; apiKey &#125;)</code> does not match the installed
          <code>&#64;ai-sdk/openai</code>, whose provider call takes only a model id:
          <code>error TS2554: Expected 1 arguments, but got 2.</code>
        </ui-callout>
      </ui-panel>

      <ui-panel heading="Examples · With Tools · Custom">
        <p class="mb-3 text-sm">Mounted as <code>backend-factory-custom-tools</code>, verbatim:</p>
        <ui-source path="runtime/backend/factory-custom-tools.ts" />
        <p class="mt-3 mb-2 text-sm font-semibold">Live run (POST /agent/backend-factory-custom-tools/run):</p>
        <app-endpoint-probe [probes]="customToolsProbe" />
      </ui-panel>

      <ui-panel heading="Examples · With Tools · AI SDK">
        <ui-doc-sample caption="src/copilotkit.ts" [code]="aiSdkTools" />
        <p class="mt-3 text-sm">
          Type-checks. Not mounted separately: it is the Quick Start agent plus
          <code>convertToolsToVercelAITools(input.tools)</code>, and no page in this section defines
          frontend tools for it to convert.
        </p>
      </ui-panel>

      <ui-panel heading="Examples · With Tools · TanStack AI">
        <ui-doc-sample caption="src/copilotkit.ts" [code]="tanstackTools" />
        <p class="mt-3 text-sm">Fails with the same missing <code>threadId</code> error as the Quick Start TanStack tab.</p>
      </ui-panel>

      <ui-panel heading="Examples · With Reasoning · AI SDK">
        <p class="mb-3 text-sm">Mounted as <code>backend-factory-reasoning</code>, verbatim. Type-checks (provider options are untyped JSON in the AI SDK).</p>
        <ui-source path="runtime/backend/factory-aisdk-reasoning.ts" />
      </ui-panel>

      <ui-callout title="Reasoning visibility">
        Some Anthropic models return no reasoning text by default, so the <code>REASONING_*</code>
        events arrive empty; see Anthropic's <code>display</code> setting.
      </ui-callout>

      <ui-panel heading="Examples · With Reasoning · TanStack AI">
        <ui-doc-sample caption="src/copilotkit.ts" [code]="tanstackReasoning" />
        <ui-callout title="Broken: does not compile" tone="warn">
          <p><code>modelOptions.thinking</code> is not an option of the installed <code>&#64;tanstack/ai-anthropic</code> adapter (TypeScript reports this first, ahead of the <code>threadId</code> check):</p>
          <pre class="mt-2 overflow-x-auto rounded bg-amber-100/70 p-2 text-xs">{{ tanstackThinkingError }}</pre>
        </ui-callout>
      </ui-panel>

      <ui-panel heading="Examples · With System Prompt, Context, and State">
        <ui-doc-sample caption="AI SDK" [code]="aiSdkSystem" />
        <p class="mt-3 text-sm">Type-checks; not mounted (same key and model as the Quick Start agent).</p>
        <ui-doc-sample caption="TanStack AI" [code]="tanstackSystem" />
        <p class="mt-3 text-sm">Fails with the missing <code>threadId</code> error.</p>
      </ui-panel>

      <ui-panel heading="Examples · With forwardedProps">
        <p class="mb-3 text-sm">
          Not mounted: the doc forwards the preferences with <code>properties</code> on the root
          <code>provideCopilotKit</code>, which would send them to every page's agent.
        </p>
        <ui-doc-sample caption="AI SDK" [code]="aiSdkForwarded" />
        <ui-doc-sample caption="TanStack AI" [code]="tanstackForwarded" />
        <ui-doc-sample caption="src/app/app.config.ts" [code]="forwardedProvider" />
        <p class="mt-3 text-sm">
          The AI SDK tab type-checks; its <code>model</code> ternary returns <code>openai("gpt-6-luna")</code>
          on both branches. The TanStack tab fails with the missing <code>threadId</code> error.
        </p>
      </ui-panel>

      <ui-callout title="forwardedProps are browser-controlled" tone="warn">
        Use them only for non-secret preferences, validated against backend limits. Never for
        credentials, tenant identity, authorization, or unrestricted model choice.
      </ui-callout>

      <ui-panel heading="Helper Utilities">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li><code>convertInputToTanStackAI(input)</code>: messages, systemPrompts and tools for TanStack's <code>chat()</code>.</li>
          <li><code>convertMessagesToVercelAISDKMessages(messages)</code>: used by both mounted AI SDK agents.</li>
          <li><code>convertToolsToVercelAITools(tools)</code>: frontend tools to an AI SDK ToolSet.</li>
          <li><code>convertToolDefinitionsToVercelAITools(tools)</code>: <code>defineTool()</code> definitions to a ToolSet.</li>
          <li><code>resolveModel(spec)</code>: model strings to AI SDK models.</li>
        </ul>
        <p class="mt-2 text-sm">All five are exported by the installed <code>&#64;copilotkit/runtime/v2</code>.</p>
      </ui-panel>

      <ui-panel heading="Key-dependent agents, probed">
        <app-endpoint-probe [probes]="keyProbes" />
      </ui-panel>
    </div>
  `,
})
export default class ModelRouterPage {
  protected readonly customToolsProbe: EndpointProbe[] = [
    {
      label: 'Run the custom factory',
      method: 'POST',
      url: `${RUNTIME_URL}/agent/backend-factory-custom-tools/run`,
      body: runAgentInput('weather?'),
      expect: 'RUN_STARTED, the TOOL_CALL_* events, TOOL_CALL_RESULT, the text, RUN_FINISHED: lifecycle added by CopilotKit.',
    },
  ];

  protected readonly keyProbes: EndpointProbe[] = [
    {
      label: 'backend-factory-aisdk',
      method: 'POST',
      url: `${RUNTIME_URL}/agent/backend-factory-aisdk/run`,
      body: runAgentInput('Say hi in three words.'),
      expect: 'A streamed reply from gpt-6-luna. Needs OPENAI_API_KEY in the runtime environment.',
    },
    {
      label: 'backend-factory-reasoning',
      method: 'POST',
      url: `${RUNTIME_URL}/agent/backend-factory-reasoning/run`,
      body: runAgentInput('What is 17 * 23?'),
      expect: 'REASONING_* events, then the answer. Needs ANTHROPIC_API_KEY in the runtime environment.',
    },
  ];

  protected readonly tanstackError = `error TS2345: Argument of type '{ adapter: OpenAITextAdapter<"gpt-6-luna", ...>;
  messages: TanStackChatMessage[]; systemPrompts: string[]; abortController: AbortController; }'
  is not assignable to parameter of type 'TextActivityOptionsWithContext<...>'.
  Property 'threadId' is missing in type '{ adapter: ...; messages: ...; systemPrompts: ...;
  abortController: ...; }' but required in type 'Omit<TextActivityOptions<...>'`;

  protected readonly tanstackThinkingError = `error TS2353: Object literal may only specify known properties, and 'thinking' does not
  exist in type 'AnthropicCacheControlOptions & AnthropicContainerOptions &
  AnthropicContextManagementOptions & ... 4 more ... & AnthropicSamplingOptions'.`;

  protected readonly aiSdkQuick = `import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
  BuiltInAgent,
  convertMessagesToVercelAISDKMessages,
} from "@copilotkit/runtime/v2";
import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

const agent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) =>
    streamText({
      model: openai("gpt-6-luna"),
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      abortSignal,
    }),
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});
export default handler;`;

  protected readonly tanstackQuick = `import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
  BuiltInAgent,
  convertInputToTanStackAI,
} from "@copilotkit/runtime/v2";
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts } = convertInputToTanStackAI(input);
    return chat({
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts,
      abortController,
    });
  },
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});
export default handler;`;

  protected readonly customQuick = `import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
  BuiltInAgent,
} from "@copilotkit/runtime/v2";
import { EventType, type BaseEvent } from "@ag-ui/client";

const agent = new BuiltInAgent({
  type: "custom",
  factory: async function* ({ input, abortSignal }) {
    const response = await fetch("https://your-llm-api.com/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: input.messages }),
      signal: abortSignal,
    });

    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    const messageId = crypto.randomUUID();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      yield {
        type: EventType.TEXT_MESSAGE_CHUNK,
        role: "assistant",
        messageId,
        delta: decoder.decode(value),
      } as BaseEvent;
    }
  },
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});
export default handler;`;

  protected readonly factoryContext = `interface BuiltInAgentFactoryContext {
  learnedSkills: BuiltInAgentLearnedSkills; // catalog and read-only AI SDK tools, empty when disabled
  input: RunAgentInput;        // messages, tools, state, context, threadId, runId, forwardedProps
  abortController: AbortController;  // for TanStack AI (requires AbortController)
  abortSignal: AbortSignal;          // preferred for AI SDK, fetch, and custom backends
}`;

  protected readonly asyncFactory = `factory: async ({ input, abortSignal }) => {
  const apiKey = await getApiKeyFromVault();
  return streamText({ model: openai("gpt-6-luna", { apiKey }), ... });
}`;

  protected readonly aiSdkTools = `import {
  BuiltInAgent,
  convertMessagesToVercelAISDKMessages,
  convertToolsToVercelAITools,
} from "@copilotkit/runtime/v2";
import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

const agent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) => {
    const tools = convertToolsToVercelAITools(input.tools);
    return streamText({
      model: openai("gpt-6-luna"),
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      tools,
      abortSignal,
    });
  },
});`;

  protected readonly tanstackTools = `import { BuiltInAgent, convertInputToTanStackAI } from "@copilotkit/runtime/v2";
import { chat, toolDefinition } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import { z } from "zod";

const getWeather = toolDefinition({
  name: "getWeather",
  description: "Get the weather for a city",
  inputSchema: z.object({ city: z.string() }),
}).server(async ({ city }) => ({ temp: 72, city }));

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts, tools } = convertInputToTanStackAI(input);
    return chat({
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts,
      tools: [...tools, getWeather],
      abortController,
    });
  },
});`;

  protected readonly tanstackReasoning = `import { BuiltInAgent, convertInputToTanStackAI } from "@copilotkit/runtime/v2";
import { chat } from "@tanstack/ai";
import { anthropicText } from "@tanstack/ai-anthropic";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts } = convertInputToTanStackAI(input);
    return chat({
      adapter: anthropicText("claude-sonnet-4-6"),
      messages,
      systemPrompts,
      modelOptions: {
        thinking: { type: "adaptive", display: "summarized" },
      },
      abortController,
    });
  },
});`;

  protected readonly aiSdkSystem = `import {
  BuiltInAgent,
  convertMessagesToVercelAISDKMessages,
} from "@copilotkit/runtime/v2";
import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

const agent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) => {
    const systemParts: string[] = ["You are a helpful assistant."];

    // Add context supplied by the frontend
    if (input.context?.length) {
      for (const ctx of input.context) {
        systemParts.push(\`\${ctx.description}:\\n\${ctx.value}\`);
      }
    }

    // Add shared application state
    if (input.state && Object.keys(input.state).length > 0) {
      systemParts.push(
        \`Application State:\\n\${JSON.stringify(input.state, null, 2)}\`,
      );
    }

    const messages = convertMessagesToVercelAISDKMessages(input.messages);
    messages.unshift({ role: "system", content: systemParts.join("\\n\\n") });

    return streamText({
      model: openai("gpt-6-luna"),
      messages,
      abortSignal,
    });
  },
});`;

  protected readonly tanstackSystem = `import { BuiltInAgent, convertInputToTanStackAI } from "@copilotkit/runtime/v2";
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    // convertInputToTanStackAI automatically extracts system/developer messages,
    // context, and state into the systemPrompts array
    const { messages, systemPrompts } = convertInputToTanStackAI(input);

    // Add your own system prompt at the beginning
    systemPrompts.unshift("You are a helpful assistant.");

    return chat({
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts,
      abortController,
    });
  },
});`;

  protected readonly aiSdkForwarded = `import {
  BuiltInAgent,
  convertMessagesToVercelAISDKMessages,
} from "@copilotkit/runtime/v2";
import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

const agent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) => {
    const props = (input.forwardedProps ?? {}) as Record<string, unknown>;

    const model = props.model === "openai/gpt-6-luna"
      ? openai("gpt-6-luna")
      : openai("gpt-6-luna");

    const temperature =
      typeof props.temperature === "number" &&
      props.temperature >= 0 && props.temperature <= 1
        ? props.temperature
        : 0.7;

    return streamText({
      model,
      temperature,
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      abortSignal,
    });
  },
});`;

  protected readonly tanstackForwarded = `import { BuiltInAgent, convertInputToTanStackAI } from "@copilotkit/runtime/v2";
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import { anthropicText } from "@tanstack/ai-anthropic";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const props = (input.forwardedProps ?? {}) as Record<string, unknown>;
    const { messages, systemPrompts } = convertInputToTanStackAI(input);

    const adapter =
      props.model === "anthropic/claude-sonnet-4-6"
        ? anthropicText("claude-sonnet-4-6")
        : openaiText("gpt-6-luna");

    const modelOptions: Record<string, unknown> = {};
    if (
      typeof props.temperature === "number" &&
      props.temperature >= 0 && props.temperature <= 1
    )
      modelOptions.temperature = props.temperature;

    return chat({
      adapter,
      messages,
      systemPrompts,
      modelOptions,
      abortController,
    });
  },
});`;

  protected readonly forwardedProvider = `provideCopilotKit({
  runtimeUrl: "/api/copilotkit",
  properties: {
    model: "anthropic/claude-sonnet-4-6",
    temperature: 0.3,
  },
})`;
}
