/**
 * ADDED (harness, 2026-12-08): the Components and surfaces SUB-pages. `provideGenerativeUI` belongs
 * in the ROOT providers and each sub-page needs its own (another catalog, theme or transport), so
 * each is its own root, picked by URL path in main.ts (as the claude-sdk-typescript and
 * deepagents-js Angular harnesses do). "/" still boots the main page.
 */
import type { ApplicationConfig, Type } from "@angular/core";

type SubPage = { Root: Type<unknown>; appConfig: ApplicationConfig; before?: () => void };

const load = (p: Promise<{ Root: Type<unknown> }>, c: Promise<{ appConfig: ApplicationConfig }>, before?: () => void) =>
  Promise.all([p, c]).then(([page, config]) => ({ Root: page.Root, appConfig: config.appConfig, before }));

export const SUB_PAGES: Record<string, () => Promise<SubPage>> = {
  "/surfaces": () => load(import("./surfaces/page"), import("./surfaces/app.config")),
  "/catalogs": () => load(import("./catalogs/page"), import("./catalogs/app.config")),
  "/standard-catalog": () => load(import("./standard-catalog/page"), import("./standard-catalog/app.config")),
  "/state-and-actions": () => load(import("./state-and-actions/page"), import("./state-and-actions/app.config")),
  "/theming": () =>
    import("./theming/dark-mode").then((m) =>
      load(import("./theming/page"), import("./theming/app.config"), m.applyDarkModeScript),
    ),
  "/transports": () => load(import("./transports/page"), import("./transports/app.config")),
  "/markdown-mode": () => load(import("./markdown-mode/page"), import("./markdown-mode/app.config")),
  "/from-a2ui": () => load(import("./from-a2ui/page"), import("./from-a2ui/app.config")),
};

/** A sub-page that throws while it loads shows the error on the page (the console has it too). */
export function showLoadError(err: unknown) {
  const pre = document.createElement("pre");
  pre.setAttribute("data-testid", "load-error");
  pre.style.cssText = "color:#e11d48;padding:1rem;white-space:pre-wrap";
  pre.textContent = String(err instanceof Error ? `${err.name}: ${err.message}` : err);
  document.body.appendChild(pre);
}
