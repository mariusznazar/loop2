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
 * changes its size, so the frame moves with its element (D-529). When the step stands, the page scrolls its element
 * towards the middle of the window as far as the frame then stands beside it off every zone (`standingScroll`),
 * smoothly only where the stylesheet says the system's setting asks for no less motion,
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

/**
 * Under its element, above it, stuck to the bottom of the window, or over the lower part of its element, where the
 * window cannot hold the element, the frame and the zones kept clear together.
 */
export type StepSide = "under" | "above" | "stuck" | "over";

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

/** How many px of height two rectangles share, where they share some area. */
function sharedHeight(one: StepRect, other: StepRect): number {
  if (!overlaps(one, other)) return 0;
  return Math.min(one.bottom, other.bottom) - Math.max(one.top, other.top);
}

/** The geometry of a place: where the frame stands across, its rectangle at a top, and what it may lie on. */
function placing({ element, size, area, keepClear, phone }: StepPlaceInput) {
  const left = Math.max(
    EDGE,
    Math.min(element.left, area.width - EDGE - size.width),
  );
  const tops: Record<Exclude<StepSide, "over">, number> = {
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
  const offZones = (rect: StepRect): boolean =>
    keepClear.every((zone) => !overlaps(rect, zone));
  const clear = (rect: StepRect): boolean =>
    !overlaps(rect, element) && offZones(rect);
  const inWindow = (rect: StepRect): boolean =>
    rect.top >= 0 && rect.bottom <= area.height;
  const sides: readonly Exclude<StepSide, "over">[] = phone
    ? ["under", "stuck", "above"]
    : ["under", "above"];
  return { left, tops, rectAt, offZones, clear, inWindow, sides };
}

/**
 * The place of the frame of a step, which never lies on a zone kept clear, and on its element only where nothing
 * else can be had: under its element where the window holds it there; else, in the phone layout, stuck to the
 * bottom of the window; else above the element; each only where the frame lies in the window and on neither its
 * element nor a zone kept clear. Where no side holds it in the window, the frame stands under its element, or
 * above it, wholly or partly out of the window, where it lies on neither, so the player reaches it by scrolling,
 * and a lit element taller than the window can be read to its end (D-529). Where both would lie on a zone, it
 * stands in the window off every zone over its element, covering the least of it, and of equals the lower part;
 * where the window has no such room, under the window, off every zone. It stands at
 * least 8 px from the left and the right edge of the window, level with its element where that leaves it room, so
 * it never makes the page scroll to the side.
 */
export function stepPlace(input: StepPlaceInput): StepPlace {
  const { element, size, area, keepClear } = input;
  const { left, tops, rectAt, offZones, clear, inWindow, sides } =
    placing(input);
  const fitting = sides.find((side) => {
    const rect = rectAt(tops[side]);
    return inWindow(rect) && clear(rect);
  });
  if (fitting !== undefined) return { side: fitting, left, top: tops[fitting] };
  const outside = (["under", "above"] as const).find((side) =>
    clear(rectAt(tops[side])),
  );
  if (outside !== undefined) return { side: outside, left, top: tops[outside] };
  // In the window, off every zone: the tops where the frame touches an edge of the window, of a zone or of the
  // element; of those, the one that covers the least of the element, and of equals the lowest.
  const candidates = [
    0,
    area.height - size.height,
    element.bottom + GAP,
    element.top - GAP - size.height,
    ...keepClear.flatMap((zone) => [zone.bottom, zone.top - size.height]),
  ].filter((top) => inWindow(rectAt(top)) && offZones(rectAt(top)));
  const over = candidates.reduce<number | null>((best, top) => {
    if (best === null) return top;
    const covered = sharedHeight(rectAt(top), element);
    const bestCovered = sharedHeight(rectAt(best), element);
    return covered < bestCovered || (covered === bestCovered && top > best)
      ? top
      : best;
  }, null);
  if (over !== null) return { side: "over", left, top: over };
  let below = area.height;
  for (let zone = keepClear.find((z) => overlaps(rectAt(below), z)); zone;) {
    below = zone.bottom;
    zone = keepClear.find((z) => overlaps(rectAt(below), z));
  }
  return { side: "under", left, top: below };
}

/** A zone kept clear for the scroll a step makes, and whether it stays in the window as the page scrolls. */
export type StandingZone = { rect: StepRect; stays: boolean };

/** What the scroll a step makes when it stands is worked out from: a place's input and the page's scroll. */
export type StandingInput = Omit<StepPlaceInput, "keepClear"> & {
  zones: readonly StandingZone[];
  /** How far the page has scrolled, and the furthest it can scroll, in px. */
  scroll: { now: number; max: number };
};

/**
 * How far the page scrolls, in px, when a step stands at its element, as the mockup scrolls the element to the
 * middle of the window (`samouczek.html`, `scrollIntoView({ block: 'center' })`): of the scrolls the page can make
 * at which the frame stands whole in the window, off every zone (`stepPlace`), the one at which it covers the least
 * of its element, then one at which it stands beside the element at its distance rather than over it, then the one
 * that leaves the least of the element out of the window, then the one nearest to the middle. So the frame stands beside the whole element where the window holds both off the zones; beside the
 * element with a part of it out of the window, which the player scrolls to, where the element is too tall for
 * that; over the least of it only where no scroll gives it room beside. Where no scroll shows the frame whole, the
 * page scrolls the element's top to the top of what the zones that stay leave of the window. The element and the
 * zones that do not stay move with the page; a zone fixed or stuck to the window stays.
 */
export function standingScroll(input: StandingInput): number {
  const { element, area, zones, scroll } = input;
  const at = (by: number): StepPlaceInput => ({
    element: shifted(element, by),
    size: input.size,
    area,
    phone: input.phone,
    keepClear: zones.map((zone) =>
      zone.stays ? zone.rect : shifted(zone.rect, by),
    ),
  });
  // At a scroll where the frame stands whole in the window: what it covers of the element, whether it stands over
  // the element rather than beside it at its distance, and what of the element stands out of the window; elsewhere
  // nothing.
  const cost = (by: number): [number, number, number] | null => {
    const placeInput = at(by);
    const { rectAt, inWindow } = placing(placeInput);
    const place = stepPlace(placeInput);
    const rect = rectAt(place.top);
    if (!inWindow(rect)) return null;
    const moved = placeInput.element;
    const hidden =
      Math.max(0, -moved.top) + Math.max(0, moved.bottom - area.height);
    return [sharedHeight(rect, moved), place.side === "over" ? 1 : 0, hidden];
  };
  const middle = (element.top + element.bottom) / 2 - area.height / 2;
  const low = Math.ceil(-scroll.now);
  const high = Math.floor(Math.max(0, scroll.max - scroll.now));
  let best: { by: number; key: readonly number[] } | null = null;
  for (let by = low; by <= high; by += 1) {
    const found = cost(by);
    if (found === null) continue;
    const key = [...found, Math.abs(by - middle)];
    if (best === null || before(key, best.key)) best = { by, key };
  }
  if (best !== null) return best.by;
  const freeTop = zones
    .filter((zone) => zone.stays && zone.rect.top <= 0)
    .reduce((top, zone) => Math.max(top, zone.rect.bottom), 0);
  return Math.min(high, Math.max(low, Math.round(element.top - freeTop)));
}

/** Whether one key of numbers comes before another, the first number deciding, then the next. */
function before(one: readonly number[], other: readonly number[]): boolean {
  for (let index = 0; index < one.length; index += 1) {
    if (one[index] !== other[index]) return one[index] < other[index];
  }
  return false;
}

/** `rect` after the page scrolled `by` px further down. */
function shifted(rect: StepRect, by: number): StepRect {
  return { ...rect, top: rect.top - by, bottom: rect.bottom - by };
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

/** The zones a step keeps clear: the header of the page, with the menu bar and the row of warnings, and `keepClear`. */
function zonesOf(
  element: HTMLElement,
  keepClear: readonly HTMLElement[],
): HTMLElement[] {
  const header = element.ownerDocument.querySelector("header");
  return [...(header === null ? [] : [header]), ...keepClear];
}

/** The scroll the step makes when it stands at `element`, from what the page measures now. */
function measuredStandingScroll(
  element: HTMLElement,
  frame: HTMLElement,
  keepClear: readonly HTMLElement[],
): number {
  const document = element.ownerDocument;
  const view = document.defaultView;
  if (view === null) return 0;
  return standingScroll({
    element: rectOf(element),
    size: { width: frame.offsetWidth, height: frame.offsetHeight },
    area: {
      width: document.documentElement.clientWidth,
      height: view.innerHeight,
    },
    zones: zonesOf(element, keepClear).map((zone) => {
      const position = view.getComputedStyle(zone).position;
      return {
        rect: rectOf(zone),
        stays: position === "fixed" || position === "sticky",
      };
    }),
    phone: phoneLayout(),
    scroll: {
      now: view.scrollY,
      max: document.documentElement.scrollHeight - view.innerHeight,
    },
  });
}

/** The place of the hole and of the frame, from what the page measures now. */
function measuredSpot(
  element: HTMLElement,
  frame: HTMLElement,
  keepClear: readonly HTMLElement[],
): Spot {
  const document = element.ownerDocument;
  const zones = zonesOf(element, keepClear).map(rectOf);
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
  const keepClearNow = useRef(keepClear);
  useLayoutEffect(() => {
    measureNow.current = measure;
    keepClearNow.current = keepClear;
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

  // The element into the window once, when the step stands at it, as far as the frame needs to stand beside it
  // off every zone kept clear, the element nearest to the middle of the window; a scroll of the player afterwards
  // is the player's, and the step places its frame for it without scrolling again.
  useEffect(() => {
    const here = frame.current;
    if (here === null) return;
    const by = measuredStandingScroll(element, here, keepClearNow.current);
    if (by !== 0) window.scrollTo({ top: window.scrollY + by });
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
