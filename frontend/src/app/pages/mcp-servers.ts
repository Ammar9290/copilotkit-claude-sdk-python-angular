import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import { DOC_SAMPLES } from '../features/mcp-servers/doc-samples';

/**
 * MCP Servers: https://docs.copilotkit.ai/angular/mcp-servers
 *
 * Panels follow the doc's headings in order. "Combining with server tools"
 * runs live as `builtin-mcp`. Its SSE server is the doc's placeholder host, so
 * the live run exercises the doc's "skip a server that cannot connect" claim.
 * The `mcpClients` snippets cannot run in this CommonJS runtime and are quoted.
 */
@Component({
  selector: 'app-mcp-servers-page',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample],
  template: `
    <app-route-header path="/mcp-servers" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Start the runtime with <code>OPENAI_API_KEY</code> set, open the demo, and send
          <em>Who is the current user?</em>
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the runtime log shows
          <code>[CopilotKit] MCP server https://search-mcp.example.com/sse failed to connect —
            skipping it for this run</code>, and the run still goes on: the agent calls
          <code>getUser</code> and answers <em>Jane, Admin</em>.
          <strong>Fail:</strong> the unreachable MCP server aborts the run, or
          <code>getUser</code> is missing. Without a key, the skip line still appears and the run
          then ends with <em>OpenAI API key is missing</em>, as expected.
        </p>
      </ui-try-it>

      <ui-panel heading="What are MCP Servers?">
        <p class="text-sm">
          MCP servers give the agent extra tools. The Built-in Agent connects to them over
          <strong>HTTP</strong> or <strong>SSE</strong>.
        </p>
      </ui-panel>

      <ui-panel heading="When should I use this?">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li>You want to use existing MCP-compatible tool servers.</li>
          <li>You want capabilities from third-party MCP providers.</li>
          <li>You want to share tools across agents or apps.</li>
        </ul>
      </ui-panel>

      <ui-panel heading="SSE transport">
        <ui-doc-sample [caption]="s.s0.caption" [code]="s.s0.code" [language]="s.s0.language" />
        <h3 class="mt-4 mb-2 text-sm font-semibold">Authentication headers</h3>
        <ui-doc-sample [caption]="s.s1.caption" [code]="s.s1.code" [language]="s.s1.language" />
        <p class="mt-3 text-sm">
          These snippets compile, but they point at <code>my-mcp-server.example.com</code>, which
          does not exist. The live agent below covers the SSE path.
        </p>
      </ui-panel>

      <ui-panel heading="HTTP transport">
        <ui-doc-sample [caption]="s.s2.caption" [code]="s.s2.code" [language]="s.s2.language" />
        <p class="mt-3 text-sm">
          HTTP also takes <code>options</code> for the underlying
          <code>StreamableHTTPClientTransport</code>.
        </p>
      </ui-panel>

      <ui-panel heading="Multiple servers">
        <ui-doc-sample [caption]="s.s3.caption" [code]="s.s3.code" [language]="s.s3.language" />
        <ui-callout class="mt-3 block" title="A failing server is skipped">
          The doc says a server that cannot connect is skipped for the run, the log shows
          <code>[CopilotKit] MCP server ... failed to connect</code>, and the run continues. Seen
          live with <code>builtin-mcp</code>:
          <code>failed to connect — skipping it for this run: SseError: SSE error: TypeError: fetch
            failed: getaddrinfo ENOTFOUND search-mcp.example.com</code>.
        </ui-callout>
        <h3 class="mt-4 mb-2 text-sm font-semibold">Tool name collisions</h3>
        <ui-doc-sample [caption]="s.s4.caption" [code]="s.s4.code" [language]="s.s4.language" />
        <ul class="mt-3 list-disc space-y-1 pl-5 text-sm">
          <li>Only colliding names get a prefix. Your own tools keep their names.</li>
          <li>
            A server without a <code>name</code> gets the prefix <code>mcp&lt;N&gt;</code>. Entries in
            <code>mcpClients</code> always do.
          </li>
          <li>
            Characters other than letters, digits, <code>_</code> and <code>-</code> become
            <code>_</code>. A taken prefixed name gets a number, such as
            <code>production_search_2</code>.
          </li>
          <li>
            A frontend tool renderer matches only the exposed name, for example
            <code>production_search</code>.
          </li>
        </ul>
      </ui-panel>

      <ui-panel heading="Combining with server tools">
        <p class="mb-3 text-sm">
          This snippet is verbatim and live as <code>builtin-mcp</code>. It is the only MCP snippet
          on the page with a tool that works locally.
        </p>
        <ui-source path="runtime/built-in-agent/mcp-servers.ts" note="live · agentId builtin-mcp" />
      </ui-panel>

      <ui-panel heading="User-managed MCP clients">
        <ui-doc-sample [caption]="s.s6.caption" [code]="s.s6.code" [language]="s.s6.language" />
        <ui-callout class="mt-3 block" title="Broken in this runtime" tone="warn">
          <p>
            <code>await createMCPClient(...)</code> is at the top level. The runtime is CommonJS
            (<code>tsx server.ts</code>), so tsx refuses to load the file:
            <code>ERROR: Top-level await is currently not supported with the "cjs" output
              format</code>
            (<code>ERR_REQUIRE_ASYNC_MODULE</code>). tsc reports it as
            <code>TS1309: The current file is a CommonJS module and cannot use 'await' at the top
              level</code>.
          </p>
          <p class="mt-2">
            With the installed <code>&#64;ai-sdk/mcp</code> 2.0.101, <code>mcpClients: [client]</code>
            also fails to type-check:
            <code>TS2322: Type 'MCPClient' is not assignable to type 'MCPClientProvider'</code>. The
            <code>tools()</code> types are from a newer AI SDK provider spec than <code>ai</code>
            6.0.333 (for example, <code>description</code> may be a function). The page gives no
            install line for <code>&#64;ai-sdk/mcp</code>.
          </p>
        </ui-callout>
        <p class="mt-3 text-sm">
          With <code>mcpClients</code>, the agent never creates or closes the clients. You own the
          lifecycle.
        </p>
        <h3 class="mt-4 mb-2 text-sm font-semibold">Tool caching</h3>
        <ui-doc-sample [caption]="s.s7.caption" [code]="s.s7.code" [language]="s.s7.language" />
        <p class="mt-3 text-sm">
          Same top-level <code>await</code>. <code>transport</code> comes from the previous snippet,
          and passing <code>provider</code> gets the same TS2322 mismatch.
        </p>
        <h3 class="mt-4 mb-2 text-sm font-semibold">Dynamic authentication</h3>
        <ui-doc-sample [caption]="s.s8.caption" [code]="s.s8.code" [language]="s.s8.language" />
        <p class="mt-3 text-sm">
          Incomplete: <code>isTokenExpired</code>, <code>currentClient</code>,
          <code>makeTransport</code> and <code>getFreshToken</code> are never defined (TS2304 /
          TS2552).
        </p>
        <h3 class="mt-4 mb-2 text-sm font-semibold">Combining with mcpServers</h3>
        <ui-doc-sample [caption]="s.s9.caption" [code]="s.s9.code" [language]="s.s9.language" />
        <p class="mt-3 text-sm">
          Incomplete: <code>persistentClient</code> is never defined
          (<code>TS2304: Cannot find name 'persistentClient'</code>).
        </p>
      </ui-panel>

      <ui-panel heading="Transport reference">
        <table class="w-full text-left text-sm">
          <thead>
            <tr class="border-b border-slate-200">
              <th class="py-1 pr-3">Property</th>
              <th class="py-1 pr-3">SSE</th>
              <th class="py-1 pr-3">HTTP</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-slate-100">
              <td class="py-1 pr-3"><code>type</code></td>
              <td class="py-1 pr-3"><code>"sse"</code></td>
              <td class="py-1 pr-3"><code>"http"</code></td>
            </tr>
            <tr class="border-b border-slate-100">
              <td class="py-1 pr-3"><code>url</code></td>
              <td class="py-1 pr-3">string</td>
              <td class="py-1 pr-3">string</td>
            </tr>
            <tr class="border-b border-slate-100">
              <td class="py-1 pr-3"><code>headers</code></td>
              <td class="py-1 pr-3"><code>Record&lt;string, string&gt;</code></td>
              <td class="py-1 pr-3">not supported</td>
            </tr>
            <tr>
              <td class="py-1 pr-3"><code>options</code></td>
              <td class="py-1 pr-3">not supported</td>
              <td class="py-1 pr-3"><code>StreamableHTTPClientTransportOptions</code></td>
            </tr>
          </tbody>
        </table>
        <p class="mt-3 text-sm">
          The installed <code>MCPClientConfigSSE</code> / <code>MCPClientConfigHTTP</code> types
          match this table.
        </p>
      </ui-panel>

      <ui-panel heading="How this harness mounts it">
        <ui-source path="src/app/features/mcp-servers/mcp-servers-chat.ts" />
      </ui-panel>
    </div>
  `,
})
export default class Page {
  protected readonly s = DOC_SAMPLES;
}
