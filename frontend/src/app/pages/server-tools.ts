import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { DOC_SAMPLES } from '../features/server-tools/doc-samples';

/**
 * Server Tools: https://docs.copilotkit.ai/angular/server-tools
 *
 * Panels follow the doc's headings in order. "Defining a tool" runs live as the
 * `builtin-server-tools` runtime agent; the later snippets call helpers the doc
 * never defines, so they are quoted, not mounted.
 */
@Component({
  selector: 'app-server-tools-page',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample],
  template: `
    <app-route-header path="/server-tools" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Start the runtime with <code>OPENAI_API_KEY</code> in its shell environment, open the demo,
          and send <em>What is the weather in Paris?</em>
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> a <code>getWeather</code> tool call appears with
          <code>location: "Paris"</code>, and the reply says it is 72 degrees and sunny, as the doc
          promises.
          <strong>Fail:</strong> no tool call, or a reply that ignores the tool result. An error
          reading <em>OpenAI API key is missing</em> means the key is not in the runtime's
          environment, which is the expected result without a key.
        </p>
      </ui-try-it>

      <ui-panel heading="What are Server Tools?">
        <p class="text-sm">
          Functions that run in the backend and that the Built-in Agent can call. You define them
          with <code>defineTool()</code> and give them Zod schemas, so their parameters are
          type-safe. Here, the Built-in Agent is the TypeScript <code>BuiltInAgent</code> inside
          the Node runtime (<code>server.ts</code>), not the Claude Agent SDK Python agent.
        </p>
      </ui-panel>

      <ui-panel heading="When should I use this?">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li>The agent needs databases, APIs, or other backend services.</li>
          <li>You want type-safe, validated tool parameters.</li>
          <li>The tool needs server-side secrets or resources.</li>
        </ul>
      </ui-panel>

      <ui-callout title="The tool runs on the server; the UI still runs in the browser" tone="warn">
        <code>execute</code> runs on the server and cannot touch the DOM or component state. For a
        browser-side action use <code>registerFrontendTool</code>. To give a server tool UI, add a
        render-only <code>registerRenderToolCall</code> under the same name. The doc gives no
        snippet for that, so this route doesn't mount one.
      </ui-callout>

      <ui-panel heading="Defining a tool">
        <p class="mb-3 text-sm">
          This is the doc's <code>src/copilotkit.ts</code>, verbatim. The only addition is an
          <code>export</code> so the runtime can register it.
        </p>
        <ui-source
          path="runtime/built-in-agent/server-tools.ts"
          note="live · agentId builtin-server-tools"
        />
      </ui-panel>

      <ui-callout title="parameters takes a schema validator, not JSON Schema" tone="warn">
        <code>parameters</code> has to be a Standard Schema v1 validator, such as Zod, Valibot or
        ArkType. A plain JSON Schema object throws while the schema is converted, and
        <code>execute</code> loses its inferred argument type.
      </ui-callout>

      <ui-panel heading="Tool response">
        <p class="text-sm">
          A tool can return any JSON-serializable value, and the agent uses it to continue the
          conversation. The live tool returns
          <code>&#123; temperature: 72, condition: "sunny", location &#125;</code>.
        </p>
      </ui-panel>

      <ui-panel heading="Multiple tools">
        <ui-doc-sample [caption]="s.s1.caption" [code]="s.s1.code" [language]="s.s1.language" />
        <ui-callout class="mt-3 block" title="Incomplete as published" tone="warn">
          <code>search</code> and <code>db</code> are never defined or imported. Type-checked against
          the installed packages: <code>TS2304: Cannot find name 'search'</code> and
          <code>TS2304: Cannot find name 'db'</code>. Not mounted.
        </ui-callout>
      </ui-panel>

      <ui-callout title="Two names to avoid" tone="warn">
        <code>AGUISendStateSnapshot</code> and <code>AGUISendStateDelta</code> are injected for you.
        A tool you define with either name is replaced, so its <code>execute</code> never runs. A
        server tool also wins a name collision with a frontend tool, so give the two sides distinct
        names.
      </ui-callout>

      <ui-panel heading="Complex Zod schemas">
        <ui-doc-sample [caption]="s.s2.caption" [code]="s.s2.code" [language]="s.s2.language" />
        <ui-callout class="mt-3 block" title="Incomplete as published" tone="warn">
          <code>searchFlights</code> is never defined:
          <code>TS2304: Cannot find name 'searchFlights'</code>. Not mounted.
        </ui-callout>
      </ui-panel>

      <ui-panel heading="Error handling">
        <ui-doc-sample [caption]="s.s3.caption" [code]="s.s3.code" [language]="s.s3.language" />
        <ui-callout class="mt-3 block" title="Incomplete as published" tone="warn">
          <code>db</code> is never defined: <code>TS2304: Cannot find name 'db'</code>. Not mounted.
        </ui-callout>
      </ui-panel>

      <ui-callout title="Return plain data" tone="warn">
        The return value is serialized before the model sees it. A class instance, a circular
        reference, or anything else <code>JSON.stringify</code> refuses is replaced by a placeholder
        string that names the tool.
      </ui-callout>

      <ui-panel heading="Multi-step tool calling">
        <p class="mb-3 text-sm">
          The default is a single step. <code>maxSteps</code> lets the agent chain tool calls. The
          live agent uses the <code>maxSteps: 2</code> from "Defining a tool".
        </p>
        <ui-doc-sample [caption]="s.s4.caption" [code]="s.s4.code" [language]="s.s4.language" />
        <ui-callout class="mt-3 block" title="Not mounted" tone="warn">
          This snippet uses <code>searchDocs</code>, <code>createTicket</code> and
          <code>getUser</code> from the incomplete snippets above, so it can't run either.
        </ui-callout>
      </ui-panel>

      <ui-callout>
        Advanced Configuration covers more options, such as <code>toolChoice</code>,
        <code>temperature</code> and <code>providerOptions</code>.
      </ui-callout>

      <ui-callout title="A factory ignores the tools array" tone="warn">
        A Built-in Agent built from a <code>factory</code> does not read <code>tools</code>. The
        factory has to convert the tools itself, for example with
        <code>convertToolDefinitionsToVercelAITools</code>, and pass them to its model call.
      </ui-callout>

      <ui-panel heading="How this harness mounts it">
        <p class="mb-3 text-sm">
          The runtime registers the agent as <code>builtin-server-tools</code>. The demo is a plain
          <code>&lt;copilot-chat&gt;</code> bound to that ID. The doc has no frontend snippet, so the
          mount is glue.
        </p>
        <ui-source path="runtime/agents/built-in-agent.ts" />
        <div class="mt-3"></div>
        <ui-source path="src/app/features/server-tools/server-tools-chat.ts" />
      </ui-panel>
    </div>
  `,
})
export default class Page {
  protected readonly s = DOC_SAMPLES;
}
