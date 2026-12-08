# Findings: CopilotKit docs, Claude Agent SDK (Python) + Angular

Open doc defects for https://docs.copilotkit.ai/angular/claude-sdk-python (Angular pages), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.91.0 (`@copilotkit/core` 1.91.0), `@ag-ui/client` 1.0.5 (pinned by the package.json overrides), `@angular/core` 22.3.2 · Python `ag-ui-claude-sdk` 0.1.5, `claude-agent-sdk` 0.2.152, model `claude-sonnet-4-6` (Built-in Agent snippets: `openai:gpt-6-luna`) · Node 24.19.0, npm 11, Python 3.13.15 (uv) · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/` (2026-11-19). CI installs npm `latest` CopilotKit / AG-UI each run.

## Dev blockers (seen with `ng serve` and normal use of the page)

### [Sub-Agents](https://docs.copilotkit.ai/angular/claude-sdk-python/multi-agent/subagents)
**#1 The backend snippet calls helpers the page never shows, so every run errors.**
- **Doc:** the sub-agents endpoint calls `run_subagents_agent`, `normalize_claude_model` and `DEFAULT_ANTHROPIC_MODEL`; the Angular delegation log calls `readDelegations`, `subAgentRendererConfig` and `SubAgentName`. None is defined or imported anywhere on the page.
- **Error:** every run ends in `RUN_ERROR` "name 'run_subagents_agent' is not defined" (`backend/agents/subagents_agent.py`). The delegation log is quoted, not mounted.

### [Render agent state in your app](https://docs.copilotkit.ai/shared-state/rendering-in-app)
**#2 The Angular sidebar links a React-only page.**
- **Doc:** Shared State → "Render agent state in your app" has no Angular variant; it opens the framework-neutral page, whose frontend code is React.
- **Result:** nothing an Angular reader can run. The snippets are shown as published on `/render-agent-state`, with no demo.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/headless)
**#3 No documented Claude Agent SDK (Python) backend emits an interrupt, so both interrupt UIs stay idle.**
- **Doc:** a typed `injectInterrupt` controller (useInterrupt, on agent `"default"`) and the `interruptController` of the `ticketing` agent (headless) that resolve a pending backend interrupt. Neither page shows a backend, and `ClaudeAgentAdapter` has no interrupt support.
- **Result:** as published the `default` agent never interrupts, so the panel never appears. **Confirmed by harness:** the demos only work against harness-authored glue agents (`backend/agents/interactivity.py`) that emit the interrupt event themselves.

### [Governed Action Approval UI](https://docs.copilotkit.ai/human-in-the-loop/governed-actions)
**#4 The Angular sidebar links a React-only page whose backend is LangGraph Python.**
- **Result:** nothing to run with Angular + Claude Agent SDK. The TSX and LangGraph snippets are shown as published on `/governed-actions`, with no demo.

### [MCP Servers](https://docs.copilotkit.ai/angular/mcp-servers)
**#5 The `mcpClients` snippets do not load.**
- **Doc:** `mcpClients` configured with top-level `await` and `@ai-sdk/mcp` transports; the SSE URL is a placeholder.
- **Error:** top-level await is rejected under the runtime's CommonJS build, and the `@ai-sdk/mcp` 2.x client type does not match what `BuiltInAgent` expects; the placeholder SSE server fails to connect and is skipped.

### [Frontend Tools](https://docs.copilotkit.ai/angular/claude-sdk-python/frontend-tools)
**#6 The page's frontend-tool UI never appears (the expected element times out).**
- **Result:** CI probe failed 2/2 and the recording failed (2026-12-07; ANTHROPIC key with credit); previously ✅ (new break, confirmed by two probe runs).

### [Tool Call Rendering](https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-rendering)
**#7 The server tool (`registerRenderToolCall`) never shows a completed weather card.**
- **Result:** CI probe failed 2/2 and the recording failed (2026-12-07; ANTHROPIC key with credit); previously ✅ (new break, confirmed by two probe runs).

