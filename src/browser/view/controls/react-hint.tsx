/**
 * The frame of a hint of the tutorial, a shared control (D-44, D-482): the stack of the hints that
 * stand on a screen, drawn in one place that takes no height, each hint a block with its text and
 * its „✕” (`ReactButton`). A hint counts as shown once a part of its frame stands on the screen, and
 * while it stands the reachable controls after it in its area whose boxes lie under its box are out
 * of the reach of the keyboard and the mouse. A window of a rule that lies over the stack (`over`)
 * hides the frames under it, takes their „✕” out of reach while it stands and counts no frame it
 * covers whole (Choice C18, D-288, D-482). The control knows no game: it takes texts and identifiers.
 * Its look stands in `styles.css`. Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef } from "react";
import { liesUnder } from "../rule-window.js";
import { ReactButton } from "./react-button.js";

/** One hint of the stack: the identifier the screen gives it and the text it shows. */
export type HintText = { id: string; text: string };

export type ReactHintsProps = {
  /** The hints that stand now, in the order the stack shows them. */
  hints: readonly HintText[];
  /** Called with the identifier of the hint whose „✕” was pressed. */
  onClose: (id: string) => void;
  /** Called once for each hint, the first time a part of its frame stands on the screen. */
  onShown: (id: string) => void;
  /** The window of a rule lying over the stack while it stands, or null. */
  over: HTMLElement | null;
};

/** The top and the bottom of a box as the page lays it out. */
type Span = { top: number; bottom: number };

/** The bit of `compareDocumentPosition` that says a node stands after the one asked (`Node.DOCUMENT_POSITION_FOLLOWING`). */
const FOLLOWING = 4;

/** The elements a player reaches by the keyboard, the mouse or a touch. */
const CONTROLS = "button, input, select, textarea, a[href], [tabindex]";

function spanOf(element: Element): Span {
  const box = element.getBoundingClientRect();
  return { top: box.top, bottom: box.bottom };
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
 * Reads the boxes of the stack and of the window after each drawing, sets the reach of the controls
 * and counts the hints shown. The controls after the stack in its area whose boxes lie under one of
 * its frames' boxes are made `inert`; the „✕” of a frame that lies under the window is made `inert`
 * too. Nothing inside the window or inside the stack is taken out of reach. A stack not drawn gives
 * every element back its reach.
 */
function lay(
  host: HTMLElement | null,
  over: HTMLElement | null,
  hints: readonly HintText[],
  counted: Set<string>,
  inerted: Set<Element>,
  onShown: (id: string) => void,
): void {
  if (host === null) {
    release(inerted);
    return;
  }
  const panel = over === null ? null : spanOf(over);
  const frames = [...host.children] as HTMLElement[];
  const boxes = frames.map(spanOf);
  const want = new Set<Element>();
  // A hint in a hidden page is not seen, so it is not counted; a frame the window covers whole through
  // its moment is not counted either, since the player did not see it.
  const hidden = host.closest("[hidden]") !== null;
  frames.forEach((frame, index) => {
    const box = boxes[index];
    const id = hints[index].id;
    if (panel !== null && liesUnder(panel, box)) {
      const close = frame.querySelector("button");
      if (close !== null) want.add(close);
    }
    const coveredWhole = panel !== null && coveredBy(panel, box);
    if (!hidden && !coveredWhole && !counted.has(id)) {
      counted.add(id);
      onShown(id);
    }
  });
  // The controls after the stack in its area, outside the stack and the window, under any frame.
  const area = host.closest(".screen-area") ?? host.ownerDocument.body;
  for (const part of area.querySelectorAll<HTMLElement>(CONTROLS)) {
    if (host.contains(part) || over?.contains(part)) continue;
    if ((host.compareDocumentPosition(part) & FOLLOWING) === 0) continue;
    const box = spanOf(part);
    if (boxes.some((each) => liesUnder(each, box))) want.add(part);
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
 * The stack of the hints of the tutorial (D-44, D-482). Each hint is an `aside` holding its text in
 * a paragraph and its „✕”. The stack takes no height in the page. „✕” of a hint moves the focus to
 * the „✕” of the hint next to it, or before it, and then calls `onClose` with the identifier; where
 * no other hint stands, the screen that draws the stack gives the focus its place.
 */
export function ReactHints({ hints, onClose, onShown, over }: ReactHintsProps) {
  const place = useRef<HTMLDivElement>(null);
  const counted = useRef<Set<string>>(new Set());
  const inerted = useRef<Set<Element>>(new Set());
  const measure = useRef<() => void>(() => {});

  // Each drawing reads the boxes again, since a page may move under the stack without a change of its
  // hints; the window's own size is followed below.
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

  // A change of the window's size is laid in the next frame, as `useCoverBelow` in rule-window.tsx
  // does, never in the watch's own callback.
  useLayoutEffect(() => {
    const view = over?.ownerDocument.defaultView;
    if (over === null || view == null || view.ResizeObserver === undefined)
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
    observer.observe(over);
    return () => {
      observer.disconnect();
      if (frame !== null) view.cancelAnimationFrame(frame);
    };
  }, [over]);

  if (hints.length === 0) return null;
  return (
    <div className="hint-place" ref={place}>
      {hints.map((hint, index) => (
        <aside className="hint" key={hint.id}>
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
