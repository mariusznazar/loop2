/**
 * The step of the tutorial, a shared control in React (D-501, D-482): it lights up its element on the dimmed
 * page and stands beside it, in a frame on `panel` framed in `accent` (D-40, D-499) with a small heading, a
 * title, the text whose parts carry the roles the data give them, and its buttons — the secondary action that
 * skips the steps (D-275), a plain button beside the main one where the step has it, and the main button that
 * goes on (D-274). The look stands in `styles.css`; `tests/view/tutorial-step.test.mjs` holds each case.
 *
 * The step lies over the page and moves nothing, save the end of the page of a phone (D-482, below): the dimming and
 * the frame are drawn into the body of the page, outside every screen and its layers. The dimming is a hole of the
 * element's rectangle in the window, whose shadow covers the rest of the window, so the element stands lit. The frame stands under its
 * element, above it where the window has no room under, and, in the phone layout, stuck to the bottom of the
 * window where there is no room under; a step of a later moment on a phone takes that bottom place first, above
 * whatever stands at the bottom edge. Where none of those has room, it stands beside the element, at its right or its
 * left; never on its element, on the header of the page — the menu bar and the row of warnings —, on a zone
 * kept clear — one the place of the step asks it to keep clear, one marked in the header, such as the open menu
 * „Konto”, which hangs below the header's rectangle and stays in reach while a step of a later moment stands, or, for
 * such a step, an open bottom sheet —, nor on
 * a sentence of a loss above the screens, which stays light with its „Zamknij” in reach (D-529). A step of a later
 * moment on a phone draws neither its frame nor its element while an open bottom sheet leaves its frame no room; it
 * waits then until the sheet closes, and reports that it stands only once its frame does (D-536).
 * Both stand in the coordinates of the window, so neither lengthens the page: a frame that did would move the end of the scroll, and with it its
 * element and its own place, again and again. The one length a step adds is the blank room at the end of the page of
 * a phone, from the moment a step of a later moment stands until it is gone, so that everything at the end of the page
 * can be scrolled above its frame (D-482): as high as the frame stuck to the bottom of the window takes, with what is
 * pinned under it, whichever place the frame stands at, so the room depends neither on the scroll nor on itself
 * (`setBlankRoom`). Both take their place anew at every scroll of the page or of a
 * frame inside it, drawn before the browser paints the scroll, at a resize and when the element, the frame or the
 * row of the page's sentences changes its size, so the frame moves with its element (D-529). When the step stands, the page scrolls its element
 * towards the middle of the window as far as the frame then stands beside it off every zone (`standingScroll`),
 * smoothly only where the stylesheet says the system's setting asks for no less motion,
 * since the view reads that setting in TypeScript for the scene alone (D-04). A step of a later moment stands while
 * the map run goes on and leaves every control in reach (D-482), so it scrolls the page only where less than half of its
 * element stands in the window, or less than half of the window's height of an element taller than the window, or its frame
 * has no place whole in it (`laterScroll`), or, on a phone, where the frame at the bottom would cover it, and then as
 * little as shows the element with its
 * frame, so the player does not have to look for the step: a scroll to the middle would take the header of the map
 * run, with „Pauza”, out of the window at a chill or a discovery. It scrolls again where the row of a journey that
 * waits comes and takes the frame out of the window (D-1551).
 *
 * A step of a first visit or of the first map run is modal: a dialog named by its title, which takes the parts of the
 * page it is given out of reach, all but the „Zamknij” of a sentence of a loss (D-529), swallows Escape and takes
 * the focus on its frame; a step of a later moment is a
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
import {
  lossSentences,
  scrollPageForHint,
  useTutorialReach,
  watchJourneySign,
  watchSentences,
} from "./tutorial-reach.js";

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

/** The custom property on the root of the page that `styles.css` reads as the blank room at its end (D-482). */
const ROOM = "--tutorial-step-room";

/** The bottom sheet over the screen, which only the phone layout shows. */
const SHEET = ".over-screen-sheet";

