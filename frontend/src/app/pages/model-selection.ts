import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { DOC_SAMPLES } from '../features/model-selection/doc-samples';

/**
 * Model Selection: https://docs.copilotkit.ai/angular/model-selection
 *
 * Panels follow the doc's headings in order. The four "Supported Models"
 * snippets and the OpenRouter snippet each run live as their own runtime agent.
 * The snippets built on placeholder model IDs (my-fine-tuned-model,
 * my-deployment, provider-model-id) are quoted, not mounted.
 */
@Component({
  selector: 'app-model-selection-page',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample],
  template: `
    <app-route-header path="/model-selection" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo, pick each agent, and send <em>Which model are you?</em> Set the matching
          key in the runtime's shell first: <code>OPENAI_API_KEY</code>,
          <code>ANTHROPIC_API_KEY</code>, <code>GOOGLE_API_KEY</code>,
          <code>MINIMAX_API_KEY</code> or <code>OPENROUTER_API_KEY</code>.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> with a key, the selected provider streams a reply. Without one,
          the run fails with that provider's missing-key error: <em>OpenAI API key is missing</em>
          or <em>Anthropic API key is missing</em>. This shows the model string resolved to the
          provider the doc's "How it works" table names.
          <strong>Fail:</strong> two agents reach the same provider when they shouldn't, or the
          runtime rejects the model string (<em>Invalid model string</em> /
          <em>Unknown provider</em>).
        </p>
        <p class="mt-2 text-xs">
          These are the AI SDK's own messages, so some are misleading. Google's names
          <code>GOOGLE_GENERATIVE_AI_API_KEY</code>, but the runtime reads
          <code>GOOGLE_API_KEY</code> first, as the doc says. MiniMax and OpenRouter use an
          OpenAI-compatible client, so theirs say <em>OpenAI API key is missing</em> even though
          they need <code>MINIMAX_API_KEY</code> / <code>OPENROUTER_API_KEY</code>.
        </p>
      </ui-try-it>

      <ui-panel heading="Supported Models">
        <p class="mb-3 text-sm">
          The format is <code>"provider:model"</code>, and <code>"provider/model"</code> works too.
          The doc's snippets have no import line, so each live file adds the
          <code>BuiltInAgent</code> import and an <code>export</code>.
        </p>
        <h3 class="mb-2 text-sm font-semibold">OpenAI</h3>
        <ui-source path="runtime/built-in-agent/model-selection/openai.ts" note="live · builtin-model" />
        <h3 class="mt-4 mb-2 text-sm font-semibold">Anthropic</h3>
        <ui-source
          path="runtime/built-in-agent/model-selection/anthropic.ts"
          note="live · builtin-model-anthropic"
        />
        <h3 class="mt-4 mb-2 text-sm font-semibold">Google</h3>
        <ui-source
          path="runtime/built-in-agent/model-selection/google.ts"
          note="live · builtin-model-google"
        />
        <p class="mt-2 text-sm">
          The doc says <code>gemini-3.5-flash-lite</code> is cheaper and faster, and that a new
          Google key gets a 404 on the Gemini 2.5 models.
        </p>
        <h3 class="mt-4 mb-2 text-sm font-semibold">MiniMax</h3>
        <ui-source
          path="runtime/built-in-agent/model-selection/minimax.ts"
          note="live · builtin-model-minimax"
        />
      </ui-panel>

      <ui-panel heading="Environment Variables">
        <ui-doc-sample [caption]="s.s4.caption" [code]="s.s4.code" [language]="s.s4.language" />
        <ui-callout class="mt-3 block" title="No .env for the runtime">
          <code>server.ts</code> does not load a <code>.env</code>, so export these keys in the
          shell that starts the runtime. <code>backend/.env</code> is read only by the Python agent.
        </ui-callout>
        <h3 class="mt-4 mb-2 text-sm font-semibold">OpenAI-compatible endpoints</h3>
        <ui-doc-sample [caption]="s.s5.caption" [code]="s.s5.code" [language]="s.s5.language" />
        <p class="mt-3 text-sm">
          OpenAI and Azure hosts use the Responses API, and other hosts use Chat Completions. Set
          <code>COPILOTKIT_OPENAI_API</code> to <code>responses</code> or <code>chat</code> to
          choose yourself:
        </p>
        <ui-doc-sample [caption]="s.s6.caption" [code]="s.s6.code" [language]="s.s6.language" />
        <p class="mt-3 text-sm">Or pass the key in the config:</p>
        <ui-doc-sample [caption]="s.s7.caption" [code]="s.s7.code" [language]="s.s7.language" />
        <p class="mt-2 text-xs">
          Not mounted, because it is the OpenAI agent above plus <code>MY_OPENAI_KEY</code>. It
          type-checks against the installed packages.
        </p>
      </ui-panel>

      <ui-panel heading="Custom Models (AI SDK)">
        <ui-doc-sample [caption]="s.s8.caption" [code]="s.s8.code" [language]="s.s8.language" />
        <ui-callout class="mt-3 block" title="Install the ai-v6 version of each &#64;ai-sdk provider" tone="warn">
          The Built-in Agent runs on <code>ai&#64;6</code>, which needs the 3.x line of each
          <code>&#64;ai-sdk/*</code> provider. Installed here: <code>&#64;ai-sdk/openai</code> 3.0.144
          and <code>&#64;ai-sdk/azure</code> 3.0.155, which is the right line.
        </ui-callout>
        <div class="mt-3"></div>
        <ui-doc-sample [caption]="s.s9.caption" [code]="s.s9.code" [language]="s.s9.language" />
        <div class="mt-3"></div>
        <ui-doc-sample [caption]="s.s10.caption" [code]="s.s10.code" [language]="s.s10.language" />
        <p class="mt-3 text-sm">
          Both type-check. They are not mounted because <code>"my-fine-tuned-model"</code>,
          <code>"my-resource"</code> and <code>"my-deployment"</code> are placeholders, so every run
          would fail.
        </p>
        <h3 class="mt-4 mb-2 text-sm font-semibold">
          OpenAI-compatible providers: use provider.chat(model)
        </h3>
        <ui-doc-sample [caption]="s.s11.caption" [code]="s.s11.code" [language]="s.s11.language" />
        <p class="mt-3 text-sm">
          A bare <code>provider(model)</code> goes to the Responses API, which many compatible hosts
          don't serve. <code>.chat()</code> uses Chat Completions. Not mounted, because
          <code>api.example-provider.com</code> is a placeholder. The OpenRouter agent below uses
          the same <code>.chat()</code> pattern.
        </p>
      </ui-panel>

      <ui-panel heading="OpenRouter, proxies, and bring-your-own LLM">
        <ui-source
          path="runtime/built-in-agent/model-selection/openrouter.ts"
          note="live · builtin-model-openrouter"
        />
        <ui-callout class="mt-3 block" title="The model is set on the agent" tone="warn">
          <p>
            CopilotKit has no hosted endpoint for switching models per request. The model is a
            <code>"provider:model"</code> string or a <code>LanguageModel</code> on the agent:
          </p>
          <div class="mt-2"></div>
          <ui-doc-sample [caption]="s.s13.caption" [code]="s.s13.code" [language]="s.s13.language" />
          <p class="mt-2">
            To let each request choose, add <code>overridableProperties: ["model"]</code> (see
            Advanced Configuration). The browser then picks any provider and model, on your
            server's keys.
          </p>
        </ui-callout>
      </ui-panel>

      <ui-panel heading="How it works">
        <p class="text-sm">
          The runtime turns model strings into AI SDK provider instances:
          <code>"anthropic:claude-sonnet-4-6"</code> →
          <code>anthropic("claude-sonnet-4-6")</code> and <code>"google:gemini-3.8-flash"</code> →
          <code>google("gemini-3.8-flash")</code>. The installed <code>resolveModel</code> does this
          when each run starts, not at construction. That is why every agent here boots without a
          key.
        </p>
        <ui-callout class="mt-3 block" title="The doc's table row is malformed">
          The first row of the published table reads
          <code>| GPT-6 Luna | openai:gpt-6-luna |</code>. It has only two cells, so the
          provider and resolved-call columns are empty for OpenAI.
        </ui-callout>
      </ui-panel>

      <ui-callout title="Need a different AI SDK or full control?">
        The doc points to Custom Agent for TanStack AI or a custom LLM backend.
      </ui-callout>

      <ui-panel heading="How this harness mounts it">
        <p class="mb-3 text-sm">
          The doc has no frontend snippet. The demo is glue: a picker that switches the agent ID of
          a prebuilt <code>&lt;copilot-chat&gt;</code>.
        </p>
        <ui-source path="src/app/features/model-selection/agent-picker-chat.ts" />
        <div class="mt-3"></div>
        <ui-source path="src/app/features/model-selection/model-selection-chat.ts" />
      </ui-panel>
    </div>
  `,
})
export default class Page {
  protected readonly s = DOC_SAMPLES;
}
