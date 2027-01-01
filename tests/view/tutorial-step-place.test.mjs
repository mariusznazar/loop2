// The place of the frame of a step of the tutorial beside its element, at its right or its left, and the scroll a step
// makes when it stands at an element taller than the window has room for with its frame under or above it (D-501,
// D-482, D-536). Pure functions of rectangles, with no page: every number is written out here, not computed by the
// code under test (D-73). The frame stands 12 px from its element and at least 8 px from each edge of the window.
import { assert } from "./page-document.mjs";
import { test } from "node:test";
import {
  laterScroll,
  standingScroll,
  stepPlace,
} from "../../dist/browser/view/controls/react-tutorial-step.js";

const AREA = { width: 1280, height: 720 };
const FRAME = { width: 380, height: 200 };

// Catches a frame that, with no room under nor above its element, stands out of the window or on a zone though the
// window has room at the side of the element, or one beside the element that lies on it, crosses an edge of the
// window or stands off the element's top where the window holds it there.
test("where neither under nor above holds the frame in the window, it stands beside the element, at its right where there is room there, else at its left", () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear: 12 px under its element; in the phone layout (D-396), stuck to the bottom of the window, 8 px above its edge; 12 px above its element; and beside its element, 12 px from it at its right, then at its left, level with the element's top, moved into the window where that top stands out of it, and at least 8 px from every edge of the window"
  // decision: D-536 "Where none of those places holds it, the frame stands 12 px under its element, else 12 px above it, partly or wholly out of the window"
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  // The element from 100 to 600: under, 612 + 200 = 812 > 720; above, 100 - 12 - 200 = -112.
  const at = (left, right) =>
    stepPlace({
      element: { left, top: 100, right, bottom: 600 },
      size: FRAME,
      area: AREA,
      keepClear: [],
      phone: false,
    });
  // Room at the right: 300 + 12 = 312, ending at 692; level with the element's top.
  assert.deepEqual(at(100, 300), { side: "right", left: 312, top: 100 });
  // No room at the right (1000 + 12 + 380 = 1392 > 1272); at the left: 660 - 12 - 380 = 268.
  assert.deepEqual(at(660, 1000), { side: "left", left: 268, top: 100 });
  // No room at either side (left: 300 - 12 - 380 = -92 < 8): the order before, under the element, out of the window.
  assert.deepEqual(at(300, 1000), { side: "under", left: 300, top: 612 });
});

// Catches a frame beside the element that stands across the top of the window with the element's top above it, or
// on a zone kept clear, such as the header of the page, where a place beside the element would lie on it.
test("a frame beside an element whose top stands above the window stands at the top of the window, and never beside it on a zone", () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear: 12 px under its element; in the phone layout (D-396), stuck to the bottom of the window, 8 px above its edge; 12 px above its element; and beside its element, 12 px from it at its right, then at its left, level with the element's top, moved into the window where that top stands out of it, and at least 8 px from every edge of the window"
  // decision: D-536 "Where none of those places holds it, the frame stands 12 px under its element, else 12 px above it, partly or wholly out of the window"
  // decision: D-536 "Under its element, above it and stuck to the bottom of the window, the frame stands level with the left edge of its element, moved so that it stands at least 8 px from the left and the right edge of the window, and the zones kept clear are the header of the page, with the menu bar and the row of warnings"
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  const element = { left: 660, top: -40, right: 1272, bottom: 700 };
  assert.deepEqual(
    stepPlace({
      element,
      size: FRAME,
      area: AREA,
      keepClear: [],
      phone: false,
    }),
    { side: "left", left: 268, top: 8 },
  );
  // The header of the page from 0 to 100 lies under the place beside the element: no place holds the frame in the
  // window, so it stands under the element past the window, 700 + 12.
  assert.deepEqual(
    stepPlace({
      element,
      size: FRAME,
      area: AREA,
      keepClear: [{ left: 0, top: 0, right: 1280, bottom: 100 }],
      phone: false,
    }),
    { side: "under", left: 660, top: 712 },
  );
});