/** The attribute that marks a zone a step keeps clear, which the layer of the tutorial reads too. */
export const CLEAR_MARK = "data-tutorial-clear";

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
  /** Whether the step is one of a later moment, whose frame on a phone takes the bottom of the window first. */
  later?: boolean;
};

/** Under its element, above it, stuck to the bottom of the window, or at the right or the left of its element. */
export type StepSide = "under" | "above" | "stuck" | "right" | "left";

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

/** The geometry of a place: where the frame stands across, its rectangle at a top, and what it may lie on. */
function placing(input: StepPlaceInput) {
  const { element, size, area, keepClear, phone, later = false } = input;
  const bottomFirst = phone && later;
  const left = Math.max(
    EDGE,
    Math.min(element.left, area.width - EDGE - size.width),
  );
  const rectAt = (top: number): StepRect => ({
    left,
    top,
    right: left + size.width,
    bottom: top + size.height,
  });
  // The top of the frame stuck to the bottom of the window; for a later step on a phone above each zone it would
  // lie on there, such as a pinned bar or an open sheet.
  let stuck = area.height - EDGE - size.height;
  const under = () => keepClear.find((zone) => overlaps(rectAt(stuck), zone));
  for (let zone = under(); bottomFirst && zone; zone = under()) {
    stuck = zone.top - EDGE - size.height;
  }
  const tops: Record<"under" | "above" | "stuck", number> = {
    under: element.bottom + GAP,
    above: element.top - GAP - size.height,
    stuck,
  };
  const clear = (rect: StepRect): boolean =>
    !overlaps(rect, element) &&
    keepClear.every((zone) => !overlaps(rect, zone));
  const inWindow = (rect: StepRect): boolean =>
    rect.top >= 0 && rect.bottom <= area.height;
  const sides: readonly ("under" | "above" | "stuck")[] = bottomFirst
    ? ["stuck", "under", "above"]
    : phone
      ? ["under", "stuck", "above"]
      : ["under", "above"];
  return { left, tops, rectAt, clear, inWindow, sides };
}

/**
 * The place of the frame beside its element, at its right where it holds there, else at its left: level with the
 * element's top, moved into the window where that top stands out of it, whole in the window, 8 px at least from each
 * of its edges, on neither the element nor a zone kept clear; none where neither side holds it.
 */
function besidePlace(
  { element, size, area }: StepPlaceInput,
  clear: (rect: StepRect) => boolean,
  inWindow: (rect: StepRect) => boolean,
): StepPlace | undefined {
  const top = Math.max(
    EDGE,
    Math.min(element.top, area.height - EDGE - size.height),
  );
  const lefts = {
    right: element.right + GAP,
    left: element.left - GAP - size.width,
  };
  for (const side of ["right", "left"] as const) {
    const left = lefts[side];
    const rect = {
      left,
      top,
      right: left + size.width,
      bottom: top + size.height,
    };
    const across = left >= EDGE && rect.right <= area.width - EDGE;
    if (across && inWindow(rect) && clear(rect)) return { side, left, top };
  }
  return undefined;
}

/**
 * The first place of the frame that holds it whole in the window and on neither its element nor a zone kept clear, of
 * the places under, above or stuck to the bottom, and beside the element; none where no place holds it.
 */
function fittingPlace(input: StepPlaceInput): StepPlace | undefined {
  const { left, tops, rectAt, clear, inWindow, sides } = placing(input);
  const fitting = sides.find((side) => {
    const rect = rectAt(tops[side]);
    return inWindow(rect) && clear(rect);
  });
  if (fitting !== undefined) return { side: fitting, left, top: tops[fitting] };
  return besidePlace(input, clear, inWindow);
}

