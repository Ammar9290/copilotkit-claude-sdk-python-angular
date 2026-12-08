/**
 * Page handlers for the Angular + Claude Agent SDK Python harness.
 *
 * Each one was written against that demo's own markup — the entry is
 * `frontend/src/app/pages/demos/<route>.demo.ts`, the feature it mounts is in
 * `frontend/src/app/features/<route>/` — and names the button labels and
 * custom elements it drives. The Vue reference's `vue.steps.ts` was not
 * carried over: it drives Vue DOM and `data-testid`s this app does not have.
 *
 * Pages with no entry in `ACTION_MAP` (Quickstart, Custom Look and Feel, Agent
 * Read-Only Context, the Built-in Agent pages, Sub-agents, Copilot Runtime,
 * Use any model router, Connect AG-UI agents) stay on `runStandardAction`: one
 * prompt into one prebuilt chat really is the whole demo.
 *
 * `expect` is the proof a feature worked (the run fails without it); `note`
 * only logs, for evidence that depends on the model's choices or on a doc gap
 * this repo reproduces on purpose.
 */
import { type Page } from 'playwright';

import { sleep } from '../core/overlays/cursor';
import {
  DEFAULT_ASSISTANT_MESSAGE_SELECTOR,
  promptsFor,
  waitForAgentResponseCompletion,
} from '../core/actions';
import { type PageActionHandler, type PageRecordConfig } from '../core/types';
import { chatTurn, focusOn, humanClickLocator, humanSelect, noteIfVisible, switchTo } from './drive';
import { waitForDomSettled } from './page-ready';
import { COPILOT_TEXTAREA, stepsHandler } from './steps';

/** Assistant-message count right now, for "wait for the reply that follows a click". */
async function countReplies(page: Page, selector = DEFAULT_ASSISTANT_MESSAGE_SELECTOR): Promise<number> {
  return page.evaluate((sel) => document.querySelectorAll(sel).length, selector).catch(() => 0);
}

/** Clicks a control, then waits for the run it resumes to produce its reply. */
async function clickThenAwaitReply(
  page: Page,
  config: PageRecordConfig,
  selector: string,
  label: string,
): Promise<void> {
  const before = await countReplies(page);
  console.log(`   🖱️  ${label}`);
  await humanClickLocator(page, page.locator(selector).first(), { timeoutMs: 30000 });
  await waitForAgentResponseCompletion(page, config.waitAfterPromptMs ?? 3500, before);
}

// ── Chat ────────────────────────────────────────────────────────────────────

/**
 * Prebuilt Components: the inline `<copilot-chat agentId="support">` first —
 * scoped to its host, because the popup and sidebar render chat inputs of
 * their own — then the doc's run step, "click the popup launcher". Both
 * launchers sit in the same fixed corner and the sidebar's is on top, so the
 * click is recorded landing on whichever is really there; the logs say which
 * surface opened. That overlap is the route's documented Broken finding.
 */
export const runPrebuiltAction: PageActionHandler = async (page, config, _root, ctx) => {
  const [inline] = promptsFor(config);
  await chatTurn(page, config, inline, {
    inputSelector: 'app-support-chat copilot-chat-input textarea',
    messageSelector: `app-support-chat ${DEFAULT_ASSISTANT_MESSAGE_SELECTOR}`,
    timeoutMs: 15000,
  });

  console.log('   Doc run step → click the popup launcher');
  const launcher = page.locator('.copilot-modal-toggle').first();
  const box = await launcher.boundingBox().catch(() => null);
  if (box) {
    // Click the popup launcher's coordinates, as a person would: whatever is on
    // top there receives it.
    await humanClickLocator(page, launcher).catch(async () => {
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    });
  } else {
    console.log('   ⚠️ popup launcher (.copilot-modal-toggle) not found');
  }
  await sleep(1200);
  await noteIfVisible(page.getByText('Support assistant').first(), 'popup ("Support assistant") opened');
  await noteIfVisible(page.getByText('Workspace assistant').first(), 'sidebar ("Workspace assistant") opened');
  await sleep(1500);
};

/** Slots: the reply renders through the doc's custom component, not the stock message. */
export const runSlotsAction: PageActionHandler = async (page, config, _root, ctx) => {
  await chatTurn(page, config, config.prompt, {
    inputSelector: COPILOT_TEXTAREA,
    messageSelector: 'article.answer',
    timeoutMs: 15000,
  });
  await focusOn(page, page.locator('article.answer').last(), 2000);
};

/**
 * Fully Headless UI: the doc's own textarea and Send button. The textarea has
 * no Enter handler, so submitting means clicking Send; replies are
 * `<article data-role="assistant">`.
 */