// The step about the program of the first map run at 1280 × 720 px: the panel of the program at the right of the
// screen, from 660 to 1272 across, the header of the page from 0 to 116, which moves with the page.
const HEADER = { left: 0, top: 0, right: 1280, bottom: 116 };

// Catches a step about a program the window can hold whole only with the frame beside it that leaves the top of the
// program above the window, the frame under it, or its bottom under the window, the frame above it.
test("a step at a program the window holds whole only with the frame beside it scrolls the whole program into the window, nearest its middle", () => {
  // decision: D-536 "When a step of a first visit or of the first map run stands at its element, the page scrolls once, of the scrolls it can make at which that place holds the frame whole in the window, to the one that leaves the least of the element out of the window, then the least of it above the window, then the middle of the element nearest to the middle of the window"
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  // The program 650 px high, from 400 to 1050 of the page: under or above it the frame never stands whole in the
  // window with the whole program (650 + 12 + 200 = 862 > 720). Beside it the program stands whole in the window for
  // scrolls from 1050 - 720 = 330 to 400, and the middle of the window takes (400 + 1050) / 2 - 360 = 365; the frame
  // then stands at its left, from 268, level with the program's top at 35, off the header, at -365.
  assert.equal(
    standingScroll({
      element: { left: 660, top: 400, right: 1272, bottom: 1050 },
      size: FRAME,
      area: AREA,
      zones: [{ rect: HEADER, stays: false }],
      phone: false,
      scroll: { now: 0, max: 3000 },
    }),
    365,
  );
});

// Catches a step at a program taller than the window that scrolls its middle into the window and leaves its top, where
// the character begins to read the program, above the window.
test("a step at a program taller than the window scrolls the program's top to the top of the window, its bottom out of the window", () => {
  // decision: D-536 "When a step of a first visit or of the first map run stands at its element, the page scrolls once, of the scrolls it can make at which that place holds the frame whole in the window, to the one that leaves the least of the element out of the window, then the least of it above the window, then the middle of the element nearest to the middle of the window"
  // decision: D-482 "At the first map run the window shows how the character carries out its program again and again: it reads the program from the top, takes the first program rule whose condition holds, does its action and begins again."
  // The program 900 px high, from 300 to 1200 of the page: 900 - 720 = 180 px of it stands out of the window at the
  // least, at every scroll from 300 to 480, and its top stands in the window at the first of them alone, 300; the middle
  // of the window would take (300 + 1200) / 2 - 360 = 390, the program's top 90 px above the window. The frame stands at
  // its left, 8 px from the top of the window.
  assert.equal(
    standingScroll({
      element: { left: 660, top: 300, right: 1272, bottom: 1200 },
      size: FRAME,
      area: AREA,
      zones: [{ rect: HEADER, stays: false }],
      phone: false,
      scroll: { now: 0, max: 3000 },
    }),
    300,
  );
});

// Catches a step that, where no scroll the page can make holds its frame whole in the window, leaves the page where it
// stands, or scrolls its element's top under a zone fixed at the top of the window, or below a zone that stays in the
// window but does not stand at its top, such as a bar pinned to its bottom.
test("where no scroll holds the frame whole in the window, a step scrolls its element's top to the top of the window, below the zones fixed at its top", () => {
  // decision: D-536 "When a step of a first visit or of the first map run stands at its element, the page scrolls once, of the scrolls it can make at which that place holds the frame whole in the window, to the one that leaves the least of the element out of the window, then the least of it above the window, then the middle of the element nearest to the middle of the window; where no scroll does so, it scrolls the element's top to the top of the window, below each zone fixed or stuck to the top of the window"
  // An element as wide as the window, from 250 to 1750 of the page, with the page able to scroll 600 px: beside it the
  // frame has no room (1280 + 12 > 1280, 0 - 12 - 380 < 8); under it the frame stands at 1762 - 600 = 1162 at the
  // least, under the window; above it, from 250 - 12 - 200 = 38 at the most, on the zone fixed from 0 to 100 at every
  // scroll. The element's top below that zone: 250 - 100 = 150; the bar pinned from 660 to 720 stays but is not at the
  // top of the window.
  assert.equal(
    standingScroll({
      element: { left: 0, top: 250, right: 1280, bottom: 1750 },
      size: FRAME,
      area: AREA,
      zones: [
        { rect: { left: 0, top: 0, right: 1280, bottom: 100 }, stays: true },
        { rect: { left: 0, top: 660, right: 1280, bottom: 720 }, stays: true },
      ],
      phone: false,
      scroll: { now: 0, max: 600 },
    }),
    150,
  );
});

