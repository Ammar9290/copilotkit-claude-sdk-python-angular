/**
 * The nav, every route header, the demo links, the status table, and the doc
 * sync all read from here, so a doc page and its implementation status are
 * described exactly once.
 *
 * Groups mirror the sidebar at https://docs.copilotkit.ai/angular/claude-sdk-python.
 * Sidebar folders nested inside a section ("Chat › Threads", "Generative UI ›
 * Controlled") are flattened into "Section · Folder" group titles.
 *
 * Most doc paths sit under DOCS_ROOT. Six do not, because the docs sidebar for
 * this integration links them somewhere else, and they are tracked at the
 * address the sidebar actually links:
 *   - Built-in Agent pages live at `/angular/<page>`, with no integration segment.
 *   - "Render agent state in your app" and "Governed Action Approval UI" have no
 *     Angular page; the sidebar links the shared (React) page.
 */

/**
 * There is exactly one doc-sync date in this repo, and it is not here: it is
 * `syncedAt` in `doc-snapshot/manifest.json`, written every time the sync
 * button runs. `/doc-sync` is the single place that answers "how current are
 * these docs".
 */
export const DOCS_ROOT = 'https://docs.copilotkit.ai/angular/claude-sdk-python';

/**
 * working   — implemented and exercisable against the local stack.
 * partial   — implemented, but something outside this repo limits it
 *             (a premium license, an API key, a doc page with no Angular code).
 * reference — intentionally not a live feature; notes and doc snippets only.
 * broken    — implemented verbatim from the docs, and the docs' code fails.
 */
export type RouteStatus = 'working' | 'partial' | 'reference' | 'broken' | 'not-started';

export interface RouteMeta {
  /** App route path. */
  path: string;
  /** Nav label — the docs sidebar label. */
  title: string;
  /** Doc page this route tests, relative to docs.copilotkit.ai. */
  docPath: string;
  /** One-line description in our own words. */
  summary: string;
  status: RouteStatus;
  /** Shown in the route header when the status is not plain "working". */
  statusNote?: string;
  /** Feature requires a CopilotKit Intelligence license. */
  premium?: boolean;
  /**
   * This route owns a live interactive surface, which lives at `<path>/demo`
   * rather than on the page itself. The doc route keeps the explanation and the
   * source; the demo route is chrome-free so it can be screen-recorded alone.
   */
  hasDemo?: boolean;
}

