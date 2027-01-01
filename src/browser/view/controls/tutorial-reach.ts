/**
 * The reach, the keys and the focus of a hint of the tutorial, which both its shared controls, the step and the
 * window, take (D-529, D-482, D-501), what tells a press on a hint from a click outside what the player opened
 * (D-1130), and the scroll of the page a hint makes, which is told apart from a scroll by the player. Nothing runs
 * when the module is imported.
 *
 * A step of a first visit or of the first map run and a window are modal: while one stands, the parts of the page it
 * is given — the header with the menu bar and the block of the screens — are out of the reach of a click, a touch and
 * the keyboard, and only its own buttons answer, with „Zamknij” of a sentence of a loss (below). The reach is taken by stopping, in the capture phase on the window,
 * before any handler of the page hears them, the presses of the mouse, of a pointer and of a finger whose target lies
 * in such a part, and the click is cancelled too, so that a link is not followed; and a focus that comes into such a
 * part goes back to the hint, so neither Tab nor a script of the page leaves a control under it to answer Enter.
 * `inert` would take the same reach, but a part that is inert takes no wheel and no finger either, so the strip of a
 * region, which the first step of Mapy lights up and invites the player to scroll, would stand still; the wheel, the
 * movement of a finger and every key of scrolling are left alone here, so the page and every frame in it keep
 * scrolling (D-529).
 * The row of warnings under the menu bar holds no control, so nothing of it needs keeping in reach; it lies over the
 * dimming by the stylesheet of the step.
 *
 * A sentence of a loss above the screens (`page-sentences.tsx`, D-286) lies over the dimming too, and its „Zamknij” is
 * the one control of the page that answers under a modal hint: its presses and its focus are let through. The hint is
 * drawn at the end of the body, so the browser's own Tab goes from its last button out of the page, and from its first
 * one back into a part out of reach; while such a sentence stands, Tab and Shift+Tab are therefore moved here, round
 * the buttons of the hint and „Zamknij”. „Zamknij” gives the focus to the screen before it leaves, and at a modal hint
 * the screen, out of reach, hands it on to the hint's frame.
 *
 * At a modal hint Escape does nothing: it is stopped before any handler of the page hears it, so it neither presses a
 * button of the hint nor closes what lies under the dimming. At a step of a later moment it presses „Rozumiem”, save
 * where a block the player opened stands — the menu „⋯”, a block over the screen or the menu „Konto” —, whose own
 * handler closes it at that Escape, so the step only at the next.
 *
 * A modal hint takes the focus on its own frame when it stands, and again when it stands at a new element, so a
 * reader of the screen begins at it; a step of a later moment takes none. When a hint closes while the focus stands
 * in it, or has fallen to the page, the focus goes to the element it lit where that takes focus, else to the
 * screen's container, which takes the focus from a script, never to the page (the styleguide's rule "Focus does not
 * fall to the page").
 */
import { useLayoutEffect, useRef, type RefObject } from "react";

/** The presses whose target, in a part out of reach, no handler of the page hears. */
const PRESSES = [
  "pointerdown",
  "pointerup",
  "mousedown",
  "mouseup",
  "touchstart",
  "touchend",
  "click",
  "dblclick",
  "auxclick",
] as const;

/** The presses whose default, the following of a link or the toggling of a box, is cancelled too. */
const ACTIVATIONS: ReadonlySet<string> = new Set([
  "click",
  "dblclick",
  "auxclick",
]);

/**
 * The open blocks the player opened, each of which closes at Escape by a handler of its own: the menu of „⋯”
 * (`react-more-menu.tsx`), the block over the screen (`over-screen.tsx`) and the menu „Konto” (`menu-bar.tsx`).
 */
const OPENED_BLOCKS = ".more-menu-block, .over-screen, .account-menu-block";

/** The frames of the two shared controls of a hint, the step and the window, which both stand in the body. */
const HINT_FRAMES = ".tutorial-step, .tutorial-window";

/**
 * Whether `event` is a press on a hint. A hint stands outside every block and menu, yet such a press is no click
 * outside what the player opened (D-1130), so whatever closes at a click outside asks this first.
 */
export function onHint(event: Event): boolean {
  return event
    .composedPath()
    .some(
      (node) => "matches" in node && (node as Element).matches(HINT_FRAMES),
    );
}

/** What the player does before the page scrolls by their hand. */
const PLAYER_ACTS = ["touchstart", "pointerdown", "wheel", "keydown"] as const;

/** The pages a hint is scrolling at this moment. */
const scrolledByHint = new WeakSet<Document>();

