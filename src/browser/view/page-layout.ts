/**
 * The layout of the page area (D-396), as a store a screen subscribes to: the phone layout below a page
 * area of `PHONE_BELOW`, read as `phoneLayout` of over-screen.tsx reads it, and the computer layout from
 * it on. It follows the window's `resize` while a screen listens, and tells a listener only where the
 * layout changed, so a screen draws again at a crossing of the threshold and at no other resize. The
 * page makes one and gives it to the screens that lay themselves out by it; a screen given none stands
 * in the computer layout, the one `COMPUTER_LAYOUT` gives. It holds no React; nothing runs when the
 * module is imported.
 */
import { phoneLayout } from "./over-screen.js";

/** The layout of the page area: the computer one, or the phone one below its threshold (D-396). */
export type PageLayout = "computer" | "phone";

/** What a screen reads the layout through, as an external store: `subscribe` and `snapshot` apart. */
export type PageLayoutStore = {
  /** Calls `listener` after each change of the layout and returns the way to stop. */
  subscribe: (listener: () => void) => () => void;
  snapshot: () => PageLayout;
};

/** The layout as the page area gives it now. */
function read(): PageLayout {
  return phoneLayout() ? "phone" : "computer";
}

/** The layout of a screen the page gives no layout: the computer one, whatever the page area. */
export const COMPUTER_LAYOUT: PageLayoutStore = {
  subscribe: () => () => undefined,
  snapshot: () => "computer",
};

/**
 * The layout of the page area of the window. While no listener stands, the snapshot reads the page
 * area at each call; the first listener starts the watch of `resize`, and the last to stop ends it.
 */
export function createPageLayout(): PageLayoutStore {
  const listeners = new Set<() => void>();
  let layout = read();

  function follow(): void {
    const next = read();
    if (next === layout) return;
    layout = next;
    for (const listener of [...listeners]) listener();
  }

  return {
    subscribe(listener) {
      if (listeners.size === 0) {
        layout = read();
        window.addEventListener("resize", follow);
      }
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("resize", follow);
      };
    },
    snapshot: () => (listeners.size === 0 ? read() : layout),
  };
}
