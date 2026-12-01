import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { DOC_SAMPLES } from '../features/sub-agents/doc-samples';

/**
 * Sub-Agents: https://docs.copilotkit.ai/angular/claude-sdk-python/multi-agent/subagents
 *
 * Panels follow the doc's headings in order. The Python listing is in
 * backend/agents/subagents_agent.py, verbatim, mounted at POST /subagents.
 * The doc never shows the run loop (`run_subagents_agent`) or the Angular
 * helpers its delegation-log fragment calls, so this route is broken as
 * published.
 */
@Component({
  selector: 'app-sub-agents-page',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample],
  template: `
    <app-route-header path="/sub-agents" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo and send <em>Write a short paragraph about ocean tides.</em>
        </p>
        <p class="mt-2">
          <strong>Pass (per the doc):</strong> the supervisor delegates research → writing →
          critique, a live delegation log grows one entry at a time with a "running" state, and a
          short summary follows.
          <strong>Fail:</strong> what you'll see with the doc as published. The run ends at once
          with <code>name 'run_subagents_agent' is not defined</code>, because the doc names the
          run loop but never shows it. No log is mounted either, because the doc's Angular
          fragment calls helpers it never defines.
        </p>
      </ui-try-it>

      <ui-panel heading="What is this?">
        <p class="text-sm">
          A <strong>supervisor</strong> LLM exposes each specialized <strong>sub-agent</strong> as a
          tool, decides what to delegate, and reads each result on its next step. Each "tool" is a
          whole agent with its own system prompt, and often its own tools and model.
        </p>
      </ui-panel>

      <ui-panel heading="When should I use this?">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li><strong>Research → Write → Critique</strong> pipelines. This is the doc's example.</li>
          <li><strong>Router + specialists</strong>.</li>
          <li><strong>Divide-and-conquer</strong> over parallel or sequential sub-problems.</li>
        </ul>
      </ui-panel>

      <ui-panel heading="Setting up sub-agents">
        <p class="mb-3 text-sm">
          Step "Represent subagents as delegation tools" shows the supervisor tool schemas. The
          page prints this block three times, and the backend file contains it once:
        </p>
        <ui-doc-sample [caption]="s.s0.caption" [code]="s.s0.code" [language]="s.s0.language" />
        <p class="mt-3 mb-3 text-sm">
          The full <code>src/agents/subagents_agent.py</code> listing (one system prompt per role,
          the supervisor prompt, and <code>_invoke_sub_agent</code>) is the "doc code" part of the
          backend file below.
        </p>
        <ui-source path="../backend/agents/subagents_agent.py" note="POST /subagents · agentId subagents" />
        <ui-callout class="mt-3 block" title="Incomplete as published" tone="warn">
          <ul class="list-disc space-y-1 pl-5">
            <li>
              No imports are shown. <code>SUPERVISOR_TOOLS: list[dict[str, Any]]</code> is
              evaluated at import, so without <code>from typing import Any</code> the module raises
              <code>NameError</code> and the backend won't boot. <code>Any</code>, <code>os</code>
              and <code>anthropic</code> are added as marked glue.
            </li>
            <li>
              <code>normalize_claude_model</code> and <code>DEFAULT_ANTHROPIC_MODEL</code> are never
              defined. Calling <code>_invoke_sub_agent</code> raises
              <code>NameError: name 'normalize_claude_model' is not defined</code>.
            </li>
            <li>
              The run loop is missing. The listing says "the run loop in
              <code>run_subagents_agent</code> (see the subagents-delegation-flow region)", but that
              region is not on the page. The glue endpoint calls that name, and every POST to
              <code>/subagents</code> returns
              <code>RUN_ERROR: name 'run_subagents_agent' is not defined</code>.
            </li>
          </ul>
        </ui-callout>
        <p class="mt-3 text-sm">
          Keep sub-agent prompts narrow. If a sub-agent needs the whole user context, the boundary
          is wrong.
        </p>
      </ui-panel>

      <ui-panel heading="Exposing sub-agents as tools">
        <p class="text-sm">
          Each delegation tool runs its sub-agent on <code>task</code>, records the delegation in a
          <code>delegations</code> slot of shared agent state, and returns the sub-agent's final
          message as the tool result. The doc says that "in the Built-in Agent example" the loop,
          not the tool, writes the entry as a <code>STATE_DELTA</code> on <code>/delegations</code>.
          This is a Claude Agent SDK Python page, and that loop is the part that is missing.
        </p>
        <div class="mt-3"></div>
        <ui-doc-sample [caption]="s.s2.caption" [code]="s.s2.code" [language]="s.s2.language" />
        <p class="mt-3 text-sm">
          This is the same schema block again. The doc also says to leave out any header-forwarding
          helper (<code>forwardingFetch</code>, <code>HeaderForwardingMiddleware</code>), and none
          appears in these excerpts.
        </p>
        <ui-callout class="mt-3 block" tone="warn">
          Give every delegation a stable <code>id</code> and merge by it. The client sends its
          state back on every run, so an append-only reducer doubles the log when a thread
          continues. The callout mentions "the LangGraph excerpt above", but there is no LangGraph
          excerpt on this page.
        </ui-callout>
      </ui-panel>

      <ui-panel heading="Rendering a live delegation log">
        <p class="mb-3 text-sm">
          The doc reads agent state with <code>injectAgentStore</code>, derives
          <code>delegations</code> with <code>computed</code>, and registers one
          <code>registerRenderToolCall</code> per sub-agent tool. Its snippet is a class-body
          fragment from the Angular Showcase:
        </p>
        <ui-doc-sample [caption]="s.s3.caption" [code]="s.s3.code" [language]="s.s3.language" />
        <ui-callout class="mt-3 block" title="Broken as published" tone="warn">
          Inside a class with the real imports from <code>&#64;copilotkit/angular</code> 0.6.0
          (<code>injectAgentStore</code> and <code>registerRenderToolCall</code> both exist), it
          fails to type-check with:
          <code>TS2304: Cannot find name 'readDelegations'</code>,
          <code>TS2304: Cannot find name 'SubAgentName'</code>,
          <code>TS2304: Cannot find name 'subAgentRendererConfig'</code>, and
          <code>TS2339</code> for <code>this.agentId</code> and <code>this.feature</code>. None is
          defined in the doc or exported by the package, so the log is not mounted.
        </ui-callout>
        <p class="mt-3 text-sm">
          For token-by-token output in each entry, the doc points to State streaming.
        </p>
      </ui-panel>

      <ui-panel heading="How this harness mounts it">
        <p class="mb-3 text-sm">
          The runtime registers <code>subagents</code> as
          <code>new HttpAgent(&#123; url: 'http://localhost:8000/subagents' &#125;)</code> in
          <code>runtime/agents/built-in-agent.ts</code>. The demo is a plain
          <code>&lt;copilot-chat&gt;</code> on that agent (glue), so the backend's behaviour as
          published can be seen.
        </p>
        <ui-source path="src/app/features/sub-agents/sub-agents-chat.ts" />
      </ui-panel>
    </div>
  `,
})
export default class Page {
  protected readonly s = DOC_SAMPLES;
}
