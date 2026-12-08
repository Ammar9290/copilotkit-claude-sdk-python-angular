import { signal } from "@angular/core";
import type { GenerativeUIErrorInfo } from "@copilotkit/angular/generative-ui";

/** ADDED (harness): the page's onError also feeds this on-page log, as the React harness does. */
export const errors = signal<string[]>([]);

export function reportError(info: GenerativeUIErrorInfo) {
  errors.update((prev) => [`${info.kind} · ${info.surfaceId ?? "?"} · ${info.error.message}`, ...prev].slice(0, 5));
}
