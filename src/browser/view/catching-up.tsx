/**
 * The notice of a long catch-up (D-240): one line, „Przeliczam zdarzenia”, over the game while the
 * missed minutes are computed. The game under it holds the state from before the catch-up and takes no
 * act, so the notice keeps every press and every key from the page, keeps the wheel and a finger from
 * scrolling it and holds the focus, as a modal hint of the tutorial does, and a reader of the screen
 * reads its line when it takes the focus.
 *
 * It is a root of React of its own behind one boundary, `createCatchingUp` (D-407), which stands it at
 * the end of the body, over whatever else the page draws there; the call that takes it away gives the
 * focus back. Nothing runs when the module is imported.
 */
import { useId, type RefObject } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { holdOutOfReach } from "./controls/tutorial-reach.js";
import { focusContainer } from "./screen-registry.js";

const CATCHING_UP_TEXT = "Przeliczam zdarzenia";

/** The events of the keyboard, which no handler of the page hears while the notice stands. */
const KEYS = ["keydown", "keypress", "keyup"] as const;

/** The events by which the wheel and a finger scroll the page. */
const SCROLLS = ["wheel", "touchmove"] as const;

/**
 * The keys with which the browser itself moves the focus or the page under the notice. The others keep
 * what the browser does with them, such as a reload of the page.
 */
const MOVING_KEYS: ReadonlySet<string> = new Set([
  "Tab",
  " ",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "PageUp",
  "PageDown",
  "Home",
  "End",
]);

export type CatchingUpOptions = {
  /** Called as the notice goes, where the element that held the focus before it is gone or there was none. */
  onFocusLost(): void;
};

export type CatchingUp = {
  /** Takes the notice out of the page and gives the focus back. Calling it again does nothing. */
  dispose(): void;
};

type NoticeProps = { frameRef: RefObject<HTMLDivElement | null> };

function Notice({ frameRef }: NoticeProps) {
  const lineId = useId();
  return (
    <div
      ref={frameRef}
      className="catching-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby={lineId}
      tabIndex={-1}
    >
      <p className="catching-up-line" id={lineId}>
        {CATCHING_UP_TEXT}
      </p>
    </div>
  );
}

/**
 * Keeps the presses, the keys, the scrolling and the focus of the whole page at `frame`; returns the call that gives
 * them back. The page may move the focus while the notice stands, as it does when it places a new
 * game: `onFocus` is told where to, and the focus comes back to the notice.
 */
function holdPage(
  frame: HTMLElement,
  onFocus: (target: HTMLElement) => void,
): () => void {
  function hearFocus({ target }: FocusEvent): void {
    if (!frame.contains(target as HTMLElement)) onFocus(target as HTMLElement);
  }
  function stopKey(event: KeyboardEvent): void {
    event.stopImmediatePropagation();
    const chord = event.ctrlKey || event.altKey || event.metaKey;
    if (!chord && MOVING_KEYS.has(event.key)) event.preventDefault();
  }
  // With Ctrl the wheel zooms the page, which stays the browser's own, as its shortcuts do.
  function stopScroll(event: Event): void {
    if (!(event as WheelEvent).ctrlKey) event.preventDefault();
  }
  // Heard before `holdOutOfReach`, which stops the event.
  window.addEventListener("focusin", hearFocus, true);
  for (const type of KEYS) window.addEventListener(type, stopKey, true);
  // Not passive: a passive listener may not stop the scrolling.
  for (const type of SCROLLS)
    window.addEventListener(type, stopScroll, {
      capture: true,
      passive: false,
    });
  const giveReachBack = holdOutOfReach([document.body], frame);
  return () => {
    window.removeEventListener("focusin", hearFocus, true);
    for (const type of KEYS) window.removeEventListener(type, stopKey, true);
    for (const type of SCROLLS)
      window.removeEventListener(type, stopScroll, true);
    giveReachBack();
  };
}

/** Stands the notice over the page at once, its first render being synchronous. */
export function createCatchingUp(options: CatchingUpOptions): CatchingUp {
  const host = document.createElement("div");
  const root = createRoot(host);
  const frameRef: RefObject<HTMLDivElement | null> = { current: null };
  flushSync(() => {
    root.render(<Notice frameRef={frameRef} />);
  });
  document.body.append(host);
  let focused = document.activeElement as HTMLElement | null;
  let giveBack: (() => void) | null = null;
  const frame = frameRef.current;
  if (frame !== null) {
    giveBack = holdPage(frame, (target) => {
      focused = target;
    });
    focusContainer(frame);
  }
  let disposed = false;
  return {
    dispose(): void {
      if (disposed) return;
      disposed = true;
      giveBack?.();
      if (focused !== null && focused !== document.body && focused.isConnected)
        focusContainer(focused);
      const returned = document.activeElement === focused;
      root.unmount();
      host.remove();
      if (!returned || focused === document.body) options.onFocusLost();
    },
  };
}