export const runHeadlessUiAction: PageActionHandler = async (page, config, _root, ctx) => {
  const messageSelector = 'article[data-role="assistant"]';
  await chatTurn(page, config, config.prompt, {
    inputSelector: 'textarea[aria-label="Message"]',
    submitSelector: 'button:has-text("Send")',
    messageSelector,
    timeoutMs: 15000,
  });
  await focusOn(page, page.locator(messageSelector).last(), 2000);
};

// ── Chat › Threads ──────────────────────────────────────────────────────────

/** Threads Drawer: the drawer renders (unlicensed: no rows); the chat beside it answers. */
export const runThreadsDrawerAction = stepsHandler('Threads Drawer', [
  {
    label: 'drawer + chat',
    note: { selector: 'copilot-threads-drawer', why: 'threads drawer rendered' },
    prompt: 0,
  },
]);

/** Headless Threads: only "New conversation" renders without Intelligence; the chat answers. */
export const runHeadlessThreadsAction = stepsHandler('Headless Threads', [
  {
    label: 'thread list',
    note: { selector: 'button:has-text("New conversation")', why: '"New conversation" button' },
    focus: 'button:has-text("New conversation")',
  },
  { label: 'chat', prompt: 0 },
]);

/** Frontend Tools: nothing is mounted (the doc snippet does not compile). Show the notice. */
export const runFrontendToolsAction = stepsHandler('Frontend Tools', [
  {
    label: 'nothing mounted',
    noChat: true,
    note: { selector: 'text=Nothing is mounted.', why: 'the "nothing is mounted" notice' },
    focus: 'p',
  },
]);

// ── Generative UI › Controlled ──────────────────────────────────────────────

/**
 * Components as Tools: the turn can end on the `show_incident` call with no
 * text, so the card is the proof rather than a reply.
 */
export const runComponentsAsToolsAction = stepsHandler('Components as Tools', [
  {
    label: 'show_incident',
    prompt: 0,
    awaitReply: false,
    waitMs: 6000,
    expect: { selector: 'app-incident-card article', why: 'no incident card rendered', timeoutMs: 60000 },
    focus: 'app-incident-card article',
  },
]);

/**
 * Tool Call Rendering: one tab per registration. The server-tool tab is the
 * doc's own check; the browser-tool tab's card renders, but its result is
 * whatever `/api/weather` returns here (the doc never defines it), so its
 * result is only noted.
 */
export const runToolCallRenderingAction = stepsHandler('Tool Call Rendering', [
  {
    variant: 'Server tool (registerRenderToolCall)',
    prompt: 0,
    expect: { selector: 'app-weather-card article', why: 'no completed weather card', timeoutMs: 60000 },
    focus: 'app-weather-card article',
  },
  {
    variant: 'Browser tool (registerFrontendTool)',
    prompt: 1,
    awaitReply: false,
    waitMs: 8000,
    note: { selector: 'app-weather-card', why: 'browser-tool weather card' },
    focus: 'app-weather-card',
  },
]);

// ── Interactivity › Shared state ────────────────────────────────────────────

/**
 * Shared State: set the state before the thread's first message (the adapter
 * only reads it then), ask for it, then have the agent write a note.
 */
export const runSharedStateAction = stepsHandler('Shared State', [
  { label: 'set priority', clicks: ['Mark high priority'] },
  { label: 'read state', prompt: 0 },
  {
    label: 'agent writes state',
    prompt: 1,
    note: { selector: 'li:has-text("call Bob")', why: '"call Bob" in the notes list', timeoutMs: 15000 },
    focus: 'ul',
  },
]);

// ── Interactivity › Human-in-the-loop ───────────────────────────────────────

/**
 * HITL Overview: the approval card renders in the chat's tool-call flow, and
 * the run resumes once it is answered. The adapter answers the frontend tool
 * at once (the route's Partial finding), so the reply may arrive before the
 * click; awaiting the card rather than a reply keeps that from failing the run.
 */
export const runHitlAction: PageActionHandler = async (page, config, _root, ctx) => {
  await stepsHandler('HITL Overview', [
    {
      label: 'request approval',
      prompt: 0,
      awaitReply: false,
      waitMs: 1500,
      expect: {
        selector: 'app-approval-card button:has-text("Approve")',
        why: 'no approval card rendered',
        timeoutMs: 60000,
      },
      focus: 'app-approval-card article',
    },
  ])(page, config, '', ctx);
  await clickThenAwaitReply(page, config, 'app-approval-card button:has-text("Approve")', 'Approve');
};

/**
 * Pausing the Agent for Input: the interrupt panel shows the agent's question
 * and choices; picking one resumes the run.
 */
