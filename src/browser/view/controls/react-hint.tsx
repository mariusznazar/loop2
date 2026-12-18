/**
 * The frame of a hint of the tutorial, a shared control (D-44, D-482): the stack of the hints that
 * stand on a screen, drawn in one place that takes no height, each hint a block with its text and
 * its „✕” (`ReactButton`). A hint counts as shown once a part of its frame stands on the screen, and
 * while it stands the reachable controls of its screen whose boxes lie under its box are out of the
 * reach of the keyboard and the mouse: those before the stack in the page, which a frame laid upward
 * lies over, those after it, and those below its area, where a stack taller than the area lies over
 * them; a stack in a hidden part of the page, or not in the page, does neither. A window of a rule
 * that lies over the stack (`over`) hides what of the frames lies under it; while it stands it takes
 * out of reach each „✕” it covers whole, leaving in reach one a part of which is in sight, and counts
 * no frame it covers whole (Choice C18, D-288, D-482). A stack under which such a window may open in
 * the very act that draws it counts its frames in the next frame of the page. Where a frame that holds
 * the focus goes, the focus goes to a control at its place, and where a screen gives the focus to a
 * control a frame holds out of reach, `focusClearOfHints` gives it to the „✕” of that frame, never to
 * the page. The control knows no game: it takes texts and identifiers. Its look stands in
 * `styles.css`. Nothing runs when the module is imported.
 */
import { type RefObject, useLayoutEffect, useRef } from "react";
import { ReactButton } from "./react-button.js";

/** One hint of the stack: the identifier the screen gives it and the text it shows. */
export type HintText = { id: string; text: string };

export type ReactHintsProps = {
  /** The hints that stand now, in the order the stack shows them. */
  hints: readonly HintText[];
  /** Called with the identifier of the hint whose „✕” was pressed. */
  onClose: (id: string) => void;
  /** Called the first time a part of a hint's frame stands on the screen, anew where the hint left the stack and stands again. */
  onShown: (id: string) => void;
  /** The window of a rule lying over the stack while it stands, or null. */
  over: HTMLElement | null;
  /**
   * Whether `onShown` waits for the next frame of the page and reads the boxes there, once the act
   * that drew the stack is over: for a stack under which a window may open within that act, so that
   * a frame the window covers whole from its start is not reported (Choice C18).
   */
  countsNextFrame?: boolean;
};

/** The edges of a box as the page lays it out. */
type Span = { top: number; bottom: number; left: number; right: number };

/** Where a stack stood: the area of the screen it lies in, the element that held it and the one before it. */
type Place = { area: Element; parent: Element; before: Element | null };

/** The bit of `compareDocumentPosition` that says a node stands after the one asked (`Node.DOCUMENT_POSITION_FOLLOWING`). */
const FOLLOWING = 4;

/**
 * The elements a player reaches by the keyboard, the mouse or a touch. An element that is no control
 * and takes the focus from a script alone (`tabindex` -1), such as a heading, is none of them.
 */
const CONTROLS =
  'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])';

function spanOf(element: Element): Span {
  const { top, bottom, left, right } = element.getBoundingClientRect();
  return { top, bottom, left, right };
}

/**
 * Whether the box `part` lies under the box `cover`, a frame of a hint or a window of a rule: the
 * two meet from the top to the bottom. A part that only touches an edge does not. Pure.
 */
export function liesUnder(
  cover: Pick<Span, "top" | "bottom">,
  part: Pick<Span, "top" | "bottom">,
): boolean {
  return part.top < cover.bottom && part.bottom > cover.top;
}

/** Whether the box `part` lies wholly to one side of the box `frame`. Pure. */
function beside(frame: Span, part: Span): boolean {
  return part.right < frame.left || part.left > frame.right;
}

/** The area of the screen the stack `host` lies in; for a stack between the areas, the screen. */
function areaOf(host: Element): Element {
  return (
    host.closest(".screen-area") ??
    host.closest(".screen") ??
    host.ownerDocument.body
  );
}

/**
 * The screen the stack or the control `element` stands on, whose parts below an area a stack taller
 * than that area lies over; where no screen holds it, its area.
 */
function screenOf(element: Element): Element {
  return element.closest(".screen") ?? areaOf(element);
}

/** Whether the box `inner` lies whole between the top and the bottom of `outer`. Pure. */
function coveredBy(outer: Span, inner: Span): boolean {
  return outer.top <= inner.top && inner.bottom <= outer.bottom;
}

/**
 * The „✕” of the frame of a hint lying over `target`, a control a stack holds out of reach; null for
 * a control in reach, or one no frame lies over.
 */
function closeOver(target: Element): HTMLElement | null {
  if (target.closest("[inert]") === null) return null;
  const box = spanOf(target);
  for (const frame of screenOf(target).querySelectorAll(
    ".hint-place > .hint",
  )) {
    const over = spanOf(frame);
    if (liesUnder(over, box) && !beside(over, box))
      return frame.querySelector("button");
  }
  return null;
}

