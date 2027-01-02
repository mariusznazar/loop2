/**
 * What of the page a part of the view watches while it draws: a media query, such as the system's
 * setting for reduced motion, and whether the tab is in front. Nothing runs when the module is
 * imported.
 */

/** A value the page gives, and how to hear that it changed. */
export type Watched<Value> = {
  value: () => Value;
  watch: (changed: () => void) => () => void;
};

/** The system's setting that asks for less motion. */
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** A media query; it never holds where the browser has no media queries. */
export function watchedQuery(view: Window, query: string): Watched<boolean> {
  const list =
    typeof view.matchMedia === "function" ? view.matchMedia(query) : null;
  return {
    value: () => list?.matches ?? false,
    watch(changed) {
      list?.addEventListener("change", changed);
      return () => list?.removeEventListener("change", changed);
    },
  };
}

/** Whether the tab of the page is in front. */
export function watchedTab(page: Document): Watched<boolean> {
  return {
    value: () => page.visibilityState !== "hidden",
    watch(changed) {
      page.addEventListener("visibilitychange", changed);
      return () => page.removeEventListener("visibilitychange", changed);
    },
  };
}