export const runPausingForInputAction: PageActionHandler = async (page, config, _root, ctx) => {
  await stepsHandler('Pausing the Agent for Input', [
    {
      label: 'agent pauses',
      prompt: 0,
      awaitReply: false,
      waitMs: 1500,
      expect: { selector: 'app-interrupt-panel section h2', why: 'no interrupt panel', timeoutMs: 60000 },
      focus: 'app-interrupt-panel section',
    },
  ])(page, config, '', ctx);
  await clickThenAwaitReply(
    page,
    config,
    'app-interrupt-panel section button:not(:has-text("Cancel"))',
    'first choice',
  );
};

/** Headless Interrupts: the approve/reject bar for the `ticketing` agent; approve files the ticket. */
export const runHeadlessInterruptsAction: PageActionHandler = async (page, config, _root, ctx) => {
  await stepsHandler('Headless Interrupts', [
    {
      label: 'agent pauses',
      prompt: 0,
      awaitReply: false,
      waitMs: 1500,
      expect: { selector: 'app-ticket-approval section', why: 'no approval bar', timeoutMs: 60000 },
      focus: 'app-ticket-approval section',
    },
  ])(page, config, '', ctx);
  await clickThenAwaitReply(page, config, 'app-ticket-approval button:has-text("Approve")', 'Approve');
};

// ── Agent capabilities › Built-in Agent ─────────────────────────────────────

/** Model Selection: the picker's default (OpenAI), then the Anthropic agent. */
export const runModelSelectionAction: PageActionHandler = async (page, config, _root, ctx) => {
  const [first, second] = promptsFor(config);
  await chatTurn(page, config, first, { inputSelector: COPILOT_TEXTAREA, timeoutMs: 15000 });
  console.log('   agent → builtin-model-anthropic');
  await humanSelect(page, '#agent-picker', 'builtin-model-anthropic');
  await waitForDomSettled(page, { settleMs: 800, timeoutMs: 15000 });
  await chatTurn(page, config, second, { inputSelector: COPILOT_TEXTAREA, timeoutMs: 15000 });
};

// ── Backend › Runtime ───────────────────────────────────────────────────────

/** Write your own AG-UI agent: EchoAgent, then SupportAgent (its clone override). */
export const runCustomAgUiAgentAction = stepsHandler('Write your own AG-UI agent', [
  { variant: 'backend-echo', prompt: 0 },
  { variant: 'backend-support', prompt: 1 },
]);

/**
 * Components and surfaces sub-pages (React-sidebar pages, Angular tab; added 2026-12-08). A
 * render_ui turn can end with a surface and no prose, so each waits for the page's feature (the
 * surface it renders) instead of for reply text. Selectors: frontend-genui/src/app/<sub>/.
 */
const surfaceStep = (name: string, selector: string, why: string) =>
  stepsHandler(name, [
    { label: name, prompt: 0, awaitReply: false, waitMs: 6000, expect: { selector, why, timeoutMs: 240000 }, focus: selector },
  ]);

export const runGenuiSurfacesAction = surfaceStep('Surfaces', '[data-testid="featured-section"] app-product-card', 'no ProductCard rendered in the featured target');
export const runGenuiCatalogsAction = surfaceStep('Catalogs', 'copilot-chat app-product-card', 'no catalog ProductCard rendered in the chat');
export const runGenuiStandardCatalogAction = surfaceStep('Standard catalog', 'copilot-chat app-card', 'no Card drawn by the MyCard override');
export const runGenuiStateAndActionsAction = stepsHandler('State and actions', [
  {
    label: 'ProductCard',
    prompt: 0,
    awaitReply: false,
    waitMs: 4000,
    expect: { selector: '[data-testid="product-card"]', why: 'no ProductCard rendered', timeoutMs: 240000 },
    // addToCart (registerGenerativeUIFunction) fills CartStore; bind.inCart reads it back into the card.
    thenClicks: [{ selector: '[data-testid="product-card"] button:has-text("Add to cart")' }],
  },
  {
    label: 'Cart updated',
    expect: [
      { selector: '[data-testid="cart"] p:has-text("×")', why: 'addToCart never reached CartStore', timeoutMs: 15000 },
      { selector: '[data-testid="in-cart"]:has-text("in cart: 1")', why: 'bind.inCart did not follow the cart', timeoutMs: 15000 },
    ],
    focus: '[data-testid="product-card"]',
  },
]);
export const runGenuiThemingAction = surfaceStep('Theming', 'copilot-chat .a2ui-surface button:has-text("Accept")', 'no themed Accept button rendered');
export const runGenuiTransportsAction = surfaceStep('Transports', 'copilot-chat .a2ui-surface table', 'no standard-catalog table rendered');
export const runGenuiMarkdownModeAction = surfaceStep('Markdown mode', 'copilot-chat input[type="range"]', 'no slider rendered from an a2ui fence');
export const runGenuiFromA2uiAction = surfaceStep('Adopt from A2UI', 'copilot-chat [data-testid="airport"]', 'no Airport rendered from the converted catalog');