### [Components and surfaces](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components) (React sidebar page, Angular tab)
**#8 The page's runtime never answers: `server.ts` does not start in an Angular app, and its agent fails every run.**
- **Doc:** Step 1 `npm install @copilotkit/angular @angular/cdk @copilotkit/runtime @tanstack/ai @tanstack/ai-openai` + `npm install -D tsx`; Step 2 `server.ts` (BuiltInAgent `type: "tanstack"`, `factory: ({ input, abortController }) => chat({ adapter: openaiText("gpt-6-luna"), messages, systemPrompts, tools, abortController })`), started with `npx tsx server.ts`; Step 3 `provideGenerativeUI({ ui: standardUI })` + `<copilot-chat />`.
- **Error:** in an Angular CLI app (no `"type": "module"`), `npx tsx server.ts` exits at once: `Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined in node_modules/@tanstack/ai/package.json` (`@tanstack/ai` 1.11.0 exports only `import`). The chat then gets `ERR_CONNECTION_REFUSED` on every send and nothing renders (probe 2/2, 2026-12-08).
- **Confirmed by harness:** the same file run as ESM (a temporary `.mts` copy) starts, but every run ends in `RUN_ERROR` "chat() needs a threadId. Pass a non-empty string, for example the id of the conversation." The factory never passes `threadId` to `chat()`.

### [Adopt from A2UI](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/from-a2ui) (React sidebar page, Angular tab)
**#9 Neither Angular catalog of "Convert a custom catalog" can load: `z`, `Airport` and `Arrow` are never imported or defined.**
- **Doc:** Angular tab, "Before": `const definitions = { Airport: { props: z.object({ code: DynamicStringSchema, city: DynamicStringSchema }) }, Arrow: { props: z.object({}) } }; const renderers = { Airport, Arrow };` and "After": `createGenerativeUI({ id: "acme/flights@1", extends: [standardUI], components: { Airport: { component: Airport, ..., props: z.object({ code: z.string(), city: z.string() }) }, Arrow: { component: Arrow, ... } } })`.
- **Error:** `ng serve` stops with `TS2304: Cannot find name 'Airport'` / `'z'` / `'Arrow'`. Past the compiler (harness `@ts-expect-error` lines in `frontend-genui/src/app/from-a2ui/app-ui.ts`, so only this route breaks), the app does not boot: `ReferenceError: Airport is not defined`, no chat (local probe 2/2 fail, 2026-12-08).

## Minor notes

- [Components and surfaces](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components) (#8): the optional `npm install chart.js maplibre-gl lucide` installs lucide 1.x, but `@copilotkit/angular` 0.7.0 wants the peer `lucide@^0.525.0`; every later `npm install` / `npm ci` stops on ERESOLVE (harness: `frontend-genui/.npmrc` legacy-peer-deps).
- [Surfaces](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/surfaces) (Angular tab): `FeaturedProducts` imports `ProductRow` (`./product-row.component`) and uses `Product`, and the error config names `MyFallback`; none is shown (ADDED in `frontend-genui/src/app/surfaces/`). The catalog's "copy every value from a product of a tool result" names no tool or data.
- [State and actions](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/state-and-actions) (Angular tab): `CartStore` (`./cart.store`) is injected and never shown (ADDED: `items()` + `addItem()`).
- Prebuilt Components: the popup and sidebar launchers both sit at the same fixed corner (z-index 1202); the sidebar's launcher covers the popup's, so "click the popup launcher" can't be done with the mouse.
- Custom Look and Feel: the doc shows no host element; `.copilotKitUserMessage` styles the full-width row, not the bubble.
- Slots: `assistantMessageClass="support-answer"` has no visible effect (reaches the custom component as an undeclared `inputClass`).
- Frontend Tools: the snippet uses `BackgroundToolArgs` and `resolveGradient`, which the page never defines (TS2304).
- Tool Call Rendering: the browser-tool handler fetches `/api/weather`, which the page never defines.
- Shared State / Agent Read-Only Context: state and context changed after a thread's first run do not reach Claude (`ClaudeAgentAdapter` writes them into the system prompt once per thread worker).
- HITL Overview: the adapter answers the frontend tool with "Tool call forwarded to client" at once, so Claude does not wait for the decision.
- Headless Threads: `select()` only logs the id, as published, so picking a thread does not reopen it.
- Server Tools: only "Defining a tool" runs; the other snippets call `search`, `db` and `searchFlights`, which the page never defines.
- Model Selection / Advanced Configuration: each provider needs its key in the runtime's shell; snippets with placeholder model IDs, and multi-step tool calling (`searchDocs`, `createTicket` undefined), are quoted.
- Quickstart: the runtime does not read a `.env` file; the page says to export keys in the runtime's shell.