// Catches a step of a later moment that leaves the page where it stands though only a sliver of its element is in the
// window (the band of a discovery, 21 of 187 px, after the hints are brought back from the top of the page on the
// phone), or one that scrolls an element of which half or more stands in the window.
test("a step of a later moment at an element shorter than the window scrolls to it where less than half of it stands in the window and its frame fits, as little as brings it in, and leaves it where half or more stands in it", () => {
  // decision: D-536 "A step of a later moment scrolls the page only where less than half of its element stands in the window"
  // decision: D-482 "A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends."
  const later = (top, bottom) =>
    laterScroll({
      element: { left: 100, top, right: 400, bottom },
      size: FRAME,
      area: AREA,
      zones: [{ rect: HEADER, stays: false }],
      phone: false,
      scroll: { now: 0, max: 3000 },
    });
  // The band from 699 to 886: 21 px of its 187 stand in the window. Whole in the window from a scroll of 886 - 720 =
  // 166, the frame above it from 533 - 12 - 200 = 321; any smaller scroll leaves a part of the band out.
  assert.equal(later(699, 886), 166);
  // 120 of 187 px in the window, the frame above the element from 600 - 12 - 200 = 388: nothing.
  assert.equal(later(600, 787), 0);
  // Wholly in the window, the frame above the element from 300 - 12 - 200 = 88: nothing.
  assert.equal(later(300, 487), 0);
});

// Catches a step of a later moment at an element taller than the window that asks for half of the element in the
// window, more than the window can show beside the frame without a scroll, or one that leaves such an element where
// less than half of the window's height of it stands in the window.
test("a step of a later moment at an element taller than the window leaves it where half of the window's height of it stands in the window, and scrolls it in where less does", () => {
  // decision: D-536 "A step of a later moment scrolls the page only where less than half of its element stands in the window, or less than half of the window's height for an element taller than the window, or where that place gives its frame no room whole in the window"
  // decision: D-536 "When a step of a first visit or of the first map run stands at its element, the page scrolls once, of the scrolls it can make at which that place holds the frame whole in the window, to the one that leaves the least of the element out of the window, then the least of it above the window, then the middle of the element nearest to the middle of the window; where no scroll does so, it scrolls the element's top to the top of the window, below each zone fixed or stuck to the top of the window"
  // A program 1000 px high, taller than the window's 720, at the right of the screen; half of the window is 360 px,
  // half of the program 500 px.
  const later = (top) =>
    laterScroll({
      element: { left: 660, top, right: 1272, bottom: top + 1000 },
      size: FRAME,
      area: AREA,
      zones: [{ rect: HEADER, stays: false }],
      phone: false,
      scroll: { now: 0, max: 3000 },
    });
  // From 300: 720 - 300 = 420 px of it in the window, less than half of the program but more than half of the
  // window. Above it the frame would lie on the header (300 - 12 - 200 = 88 < 116); at its left it stands whole in
  // the window, from 660 - 12 - 380 = 268 and 300 to 500: nothing.
  assert.equal(later(300), 0);
  // From 400: 720 - 400 = 320 px of it in the window, less than half of the window. 1000 - 720 = 280 px of it stays
  // out of the window at every scroll from 400 to 680, the least, and none of it above the window at the first of
  // them alone: 400.
  assert.equal(later(400), 400);
});