/**
 * The place of the frame of a step, which never lies on its element nor on a zone kept clear: under its element
 * where the window holds it there; else, in the phone layout, stuck to the bottom of the window; else above the
 * element; a step of a later moment on a phone takes the bottom of the window first, above what stands at that edge,
 * and then those under and above; else beside it, at its right or its left, where an element too tall for the frame under or above it
 * leaves room at its side; each only where the frame lies in the window and on neither its element nor a zone kept
 * clear. Where no place holds it in the window, the frame stands under its element, or above it, wholly or partly out of the window,
 * where it lies on neither, so the player reaches it by scrolling, and a lit element taller than the window can be
 * read to its end (D-529). Where both would lie on a zone, it stands under its element past each zone it would lie
 * on, out of the window where such a zone reaches the window's bottom, until a scroll gives it room: a step never
 * covers the element it lights up (`standingScroll` scrolls so that it stands in the window when the step stands).
 * It stands at least 8 px from the left and the right edge of the window, level with its element where that leaves it
 * room, so it never makes the page scroll to the side.
 */
export function stepPlace(input: StepPlaceInput): StepPlace {
  const { keepClear } = input;
  const fit = fittingPlace(input);
  if (fit !== undefined) return fit;
  const { left, tops, rectAt, clear } = placing(input);
  const outside = (["under", "above"] as const).find((side) =>
    clear(rectAt(tops[side])),
  );
  if (outside !== undefined) return { side: outside, left, top: tops[outside] };
  let top = tops.under;
  for (let zone = keepClear.find((z) => overlaps(rectAt(top), z)); zone;) {
    top = zone.bottom;
    zone = keepClear.find((z) => overlaps(rectAt(top), z));
  }
  return { side: "under", left, top };
}

/**
 * The height of the blank room at the end of the page of a phone for a step of a later moment (D-482): from the lower
 * edge of the window up to 12 px above the frame stuck to the bottom, so the frame, its 8 px to the edge, its 12 px to
 * an element above it and the zones kept clear under it.
 */
function blankRoom(input: StepPlaceInput): number {
  return Math.ceil(input.area.height - placing(input).tops.stuck + GAP);
}

/**
 * A zone kept clear for the scroll a step makes, and whether it stays in the window as the page scrolls. One that
 * `sticks` moves with the page until it reaches the top of the window and stays there.
 */
export type StandingZone = { rect: StepRect; stays: boolean; sticks?: boolean };

/** What the scroll a step makes when it stands is worked out from: a place's input and the page's scroll. */
export type StandingInput = Omit<StepPlaceInput, "keepClear"> & {
  zones: readonly StandingZone[];
  /** How far the page has scrolled, and the furthest it can scroll, in px. */
  scroll: { now: number; max: number };
  /**
   * Given true, of the scrolls equal in all else the one nearest to where the page stands, not to the middle of the
   * window: the scroll of a step of a later moment, which moves the page no further than it must (D-482).
   */
  nearest?: boolean;
  /**
   * The height at the top of the window that a bar of tabs stuck there takes over the element, in px; left out, none
   * stands over it. The bar may be stuck only once the page has scrolled, so it stands here and not among the zones.
   */
  cover?: number;
};

/**
 * How far the page scrolls, in px, when a step stands at its element, as the mockup scrolls the element to the
 * middle of the window (`samouczek.html`, `scrollIntoView({ block: 'center' })`): of the scrolls the page can make
 * at which the frame stands whole in the window, beside its element off every zone (`stepPlace`), the one that leaves
 * the least of the element out of the window, then the least of it above the window, then the one nearest to the
 * middle, or with `nearest` the one nearest to where the page stands. So the frame stands beside the whole element
 * where the window holds both off the zones, and beside the element with a part of it out of the window, which the
 * player scrolls to, where the element is too tall for that: its bottom part, since an element such as the program is
 * read from its top. Where no scroll shows the frame whole, the page scrolls the element's top to the top of what the zones
 * that stay leave of the window. The element and the zones that do not stay move with the page; a zone fixed or stuck
 * to the window stays.
 */