/**
 * Gives the focus to `target`, or, where a frame of a hint lies over it and holds it out of reach, to
 * the „✕” of that frame, since a control out of reach takes no focus and the focus would fall to the
 * page (styleguide rule „Focus does not fall to the page”, and D-482 for the „✕” of a hint, which stays in
 * reach). Called after
 * the stack has read the boxes of the drawing that put `target` where it stands.
 */
export function focusClearOfHints(target: HTMLElement): void {
  (closeOver(target) ?? target).focus();
}

/**
 * Gives back the reach of every element the stack took out of it, when it lets go of them all.
 */
function release(inerted: Set<Element>): void {
  for (const element of inerted) element.removeAttribute("inert");
  inerted.clear();
}

/**
 * Reads the boxes of the stack and of the window, sets the reach of the controls and counts the hints
 * shown. The controls of the stack's screen whose boxes lie under one of its frames' boxes, before
 * the stack in the page or after it, are made `inert`; the „✕” of a frame that the window covers whole
 * is made `inert` too, and one a part of which the window leaves in sight is not. Nothing inside the
 * window or inside a stack is taken out of reach otherwise: a later stack is painted over this one.
 * Nor is an element that holds the stack, which would take the frames' „✕” with it.
 * A stack not drawn, in a hidden part of the page or not in the page gives every element back its
 * reach and counts nothing, and a reading given no `onShown` counts nothing either. A hint no longer
 * in the stack is forgotten as counted.
 */
function lay(
  host: HTMLElement | null,
  over: HTMLElement | null,
  hints: readonly HintText[],
  counted: Set<string>,
  inerted: Set<Element>,
  onShown: ((id: string) => void) | null,
): void {
  for (const id of counted)
    if (!hints.some((hint) => hint.id === id)) counted.delete(id);
  if (host === null || !host.isConnected || host.closest("[hidden]") !== null) {
    release(inerted);
    return;
  }
  const panel = over === null ? null : spanOf(over);
  const frames = [...host.children] as HTMLElement[];
  const boxes = frames.map(spanOf);
  const want = new Set<Element>();
  // A frame the window covers whole through its moment is not counted, since the player did not see it;
  // a „✕” it covers whole goes out of reach, and one the player sees a part of stays. The window is at
  // least as wide as the stack, so the heights alone tell what it covers.
  frames.forEach((frame, index) => {
    const box = boxes[index];
    const id = hints[index].id;
    const close = frame.querySelector("button");
    if (panel !== null && close !== null && coveredBy(panel, spanOf(close)))
      want.add(close);
    const coveredWhole = panel !== null && coveredBy(panel, box);
    if (onShown !== null && !coveredWhole && !counted.has(id)) {
      counted.add(id);
      onShown(id);
    }
  });
  // The controls of the screen under any frame, outside every stack and the window and not holding this stack.
  for (const part of screenOf(host).querySelectorAll<HTMLElement>(CONTROLS)) {
    if (part.closest(".hint-place") !== null || over?.contains(part)) continue;
    if (part.contains(host)) continue;
    const box = spanOf(part);
    if (boxes.some((each) => liesUnder(each, box) && !beside(each, box)))
      want.add(part);
  }
  // Only the reach this control took is given back; an element another part made inert stays so.
  for (const element of [...inerted]) {
    if (!want.has(element)) {
      element.removeAttribute("inert");
      inerted.delete(element);
    }
  }
  for (const element of want) {
    if (!inerted.has(element) && !element.hasAttribute("inert")) {
      element.setAttribute("inert", "");
      inerted.add(element);
    }
  }
}

/**
 * Gives the focus, where a frame that held it has left it on the page, to the first control that
 * takes it after the place the stack stood at, in its area, or else to the nearest before it. A
 * focus that stands on an element, or an area now hidden, is left as it is.
 */
function giveFocus({ area, parent, before }: Place): void {
  const page = area.ownerDocument;
  const active = page.activeElement;
  if (active !== null && active !== page.body) return;
  if (!parent.isConnected || area.closest("[hidden]") !== null) return;
  const anchor = before?.isConnected ? before : null;
  // After the element before the stack, or, with none, from the start of the element that held it.
  const follows = (part: Element): boolean =>
    anchor === null
      ? parent.contains(part) ||
        (parent.compareDocumentPosition(part) & FOLLOWING) !== 0
      : !anchor.contains(part) &&
        (anchor.compareDocumentPosition(part) & FOLLOWING) !== 0;
  const parts = [...area.querySelectorAll<HTMLElement>(CONTROLS)].filter(
    (part) =>
      part.closest("[hidden], [inert]") === null &&
      part.getAttribute("tabindex") !== "-1",
  );
  const after = parts.filter(follows);
  const earlier = parts.filter((part) => !follows(part)).reverse();
  for (const part of [...after, ...earlier]) {
    part.focus();
    if (page.activeElement === part) return;
  }
}