/**
 * Scrolls the page of `window` down by `by` for a hint, and marks the page as scrolled by a hint until that scroll
 * ends or the player acts. The mark lasts that long, not for one `scroll` event, since the scroll is smooth while a
 * step stands; `behavior` "instant" scrolls before anything else changes the page.
 */
export function scrollPageForHint(
  window: Window,
  by: number,
  behavior?: ScrollBehavior,
): void {
  const { document } = window;
  function over(): void {
    scrolledByHint.delete(document);
    window.removeEventListener("scrollend", over);
    for (const type of PLAYER_ACTS)
      window.removeEventListener(type, over, true);
  }
  scrolledByHint.add(document);
  window.addEventListener("scrollend", over);
  for (const type of PLAYER_ACTS) window.addEventListener(type, over, true);
  window.scrollTo({
    top: window.scrollY + by,
    ...(behavior === undefined ? {} : { behavior }),
  });
}

/** Whether a scroll of `document` at this moment is one a hint makes, not one by the player. */
export function hintScrolls(document: Document): boolean {
  return scrolledByHint.has(document);
}

/** What takes the focus by the keyboard or a click; a container with `tabindex` -1 takes it only from a script. */
const TAKES_FOCUS =
  "button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex]:not([tabindex='-1'])";

/** A sentence of a loss with its „Zamknij”, and the row that holds the page's sentences (`page-sentences.tsx`). */
const LOSS = ".page-loss";
const SENTENCES_ROW = ".page-sentences";

/** The sentences of a loss that stand above the screens, which a hint keeps off and leaves light (D-529, D-536). */
export function lossSentences(document: Document): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>(LOSS)];
}

/**
 * Watches with `observer` the row of the page's sentences, whose size changes when a sentence comes or leaves: what
 * stands below it then moves, with no scroll and no change of its own size that would tell the hint.
 */
export function watchSentences(
  observer: ResizeObserver | null,
  document: Document,
): void {
  const row = document.querySelector(SENTENCES_ROW);
  if (row !== null) observer?.observe(row);
}

/** The box of the row of a journey that waits (`menu-bar.tsx`), which holds the row while there is one. */
const JOURNEY_SIGN_HOST = ".journey-sign-host";

/**
 * Calls `again` when the row of a journey that waits comes or leaves, which a journey does on its own while a hint
 * stands: what stands below it moves, and the menu bar above it gives up or takes back a row on a phone. The box of
 * the row has no size that could be watched. Returns the call that ends it.
 */
export function watchJourneySign(
  document: Document,
  again: () => void,
): () => void {
  const host = document.querySelector(JOURNEY_SIGN_HOST);
  const view = document.defaultView;
  if (host === null || view === null) return () => {};
  const observer = new view.MutationObserver(again);
  observer.observe(host, { childList: true });
  return () => observer.disconnect();
}

/** Whether the target of `event` is a node inside one of `parts`, „Zamknij” of a sentence of a loss left out. */
function outOfReachOf(parts: readonly HTMLElement[], event: Event): boolean {
  const target = event.target;
  if (target === null || !("nodeType" in target)) return false;
  const node = target as Node;
  const element = node.nodeType === 1 ? (node as Element) : node.parentElement;
  if (element?.closest(`${LOSS} button`)) return false;
  return parts.some((part) => part.contains(node));
}

/**
 * Moves the focus at Tab, or at Shift+Tab back, round the buttons of `hint` and „Zamknij” of each sentence of a loss;
 * where none of them stands, the key is left to the browser. The focus comes with its ring and scrolls its button into
 * sight, as the browser's own Tab does.
 */
function goRound(event: KeyboardEvent, hint: HTMLElement): void {
  if (event.key !== "Tab" || event.ctrlKey || event.altKey || event.metaKey)
    return;
  const document = hint.ownerDocument;
  const closes = [
    ...document.querySelectorAll<HTMLElement>(`${LOSS} button:not(:disabled)`),
  ];
  if (closes.length === 0) return;
  const round = [...hint.querySelectorAll<HTMLElement>(TAKES_FOCUS), ...closes];
  const at = round.findIndex((each) => each === document.activeElement);
  const last = round.length - 1;
  const next = event.shiftKey
    ? at <= 0
      ? last
      : at - 1
    : at === last
      ? 0
      : at + 1;
  event.preventDefault();
  round[next].focus({ focusVisible: true });
}

/**
 * Moves the focus to `element` without scrolling the page, with no ring unless the focus came from the keyboard: the
 * element that held it shows its own ring (D-47), as the screens move the focus to their container.
 */
function focusQuietly(element: HTMLElement): void {
  const fromKeyboard =
    element.ownerDocument.activeElement?.matches(":focus-visible") === true;
  element.focus({ preventScroll: true, focusVisible: fromKeyboard });
}