export function standingScroll(input: StandingInput): number {
  const { element, area, zones, scroll, cover = 0 } = input;
  const at = (by: number): StepPlaceInput => ({
    element: shifted(element, by),
    size: input.size,
    area,
    phone: input.phone,
    later: input.later,
    keepClear: zones.map((zone) => zoneAt(zone, by)),
  });
  // At a scroll where the frame stands whole in the window: what of the element stands out of the window, and what of
  // it above the window; elsewhere nothing.
  const cost = (by: number): readonly number[] | null => {
    const placeInput = at(by);
    const { rectAt, inWindow } = placing(placeInput);
    if (!inWindow(rectAt(stepPlace(placeInput).top))) return null;
    const moved = placeInput.element;
    const above = Math.max(0, cover - moved.top);
    return [above + Math.max(0, moved.bottom - area.height), above];
  };
  const aim =
    input.nearest === true
      ? 0
      : (element.top + element.bottom) / 2 - area.height / 2;
  const low = Math.ceil(-scroll.now);
  const high = Math.floor(Math.max(0, scroll.max - scroll.now));
  let best: { by: number; key: readonly number[] } | null = null;
  for (let by = low; by <= high; by += 1) {
    const hidden = cost(by);
    if (hidden === null) continue;
    const key = [...hidden, Math.abs(by - aim)];
    if (best === null || before(key, best.key)) best = { by, key };
  }
  if (best !== null) return best.by;
  const freeTop = zones
    .filter((zone) => zone.stays && zone.rect.top <= 0)
    .reduce((top, zone) => Math.max(top, zone.rect.bottom), cover);
  return Math.min(high, Math.max(low, Math.round(element.top - freeTop)));
}

/**
 * The scroll, on a phone, that brings an element the frame stuck to the bottom of the window would cover just above
 * that frame; none where it covers no part of the element, where the frame has no place at the bottom, and where no
 * scroll of the page brings the whole element above it and below the bar of tabs (`cover`).
 */
function aboveBottomScroll(input: StandingInput): number | null {
  const { element, zones, scroll, cover = 0 } = input;
  const { tops, rectAt, inWindow } = placing({
    ...input,
    keepClear: zones.map((zone) => zone.rect),
    later: true,
  });
  if (element.bottom <= tops.stuck || !inWindow(rectAt(tops.stuck)))
    return null;
  const by = Math.ceil(element.bottom + GAP - tops.stuck);
  const reached = element.top - by >= cover && by <= scroll.max - scroll.now;
  return reached ? by : null;
}

/**
 * How far the page scrolls, in px, when a step of a later moment stands: on a phone, as far as brings an element the
 * frame at the bottom would cover above that frame, where a scroll can (`aboveBottomScroll`); else none while at least half of the element stands
 * in the window and the frame has a place whole in the window, as the page stands; else the least scroll that
 * brings the element and the frame in (`standingScroll` with `nearest`). An element that a bar of tabs lies over
 * (`cover`) is brought out from under it too, where the window holds it whole below the bar. An element of which
 * only a small part stands
 * in the window, such as 21 of the 187 px of the band of a discovery, is not in the window: the player would see a
 * sliver of what the step is about (D-482). Of an element taller than the window, half of the window is enough.
 */
export function laterScroll(input: Omit<StandingInput, "nearest">): number {
  const { element, size, area, zones, phone, cover = 0 } = input;
  const above = phone ? aboveBottomScroll(input) : null;
  if (above !== null) return above;
  const visible =
    Math.min(element.bottom, area.height) - Math.max(element.top, cover);
  const height = element.bottom - element.top;
  const wanted = Math.min(height, area.height) / 2;
  // An element under the bar that the window holds whole below it is brought out, however much of it shows.
  const under =
    cover > 0 && element.top < cover && height <= area.height - cover;
  if (!under && visible > 0 && visible >= wanted) {
    const place = stepPlace({
      element,
      size,
      area,
      keepClear: zones.map((zone) => zone.rect),
      phone,
      later: true,
    });
    if (place.top >= 0 && place.top + size.height <= area.height) return 0;
  }
  return standingScroll({ ...input, nearest: true, later: true });
}

