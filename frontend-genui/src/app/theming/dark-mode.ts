/**
 * "Dark mode" (Angular tab): the page's src/index.html <head> script, verbatim body.
 * CHANGED: run from this route's bootstrap instead of index.html, which every page of this app
 * shares (main page included); it still runs before the app renders.
 */
export function applyDarkModeScript() {
  (() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => document.documentElement.classList.toggle("dark", media.matches);
    apply();
    media.addEventListener("change", apply);
  })();
}