/** Where the focus goes after a hint at `home` closes: `home` where it takes focus, else its screen's container. */
function focusAfter(home: HTMLElement): HTMLElement | null {
  if (!home.isConnected) return null;
  if (home.matches(TAKES_FOCUS)) return home;
  return home.closest<HTMLElement>("[tabindex='-1']");
}

/**
 * Takes `parts` out of the reach of a press and of the focus, which goes back to `hint`; returns the call that gives
 * the reach back. „Zamknij” of a sentence of a loss stays in reach. Nothing but the presses and the focus is touched,
 * so the page keeps scrolling.
 */
export function holdOutOfReach(
  parts: readonly HTMLElement[],
  hint: HTMLElement,
): () => void {
  const view = hint.ownerDocument.defaultView;
  if (view === null || parts.length === 0) return () => {};
  function stopPress(event: Event): void {
    if (!outOfReachOf(parts, event)) return;
    event.stopImmediatePropagation();
    if (ACTIVATIONS.has(event.type)) event.preventDefault();
  }
  function keepFocus(event: Event): void {
    if (!outOfReachOf(parts, event)) return;
    event.stopImmediatePropagation();
    focusQuietly(hint);
  }
  for (const type of PRESSES) view.addEventListener(type, stopPress, true);
  view.addEventListener("focusin", keepFocus, true);
  return () => {
    for (const type of PRESSES) view.removeEventListener(type, stopPress, true);
    view.removeEventListener("focusin", keepFocus, true);
  };
}

export type TutorialReachOptions = {
  /** The frame of the hint: the frame of a step or the window. */
  frame: RefObject<HTMLElement | null>;
  /** Whether the hint is modal: a step of a first visit or of the first map run, or a window. */
  modal: boolean;
  /** The parts of the page a modal hint takes out of reach, such as the header and the block of the screens. */
  outOfReach: readonly HTMLElement[];
  /**
   * The element the hint lights up, or, for a window, the screen it stands over: a new one is a new hint, which
   * takes the focus again, and the focus goes to it, or to its screen's container, when the hint closes.
   */
  home: HTMLElement;
  /** Whether the frame stands visible, so that it can take the focus. */
  stands: boolean;
  /** What Escape presses at a step of a later moment, its „Rozumiem”. */
  onEscape: () => void;
};

/** Holds the reach, the keys and the focus of a hint while it stands, as the module's comment gives them. */
export function useTutorialReach({
  frame,
  modal,
  outOfReach,
  home,
  stands,
  onEscape,
}: TutorialReachOptions): void {
  const latest = useRef({ home, onEscape });
  useLayoutEffect(() => {
    latest.current = { home, onEscape };
  });

  // The reach, given back before the focus returns at the close (the effect below), since the element the focus
  // returns to stands in a part out of reach.
  useLayoutEffect(() => {
    const hint = frame.current;
    if (!modal || hint === null) return;
    return holdOutOfReach(outOfReach, hint);
  }, [frame, modal, outOfReach]);

  // The focus that returns when the hint closes, from where it stood in the hint or from the page it fell to.
  useLayoutEffect(() => {
    const hint = frame.current;
    if (hint === null) return;
    return () => {
      const document = hint.ownerDocument;
      const focused = document.activeElement;
      if (
        focused !== null &&
        focused !== document.body &&
        !hint.contains(focused)
      )
        return;
      const target = focusAfter(latest.current.home);
      if (target !== null) focusQuietly(target);
    };
  }, [frame]);

  // The focus a modal hint takes when it stands, and when it stands at a new element.
  useLayoutEffect(() => {
    const hint = frame.current;
    if (modal && stands && hint !== null) focusQuietly(hint);
  }, [frame, modal, stands, home]);

  // Escape, and at a modal hint Tab beside a sentence of a loss, heard on the window in the capture phase, before any
  // handler of the page.
  useLayoutEffect(() => {
    const view = frame.current?.ownerDocument.defaultView ?? null;
    if (view === null) return;
    const page: Document = view.document;
    function onKeyDown(event: KeyboardEvent): void {
      const hint = frame.current;
      if (modal && hint !== null) goRound(event, hint);
      if (event.key !== "Escape") return;
      if (modal) {
        event.stopImmediatePropagation();
        return;
      }
      if (page.querySelector(OPENED_BLOCKS) !== null) return;
      latest.current.onEscape();
    }
    view.addEventListener("keydown", onKeyDown, true);
    return () => {
      view.removeEventListener("keydown", onKeyDown, true);
    };
  }, [frame, modal]);
}