/** Whether one key of numbers comes before another, the first number deciding, then the next. */
function before(one: readonly number[], other: readonly number[]): boolean {
  for (let index = 0; index < one.length; index += 1) {
    if (one[index] !== other[index]) return one[index] < other[index];
  }
  return false;
}

/** Where `zone` stands after the page scrolled `by` px further down. */
function zoneAt({ rect, stays, sticks }: StandingZone, by: number): StepRect {
  if (stays) return rect;
  const moved = shifted(rect, by);
  if (sticks !== true || moved.top >= 0) return moved;
  return { ...moved, top: 0, bottom: moved.bottom - moved.top };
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
  /**
   * Zones the frame never lies on, such as the header of a map run, besides its element, the header of the page, the
   * zones marked in the header and the sentences of a loss.
   */
  keepClear?: readonly HTMLElement[];
  /**
   * Given true, a step of a later moment, which leaves everything in reach (D-482); left out, a step of a first visit
   * or of the first map run, which is modal.
   */
  later?: boolean;
  /**
   * The parts of the page a modal step takes out of reach, such as the header with the menu bar and the block of the
   * screens, all but the „Zamknij” of a sentence of a loss (D-529); the page gives them.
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
  /**
   * Told each time whether the frame stands: a step of a later moment that waits at an open bottom sheet does not
   * stand until the sheet closes (D-536), and the layer counts a hint as stood only once it does (D-482).
   */
  onFramed?: (framed: boolean) => void;
};

/** Where the hole of the element and the frame stand in the window, from what the page measures now. */
type Spot = {
  hole: StepRect;
  frame: StepPlace;
  /** Whether the step waits at an open bottom sheet, so that neither its frame nor its element is drawn (D-536). */
  waits: boolean;
  /** The blank room the end of the page holds for this step; 0 for one that holds none (D-482). */
  room: number;
};

/** The rectangle `element` takes in the window now. */
function rectOf(element: Element): StepRect {
  const { left, top, right, bottom } = element.getBoundingClientRect();
  return { left, top, right, bottom };
}

/** The row of a journey that waits, under the menu bar (D-1472), which stays at the top of the window. */
const JOURNEY_SIGN = ".journey-sign";

/**
 * The zones a step keeps clear: the header of the page, with the menu bar and the row of warnings, each zone marked in
 * it, such as the open menu „Konto”, which hangs below the header's rectangle, the row of a journey that waits under
 * the bar, each sentence of a loss,
 * `keepClear`, and for a step of a later moment each open bottom sheet.
 */
function zonesOf(
  element: HTMLElement,
  keepClear: readonly HTMLElement[],
  later: boolean,
): HTMLElement[] {
  const header = element.ownerDocument.querySelector("header");
  const marked =
    header === null
      ? []
      : [...header.querySelectorAll<HTMLElement>(`[${CLEAR_MARK}]`)];
  return [
    ...(header === null ? [] : [header]),
    ...marked,
    ...element.ownerDocument.querySelectorAll<HTMLElement>(JOURNEY_SIGN),
    ...lossSentences(element.ownerDocument),
    ...keepClear,
    ...(later ? openSheets(element.ownerDocument) : []),
  ];
}

/** The bottom sheets open over the page (`over-screen.tsx`), which stand in its body. */
function openSheets(document: Document): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>(SHEET)];
}

/** Whether `zone` is fixed or stuck to the window, so that it stays there as the page scrolls. */
function isPinned(zone: Element): boolean {
  const position =
    zone.ownerDocument.defaultView?.getComputedStyle(zone).position;
  return position === "fixed" || position === "sticky";
}

/**
 * Sets the blank room at the end of the page to `room` px, or takes it away at 0. Where the page loses length from
 * under where it is scrolled to, the step scrolls it back first, at once and as a hint scrolls: the browser's own
 * correction would read as a scroll by the player and close an open bottom sheet.
 */