/** Where a route's interactive demo lives, if it has one. */
export function demoPath(route: RouteMeta): string | undefined {
  if (!route.hasDemo) return undefined;
  return route.path === '/' ? '/demo' : `${route.path}/demo`;
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

const A = '/angular/claude-sdk-python';

export const NAV: NavGroup[] = [
  {
    title: 'Getting Started',
    routes: [
      {
        path: '/',
        hasDemo: true,
        title: 'Quickstart',
        docPath: A,
        summary:
          'Angular → Copilot Runtime → Claude Agent SDK Python, end to end, with one copilot-chat and a live connection check.',
        status: 'broken',
        statusNote:
          'The doc’s Python step (claude_agent_sdk_adapter.py) calls helpers it never defines, so the verbatim copy in backend/ cannot run. The demo streams through backend/main.py, which uses ClaudeAgentAdapter directly.',
      },
    ],
  },
  {
    title: 'Chat',
    routes: [
      {
        path: '/prebuilt-components',
        hasDemo: true,
        title: 'Prebuilt Components',
        docPath: `${A}/prebuilt-components`,
        summary: 'An inline copilot-chat on a support agent, plus the doc\'s popup and docked sidebar mounted together as published.',
        status: 'broken',
        statusNote: 'The inline chat works. In the popup + sidebar snippet, the package CSS places both launchers at the same fixed corner (right/bottom 1.5rem, z-index 1202) and the sidebar\'s launcher, later in the DOM, covers the popup\'s, so the doc\'s step "Click the popup launcher button" can\'t be done with the mouse.',
      },
      {
        path: '/custom-look-and-feel',
        hasDemo: true,
        title: 'Custom Look and Feel',
        docPath: `${A}/custom-look-and-feel/css`,
        summary: 'The doc\'s two scoped CSS rules, in global styles.css, restyling a prebuilt chat inside a .support-chat host.',
        status: 'working',
        statusNote: 'The doc shows no host element; the host component is glue. .copilotKitUserMessage is the full-width message row, not the bubble, so the blue fills the row behind the stock bubble.',
      },
      {
        path: '/slots',
        hasDemo: true,
        title: 'Slots (Subcomponents)',
        docPath: `${A}/custom-look-and-feel/slots`,
        summary: 'assistantMessageComponent replacing every assistant message with the doc\'s custom component.',
        status: 'working',
        statusNote: 'The doc\'s assistantMessageClass="support-answer" has no visible effect: it reaches the custom component as an inputClass input the component doesn\'t declare.',
      },
      {
        path: '/headless-ui',
        hasDemo: true,
        title: 'Fully Headless UI',
        docPath: `${A}/custom-look-and-feel/headless-ui`,
        summary: 'A transcript and composer built from scratch on injectAgentStore("default") and CopilotKit.core.runAgent.',
        status: 'working',
      },
    ],
  },
  {
    title: 'Chat · Threads',
    routes: [
      {
        path: '/threads-drawer',
        hasDemo: true,
        title: 'Threads Drawer',
        docPath: `${A}/prebuilt-components/copilot-threads-drawer`,
        premium: true,
        summary: 'The doc\'s threads drawer and chat under one provideCopilotChatConfiguration({ agentId: "support" }).',
        status: 'partial',
        statusNote: 'No CopilotKit Intelligence license, so no threads. /info carries no licenseStatus, which the installed drawer reads as pending: expect a loading state rather than the locked state the doc describes. The chat beside it works.',
      },
      {
        path: '/headless-threads',
        hasDemo: true,
        title: 'Headless Threads',
        docPath: `${A}/headless-threads`,
        premium: true,
        summary: 'The doc\'s injectThreads thread list beside a copilot-chat bound to a selected threadId.',
        status: 'partial',
        statusNote: 'The runtime reports threadEndpoints.list: false (no Intelligence), so injectThreads errors with "Thread endpoints are not available" and only the New conversation button renders. The doc\'s select() only console.logs, so a row click would not switch threads.',
      },
    ],
  },
  {
    title: 'Chat · Tools',
    routes: [
      {
        path: '/frontend-tools',
        hasDemo: true,
        title: 'Frontend Tools',
        docPath: `${A}/frontend-tools`,
        summary: 'The doc\'s createBackgroundTool / registerFrontendTool example, shown but not mounted.',
        status: 'broken',
        statusNote: 'The snippet uses BackgroundToolArgs and resolveGradient, which the doc never defines: TS2304 even after adding the obvious imports. The demo route says nothing is mounted.',
      },
    ],
  },
  {
    title: 'Generative UI · Controlled',
    routes: [
      {
        path: '/components-as-tools',
        hasDemo: true,
        title: 'Components as Tools',
        docPath: `${A}/generative-ui/tool-based`,
        summary: 'The doc\'s IncidentCardComponent registered with registerComponent as show_incident, rendered inline in the chat.',
        status: 'working',
      },
      {
        path: '/tool-call-rendering',
        hasDemo: true,
        title: 'Tool Call Rendering',
        docPath: `${A}/generative-ui/tool-rendering`,
        summary: 'The doc\'s WeatherCardComponent rendering getWeather as a server tool (registerRenderToolCall) and as a browser tool (registerFrontendTool).',
        status: 'partial',
        statusNote: 'The server-tool tab passes the doc\'s Paris check. The browser-tool tab\'s handler fetches /api/weather, an endpoint the doc never defines and this app doesn\'t serve, so its result is not weather data.',
      },
      {
        // ADDED: 2026-12-08, owner's request. The page is in the React sidebar
        // (https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components) and carries an
        // Angular tab; built from that tab as its own app (frontend-genui/, ng serve 4371, runtime 8573).
        path: '/generative-ui-components',
        hasDemo: true,
        title: 'Components and surfaces',
        docPath: '/claude-sdk-python/generative-ui/components',
        summary: 'The Angular tab of "Try it": the doc\'s BuiltInAgent + TanStack AI server.ts, provideGenerativeUI({ ui: standardUI }) in the root providers and a plain <copilot-chat />, in its own app.',
        status: 'broken',
        statusNote: 'server.ts does not start in an Angular CLI app (ERR_PACKAGE_PATH_NOT_EXPORTED: @tanstack/ai is ESM-only), so the chat cannot connect; run as ESM, every run fails with "chat() needs a threadId" (FINDINGS.md #8).',
      },
      {
        // ADDED: 2026-12-08, owner's request (React-sidebar page, Angular tab); runs in frontend-genui/ at :4371/surfaces.
        path: '/generative-ui-components-surfaces',
        hasDemo: true,
        title: 'Components · Surfaces',
        docPath: '/claude-sdk-python/generative-ui/components/surfaces',
        summary: 'FeaturedProducts (a `featured` target limited to ProductGrid/ProductCard, ProductRow as fallback), one recommendations-<id> target per product, sidebar-notes with autoScroll off, and the page\'s onError/errorFallback.',
        status: 'working',
        statusNote: '',
      },
      {
        // ADDED: 2026-12-08, owner's request (React-sidebar page, Angular tab); runs in frontend-genui/ at :4371/catalogs.
        path: '/generative-ui-components-catalogs',
        hasDemo: true,
        title: 'Components · Catalogs',
        docPath: '/claude-sdk-python/generative-ui/components/catalogs',
        summary: 'The page\'s acme/shop@1 catalog (ProductGrid with a children slot, ProductCard) given to provideGenerativeUI, plus its exportA2UICatalog JSON.',
        status: 'working',
        statusNote: '',
      },
      {
        // ADDED: 2026-12-08, owner's request (React-sidebar page, Angular tab); runs in frontend-genui/ at :4371/standard-catalog.
        path: '/generative-ui-components-standard-catalog',
        hasDemo: true,
        title: 'Components · Standard catalog',
        docPath: '/claude-sdk-python/generative-ui/components/standard-catalog',
        summary: 'standardUI with the page\'s MyCard override for Card (appUI), plus the chart/map/icons providers the page names.',
        status: 'working',
        statusNote: '',
      },
      {
        // ADDED: 2026-12-08, owner's request (React-sidebar page, Angular tab); runs in frontend-genui/ at :4371/state-and-actions.
        path: '/generative-ui-components-state-and-actions',
        hasDemo: true,
        title: 'Components · State and actions',
        docPath: '/claude-sdk-python/generative-ui/components/state-and-actions',
        summary: 'shopUI with state.cart + bind.inCart (connectGenerativeUIState), addToCart behind onAddToCart (registerGenerativeUIFunction), a writable CheckoutForm and an onChoose event.',
        status: 'working',
        statusNote: '',
      },
      {
        // ADDED: 2026-12-08, owner's request (React-sidebar page, Angular tab); runs in frontend-genui/ at :4371/theming.
        path: '/generative-ui-components-theming',
        hasDemo: true,
        title: 'Components · Theming',
        docPath: '/claude-sdk-python/generative-ui/components/theming',
        summary: 'provideGenerativeUI({ ui: standardUI, theme }) with the page\'s accent, font, radius and dark colors, and its dark-mode script.',
        status: 'working',
        statusNote: '',
      },
      {
        // ADDED: 2026-12-08, owner's request (React-sidebar page, Angular tab); runs in frontend-genui/ at :4371/transports.
        path: '/generative-ui-components-transports',
        hasDemo: true,
        title: 'Components · Transports',
        docPath: '/claude-sdk-python/generative-ui/components/transports',
        summary: 'Tool transport scoped with agentIds: one chat in agentIds, one not, on a runtime with generativeUI: true.',
        status: 'working',
        statusNote: '',
      },
      {
        // ADDED: 2026-12-08, owner's request (React-sidebar page, Angular tab); runs in frontend-genui/ at :4371/markdown-mode.
        path: '/generative-ui-components-markdown-mode',
        hasDemo: true,
        title: 'Components · Markdown mode',
        docPath: '/claude-sdk-python/generative-ui/components/markdown-mode',
        summary: 'provideGenerativeUI({ ui: standardUI, transport: "markdown" }): the agent writes ```a2ui fences, rendered in the chat.',
        status: 'working',
        statusNote: '',
      },
      {
        // ADDED: 2026-12-08, owner's request (React-sidebar page, Angular tab); runs in frontend-genui/ at :4371/from-a2ui.
        path: '/generative-ui-components-from-a2ui',
        hasDemo: true,
        title: 'Components · Adopt from A2UI',
        docPath: '/claude-sdk-python/generative-ui/components/from-a2ui',
        summary: 'The page\'s "After": provideGenerativeUI({ ui: appUI }) with the converted acme/flights@1 catalog.',
        status: 'working',
        statusNote: 'Owner decision 2026-12-08: a migration page, so Airport and Arrow are the reader\'s existing renderers; z and the two stand-ins are ADDED (minor note in FINDINGS.md).',
      },
    ],
  },
  {
    title: 'Interactivity · Shared state',
    routes: [
      {
        path: '/shared-state',
        hasDemo: true,
        title: 'Shared State',
        docPath: `${A}/shared-state`,
        summary: 'Reading and writing agent state with injectAgentStore and agent.setState, beside a default chat.',
        status: 'partial',
        statusNote: 'State set before a thread\'s first message reaches Claude, and its state writes reach the panel. Later changes don\'t: ClaudeAgentAdapter writes state into the system prompt once per thread worker (observed: run 2 sent high, Claude answered normal).',
      },
      {
        path: '/render-agent-state',
        title: 'Render agent state in your app',
        docPath: '/shared-state/rendering-in-app',
        summary: 'Rendering agent.state in a main-view canvas, as the shared doc page shows it.',
        status: 'partial',
        statusNote: 'The docs ship only React for this page. The TSX snippets are shown as published, with no Angular port and no demo.',
      },
      {
        path: '/agent-readonly-context',
        hasDemo: true,
        title: 'Agent Read-Only Context',
        docPath: `${A}/shared-state/agent-readonly`,
        summary: 'App-owned values sent to the agent with connectAgentContext (accessor) and the CopilotKitAgentContext directive.',
        status: 'partial',
        statusNote: 'A fresh thread sees the published context. Changes after the first run never reach Claude, for the same adapter reason as Shared State (observed: run 2 sent Europe/London, Claude answered America/Los_Angeles).',
      },
    ],
  },
  {
    title: 'Interactivity · Human-in-the-loop',
    routes: [
      {
        path: '/human-in-the-loop',
        hasDemo: true,
        title: 'HITL Overview',
        docPath: `${A}/human-in-the-loop`,
        summary: 'A registerHumanInTheLoop approval card in the chat\'s tool-call flow, against default.',
        status: 'partial',
        statusNote: 'The card, respond() and the resumed run work, but the Claude adapter answers the frontend tool with "Tool call forwarded to client" immediately, so Claude does not wait for the decision (observed: after approving, it said the action was already completed).',
      },
      {
        path: '/pausing-for-input',
        hasDemo: true,
        title: 'Pausing the Agent for Input',
        docPath: `${A}/human-in-the-loop/useInterrupt`,
        summary: 'A typed injectInterrupt panel: the agent pauses with a title and choices, and resumes with the one picked.',
        status: 'partial',
        statusNote: 'As published the snippet targets "default", which never interrupts, so the panel can never appear. The demo changes that one literal to "interactivity-review", a Claude-side glue agent emitting the legacy on_interrupt event. The doc shows no backend, and ClaudeAgentAdapter has no interrupt support. Cancel only dismisses locally.',
      },
      {
        path: '/headless-interrupts',
        hasDemo: true,
        title: 'Headless Interrupts',
        docPath: `${A}/human-in-the-loop/headless`,
        summary: 'The doc\'s store().interruptController approve/reject bar for its ticketing agent.',
        status: 'working',
        statusNote: 'The component is verbatim. The ticketing agent behind it is Claude-side glue emitting a standard AG-UI interrupt, because the doc shows no backend and ClaudeAgentAdapter has no interrupt support.',
      },
      {
        path: '/governed-actions',
        title: 'Governed Action Approval UI',
        docPath: '/human-in-the-loop/governed-actions',
        summary: 'A governed-action approval UI (interrupt and HITL variants), as the shared doc page shows it.',
        status: 'partial',
        statusNote: 'The docs ship only React for this page. The TSX and LangGraph Python snippets are shown as published, with no Angular port and no demo.',
      },
    ],
  },
  {
    title: 'Agent capabilities · Built-in Agent',
    routes: [
      {
        path: '/server-tools',
        hasDemo: true,
        title: 'Server Tools',
        docPath: '/angular/server-tools',
        summary: 'The doc\'s getWeather defineTool agent, live in the Node runtime as builtin-server-tools.',
        status: 'partial',
        statusNote: 'Needs OPENAI_API_KEY in the runtime\'s shell. Only "Defining a tool" runs: the other snippets call search, db and searchFlights, which the doc never defines, so they are quoted.',
      },
      {
        path: '/mcp-servers',
        hasDemo: true,
        title: 'MCP Servers',
        docPath: '/angular/mcp-servers',
        summary: 'The doc\'s getUser server tool plus an SSE MCP server on one BuiltInAgent, live as builtin-mcp.',
        status: 'partial',
        statusNote: 'The SSE URL is the doc\'s placeholder; the runtime logs that it failed to connect and skips it, as the doc says. Needs OPENAI_API_KEY. The mcpClients snippets don\'t load here: top-level await under the CommonJS runtime, and an @ai-sdk/mcp 2.x type mismatch.',
      },
      {
        path: '/model-selection',
        hasDemo: true,
        title: 'Model Selection',
        docPath: '/angular/model-selection',
        summary: 'The doc\'s OpenAI, Anthropic, Google, MiniMax and OpenRouter configurations, each a live agent behind a picker.',
        status: 'partial',
        statusNote: 'Each needs its provider key in the runtime\'s shell (OPENAI_, ANTHROPIC_, GOOGLE_, MINIMAX_, OPENROUTER_API_KEY). Snippets with placeholder model IDs are quoted.',
      },
      {
        path: '/advanced-configuration',
        hasDemo: true,
        title: 'Advanced Configuration',
        docPath: '/angular/advanced-configuration',
        summary: 'Every complete BuiltInAgent option snippet as its own builtin-advanced-* agent, with a picker and an overridable-properties toggle.',
        status: 'partial',
        statusNote: 'Needs OPENAI_API_KEY (and ANTHROPIC_API_KEY for adaptive thinking). Multi-step tool calling uses searchDocs and createTicket, which the doc never defines, so it is quoted. The doc\'s overridable-properties frontend is React; the Angular toggle is glue.',
      },
    ],
  },
  {
    title: 'Agent capabilities',
    routes: [
      {
        path: '/sub-agents',
        hasDemo: true,
        title: 'Sub-agents',
        docPath: `${A}/multi-agent/subagents`,
        summary: 'The doc\'s supervisor, sub-agent prompts and delegation tool schemas, served at POST /subagents.',
        status: 'broken',
        statusNote: 'The doc never shows run_subagents_agent, normalize_claude_model or DEFAULT_ANTHROPIC_MODEL, so every run ends in RUN_ERROR "name \'run_subagents_agent\' is not defined". The Angular delegation log calls readDelegations, subAgentRendererConfig and SubAgentName, also undefined, so it is quoted.',
      },
    ],
  },
  {
    title: 'Backend · Runtime',
    routes: [
      {
        path: '/copilot-runtime',
        hasDemo: true,
        title: 'Copilot Runtime',
        docPath: `${A}/backend/copilot-runtime`,
        summary: 'The runtime between Angular and the agents: a chat on a non-default agent key, plus a live /info key check.',
        status: 'working',
      },
      {
        path: '/runtime-endpoints',
        title: 'Runtime HTTP endpoints',
        docPath: `${A}/backend/runtime-endpoints`,
        summary: 'Every safe runtime route probed live from the browser, each status checked against the doc.',
        status: 'working',
      },
      {
        path: '/model-router',
        hasDemo: true,
        title: 'Use any model router',
        docPath: `${A}/backend/custom-agent`,
        summary: 'BuiltInAgent factory mode: a custom event generator live, plus AI SDK factory agents behind a picker.',
        status: 'partial',
        statusNote: 'The custom factory works without a key; the AI SDK agents need OPENAI_API_KEY or ANTHROPIC_API_KEY in the runtime\'s shell. Every TanStack AI snippet fails to type-check against @tanstack/ai 1.7 (threadId missing), so none is mounted.',
      },
      {
        path: '/custom-ag-ui-agent',
        hasDemo: true,
        title: 'Write your own AG-UI agent',
        docPath: `${A}/backend/custom-ag-ui-agent`,
        summary: 'The doc\'s AbstractAgent subclasses (Echo, and Support with a clone override) running inside the runtime.',
        status: 'working',
      },
      {
        path: '/agent-runner',
        title: 'AgentRunner and persistence',
        docPath: `${A}/backend/agent-runner`,
        summary: 'The default in-memory runner beside the doc\'s SqliteAgentRunner, whose history survives a runtime restart.',
        status: 'working',
        statusNote: 'runner is runtime-wide, so the SQLite runner runs as a second runtime on PORT+1 (8201) and the page probes it directly.',
      },
      {
        path: '/ag-ui-agents',
        hasDemo: true,
        title: 'Connect AG-UI agents',
        docPath: `${A}/backend/ag-ui`,
        summary: 'injectAgentStore signals and an AG-UI event subscription beside a chat on an HttpAgent.',
        status: 'working',
        statusNote: 'The doc\'s subscription snippet logs to the console, so keep devtools open.',
      },
    ],
  },
  {
    title: 'Doc Sync',
    routes: [
      {
        path: '/doc-sync',
        title: 'Doc drift',
        docPath: A,
        summary:
          'Re-fetches the markdown behind every tracked doc page and diffs it against the stored snapshot, flagging changes inside code blocks.',
        status: 'reference',
      },
    ],
  },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: RouteMeta): string {
  return `https://docs.copilotkit.ai${route.docPath}`;
}

export const STATUS_LABEL: Record<RouteStatus, string> = {
  working: 'Working',
  partial: 'Partial',
  reference: 'Reference',
  broken: 'Broken',
  'not-started': 'Not started',
};
