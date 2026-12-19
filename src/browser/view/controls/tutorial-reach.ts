/**
 * The reach, the keys and the focus of a hint of the tutorial, which both its shared controls, the step and the
 * window, take (D-529, D-482, D-501). Nothing runs when the module is imported.
 *
 * A step of a first visit or of the first map run and a window are modal: while one stands, the parts of the page it
 * is given — the header with the menu bar and the block of the screens — are out of the reach of a click, a touch and
 * the keyboard, and only its own buttons answer. The reach is taken by stopping, in the capture phase on the window,
 * before any handler of the page hears them, the presses of the mouse, of a pointer and of a finger whose target lies
 * in such a part, and the click is cancelled too, so that a link is not followed; and a focus that comes into such a
 * part goes back to the hint, so neither Tab nor a script of the page leaves a control under it to answer Enter.
 * `inert` would take the same reach, but a part that is inert takes no wheel and no finger either, so the strip of a
 * region, which the first step of Mapy lights up and invites the player to scroll, would stand still; the wheel, the
 * movement of a finger and every key are left alone here, so the page and every frame in it keep scrolling (D-529).
 * The row of warnings under the menu bar holds no control, so nothing of it needs keeping in reach; it lies over the
 * dimming by the stylesheet of the step.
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

/** What takes the focus by the keyboard or a click; a container with `tabindex` -1 takes it only from a script. */
const TAKES_FOCUS =
  "button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex]:not([tabindex='-1'])";

/** Whether the target of `event` is a node inside one of `parts`. */
function inParts(parts: readonly HTMLElement[], event: Event): boolean {
  const target = event.target;
  if (target === null || !("nodeType" in target)) return false;
  return parts.some((part) => part.contains(target as Node));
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
 * the reach back. Nothing but the presses and the focus is touched, so the page keeps scrolling.
 */
export function holdOutOfReach(
  parts: readonly HTMLElement[],
  hint: HTMLElement,
): () => void {
  const view = hint.ownerDocument.defaultView;
  if (view === null || parts.length === 0) return () => {};
  function stopPress(event: Event): void {
    if (!inParts(parts, event)) return;
    event.stopImmediatePropagation();
    if (ACTIVATIONS.has(event.type)) event.preventDefault();
  }
  function keepFocus(event: Event): void {
    if (!inParts(parts, event)) return;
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

  // Escape, heard on the window in the capture phase, before any handler of the page.
  useLayoutEffect(() => {
    const view = frame.current?.ownerDocument.defaultView ?? null;
    if (view === null) return;
    const page: Document = view.document;
    function onKeyDown(event: KeyboardEvent): void {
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