function setBlankRoom(document: Document, room: number): void {
  const view = document.defaultView;
  const root = document.documentElement;
  const held = Number.parseFloat(root.style.getPropertyValue(ROOM)) || 0;
  if (view !== null && room < held) {
    const lost = held - room;
    const beyond = view.scrollY - (root.scrollHeight - view.innerHeight - lost);
    const back = Math.min(beyond, lost, view.scrollY);
    if (back > 0) scrollPageForHint(view, -back, "instant");
  }
  if (room === 0) root.style.removeProperty(ROOM);
  else root.style.setProperty(ROOM, `${room}px`);
}

/**
 * Calls `then` at once, or, while fonts of the page still load, once they stand: their lines then change the heights
 * above an element, and a scroll measured before would leave it elsewhere than it aimed.
 */
function onceFontsStand(document: Document, then: () => void): void {
  const fonts = document.fonts as FontFaceSet | undefined;
  if (fonts?.status === "loading") void fonts.ready.then(then);
  else then();
}

/**
 * Calls `again` when a bottom sheet opens, closes, changes its size or has slid in, since a sheet moves no element
 * of the page; returns the call that ends it.
 */
function watchSheets(document: Document, again: () => void): () => void {
  const view = document.defaultView;
  if (view === null) return () => {};
  const Sizes = view.ResizeObserver;
  const sizes = typeof Sizes === "function" ? new Sizes(again) : null;
  const observeSheets = (): void => {
    for (const sheet of openSheets(document)) sizes?.observe(sheet);
  };
  observeSheets();
  const children = new view.MutationObserver((records) => {
    const touched = records.some((record) =>
      [...record.addedNodes, ...record.removedNodes].some(
        (node) => node instanceof view.Element && node.matches(SHEET),
      ),
    );
    if (!touched) return;
    observeSheets();
    again();
  });
  children.observe(document.body, { childList: true });
  // The rectangle of a sheet that slides in is where the slide has got to, so it is read again at its end.
  document.addEventListener("animationend", again);
  return () => {
    sizes?.disconnect();
    children.disconnect();
    document.removeEventListener("animationend", again);
  };
}

/**
 * The height of the bar of tabs that lies over `element` once the page is scrolled to it: in the phone layout, a
 * `.tab-bar` that sticks to the top of the window, stands before the element in the document and in a box that holds
 * both; 0 where none does.
 */
function barCover(element: HTMLElement): number {
  const view = element.ownerDocument.defaultView;
  if (view === null || !phoneLayout()) return 0;
  let cover = 0;
  for (const bar of element.ownerDocument.querySelectorAll(".tab-bar")) {
    const holds =
      bar.parentElement?.contains(element) && !bar.contains(element);
    const before =
      (bar.compareDocumentPosition(element) &
        view.Node.DOCUMENT_POSITION_FOLLOWING) !==
      0;
    if (holds && before && view.getComputedStyle(bar).position === "sticky")
      cover = Math.max(cover, bar.getBoundingClientRect().height);
  }
  return cover;
}

/**
 * The height at the top of the window that what sticks there takes over `element` once the page is scrolled to it:
 * the row of a journey that waits, where it stands before the element in the document, and under it the bar of tabs
 * (`barCover`).
 */
function topCover(element: HTMLElement): number {
  const view = element.ownerDocument.defaultView;
  const sign = element.ownerDocument.querySelector(JOURNEY_SIGN);
  const before =
    view !== null &&
    sign !== null &&
    !sign.contains(element) &&
    (sign.compareDocumentPosition(element) &
      view.Node.DOCUMENT_POSITION_FOLLOWING) !==
      0;
  return (
    (before ? rectOf(sign).bottom - rectOf(sign).top : 0) + barCover(element)
  );
}

/**
 * The scroll the step makes when it stands at `element`, from what the page measures now; for a step of a later moment
 * none while at least half of its element, or half of the window's height of an element taller than the window, stands in
 * the window and its frame has a place whole in the window (`laterScroll`).
 */
