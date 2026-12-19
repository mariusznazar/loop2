/**
 * The step of the tutorial, a shared control in React (D-501, D-482): it lights up its element on the dimmed
 * page and stands beside it, in a frame on `panel` framed in `accent` (D-40, D-499) with a small heading, a
 * title, the text whose parts carry the roles the data give them, and its buttons — the secondary action that
 * skips the steps (D-275), a plain button beside the main one where the step has it, and the main button that
 * goes on (D-274). The look stands in `styles.css`; `tests/view/tutorial-step.test.mjs` holds each case.
 *
 * The step lies over the page and moves nothing (D-482): the dimming and the frame are drawn into the body of
 * the page, outside every screen and its layers. The dimming is a hole of the element's rectangle in the
 * window, whose shadow covers the rest of the window, so the element stands lit. The frame stands under its
 * element, above it where the window has no room under, and, in the phone layout, stuck to the bottom of the
 * window where there is no room under; never on its element, on the header of the page — the menu bar and the
 * row of warnings — nor on a zone the place of the step asks it to keep clear. Both stand in the coordinates of
 * the window, so neither lengthens the page: a frame that did would move the end of the scroll, and with it its
 * element and its own place, again and again. Both take their place anew at every scroll of the page or of a
 * frame inside it, drawn before the browser paints the scroll, at a resize and when the element or the frame
 * changes its size, so the frame moves with its element (D-529). When the step stands, the page scrolls its element to the
 * middle of the window, smoothly only where the stylesheet says the system's setting asks for no less motion,
 * since the view reads that setting in TypeScript for the scene alone (D-04).
 *
 * A step of a first visit or of the first map run is modal: a dialog named by its title, which takes the parts of the
 * page it is given out of reach, swallows Escape and takes the focus on its frame; a step of a later moment is a
 * region named „Podpowiedź” that leaves everything in reach, takes no focus and presses „Rozumiem” at Escape. The
 * reach, the keys and the focus, also at the close, stand in `tutorial-reach.ts`, which the window takes too (D-529);
 * `tests/view/tutorial-step-reach.test.mjs` holds each case of them. Nothing runs when the module is imported.
 */
import {
  Fragment,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal, flushSync } from "react-dom";
import type { HintText } from "../../sim/data/hints.js";
import { phoneLayout } from "../over-screen.js";
import { ReactButton } from "./react-button.js";
import { useTutorialReach } from "./tutorial-reach.js";

/** The name a reader of the screen hears for a step of a later moment, its small heading (D-482). */
const LATER_NAME = "Podpowiedź";

/** No part of the page out of reach, where the page gives none. */
const NO_PARTS: readonly HTMLElement[] = [];

/**
 * The distance between the frame and its element, 12 px, and the least distance between the frame and an edge
 * of the window, 8 px, as the mockup places its step (`samouczek.html`, `showPop`): the steps `--space-m` and
 * `--space-s` of the spacing scale, the geometry of a place computed from rectangles, which D-43 leaves out of
 * the values it counts.
 */
const GAP = 12;
const EDGE = 8;

/** A rectangle in the coordinates of the window, in px. */
export type StepRect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

/** What the place of a frame is made from, all in the coordinates of the window, in px. */
export type StepPlaceInput = {
  /** The rectangle of the element the step lights up. */
  element: StepRect;
  /** The size of the frame. */
  size: { width: number; height: number };
  /** The page area: its width and the height of the browser's window. */
  area: { width: number; height: number };
  /** The zones the frame never lies on, besides its element. */
  keepClear: readonly StepRect[];
  /** Whether the page shows its phone layout (D-396). */
  phone: boolean;
};

/** Under its element, above it, or stuck to the bottom of the window. */
export type StepSide = "under" | "above" | "stuck";

/** The place of the frame in the coordinates of the window, and the side it stands at. */
export type StepPlace = { side: StepSide; left: number; top: number };

/** Whether two rectangles share some area; a rectangle with no area shares none. */
function overlaps(one: StepRect, other: StepRect): boolean {
  return (
    one.left < other.right &&
    other.left < one.right &&
    one.top < other.bottom &&
    other.top < one.bottom
  );
}

