/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  ADAPT THIS DIRECTORY
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * What the recorder *does* on each demo page once it is open.
 *
 * The registry lives here rather than in `core/` on purpose: adding or removing
 * a page must never mean editing frozen code. A page with no entry falls back
 * to `runStandardAction` — type the prompt, submit, wait for the reply — which
 * is right for most pages. Write a handler only when a page needs more than
 * that: switching tabs, clicking an approval button, opening a panel.
 *
 * ── How this map was built (Angular port, 2026-11-19) ──────────────────────
 * Every handler lives in `cls.actions.ts` and was written against that
 * demo's own markup in `frontend/src/app/pages/demos/<route>.demo.ts` and the
 * feature it mounts from `frontend/src/app/features/<route>/` — the button
 * labels it clicks and the custom elements it requires. The Vue reference's
 * `vue.steps.ts` was not copied: it drives Vue DOM this app does not have.
 *
 * Handlers should build on the helpers in `core/actions.ts`:
 *
 *   sendPrompt(page, prompt, opts)          types and submits, returns the
 *                                           assistant-message count from before
 *                                           submitting
 *   waitForAgentResponseCompletion(...)     waits for the reply to finish, and
 *                                           throws if none ever arrives
 *   promptsFor(config)                      the page's prompts[] , or [prompt]
 *
 * Pass that returned count into waitForAgentResponseCompletion on multi-turn
 * pages, or the previous turn's reply is mistaken for this one's.
 */

import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from './page-ready';

import * as ng from './cls.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  'prebuilt-components': ng.runPrebuiltAction,
  slots: ng.runSlotsAction,
  'headless-ui': ng.runHeadlessUiAction,
  'threads-drawer': ng.runThreadsDrawerAction,
  'headless-threads': ng.runHeadlessThreadsAction,
  'frontend-tools': ng.runFrontendToolsAction,
  'components-as-tools': ng.runComponentsAsToolsAction,
  'tool-call-rendering': ng.runToolCallRenderingAction,
  'shared-state': ng.runSharedStateAction,
  'human-in-the-loop': ng.runHitlAction,
  'pausing-for-input': ng.runPausingForInputAction,
  'headless-interrupts': ng.runHeadlessInterruptsAction,
  'model-selection': ng.runModelSelectionAction,
  // Components and surfaces sub-pages (added 2026-12-08): wait for the surface, not reply text.
  'generative-ui-components-surfaces': ng.runGenuiSurfacesAction,
  'generative-ui-components-catalogs': ng.runGenuiCatalogsAction,
  'generative-ui-components-standard-catalog': ng.runGenuiStandardCatalogAction,
  'generative-ui-components-state-and-actions': ng.runGenuiStateAndActionsAction,
  'generative-ui-components-theming': ng.runGenuiThemingAction,
  'generative-ui-components-transports': ng.runGenuiTransportsAction,
  'generative-ui-components-markdown-mode': ng.runGenuiMarkdownModeAction,
  'generative-ui-components-from-a2ui': ng.runGenuiFromA2uiAction,
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  // One gate for every page, including the ones that fall through to
  // runStandardAction. The engine waits for the route to respond and for
  // `chatReady` to be visible, but a dev server compiles client chunks lazily,
  // so markup can be on screen before anything is wired to it -- and a prompt
  // typed into an unhydrated input goes nowhere. Handlers that remount a chat
  // mid-run (tab switches) call waitForDomSettled again themselves.
  await waitForPageReady(page, { label: config.id, route: config.route });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