function measuredStandingScroll(
  element: HTMLElement,
  frame: HTMLElement,
  keepClear: readonly HTMLElement[],
  later: boolean,
): number {
  const document = element.ownerDocument;
  const view = document.defaultView;
  if (view === null) return 0;
  const rect = rectOf(element);
  const size = { width: frame.offsetWidth, height: frame.offsetHeight };
  const area = {
    width: document.documentElement.clientWidth,
    height: view.innerHeight,
  };
  const zones = zonesOf(element, keepClear, later);
  const input: StandingInput = {
    element: rect,
    size,
    area,
    zones: zones.map((zone) => standingZone(zone)),
    phone: phoneLayout(),
    cover: topCover(element),
    scroll: {
      now: view.scrollY,
      max: document.documentElement.scrollHeight - view.innerHeight,
    },
  };
  return later ? laterScroll(input) : standingScroll(input);
}

/** Scrolls the page for a step that comes to stand at `element`, by what `measuredStandingScroll` gives. */
function scrollToStand(
  ...step: Parameters<typeof measuredStandingScroll>
): void {
  const by = measuredStandingScroll(...step);
  if (by !== 0) scrollPageForHint(window, by);
}

/** Whether `frame` stands at `spot` whole between the top and the bottom of the window. */
function standsWhole(spot: Spot, frame: HTMLElement): boolean {
  const { top } = spot.frame;
  return (
    !spot.waits && top >= 0 && top + frame.offsetHeight <= window.innerHeight
  );
}

/** `zone` as the scroll of a step reads it: the row of a journey sticks only once the page reaches it. */
function standingZone(zone: HTMLElement): StandingZone {
  const sticks = zone.matches(JOURNEY_SIGN);
  return { rect: rectOf(zone), stays: !sticks && isPinned(zone), sticks };
}

/** The place of the hole and of the frame, from what the page measures now. */
function measuredSpot(
  element: HTMLElement,
  frame: HTMLElement,
  keepClear: readonly HTMLElement[],
  later: boolean,
): Spot {
  const document = element.ownerDocument;
  const zones = zonesOf(element, keepClear, later);
  const hole = rectOf(element);
  const input: StepPlaceInput = {
    element: hole,
    size: { width: frame.offsetWidth, height: frame.offsetHeight },
    area: {
      width: document.documentElement.clientWidth,
      height: window.innerHeight,
    },
    keepClear: zones.map(rectOf),
    phone: phoneLayout(),
    later,
  };
  const sheets = later ? openSheets(document) : [];
  // An open sheet takes no room: a scroll of the player closes it, and the frame comes down.
  const pinned = zones.filter(
    (zone) => !sheets.includes(zone) && isPinned(zone),
  );
  return {
    hole,
    frame: stepPlace(input),
    waits: waitsAtSheet(input, zones, sheets),
    room:
      later && input.phone
        ? blankRoom({ ...input, keepClear: pinned.map(rectOf) })
        : 0,
  };
}

/**
 * Whether a step of a later moment on a phone waits at the open bottom sheets: no place holds its frame with the zones
 * as they stand, and one does once the sheets are taken away, so that closing them gives it room (D-536). Where the
 * room is lacking without the sheets too, such as with a bar pinned to the bottom, the frame takes the other places.
 */