/**
 * The place of the frame of a step: under its element where the window holds it there; else, in the phone
 * layout, stuck to the bottom of the window; else above the element; each only where the frame lies in the
 * window and on neither its element nor a zone kept clear. Where no side holds it in the window, the frame
 * stands under its element, or above it where a zone kept clear lies under it, out of the window, covering
 * nothing, so the player reaches it by scrolling; only where both lie on such a zone does it stand under. It
 * stands at least 8 px from the left and the right edge of the window, level with its element where that leaves
 * it room, so it never makes the page scroll to the side.
 */
export function stepPlace({
  element,
  size,
  area,
  keepClear,
  phone,
}: StepPlaceInput): StepPlace {
  const left = Math.max(
    EDGE,
    Math.min(element.left, area.width - EDGE - size.width),
  );
  const tops: Record<StepSide, number> = {
    under: element.bottom + GAP,
    above: element.top - GAP - size.height,
    stuck: area.height - EDGE - size.height,
  };
  const rectAt = (top: number): StepRect => ({
    left,
    top,
    right: left + size.width,
    bottom: top + size.height,
  });
  const clear = (rect: StepRect): boolean =>
    !overlaps(rect, element) &&
    keepClear.every((zone) => !overlaps(rect, zone));
  const inWindow = (rect: StepRect): boolean =>
    rect.top >= 0 && rect.bottom <= area.height;
  const sides: readonly StepSide[] = phone
    ? ["under", "stuck", "above"]
    : ["under", "above"];
  const fitting = sides.find((side) => {
    const rect = rectAt(tops[side]);
    return inWindow(rect) && clear(rect);
  });
  if (fitting !== undefined) return { side: fitting, left, top: tops[fitting] };
  const outside =
    (["under", "above"] as const).find((side) => clear(rectAt(tops[side]))) ??
    "under";
  return { side: outside, left, top: tops[outside] };
}

/** A button of the step: its text and what it does. */
export type StepButton = { label: string; onClick: () => void };

export type ReactTutorialStepProps = {
  /** The element the step lights up and stands beside. */
  element: HTMLElement;
  /** Zones the frame never lies on, besides its element and the header of the page, such as the header of a map run. */
  keepClear?: readonly HTMLElement[];
  /**
   * Given true, a step of a later moment, which leaves everything in reach (D-482); left out, a step of a first visit
   * or of the first map run, which is modal.
   */
  later?: boolean;
  /**
   * The parts of the page a modal step takes out of reach, such as the header with the menu bar and the block of the
   * screens (D-529); the page gives them.
   */
  outOfReach?: readonly HTMLElement[];
  /** The small heading, such as „Samouczek · 2 z 6” or „Podpowiedź”. */
  heading: string;
  /** The title of the step. */
  title: string;
  /** The text of the step, its parts in the roles the data of the tutorial give them (D-482). */
  text: HintText;
  /** The secondary action that skips the steps, „Pomiń” or „Pomiń samouczek” (D-275), at the left of the buttons. */
  skip?: StepButton;
  /** A plain button before the main one, such as „Pokaż jeszcze raz”. */
  beside?: StepButton;
  /** The main button, which goes on or closes the step (D-274). */
  main: StepButton;
};

/** Where the hole of the element and the frame stand in the window, from what the page measures now. */
type Spot = {
  hole: StepRect;
  frame: StepPlace;
};

/** The rectangle `element` takes in the window now. */
function rectOf(element: Element): StepRect {
  const { left, top, right, bottom } = element.getBoundingClientRect();
  return { left, top, right, bottom };
}

/** The place of the hole and of the frame, from what the page measures now. */
function measuredSpot(
  element: HTMLElement,
  frame: HTMLElement,
  keepClear: readonly HTMLElement[],
): Spot {
  const document = element.ownerDocument;
  const header = document.querySelector("header");
  const zones = [...(header === null ? [] : [header]), ...keepClear].map(
    rectOf,
  );
  const hole = rectOf(element);
  return {
    hole,
    frame: stepPlace({
      element: hole,
      size: { width: frame.offsetWidth, height: frame.offsetHeight },
      area: {
        width: document.documentElement.clientWidth,
        height: window.innerHeight,
      },
      keepClear: zones,
      phone: phoneLayout(),
    }),
  };
}