/**
 * Keeps the focus from falling to the page where a frame that holds it goes, by „✕” or at the end of
 * its moment (styleguide rule „Focus does not fall to the page”). Gives the ref of each frame: React
 * lets go of it while the frame still stands in the page, so the stack reads there whether the frame
 * held the focus and where it stood, and gives the focus once the drawing is done. Called after the
 * Effect that sets the reach, so that the controls the frame covered are back in reach.
 */
function useFocusKept(): (
  frame: HTMLElement | null,
) => (() => void) | undefined {
  const left = useRef<Place | null>(null);
  useLayoutEffect(() => {
    const at = left.current;
    left.current = null;
    if (at !== null) giveFocus(at);
  });
  return (frame) => {
    if (frame === null) return undefined;
    return () => {
      const host = frame.parentElement;
      const parent = host?.parentElement ?? null;
      if (host === null || parent === null) return;
      if (!frame.contains(frame.ownerDocument.activeElement)) return;
      left.current = {
        area: areaOf(host),
        parent,
        before: host.previousElementSibling,
      };
    };
  };
}

/**
 * Reads the stack again, by `measure`, whenever the size of its area, of its screen, of one of its
 * frames or of the window `over` changes with no drawing of the stack: a screen comes to be shown,
 * the page changes its width, a part under a frame grows. A change is read in the next frame, never in the watch's own
 * callback, which only asks the page for that frame (`useNextFrame` does the same for the count).
 */
function useWatchedSizes(
  place: RefObject<HTMLDivElement | null>,
  over: HTMLElement | null,
  measure: RefObject<() => void>,
): void {
  useLayoutEffect(() => {
    const host = place.current;
    const view = host?.ownerDocument.defaultView;
    if (host === null || view == null || view.ResizeObserver === undefined)
      return;
    let frame: number | null = null;
    const later = (): void => {
      if (frame !== null) return;
      frame = view.requestAnimationFrame(() => {
        frame = null;
        measure.current();
      });
    };
    const observer = new view.ResizeObserver(later);
    for (const element of [
      areaOf(host),
      screenOf(host),
      ...host.children,
      over,
    ])
      if (element !== null) observer.observe(element);
    return () => {
      observer.disconnect();
      if (frame !== null) view.cancelAnimationFrame(frame);
    };
  });
}

/**
 * Gives the call that runs `count` in the next frame of the page, the latest `count` once however
 * often it is called before that frame; a page that draws no frames runs it at once. A frame still
 * waited for when the stack goes is given up.
 */
function useNextFrame(
  place: RefObject<HTMLDivElement | null>,
  count: RefObject<() => void>,
): () => void {
  const waiting = useRef<(() => void) | null>(null);
  useLayoutEffect(() => () => waiting.current?.(), []);
  return () => {
    const view = place.current?.ownerDocument.defaultView;
    if (view?.requestAnimationFrame === undefined) {
      count.current();
      return;
    }
    if (waiting.current !== null) return;
    const frame = view.requestAnimationFrame(() => {
      waiting.current = null;
      count.current();
    });
    waiting.current = () => view.cancelAnimationFrame(frame);
  };
}

/**
 * The stack of the hints of the tutorial (D-44, D-482). Each hint is an `aside` holding its text in
 * a paragraph and its „✕”. The stack takes no height in the page. „✕” of a hint moves the focus to
 * the „✕” of the hint next to it, or before it, and then calls `onClose` with the identifier; where
 * no other hint stands, the focus goes to a control at the place of the stack once it is gone.
 */
export function ReactHints({
  hints,
  onClose,
  onShown,
  over,
  countsNextFrame = false,
}: ReactHintsProps) {
  const place = useRef<HTMLDivElement>(null);
  const counted = useRef<Set<string>>(new Set());
  const inerted = useRef<Set<Element>>(new Set());
  const measure = useRef<() => void>(() => {});
  const count = useRef<() => void>(() => {});
  const countLater = useNextFrame(place, count);

  // Each drawing reads the boxes again, since a page may move under the stack without a change of its
  // hints.
  useLayoutEffect(() => {
    const read = (report: ((id: string) => void) | null): void =>
      lay(place.current, over, hints, counted.current, inerted.current, report);
    count.current = () => read(onShown);
    measure.current = () => {
      if (!countsNextFrame) read(onShown);
      else {
        read(null);
        countLater();
      }
    };
    measure.current();
  });

  // Gives back the reach of the controls when the stack leaves the page.
  useLayoutEffect(() => () => release(inerted.current), []);

  useWatchedSizes(place, over, measure);
  const keepFocus = useFocusKept();

  if (hints.length === 0) return null;
  return (
    <div className="hint-place" ref={place}>
      {hints.map((hint, index) => (
        <aside className="hint" key={hint.id} ref={keepFocus}>
          <p className="hint-text">{hint.text}</p>
          <ReactButton
            text="✕"
            label="Zamknij podpowiedź"
            variant="close"
            onClick={() => {
              const asides = place.current ? [...place.current.children] : [];
              const other = asides[index + 1] ?? asides[index - 1];
              other?.querySelector("button")?.focus();
              onClose(hint.id);
            }}
          />
        </aside>
      ))}
    </div>
  );
}
