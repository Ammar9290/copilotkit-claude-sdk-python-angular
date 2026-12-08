/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  ADAPT THIS FILE — 3 of 3
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * One entry per doc page, in the order the doc nav lists them.
 *
 * Entries are deliberately short. `docUrl`, `demoUrl` and the output filename
 * are derived from `project.config.ts` plus the fields below, so no entry can
 * point at the wrong framework's docs and filenames stay in nav order without
 * anyone numbering them by hand.
 *
 * ── Where this list came from ──────────────────────────────────────────────
 * `frontend/src/app/lib/nav-config.ts`, the Angular app's single source of
 * truth for route → doc page, which mirrors the sidebar at
 * https://docs.copilotkit.ai/angular/claude-sdk-python (fetched 2026-11-19).
 * Every route with `hasDemo: true` is registered here, in nav order: 24 of the
 * app's 27 doc routes. The other three have no demo and are deliberately
 * absent: Render agent state in your app and Governed Action Approval UI (the
 * docs ship only React for them), and Runtime HTTP endpoints / AgentRunner and
 * persistence (self-testing probe pages with no chat). `npm run coverage`
 * fails if a `hasDemo` route is missing from here or out of order.
 *
 * `docPath` is relative to `PROJECT.docBaseUrl` (https://docs.copilotkit.ai/angular).
 * Integration pages carry `claude-sdk-python/`; the four Built-in Agent pages
 * do not, because that is where the docs sidebar links them. `route` mirrors
 * the app's URL; its demo is `frontend/src/app/pages/demos/<route>.demo.ts`,
 * served at `<route>/demo` (the landing route's demo is `/demo`).
 *
 * ── Recordings expected to fail ───────────────────────────────────────────
 * The app implements the docs as published and leaves their bugs in place, so
 * some pages cannot produce a passing clip. They are registered anyway — a
 * port that drops pages to make the run green is worse than an honest red:
 *   frontend-tools   the demo mounts nothing (the doc snippet does not
 *                    compile), so the engine's chatReady wait fails.
 *   sub-agents       every run ends in RUN_ERROR (run_subagents_agent is
 *                    never defined by the doc).
 *   server-tools, mcp-servers, model-selection, advanced-configuration
 *                    need OPENAI_API_KEY (model-selection's second turn needs
 *                    ANTHROPIC_API_KEY) in the runtime's shell.
 * See each route's statusNote in nav-config.ts.
 *
 * ── The line ranges ────────────────────────────────────────────────────────
 * Resolved from code text by `span()` / `whole()` (see `anchors.ts`) so they
 * follow the code when a file is edited. `npm run doctor` checks every range.
 */

import { definePages, type IdeTabConfig, type PageDefinition } from '../core/types';
import { span, whole } from './anchors';

/** Registered pages that are not filmed (cli.ts lists them); statuses: assignment.json. */
export const SKIP_RECORDING: Record<string, string> = {
  'render-agent-state': 'React-only page, shown as published with no Angular port (FINDINGS.md #2)',
  'pausing-for-input': 'injectInterrupt targets "default", which never interrupts (FINDINGS.md #3)',
  'headless-interrupts': 'no documented Claude Agent SDK backend emits an interrupt (FINDINGS.md #3)',
  'governed-actions': 'React-only page with a LangGraph Python backend (FINDINGS.md #4)',
  'mcp-servers': 'mcpClients snippets do not load (FINDINGS.md #5)',
  'sub-agents': 'every run ends in RUN_ERROR (FINDINGS.md #1)',
};

/** First tab becomes `ideFile`, the rest `extraTabs`. */
function ide(main: IdeTabConfig, ...extra: IdeTabConfig[]) {
  return {
    ideFile: main.filePath,
    startLine: main.startLine,
    endLine: main.endLine,
    ...(extra.length ? { extraTabs: extra } : {}),
  };
}

const F = 'frontend/src/app/features';
/** A feature file in full — they are short, and every line is the lesson. */
const feature = (file: string) => whole(`${F}/${file}`);
const RUNTIME = 'frontend/runtime';
const BACKEND = 'backend';
const SERVER = 'frontend/server.ts';
const FRONTEND_TOOLS_PAGE = 'frontend/src/app/pages/frontend-tools.ts';

/** One agent key's registration in a runtime/agents/<section>.ts file. */
const agentKey = (section: string, key: string) => span(`${RUNTIME}/agents/${section}.ts`, key, 3);

/**
 * Every recording ends on the dependency list, so a clip always shows which
 * @copilotkit/angular, @copilotkit/runtime and @ag-ui versions it worked
 * against. Quickstart opens on it instead (ADAPT.md: the quickstart leads with
 * the dependency manifest).
 */
const PACKAGE_JSON = 'frontend/package.json';
const PACKAGE_JSON_TAB = span(PACKAGE_JSON, '"dependencies": {');

function withPackageJson(defs: PageDefinition[]): PageDefinition[] {
  return defs.map((def) => {
    const alreadyShown =
      def.ideFile === PACKAGE_JSON || (def.extraTabs ?? []).some((tab) => tab.filePath === PACKAGE_JSON);
    if (alreadyShown) return def;
    return { ...def, extraTabs: [...(def.extraTabs ?? []), PACKAGE_JSON_TAB] };
  });
}

const WEATHER = "What's the weather in Paris?";

const PAGE_DEFS: PageDefinition[] = [
  // ── Getting Started ───────────────────────────────────────────────────────
  {
    id: 'quickstart',
    name: 'Getting Started - Quickstart',
    videoName: 'Quickstart',
    docPath: 'claude-sdk-python',
    route: '',
    ...ide(
      PACKAGE_JSON_TAB,
      feature('quickstart/quickstart-chat.ts'),
      span('frontend/src/app/app.config.ts', 'provideCopilotKit({', 3),
      span(SERVER, 'const runtime = new CopilotRuntime', /^\}\);/),
      span(`${BACKEND}/main.py`, 'adapter = FileSystemPromptAdapter(', /^\)/),
      whole(`${BACKEND}/claude_agent_sdk_adapter.py`),
    ),
    prompt: WEATHER,
    waitAfterPromptMs: 4000,
  },

  // ── Chat ──────────────────────────────────────────────────────────────────
  {
    id: 'prebuilt-components',
    name: 'Chat - Prebuilt Components',
    videoName: 'PrebuiltComponents',
    docPath: 'claude-sdk-python/prebuilt-components',
    route: 'prebuilt-components',
    ...ide(
      feature('prebuilt-components/support-chat.component.ts'),
      feature('prebuilt-components/popup-sidebar.component.ts'),
      agentKey('chat', 'support: new HttpAgent'),
    ),
    // Sent in the inline chat (agentId="support"); the handler then clicks the
    // popup launcher, as the doc's run step says.
    prompt: WEATHER,
    waitAfterPromptMs: 3000,
  },
  {
    id: 'custom-look-and-feel',
    name: 'Chat - Custom Look and Feel',
    videoName: 'CustomLookAndFeel',
    docPath: 'claude-sdk-python/custom-look-and-feel/css',
    route: 'custom-look-and-feel',
    ...ide(
      // The doc's two rules, from their citing comment through the second rule.
      span('frontend/src/styles.css', 'CSS Customization, "Scope CSS changes"', 16),
      feature('custom-look-and-feel/scoped-chat.component.ts'),
    ),
    prompt: 'Hello! In one sentence, what can you help me with?',
    waitAfterPromptMs: 3500,
  },
  {
    id: 'slots',
    name: 'Chat - Slots (Subcomponents)',
    videoName: 'Slots',
    docPath: 'claude-sdk-python/custom-look-and-feel/slots',
    route: 'slots',
    ...ide(
      feature('slots/custom-assistant-message.component.ts'),
      feature('slots/support-chat.component.ts'),
    ),
    prompt: 'Tell me a one-line joke.',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'headless-ui',
    name: 'Chat - Fully Headless UI',
    videoName: 'FullyHeadlessUI',
    docPath: 'claude-sdk-python/custom-look-and-feel/headless-ui',
    route: 'headless-ui',
    ...ide(feature('headless-ui/headless-chat.component.ts')),
    prompt: "What's the weather in Tokyo?",
    waitAfterPromptMs: 3000,
  },

  // ── Chat › Threads ────────────────────────────────────────────────────────
  {
    id: 'threads-drawer',
    name: 'Chat - Threads Drawer',
    videoName: 'ThreadsDrawer',
    docPath: 'claude-sdk-python/prebuilt-components/copilot-threads-drawer',
    route: 'threads-drawer',
    ...ide(feature('threads-drawer/conversations.component.ts')),
    prompt: WEATHER,
    waitAfterPromptMs: 3000,
  },
  {
    id: 'headless-threads',
    name: 'Chat - Headless Threads',
    videoName: 'HeadlessThreads',
    docPath: 'claude-sdk-python/headless-threads',
    route: 'headless-threads',
    ...ide(
      feature('headless-threads/thread-list.component.ts'),
      feature('headless-threads/resume-thread.component.ts'),
    ),
    prompt: WEATHER,
    waitAfterPromptMs: 3000,
  },

  // ── Chat › Tools ──────────────────────────────────────────────────────────
  {
    id: 'frontend-tools',
    name: 'Chat - Frontend Tools',
    videoName: 'FrontendTools',
    docPath: 'claude-sdk-python/frontend-tools',
    route: 'frontend-tools',
    // Nothing runs: the doc snippet does not compile. The IDE shows the snippet
    // as the page quotes it, then the compiler output.
    ...ide(
      span(FRONTEND_TOOLS_PAGE, 'protected readonly toolModel = `', '`;'),
      span(FRONTEND_TOOLS_PAGE, 'protected readonly verbatimErrors = `', '`;'),
    ),
    prompt: 'Make the background a sunset gradient.',
    waitAfterPromptMs: 3000,
  },

  // ── Generative UI › Controlled ────────────────────────────────────────────
  {
    id: 'components-as-tools',
    name: 'Generative UI - Components as Tools',
    videoName: 'ComponentsAsTools',
    docPath: 'claude-sdk-python/generative-ui/tool-based',
    route: 'components-as-tools',
    ...ide(
      feature('components-as-tools/incident-card.component.ts'),
      feature('components-as-tools/incident-chat.component.ts'),
    ),
    prompt: 'Show incident INC-4711, severity sev1.',
    waitAfterPromptMs: 3500,
  },
  {
    id: 'tool-call-rendering',
    name: 'Generative UI - Tool Call Rendering',
    videoName: 'ToolCallRendering',
    docPath: 'claude-sdk-python/generative-ui/tool-rendering',
    route: 'tool-call-rendering',
    ...ide(
      feature('tool-call-rendering/weather-render-tool-call.component.ts'),
      feature('tool-call-rendering/weather-card.component.ts'),
      span(`${BACKEND}/agents/threads_genui.py`, '@tool("getWeather"', /^\s+return /),
      feature('tool-call-rendering/weather-frontend-tool.component.ts'),
    ),
    // [0] Server tool tab; [1] Browser tool tab (its /api/weather fetch is the doc's gap).
    prompt: WEATHER,
    prompts: [WEATHER, WEATHER],
    waitAfterPromptMs: 3500,
  },

  // ── Interactivity › Shared state ──────────────────────────────────────────
  {
    id: 'shared-state',
    name: 'Interactivity - Shared State',
    videoName: 'SharedState',
    docPath: 'claude-sdk-python/shared-state',
    route: 'shared-state',
    ...ide(feature('shared-state/workspace.component.ts'), feature('shared-state/shared-state-demo.ts')),
    prompt: 'What is the current priority?',
    prompts: ['What is the current priority?', 'Add a note "call Bob".'],
    waitAfterPromptMs: 3500,
  },
  {
    id: 'render-agent-state',
    name: 'Shared State - Render agent state in your app',
    videoName: 'RenderAgentStateInYourApp',
    // HARNESS: the sidebar links the framework-neutral page (React only); not recorded (SKIP_RECORDING).
    docPath: 'https://docs.copilotkit.ai/shared-state/rendering-in-app',
    route: 'render-agent-state',
    ...ide(whole('frontend/src/app/pages/render-agent-state.ts')),
    prompt: 'Hi!',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'agent-readonly-context',
    name: 'Interactivity - Agent Read-Only Context',
    videoName: 'AgentReadOnlyContext',
    docPath: 'claude-sdk-python/shared-state/agent-readonly',
    route: 'agent-readonly-context',
    ...ide(
      feature('agent-readonly-context/account-context.component.ts'),
      feature('agent-readonly-context/selection-context.component.ts'),
    ),
    prompt: 'What is my name, what timezone am I in, and which record is selected?',
    waitAfterPromptMs: 3500,
  },

  // ── Interactivity › Human-in-the-loop ─────────────────────────────────────
  {
    id: 'human-in-the-loop',
    name: 'Interactivity - HITL Overview',
    videoName: 'HITLOverview',
    docPath: 'claude-sdk-python/human-in-the-loop',
    route: 'human-in-the-loop',
    ...ide(
      feature('human-in-the-loop/approval-card.component.ts'),
      feature('human-in-the-loop/approval-tools.service.ts'),
    ),
    prompt: 'Send the quarterly report email to the whole company.',
    waitAfterPromptMs: 3500,
  },
  {
    id: 'pausing-for-input',
    name: 'Interactivity - Pausing the Agent for Input',
    videoName: 'PausingTheAgentForInput',
    docPath: 'claude-sdk-python/human-in-the-loop/useInterrupt',
    route: 'pausing-for-input',
    ...ide(
      feature('pausing-for-input/interrupt-panel.component.ts'),
      span(`${BACKEND}/agents/interactivity.py`, 'async def requestReview', /^\s+return /),
    ),
    prompt: 'Pick a color theme for my dashboard.',
    waitAfterPromptMs: 3500,
  },
  {
    id: 'headless-interrupts',
    name: 'Interactivity - Headless Interrupts',
    videoName: 'HeadlessInterrupts',
    docPath: 'claude-sdk-python/human-in-the-loop/headless',
    route: 'headless-interrupts',
    ...ide(
      feature('headless-interrupts/ticket-approval.component.ts'),
      agentKey('interactivity', 'ticketing: new HttpAgent'),
    ),
    prompt: 'File a ticket: the login page times out.',
    waitAfterPromptMs: 3500,
  },

  {
    id: 'governed-actions',
    name: 'Human in the Loop - Governed Action Approval UI',
    videoName: 'GovernedActionApprovalUI',
    // HARNESS: the sidebar links the framework-neutral page (React only); not recorded (SKIP_RECORDING).
    docPath: 'https://docs.copilotkit.ai/human-in-the-loop/governed-actions',
    route: 'governed-actions',
    ...ide(whole('frontend/src/app/pages/governed-actions.ts')),
    prompt: 'Hi!',
    waitAfterPromptMs: 3000,
  },

  // ── Agent capabilities › Built-in Agent ───────────────────────────────────
  {
    id: 'server-tools',
    name: 'Built-in Agent - Server Tools',
    videoName: 'ServerTools',
    docPath: 'server-tools',
    route: 'server-tools',
    ...ide(whole(`${RUNTIME}/built-in-agent/server-tools.ts`), feature('server-tools/server-tools-chat.ts')),
    prompt: 'What is the weather in Paris?',
    waitAfterPromptMs: 3500,
  },
  {
    id: 'mcp-servers',
    name: 'Built-in Agent - MCP Servers',
    videoName: 'MCPServers',
    docPath: 'mcp-servers',
    route: 'mcp-servers',
    ...ide(whole(`${RUNTIME}/built-in-agent/mcp-servers.ts`), feature('mcp-servers/mcp-servers-chat.ts')),
    prompt: 'Who is the current user?',
    waitAfterPromptMs: 3500,
  },
  {
    id: 'model-selection',
    name: 'Built-in Agent - Model Selection',
    videoName: 'ModelSelection',
    docPath: 'model-selection',
    route: 'model-selection',
    ...ide(
      whole(`${RUNTIME}/built-in-agent/model-selection/openai.ts`),
      whole(`${RUNTIME}/built-in-agent/model-selection/anthropic.ts`),
      feature('model-selection/model-selection-chat.ts'),
    ),
    // [0] the OpenAI agent (the picker's default); [1] the Anthropic agent.
    prompt: 'Which model are you?',
    prompts: ['Which model are you?', 'Which model are you?'],
    waitAfterPromptMs: 3000,
  },
  {
    id: 'advanced-configuration',
    name: 'Built-in Agent - Advanced Configuration',
    videoName: 'AdvancedConfiguration',
    docPath: 'advanced-configuration',
    route: 'advanced-configuration',
    ...ide(
      whole(`${RUNTIME}/built-in-agent/advanced-configuration/system-prompt.ts`),
      whole(`${RUNTIME}/built-in-agent/advanced-configuration/overridable.ts`),
      feature('advanced-configuration/advanced-configuration-chat.ts'),
    ),
    prompt: 'Who do you work for?',
    waitAfterPromptMs: 3000,
  },

  // ── Agent capabilities ────────────────────────────────────────────────────
  {
    id: 'sub-agents',
    name: 'Agent capabilities - Sub-agents',
    videoName: 'SubAgents',
    docPath: 'claude-sdk-python/multi-agent/subagents',
    route: 'sub-agents',
    ...ide(
      span(`${BACKEND}/agents/subagents_agent.py`, 'SUPERVISOR_SYSTEM_PROMPT = (', /^\)/),
      span(`${BACKEND}/agents/subagents_agent.py`, '@router.post("/subagents")', 16),
      feature('sub-agents/sub-agents-chat.ts'),
    ),
    prompt: 'Write a short paragraph about ocean tides.',
    waitAfterPromptMs: 3000,
  },
  // ADDED 2026-12-08 (owner's request): React-sidebar page whose Angular tab is built in its own
  // app (frontend-genui/, ng serve 4371, runtime 8573); the demo route forwards there. Last, so the
  // clip numbers of the pages above stay. The doc opens on the Angular tab (docs site's persisted tab).
  {
    id: 'generative-ui-components',
    name: 'Generative UI - Components and surfaces',
    videoName: 'ComponentsAndSurfaces',
    // HARNESS: the page lives in the React sidebar, outside docBaseUrl, so it gives a full URL.
    docPath: 'https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components',
    route: 'generative-ui-components',
    ...ide(
      whole('frontend-genui/server.ts'),
      whole('frontend-genui/src/app/app.config.ts'),
      whole('frontend-genui/src/styles.css'),
      whole('frontend-genui/src/app/app.ts'),
      whole('frontend-genui/package.json'),
    ),
    docStorage: { frontend_framework: 'angular' },
    expectUi: [{ name: 'table', selector: 'table' }],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    waitAfterPromptMs: 4000,
  },
  // ADDED 2026-12-08 (owner's request): the eight sub-pages of that React-sidebar page, built from their
  // Angular tabs in frontend-genui/src/app/<sub>/ (:4371/<sub>; the demo route forwards there), on this
  // repo's runtime (/api/copilotkit-components) and Claude agents. Prompts: the React repo's entries.
  {
    id: 'generative-ui-components-surfaces',
    name: 'Generative UI - Components · Surfaces',
    videoName: 'ComponentsSurfaces',
    docPath: 'https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/surfaces',
    route: 'generative-ui-components-surfaces',
    ...ide(
      whole('frontend-genui/src/app/surfaces/featured-products.component.ts'),
      whole('frontend-genui/src/app/surfaces/product-page.component.ts'),
      whole('frontend-genui/src/app/surfaces/app.config.ts'),
    ),
    docStorage: { frontend_framework: 'angular' },
    expectUi: [{ name: 'featured product cards', selector: '[data-testid="featured-section"] app-product-card' }],
    prompt: 'Show the three cheapest products in the featured row.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'generative-ui-components-catalogs',
    name: 'Generative UI - Components · Catalogs',
    videoName: 'ComponentsCatalogs',
    docPath: 'https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/catalogs',
    route: 'generative-ui-components-catalogs',
    ...ide(
      whole('frontend-genui/src/app/catalogs/shop-ui.ts'),
      whole('frontend-genui/src/app/catalogs/app.config.ts'),
    ),
    docStorage: { frontend_framework: 'angular' },
    expectUi: [{ name: 'product cards', selector: 'copilot-chat app-product-card' }],
    prompt: 'Show me the three cheapest products in a product grid.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'generative-ui-components-standard-catalog',
    name: 'Generative UI - Components · Standard catalog',
    videoName: 'ComponentsStandardCatalog',
    docPath: 'https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/standard-catalog',
    route: 'generative-ui-components-standard-catalog',
    ...ide(
      whole('frontend-genui/src/app/standard-catalog/app-ui.ts'),
      whole('frontend-genui/src/app/standard-catalog/app.config.ts'),
    ),
    docStorage: { frontend_framework: 'angular' },
    expectUi: [{ name: 'MyCard override', selector: 'app-card' }],
    prompt: 'Put a short welcome message inside a Card.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'generative-ui-components-state-and-actions',
    name: 'Generative UI - Components · State and actions',
    videoName: 'ComponentsStateAndActions',
    docPath: 'https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/state-and-actions',
    route: 'generative-ui-components-state-and-actions',
    ...ide(
      whole('frontend-genui/src/app/state-and-actions/shop-ui.ts'),
      whole('frontend-genui/src/app/state-and-actions/product-card.component.ts'),
      whole('frontend-genui/src/app/state-and-actions/cart-state.component.ts'),
      whole('frontend-genui/src/app/state-and-actions/cart-actions.component.ts'),
    ),
    docStorage: { frontend_framework: 'angular' },
    expectUi: [{ name: 'product card', selector: '[data-testid="product-card"]' }],
    // CHANGED: one card, as the Vue repo does. The page's catalog has ProductCard and no container, so the
    // React prompt's three cards made Claude wrap them in an unknown "Row" (rejected; the adapter ends the run).
    prompt: 'Show the Arc Desk Lamp as a ProductCard.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'generative-ui-components-theming',
    name: 'Generative UI - Components · Theming',
    videoName: 'ComponentsTheming',
    docPath: 'https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/theming',
    route: 'generative-ui-components-theming',
    ...ide(
      whole('frontend-genui/src/app/theming/app.config.ts'),
      whole('frontend-genui/src/app/theming/theme.ts'),
    ),
    docStorage: { frontend_framework: 'angular' },
    expectUi: [{ name: 'Accept button', selector: 'button', text: 'Accept' }],
    prompt: 'Show a Card with a title, a sentence, and two Buttons: Accept and Decline.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'generative-ui-components-transports',
    name: 'Generative UI - Components · Transports',
    videoName: 'ComponentsTransports',
    docPath: 'https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/transports',
    route: 'generative-ui-components-transports',
    ...ide(
      whole('frontend-genui/src/app/transports/app.config.ts'),
      whole('frontend/runtime/agents/generative-ui-components.ts'),
    ),
    docStorage: { frontend_framework: 'angular' },
    expectUi: [{ name: 'table', selector: 'table' }],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'generative-ui-components-markdown-mode',
    name: 'Generative UI - Components · Markdown mode',
    videoName: 'ComponentsMarkdownMode',
    docPath: 'https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/markdown-mode',
    route: 'generative-ui-components-markdown-mode',
    ...ide(
      whole('frontend-genui/src/app/markdown-mode/app.config.ts'),
    ),
    docStorage: { frontend_framework: 'angular' },
    expectUi: [{ name: 'slider', selector: 'input[type="range"]' }],
    prompt: 'Give me a plan estimator I can play with: a seats slider from 1 to 50 and the monthly price.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'generative-ui-components-from-a2ui',
    name: 'Generative UI - Components · Adopt from A2UI',
    videoName: 'ComponentsFromA2UI',
    docPath: 'https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/from-a2ui',
    route: 'generative-ui-components-from-a2ui',
    ...ide(
      whole('frontend-genui/src/app/from-a2ui/app-ui.ts'),
      whole('frontend-genui/src/app/from-a2ui/app.config.ts'),
      whole('frontend-genui/src/app/from-a2ui/renderers.ts'),
    ),
    docStorage: { frontend_framework: 'angular' },
    expectUi: [{ name: 'airport', selector: 'copilot-chat [data-testid="airport"]' }],
    prompt: 'Show the route from SFO to JFK with the airports and an arrow.',
    waitAfterPromptMs: 4000,
  },
  // Backend section: out of scope (QA-RULES §9), excluded in assignment.json.
];

export const PAGES = definePages(withPackageJson(PAGE_DEFS));