/** Whether two spots stand at the same place, so that a new measure need draw nothing. */
function sameSpot(one: Spot, other: Spot): boolean {
  const rects = (spot: Spot) => [
    spot.hole.left,
    spot.hole.top,
    spot.hole.right,
    spot.hole.bottom,
    spot.frame.left,
    spot.frame.top,
  ];
  const a = rects(one);
  const b = rects(other);
  return one.frame.side === other.frame.side && a.every((n, i) => n === b[i]);
}

/** The text of a step, each part with a role in a word of that role, each other part as plain text. */
export function StepText({ text }: { text: HintText }) {
  return (
    <p className="tutorial-step-text">
      {text.map((part, index) =>
        part.role === undefined ? (
          <Fragment key={index}>{part.text}</Fragment>
        ) : (
          <span key={index} className={`tutorial-word ${part.role}`}>
            {part.text}
          </span>
        ),
      )}
    </p>
  );
}

export function ReactTutorialStep({
  element,
  keepClear = [],
  later = false,
  outOfReach = NO_PARTS,
  heading,
  title,
  text,
  skip,
  beside,
  main,
}: ReactTutorialStepProps) {
  const frame = useRef<HTMLElement>(null);
  const titleId = useId();
  const [spot, setSpot] = useState<Spot | null>(null);
  useTutorialReach({
    frame,
    modal: !later,
    outOfReach,
    home: element,
    stands: spot !== null,
    onEscape: main.onClick,
  });

  // The place of the hole and of the frame, after each drawing and at each event that can move them.
  const measure = (): void => {
    const here = frame.current;
    if (here === null) return;
    const next = measuredSpot(element, here, keepClear);
    setSpot((now) => (now !== null && sameSpot(now, next) ? now : next));
  };
  const measureNow = useRef(measure);
  useLayoutEffect(() => {
    measureNow.current = measure;
    measure();
  });

  // A scroll of the page or of any frame inside it, which does not bubble and so is heard in the capture
  // phase, a resize, and a change of the size of the element or of the frame. The frame stands in the window, so
  // the scroll draws it at once, before the browser paints the moved element without it.
  useEffect(() => {
    const again = (): void => measureNow.current();
    const scrolled = (): void => {
      flushSync(again);
    };
    document.addEventListener("scroll", scrolled, true);
    window.addEventListener("resize", again);
    const Observer = window.ResizeObserver;
    const observer =
      typeof Observer === "function" ? new Observer(again) : null;
    observer?.observe(element);
    if (frame.current !== null) observer?.observe(frame.current);
    return () => {
      document.removeEventListener("scroll", scrolled, true);
      window.removeEventListener("resize", again);
      observer?.disconnect();
    };
  }, [element]);

  // The element to the middle of the window once, when the step stands at it; the page of a test double may
  // have no such method.
  useEffect(() => {
    if (typeof element.scrollIntoView === "function")
      element.scrollIntoView({ block: "center" });
  }, [element]);

  const stuck = spot?.frame.side === "stuck";
  const framePlace =
    spot === null
      ? { visibility: "hidden" as const }
      : { left: spot.frame.left, top: spot.frame.top };
  return createPortal(
    <>
      <div
        className="tutorial-step-hole"
        aria-hidden="true"
        style={
          spot === null
            ? { visibility: "hidden" }
            : {
                left: spot.hole.left,
                top: spot.hole.top,
                width: spot.hole.right - spot.hole.left,
                height: spot.hole.bottom - spot.hole.top,
              }
        }
      />
      <section
        ref={frame}
        className={stuck ? "tutorial-step stuck" : "tutorial-step"}
        {...(later
          ? { role: "region", "aria-label": LATER_NAME }
          : {
              role: "dialog",
              "aria-modal": true,
              "aria-labelledby": titleId,
              tabIndex: -1,
            })}
        style={framePlace}
      >
        <p className="tutorial-step-heading">{heading}</p>
        <h2 className="tutorial-step-title" id={titleId}>
          {title}
        </h2>
        <StepText text={text} />
        <div className="tutorial-step-buttons">
          {skip === undefined ? null : (
            <ReactButton
              kind="secondary"
              text={skip.label}
              onClick={skip.onClick}
            />
          )}
          <div className="tutorial-step-actions">
            {beside === undefined ? null : (
              <ReactButton text={beside.label} onClick={beside.onClick} />
            )}
            <ReactButton kind="main" text={main.label} onClick={main.onClick} />
          </div>
        </div>
      </section>
    </>,
    element.ownerDocument.body,
  );
}