// The page of a map run on a phone: a window 360 × 640 px and a bar of tabs 52 px high that sticks to its top.
const PHONE = { width: 360, height: 640 };
const BAR_HEIGHT = 52;
const ROW_FRAME = { width: 344, height: 200 };

/** A scroll of a step of a later moment at `element`, under the bar of tabs, from a page scrolled well down. */
const laterUnderBar = (element) =>
  laterScroll({
    element: { left: 8, right: 352, ...element },
    size: ROW_FRAME,
    area: PHONE,
    zones: [],
    phone: true,
    cover: BAR_HEIGHT,
    scroll: { now: 1000, max: 2000 },
  });

// Catches a step that leaves its element under the bar of tabs stuck to the top of the window, or scrolls it
// there: the bar would lie over what the step lights up.
test("a step of a later moment at an element under the bar of tabs, or scrolled past, scrolls its top to the foot of the bar", () => {
  // decision: D-1193 "In the phone layout, a bar of tabs that sticks to the top of the window, or there to the foot of the row of a journey that waits (D-1472), and stands before the element in a box that holds both lies over the element once the page scrolls it there"
  assert.equal(laterUnderBar({ top: 10, bottom: 85 }), -42);
  assert.equal(laterUnderBar({ top: -125, bottom: -28 }), -177);
  assert.equal(laterUnderBar({ top: 52, bottom: 127 }), 0);
  // An element taller than what the bar leaves of the window stays where the player reads it.
  assert.equal(laterUnderBar({ top: -600, bottom: 400 }), 0);
});

// Catches the scroll to the top of the window that forgets the bar of tabs, where no scroll holds the frame whole.
test("where no scroll holds the frame whole, a step scrolls its element's top to the foot of the bar of tabs", () => {
  // decision: D-1193 "In the phone layout, a bar of tabs that sticks to the top of the window, or there to the foot of the row of a journey that waits (D-1472), and stands before the element in a box that holds both lies over the element once the page scrolls it there"
  const by = standingScroll({
    element: { left: 8, top: 300, right: 352, bottom: 1300 },
    size: { width: 344, height: 700 },
    area: PHONE,
    zones: [],
    phone: true,
    cover: BAR_HEIGHT,
    scroll: { now: 0, max: 2000 },
  });
  assert.equal(by, 248);
});

// --- a step of a later moment on a phone: its frame stuck to the bottom of the window first ----------------------

/** The place of the frame of a step of a later moment on a phone of 360 × 640 px, the frame 344 × 200. */
const laterPlace = (element, keepClear = [], later = true) =>
  stepPlace({
    element: { left: 8, right: 352, ...element },
    size: ROW_FRAME,
    area: PHONE,
    keepClear,
    phone: true,
    later,
  });

// Catches a frame of a later step that stands under its element, over the rules below it, where the bottom of the
// window holds it, or a step of a first visit that takes the bottom first too.
test("on a phone the frame of a step of a later moment stands first stuck to the bottom of the window", () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear: 12 px under its element; in the phone layout (D-396), stuck to the bottom of the window, 8 px above its edge; 12 px above its element; and beside its element, 12 px from it at its right, then at its left, level with the element's top, moved into the window where that top stands out of it, and at least 8 px from every edge of the window; a step of a later moment in the phone layout takes the place at the bottom first."
  // Stuck: 640 - 8 - 200 = 432; under: 200 + 12.
  assert.deepEqual(laterPlace({ top: 100, bottom: 200 }), {
    side: "stuck",
    left: 8,
    top: 432,
  });
  assert.deepEqual(laterPlace({ top: 100, bottom: 200 }, [], false), {
    side: "under",
    left: 8,
    top: 212,
  });
});

