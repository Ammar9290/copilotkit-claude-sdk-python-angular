import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { DOC_SAMPLES } from '../features/advanced-configuration/doc-samples';

/**
 * Advanced Configuration: https://docs.copilotkit.ai/angular/advanced-configuration
 *
 * Panels follow the doc's headings in order. Every complete server snippet runs
 * live as its own `builtin-advanced-*` runtime agent. "Multi-step tool calling"
 * uses tools the doc never defines, and the factory-mode fragment is not a
 * whole program, so both are quoted.
 */
@Component({
  selector: 'app-advanced-configuration-page',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample],
  template: `
    <app-route-header path="/advanced-configuration" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. Most agents need <code>OPENAI_API_KEY</code> in the runtime's shell, and
          "Anthropic adaptive thinking" needs <code>ANTHROPIC_API_KEY</code>.
        </p>
        <ul class="mt-2 list-disc space-y-1 pl-5">
          <li>
            <strong>System prompt.</strong> Ask <em>Who do you work for?</em>
            <strong>Pass:</strong> a short answer that names Acme Corp support.
            <strong>Fail:</strong> a generic assistant reply.
          </li>
          <li>
            <strong>Overridable properties.</strong> Tick <em>send properties</em> and send any
            message. <strong>Pass:</strong> the run goes to Anthropic, not OpenAI. Without keys the
            error changes from <em>OpenAI API key is missing</em> to <em>Anthropic API key is
              missing</em>. Do the same on <em>System prompt</em>, which is not overridable: the
            error stays OpenAI. <strong>Fail:</strong> the override is ignored on the overridable
            agent, or applied on the other one. Both were checked by posting
            <code>forwardedProps</code> straight to the runtime and passed.
          </li>
          <li>
            <strong>Generation / provider options / forwarding / urlDownload.</strong>
            <strong>Pass:</strong> each agent answers a plain message.
            <strong>Fail:</strong> the provider rejects an option, for example
            <code>temperature</code> on a reasoning model. Report the exact error.
          </li>
        </ul>
      </ui-try-it>

      <ui-panel heading="Multi-step tool calling">
        <ui-doc-sample [caption]="s.s0.caption" [code]="s.s0.code" [language]="s.s0.language" />
        <ui-callout class="mt-3 block" title="Incomplete as published" tone="warn">
          <code>searchDocs</code> and <code>createTicket</code> are not defined on this page:
          <code>TS2304: Cannot find name 'searchDocs'</code> /
          <code>'createTicket'</code>. On Server Tools they depend on undefined <code>search</code>
          and <code>db</code>. Not mounted. Server Tools runs a live <code>maxSteps: 2</code> agent.
        </ui-callout>
      </ui-panel>

      <ui-panel heading="Tool choice">
        <ui-source
          path="runtime/built-in-agent/advanced-configuration/tool-choice.ts"
          note="live · builtin-advanced-tool-choice"
        />
      </ui-panel>

      <ui-panel heading="System prompt">
        <ui-source
          path="runtime/built-in-agent/advanced-configuration/system-prompt.ts"
          note="live · builtin-advanced-prompt"
        />
      </ui-panel>

      <ui-panel heading="Generation parameters">
        <ui-source
          path="runtime/built-in-agent/advanced-configuration/generation.ts"
          note="live · builtin-advanced-generation"
        />
        <ui-callout class="mt-3 block">
          Not every provider supports every parameter. <code>topK</code> works on Google but not
          OpenAI, and the doc says unsupported parameters are ignored.
        </ui-callout>
      </ui-panel>

      <ui-panel heading="Provider-specific options">
        <ui-source
          path="runtime/built-in-agent/advanced-configuration/openai-reasoning.ts"
          note="live · builtin-advanced-openai-reasoning"
        />
        <div class="mt-3"></div>
        <ui-source
          path="runtime/built-in-agent/advanced-configuration/anthropic-thinking.ts"
          note="live · builtin-advanced-anthropic-thinking"
        />
      </ui-panel>

      <ui-panel heading="Overridable properties">
        <ui-source
          path="runtime/built-in-agent/advanced-configuration/overridable.ts"
          note="live · builtin-advanced-overridable"
        />
        <p class="mt-3 text-sm">
          The frontend sends overrides in the provider's <code>properties</code>, and they reach
          the agent as <code>forwardedProps</code>. The doc's frontend half is React:
        </p>
        <ui-doc-sample caption="React (not this repo's framework)" [code]="s.s7.code" />
        <p class="mt-3 text-sm">
          The doc gives no Angular form. The demo's checkbox is glue: it calls
          <code>CopilotKit.updateRuntime(&#123; properties &#125;)</code> on the root provider with
          the doc's value and clears it on untick and on destroy.
        </p>
        <ui-callout class="mt-3 block" tone="warn">
          The browser picks these values. With <code>model</code> overridable, any client can run
          any provider and model on your server's keys. With <code>prompt</code> overridable, any
          client can replace the system prompt. To restrict the choice, check the value in a
          factory.
        </ui-callout>
        <p class="mt-3 text-sm">
          Overridable: <code>model</code>, <code>toolChoice</code>, <code>maxOutputTokens</code>,
          <code>temperature</code>, <code>topP</code>, <code>topK</code>,
          <code>presencePenalty</code>, <code>frequencyPenalty</code>, <code>stopSequences</code>,
          <code>seed</code>, <code>maxRetries</code>, <code>prompt</code>,
          <code>providerOptions</code>. This matches the installed
          <code>OverridableProperty</code> type.
        </p>
      </ui-panel>

      <ui-panel heading="Message forwarding">
        <ui-source
          path="runtime/built-in-agent/advanced-configuration/forwarding.ts"
          note="live · builtin-advanced-forwarding"
        />
      </ui-panel>

      <ui-panel heading="URL attachments">
        <ui-source
          path="runtime/built-in-agent/advanced-configuration/url-download.ts"
          note="live · builtin-advanced-url-download"
        />
        <ul class="mt-3 list-disc space-y-1 pl-5 text-sm">
          <li>
            By default the server downloads only from public addresses. Limits: 20 MiB and 30 s
            per download, 20 URLs and 50 MiB per model call.
          </li>
          <li>
            <code>allowedHosts</code>: <code>*.example-uploads.com</code> matches subdomains only.
            An entry with a scheme, port or path is rejected when the agent is created.
          </li>
          <li>
            <code>"disabled"</code> never downloads. A function replaces the downloader.
          </li>
        </ul>
        <ui-callout class="mt-3 block" title="Construction-time validation">
          Invalid options throw when the agent is created. This agent's options are valid, and the
          runtime boots with it registered.
        </ui-callout>
        <p class="mt-3 text-sm">In AI SDK factory mode, pass the same downloader yourself:</p>
        <ui-doc-sample [caption]="s.s10.caption" [code]="s.s10.code" [language]="s.s10.language" />
        <p class="mt-2 text-xs">
          A fragment (<code>factory: (ctx) =&gt; ...</code> with <code>// ...</code> and no
          <code>streamText</code> import), so it is not mounted.
        </p>
      </ui-panel>

      <ui-panel heading="Full configuration reference">
        <p class="text-sm">
          The doc's table matches <code>BuiltInAgentClassicConfig</code> in the installed
          <code>&#64;copilotkit/runtime</code> 1.89.0: <code>model</code>, <code>apiKey</code>,
          <code>maxSteps</code> (default 1, or 10 with learned skills), <code>toolChoice</code>,
          the generation parameters, <code>prompt</code>, <code>tools</code>,
          <code>mcpServers</code>, <code>mcpClients</code>, <code>overridableProperties</code>,
          <code>providerOptions</code>, <code>forwardSystemMessages</code>,
          <code>forwardDeveloperMessages</code>, <code>urlDownload</code>,
          <code>capabilities</code>, <code>learnedSkills</code>.
        </p>
      </ui-panel>

      <ui-callout title="Need even more control?">
        For TanStack AI, a custom LLM backend, or async initialization, the doc points to Custom
        Agent.
      </ui-callout>

      <ui-panel heading="How this harness mounts it">
        <ui-source path="src/app/features/advanced-configuration/advanced-configuration-chat.ts" />
      </ui-panel>
    </div>
  `,
})
export default class Page {
  protected readonly s = DOC_SAMPLES;
}