function waitsAtSheet(
  input: StepPlaceInput,
  zones: readonly HTMLElement[],
  sheets: readonly HTMLElement[],
): boolean {
  if (sheets.length === 0 || !input.phone) return false;
  const withSheets = fittingPlace({ ...input, keepClear: zones.map(rectOf) });
  const kept = zones.filter((zone) => !sheets.includes(zone));
  const withoutSheets = fittingPlace({
    ...input,
    keepClear: kept.map(rectOf),
  });
  return withSheets === undefined && withoutSheets !== undefined;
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
  return (
    one.waits === other.waits &&
    one.room === other.room &&
    one.frame.side === other.frame.side &&
    a.every((n, i) => n === b[i])
  );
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
  onFramed,
}: ReactTutorialStepProps) {
  const frame = useRef<HTMLElement>(null);
  const titleId = useId();
  const [spot, setSpot] = useState<Spot | null>(null);
  const framed = spot !== null && !spot.waits;
  const framedNow = useRef(onFramed);
  const scrolledFor = useRef<{ element: HTMLElement; later: boolean } | null>(
    null,
  );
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
    const next = measuredSpot(element, here, keepClear, later);
    setSpot((now) => (now !== null && sameSpot(now, next) ? now : next));
  };
  // The row of a journey that waits came or left, which moves the element with no scroll of the player: where that
  // takes the frame out of the window, and its buttons with it, the step scrolls as when it came to stand (D-1551).
  const signMoved = (): void => {
    const here = frame.current;
    if (here === null) return;
    measure();
    if (spot === null || !standsWhole(spot, here)) return;
    if (standsWhole(measuredSpot(element, here, keepClear, later), here))
      return;
    scrollToStand(element, here, keepClear, later);
  };
  const measureNow = useRef(measure);
  const signMovedNow = useRef(signMoved);
  const keepClearNow = useRef(keepClear);
  useLayoutEffect(() => {
    measureNow.current = measure;
    signMovedNow.current = signMoved;
    keepClearNow.current = keepClear;
    framedNow.current = onFramed;
    measure();
  });

  useEffect(() => {
    framedNow.current?.(framed);
  }, [framed]);

  // The blank room at the end of the page: there from the moment the step stands, before the scroll below is
  // measured, and kept while it waits at a sheet; gone only with the step.
  useLayoutEffect(() => {
    if (spot !== null && !spot.waits)
      setBlankRoom(element.ownerDocument, spot.room);
  }, [element, spot]);
  const page = element.ownerDocument;
  useLayoutEffect(() => () => setBlankRoom(page, 0), [page]);

  // A scroll of the page or of any frame inside it, which does not bubble and so is heard in the capture
  // phase, a resize, a bottom sheet that comes or goes, and a change of the size of the element, of the frame or of the row of the page's sentences
  // above the screens, which moves the element when a sentence is closed, and the row of a journey that waits. The frame stands in the window, so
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
    watchSentences(observer, document);
    const endSheets = watchSheets(document, again);
    const endSign = watchJourneySign(document, () => signMovedNow.current());
    return () => {
      endSheets();
      endSign();
      document.removeEventListener("scroll", scrolled, true);
      window.removeEventListener("resize", again);
      observer?.disconnect();
    };
  }, [element]);

  // The element into the window once, when the step first stands at it, as far as the frame needs to stand beside it
  // off every zone kept clear, the element nearest to the middle of the window, or for a step of a later moment
  // only where too little of the element or no room for the frame stands in the window (`laterScroll`), and as
  // little as it can; a scroll of the player afterwards is the player's, and the step places its frame for it
  // without scrolling again, save where the row of a journey that waits moves the frame (`signMoved`). A step that
  // waits at an open sheet scrolls when it comes to stand (D-536).
  useEffect(() => {
    const here = frame.current;
    if (here === null || !framed) return;
    const last = scrolledFor.current;
    if (last !== null && last.element === element && last.later === later)
      return;
    let gone = false;
    onceFontsStand(element.ownerDocument, () => {
      if (gone) return;
      scrolledFor.current = { element, later };
      measureNow.current();
      scrollToStand(element, here, keepClearNow.current, later);
    });
    return () => {
      gone = true;
    };
  }, [element, later, framed]);

  const stuck = framed && spot?.frame.side === "stuck";
  const framePlace = framed
    ? { left: spot.frame.left, top: spot.frame.top }
    : { visibility: "hidden" as const };
  return createPortal(
    <>
      <div
        className="tutorial-step-hole"
        aria-hidden="true"
        style={
          !framed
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
