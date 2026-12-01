/**
 * Harness glue, not from the docs.
 *
 * "Write your own AG-UI agent" (https://docs.copilotkit.ai/angular/claude-sdk-python/backend/custom-ag-ui-agent,
 * section "Override `clone` when the agent has its own fields") declares the
 * `SupportClient` interface but never implements it. This is the smallest
 * client that satisfies it without an API key: it waits a moment, honours the
 * abort signal, and answers from a fixed table. The point of the page is that
 * this object, set in `SupportAgent`'s constructor, survives the runtime's
 * per-request `clone()`.
 */
import type { SupportClient } from './support-agent';

const ANSWERS: Record<string, string> = {
  refund: 'Refunds are processed within 5 business days of approval.',
  hours: 'Support is staffed 09:00 to 17:00 UTC, Monday to Friday.',
  password: 'Use "Forgot password" on the sign-in page to get a reset link.',
};

export const cannedSupportClient: SupportClient = {
  answer(question, signal) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const topic = Object.keys(ANSWERS).find((key) => question.toLowerCase().includes(key));
        resolve(
          topic
            ? `[support client] ${ANSWERS[topic]}`
            : `[support client] I can answer questions about: ${Object.keys(ANSWERS).join(', ')}.`,
        );
      }, 400);
      signal.addEventListener('abort', () => {
        clearTimeout(timer);
        reject(new Error('aborted'));
      });
    });
  },
};
