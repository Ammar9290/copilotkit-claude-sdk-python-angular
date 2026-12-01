/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  ADAPT THIS FILE — 2 of 3
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * The DOM contract: how the recorder finds the chat surface it has to drive.
 *
 * This is the file that changes when the *frontend* changes rather than the
 * backend — a React project using CopilotKit's prebuilt components and an
 * Angular one rendering its own chat need different answers here, even though
 * both document the same features.
 *
 * These are Playwright selectors, so `:has-text()` and friends are available.
 * Keep each one as narrow as the app allows; a selector that matches a wrapping
 * container will still "work" and then position the cursor somewhere useless.
 *
 * `npm run doctor --online` checks each of these against a live demo page and
 * reports which ones match nothing, so you find out here rather than by
 * watching seventeen videos.
 */

export interface SelectorContract {
  /** The prompt box. First match wins, so order matters. */
  chatInput: string;

  /**
   * Send control. Optional: when it matches nothing the recorder presses Enter,
   * which is what happens on CopilotKit v2 — its send button carries no `type`,
   * no `aria-label` and no text, only `cpk:` utility classes, so there is
   * nothing stable to target. `doctor --online` reports a no-match as a warning
   * rather than an error for that reason.
   *
   * Worth setting if this frontend has a targetable send button: the cursor then
   * visibly travels to it and clicks, which reads better on video.
   */
  chatSubmit: string;

  /**
   * Assistant messages, used to detect that a reply started and finished.
   * Must match *only* messages — matching a container makes every reply look
   * complete the instant it starts.
   *
   * Pages that replace the message view via a slot need their own selector;
   * pass it per-call rather than changing this default.
   */
  assistantMessage: string;

  /** Any of these appearing means the demo has rendered enough to drive. */
  chatReady: string;

  /** Doc page has painted enough to start reading. */
  docContentReady: string;

  /** Code blocks on the doc page, so the cursor can rest on one. */
  docCodeBlock: string;
}

/**
 * `@copilotkit/angular` 0.6.0, read from its shipped templates
 * (`node_modules/@copilotkit/angular/dist/fesm2022/copilotkit-angular.mjs`):
 *
 *   input   <copilot-chat-input> … <textarea copilotChatTextarea>   (no test id)
 *   send    <button type="button" aria-label="Send message">         inside copilot-chat-input
 *   reply   <div data-testid="copilot-assistant-message" role="article">  — one per message
 *   chat    <copilot-chat-view>
 *
 * Unlike `@copilotkit/vue`, the Angular input and send button carry no
 * `data-testid`, so they are scoped by the custom element instead: the popup,
 * the sidebar and the inline chat each render their own `copilot-chat-input`,
 * and an unscoped `textarea` would also catch the headless demo's composer.
 *
 * Pages that render their own messages pass a selector per call instead of
 * widening these:
 *   /slots          `article.answer`                 (assistantMessageComponent)
 *   /headless-ui    `article[data-role="assistant"]`, composer `textarea[aria-label="Message"]`
 */
export const SELECTORS: SelectorContract = {
  chatInput: 'copilot-chat-input textarea, textarea[aria-label="Message"], textarea',

  chatSubmit: 'copilot-chat-input button[aria-label="Send message"]',

  assistantMessage: '[data-testid="copilot-assistant-message"]',

  chatReady: 'copilot-chat-input textarea, copilot-chat-view, textarea, button, main',

  docContentReady: 'h1, article, main, pre',

  docCodeBlock: 'pre, figure pre, div[class*="code"]',
};