// Catches a frame at the bottom that covers the element the step speaks of.
test("on a phone a frame at the bottom that would cover its element gives way to the place above it", () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear"
  // Stuck from 432 lies on the element to 450; under 462 + 200 > 640; above 300 - 12 - 200 = 88.
  assert.deepEqual(laterPlace({ top: 300, bottom: 450 }), {
    side: "above",
    left: 8,
    top: 88,
  });
});

// Catches a frame stuck over a bar pinned to the bottom of the window or over an open sheet, rather than above it.
test("on a phone the frame of a later step stands above what stands at the bottom edge of the window", () => {
  // decision: D-536 "That frame stands above each zone kept clear there, an open sheet with its buttons included"
  const at = (...keepClear) => laterPlace({ top: 20, bottom: 100 }, keepClear);
  const zone = (top, bottom = 640) => ({ left: 0, top, right: 360, bottom });
  // 580 - 8 - 200, 400 - 8 - 200, and above the upper of two zones stacked: 500 - 8 - 200.
  assert.equal(at(zone(580)).top, 372);
  assert.equal(at(zone(400)).top, 192);
  assert.equal(at(zone(580), zone(500, 580)).top, 292);
  assert.equal(at(zone(580)).side, "stuck");
  // A sheet from 150 leaves no room above it (150 - 8 - 200 < 0): the frame is not stuck.
  assert.notEqual(at(zone(150)).side, "stuck");
});

/** A scroll of a step of a later moment on a phone from an unscrolled page, the frame 344 × 200. */
const laterOnPhone = (element, more = {}) =>
  laterScroll({
    element: { left: 8, right: 352, ...element },
    size: ROW_FRAME,
    area: PHONE,
    zones: [],
    phone: true,
    scroll: { now: 0, max: 2000 },
    ...more,
  });

// Catches a step that leaves its element where the frame at the bottom would cover it, though the page can bring it
// above the frame, or one that scrolls further than that, or one that takes it under the bar of tabs.
test("on a phone a later step at an element the frame at the bottom would cover scrolls just far enough to bring it above the frame", () => {
  // decision: D-536 "In the phone layout, where the frame stuck to the bottom of the window would cover the element a step of a later moment comes to stand at, the page scrolls once too, only as far as brings the element above the frame."
  // The frame stuck from 432; the element's bottom goes 12 px above it, to 420.
  assert.equal(laterOnPhone({ top: 400, bottom: 500 }), 80);
  assert.equal(laterOnPhone({ top: 700, bottom: 780 }), 360);
  assert.equal(laterOnPhone({ top: 380, bottom: 480 }, { cover: 52 }), 60);
  // Above an open sheet from 400 the frame stands from 192, so the element's bottom goes to 180.
  const sheet = {
    rect: { left: 0, top: 400, right: 360, bottom: 640 },
    stays: true,
  };
  assert.equal(
    laterOnPhone({ top: 300, bottom: 380 }, { zones: [sheet] }),
    200,
  );
  // An element the frame does not cover stays where it is.
  assert.equal(laterOnPhone({ top: 100, bottom: 420 }), 0);
});

// Catches a scroll that moves an element too tall for the bottom place under the bar of tabs, or that moves the page
// without bringing the element above the frame where the page ends too soon.
test("on a phone a later step keeps the next places where no scroll brings its element above the frame", () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear"
  // 400 px high, more than the 420 - 52 px between the bar and the frame: scrolled 112 px back, where the frame
  // stands above it from 0, as the element shows from 212 to 612.
  const scrolled = { cover: 52, scroll: { now: 1000, max: 2000 } };
  assert.equal(laterOnPhone({ top: 100, bottom: 500 }, scrolled), -112);
  // The page ends 30 px further down, not the 80 px needed: the frame stands above the element, and nothing moves.
  assert.equal(
    laterOnPhone({ top: 400, bottom: 500 }, { scroll: { now: 0, max: 30 } }),
    0,
  );
});
