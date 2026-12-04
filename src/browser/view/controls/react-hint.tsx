/**
 * The frame of a hint of the tutorial, a shared control (D-44, D-482): the stack of the hints that
 * stand on a screen, drawn in one place that takes no height, each hint a block with its text and
 * its „✕” (`ReactButton`). A hint counts as shown once a part of its frame stands on the screen, and
 * while it stands the reachable controls after it in its area whose boxes lie under its box are out
 * of the reach of the keyboard and the mouse; a stack in a hidden part of the page, or not in the
 * page, does neither. A window of a rule that lies over the stack (`over`) hides the frames under it,
 * takes their „✕” out of reach while it stands and counts no frame it covers whole (Choice C18,
 * D-288, D-482). Where a frame that holds the focus goes, the focus goes to a control at its place,
 * never to the page. The control knows no game: it takes texts and identifiers. Its look stands in
 * `styles.css`. Nothing runs when the module is imported.
 */
import { type RefObject, useLayoutEffect, useRef } from "react";
import { liesUnder } from "../rule-window.js";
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
};

/** The edges of a box as the page lays it out. */
type Span = { top: number; bottom: number; left: number; right: number };

/** Where a stack stood: the area of the screen it lies in, the element that held it and the one before it. */
type Place = { area: Element; parent: Element; before: Element | null };

/** The bit of `compareDocumentPosition` that says a node stands after the one asked (`Node.DOCUMENT_POSITION_FOLLOWING`). */
const FOLLOWING = 4;

/** The elements a player reaches by the keyboard, the mouse or a touch. */
const CONTROLS = "button, input, select, textarea, a[href], [tabindex]";

function spanOf(element: Element): Span {
  const { top, bottom, left, right } = element.getBoundingClientRect();
  return { top, bottom, left, right };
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

/** Whether the box `inner` lies whole between the top and the bottom of `outer`. Pure. */
function coveredBy(outer: Span, inner: Span): boolean {
  return outer.top <= inner.top && inner.bottom <= outer.bottom;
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
 * shown. The controls after the stack in its area whose boxes lie under one of its frames' boxes are
 * made `inert`; the „✕” of a frame that lies under the window is made `inert` too. Nothing inside the
 * window or inside a stack is taken out of reach otherwise: a later stack is painted over this one.
 * A stack not drawn, in a hidden part of the page or not in the page gives every element back its
 * reach and counts nothing. A hint no longer in the stack is forgotten as counted.
 */
function lay(
  host: HTMLElement | null,
  over: HTMLElement | null,
  hints: readonly HintText[],
  counted: Set<string>,
  inerted: Set<Element>,
  onShown: (id: string) => void,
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
  // A frame the window covers whole through its moment is not counted, since the player did not see it.
  frames.forEach((frame, index) => {
    const box = boxes[index];
    const id = hints[index].id;
    if (panel !== null && liesUnder(panel, box)) {
      const close = frame.querySelector("button");
      if (close !== null) want.add(close);
    }
    const coveredWhole = panel !== null && coveredBy(panel, box);
    if (!coveredWhole && !counted.has(id)) {
      counted.add(id);
      onShown(id);
    }
  });
  // The controls after the stack in its area, outside every stack and the window, under any frame.
  for (const part of areaOf(host).querySelectorAll<HTMLElement>(CONTROLS)) {
    if (part.closest(".hint-place") !== null || over?.contains(part)) continue;
    if ((host.compareDocumentPosition(part) & FOLLOWING) === 0) continue;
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
 * Reads the stack again, by `measure`, whenever the size of its area, of one of its frames or of the
 * window `over` changes with no drawing of the stack: a screen comes to be shown, the page changes
 * its width, a part under a frame grows. A change is read in the next frame, never in the watch's own
 * callback, as `useCoverBelow` in rule-window.tsx does.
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
    for (const element of [areaOf(host), ...host.children, over])
      if (element !== null) observer.observe(element);
    return () => {
      observer.disconnect();
      if (frame !== null) view.cancelAnimationFrame(frame);
    };
  });
}

/**
 * The stack of the hints of the tutorial (D-44, D-482). Each hint is an `aside` holding its text in
 * a paragraph and its „✕”. The stack takes no height in the page. „✕” of a hint moves the focus to
 * the „✕” of the hint next to it, or before it, and then calls `onClose` with the identifier; where
 * no other hint stands, the focus goes to a control at the place of the stack once it is gone.
 */
export function ReactHints({ hints, onClose, onShown, over }: ReactHintsProps) {
  const place = useRef<HTMLDivElement>(null);
  const counted = useRef<Set<string>>(new Set());
  const inerted = useRef<Set<Element>>(new Set());
  const measure = useRef<() => void>(() => {});

  // Each drawing reads the boxes again, since a page may move under the stack without a change of its
  // hints.
  useLayoutEffect(() => {
    measure.current = () =>
      lay(
        place.current,
        over,
        hints,
        counted.current,
        inerted.current,
        onShown,
      );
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
