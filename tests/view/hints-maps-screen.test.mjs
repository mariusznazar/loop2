// The hints of the tutorial on the screen Mapy (D-482, D-04): the screen is built as
// tests/view/maps-screen.test.mjs builds it, with `hints`, the tracker of the hints (createHintTracker,
// hint-tracker.ts), among its controls (Choice C6), on the document imitation of
// tests/view/page-document.mjs (D-264). Hint 1 (`whoGoes`) stands on the card of an open map above
// the list „Program:” of the first character of „Kto idzie”. Every comparison is of plain data or of a
// handful of words (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { createHintTracker } from "../../dist/browser/view/hint-tracker.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import {
  withEdgeSolved,
  completedByAll,
} from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;
// The map of the card the cases open: the first map, open from the start of a game.
const MAP = "forestEdge";
// The value of `Node.DOCUMENT_POSITION_FOLLOWING`: the other node comes after this one.
const FOLLOWING = 4;

/** A new game whose team holds the named characters, numbered from 1 in the order given. */
function teamOf(...names) {
  let state = newGame();
  for (const name of names) state = createCharacter(state, name).state;
  return completedByAll(withEdgeSolved(state));
}

/** The props the page gives the screen for the state, with the card of `MAP` open. */
const propsOf = (state) => ({
  state,
  nowMs: NOW,
  mapId: MAP,
  readRecord: () => null,
  readMapRecord: () => null,
});

/**
 * The screen Mapy built over the state of `state` with a tracker of the hints among its controls,
 * mounted in `root` and drawn again there, as the page draws it at its next reading of the clock: its
 * first draw comes before the page places it, and jsdom has no watch of sizes, by which a browser
 * reads the frames of a screen once it stands in the page. `calls` records each call the screen makes
 * to the tracker. `acts` gives the controls that do more than nothing, each told the screen first.
 */
async function mapsScreen(root, tracker, state, calls, acts = {}) {
  const recorded = Object.fromEntries(
    Object.entries(tracker).map(([name, method]) => [
      name,
      (...args) => {
        calls.push([name, ...args]);
        return method(...args);
      },
    ]),
  );
  const noop = () => undefined;
  const controls = {
    pick: noop,
    enter: noop,
    startLoop: noop,
    stop: noop,
    judge: noop,
    hints: recorded,
  };
  let screen = null;
  for (const [name, act] of Object.entries(acts))
    controls[name] = () => act(screen);
  await inAct(() => {
    screen = createMapsScreen({ controls, props: propsOf(state) });
    root.append(screen.element);
  });
  await inAct(() => screen.update(propsOf(state)));
  return screen;
}

/** A tracker of the hints over a game state held in a box, as the store of the game holds it. */
function trackerOver(box) {
  return createHintTracker({
    get: () => box.state,
    halted: () => false,
    act(body) {
      body((result) => {
        box.state = result.state;
      });
    },
  });
}

/**
 * Sends a character as the store's `send` does: the tracker is told `sent()` when a map run begins
 * (state-store.ts, `send`).
 */
function sendThrough(box, tracker, sentPlan) {
  const before = box.state;
  box.state = send(before, sentPlan, NOW).state;
  if (before.run === null && box.state.run !== null) tracker.sent();
}

const framesOn = (root) => [...root.querySelectorAll(".hint")];

/** The id of the hint a frame shows, read from its words in the data; undefined for other words. */
function idOf(frame) {
  const words = frame.querySelector(".hint-text")?.textContent;
  return Object.keys(HINTS).find((id) => HINTS[id].text === words);
}

const idsOn = (root) => framesOn(root).map(idOf).sort();

/** The first character's list „Program:” on the card, and the heading „Kto idzie” above the list. */
const firstProgramLabel = (root) =>
  root.querySelectorAll(".maps-who-program-label")[0];

// Catches a screen that draws hint 1 beside the list „Program:” or under the list of the second
// character, a screen that draws another frame in its place, and a screen that draws no frame on the
// card of an open map with a character.
test("on the card of an open map with a character, hint 1 stands above the list Program: of the first character of Kto idzie, with its words from the data", async () => {
  // decision: D-482 "The game teaches with short hints standing at the place they speak of, their text in the game's data, and it leads the player along no path."
  // decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
  await withPage(async ({ root }) => {
    const box = { state: teamOf("Ala", "Bartek") };
    const tracker = trackerOver(box);
    const screen = await mapsScreen(root, tracker, box.state, []);
    assert.equal(
      root.querySelector(".maps-card-area .maps-who-heading")?.textContent,
      "Kto idzie",
      "precondition: the card of the open map stands with Kto idzie",
    );
    assert.equal(
      root
        .querySelectorAll(".maps-who-member")[0]
        ?.querySelector(".maps-who-name")?.textContent,
      "Ala",
      "precondition: the first character in the order of D-54 is Ala",
    );
    assert.deepEqual(idsOn(root), ["whoGoes"], "hint 1 alone stands");
    const frame = framesOn(root)[0];
    assert.equal(
      frame.querySelector(".hint-text").textContent,
      HINTS.whoGoes.text,
      "hint 1 with its words from the game's data",
    );
    const heading = root.querySelector(".maps-who-heading");
    assert.ok(
      heading.compareDocumentPosition(frame) & FOLLOWING,
      "hint 1 stands under the heading Kto idzie",
    );
    assert.ok(
      frame.compareDocumentPosition(firstProgramLabel(root)) & FOLLOWING,
      "hint 1 stands above the list Program: of the first character",
    );
    await inAct(() => screen.dispose());
  });
});

// Catches a screen that draws hint 1 on the card before any character is in the team, which the
// game does not hold yet: the moment of hint 1 begins with a card of an open map drawn with a
// character.
test("while the team is empty, the card of an open map draws no hint", async () => {
  // decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
  await withPage(async ({ root }) => {
    const box = { state: withEdgeSolved(newGame()) };
    const tracker = trackerOver(box);
    const screen = await mapsScreen(root, tracker, box.state, []);
    assert.ok(
      root.querySelector(".maps-who-empty"),
      "precondition: the card says the team has no character",
    );
    assert.deepEqual(framesOn(root), [], "no hint while the team is empty");
    await inAct(() => screen.dispose());
  });
});

// Catches a screen that keeps hint 1 standing on the card after the next „Wejdź” of a character, and
// a store that does not tell its tracker of the „Wejdź”: the moment of hint 1 ends with it.
test("after the next Wejdź of a character, once hint 1 stood, the card draws no hint", async () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  // decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
  await withPage(async ({ root }) => {
    const box = { state: teamOf("Ala") };
    const tracker = trackerOver(box);
    const calls = [];
    const screen = await mapsScreen(root, tracker, box.state, calls);
    assert.deepEqual(idsOn(root), ["whoGoes"], "precondition: hint 1 stands");
    assert.ok(
      calls.some(([name, id]) => name === "stood" && id === "whoGoes"),
      "precondition: the frame of hint 1 reported that it stood",
    );
    await inAct(() => {
      sendThrough(box, tracker, { mapId: MAP, characterId: 1 });
      screen.update(propsOf(box.state));
    });
    assert.ok(box.state.run !== null, "precondition: the character is sent");
    assert.deepEqual(framesOn(root), [], "no hint after the Wejdź");
    await inAct(() => screen.dispose());
  });
});

// Catches a screen that reads the tracker only as the page draws it, so that a change of the
// tracker with no new game state leaves a frame on the card until something else draws the screen.
test("the screen draws a change of the tracker made with no drawing by the page", async () => {
  // decision: D-407 "The game state lives in a store outside React and the state of the screen Przejście, which is the question „Zapisać, odrzucić, wrócić?” and the end-of-run window, in a module of its own outside React; memory several screens share is a memory of the page, given to the factories of the screens and read through `useSyncExternalStore`"
  await withPage(async ({ root }) => {
    const box = { state: teamOf("Ala") };
    const tracker = trackerOver(box);
    const screen = await mapsScreen(root, tracker, box.state, []);
    assert.deepEqual(idsOn(root), ["whoGoes"], "precondition: hint 1 stands");
    await inAct(() => tracker.closed("whoGoes"));
    assert.deepEqual(framesOn(root), [], "the frame is gone");
    await inAct(() => screen.dispose());
  });
});

// Catches a moment ended by the player's leaving the screen, which would count hint 1 as shown: on
// return before any „Wejdź” the hint stands again, as the moment of hint 1 lasts until a „Wejdź”.
test("the player leaves Mapy and comes back before any Wejdź: hint 1 stands on the card again", async () => {
  // decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
  // decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
  await withPage(async ({ root }) => {
    const box = { state: teamOf("Ala") };
    const tracker = trackerOver(box);
    const calls = [];
    const first = await mapsScreen(root, tracker, box.state, calls);
    assert.deepEqual(idsOn(root), ["whoGoes"], "precondition: hint 1 stands");
    await inAct(() => first.dispose());
    assert.deepEqual(framesOn(root), [], "precondition: Mapy is left");
    const mark = calls.length;
    const back = await mapsScreen(root, tracker, box.state, calls);
    assert.deepEqual(idsOn(root), ["whoGoes"], "hint 1 stands on return");
    assert.deepEqual(
      calls.slice(mark).filter(([name]) => name === "closed"),
      [],
      "no hint closed by the player on the way back",
    );
    await inAct(() => back.dispose());
  });
});

// The boxes of hint 1 as the page lays it out, given by hand since jsdom lays nothing out: the frame
// stands upward from the list „Program:” of the first character, over the name of that character and
// over „Zatrzymaj” of its earning loop, and the list and „Wejdź” stand below it.
const OVER_THE_LINES = [
  [".hint", [100, 200]],
  ["a.maps-who-name", [110, 130]],
  [".maps-who-loop button", [160, 195]],
  [".maps-who-program select", [200, 230]],
  [".maps-who-enter button", [240, 270]],
];

/** Gives each element the box of the first selector of `boxes` it or a holder of it matches, else the zero box. */
function layOut(window, boxes) {
  window.Element.prototype.getBoundingClientRect = function box() {
    const found = boxes.find(([selector]) => this.closest(selector) !== null);
    const [top, bottom] = found?.[1] ?? [0, 0];
    const [left, right] = found === undefined ? [0, 0] : [0, 400];
    const width = right - left;
    return { top, bottom, left, right, width, height: bottom - top };
  };
}

/** The state of `state` with the first character in an earning loop on `MAP`. */
const looping = (state) =>
  startLoop(state, { mapId: MAP, characterId: 1 }, NOW).state;

// Catches a screen on which the keyboard reaches what hint 1, laid upward over the lines above the
// list „Program:”, hides: the name of the first character and the destructive „Zatrzymaj” of its
// earning loop, which stand before the frame in the page.
test("while hint 1 stands, the name of the first character and „Zatrzymaj” of its earning loop under its frame are out of reach, the list Program: and Wejdź below are not, and „✕” gives both back", async () => {
  // decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"
  await withPage(async ({ root, window }) => {
    layOut(window, OVER_THE_LINES);
    const box = { state: looping(teamOf("Ala")) };
    const tracker = trackerOver(box);
    const screen = await mapsScreen(root, tracker, box.state, []);
    assert.deepEqual(idsOn(root), ["whoGoes"], "precondition: hint 1 stands");
    const inReach = (selector) =>
      root.querySelector(selector).closest("[inert]") === null;
    assert.deepEqual(
      {
        name: inReach("a.maps-who-name"),
        stop: inReach(".maps-who-loop button"),
        program: inReach(".maps-who-program select"),
        enter: inReach(".maps-who-enter button"),
        close: inReach(".hint button"),
      },
      { name: false, stop: false, program: true, enter: true, close: true },
    );

    await press(root.querySelector(".hint button"));
    assert.deepEqual(framesOn(root), [], "precondition: hint 1 is closed");
    assert.equal(
      root.querySelectorAll("[inert]").length,
      0,
      "everything in reach again",
    );
    await inAct(() => screen.dispose());
  });
});

// Catches the focus that „Puść w pętlę” gives to „Zatrzymaj” left to fall to the page, where hint 1,
// brought back, lies over that button and holds it out of reach.
test("after „Puść w pętlę” with hint 1 over „Zatrzymaj” the focus goes to the frame's „✕”, not to the page", async () => {
  // decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"
  await withPage(async ({ document, root, window }) => {
    layOut(window, OVER_THE_LINES);
    const box = { state: teamOf("Ala") };
    const tracker = trackerOver(box);
    const screen = await mapsScreen(root, tracker, box.state, [], {
      judge: () => ({
        results: Array.from({ length: 12 }, () => ({ kind: "solved" })),
        equipment: [],
      }),
      startLoop(shown) {
        box.state = looping(box.state);
        shown.update(propsOf(box.state));
      },
    });
    assert.deepEqual(idsOn(root), ["whoGoes"], "precondition: hint 1 stands");
    const loop = root.querySelector(".maps-who-loop-row button");
    loop.focus();
    await press(loop);
    // The screen judges only after the browser has painted the waiting button.
    await inAct(async () => {
      for (let round = 0; round < 400; round += 1) {
        if (root.querySelector(".maps-who-loop") !== null) break;
        await new Promise((resolve) => setTimeout(resolve, 5));
      }
    });
    assert.ok(
      root.querySelector(".maps-who-loop button"),
      "precondition: the earning loop runs",
    );
    assert.equal(
      document.activeElement === root.querySelector(".hint button"),
      true,
      "the focus is on the „✕” of hint 1",
    );
    await inAct(() => screen.dispose());
  });
});

// Catches the heading „Kto idzie”, which takes the focus from the script alone, taken out of reach as
// a control under hint 1, so that „Wejdź — wybierz postać” of the bar at the bottom of the screen neither
// moves the focus nor brings the section into view.
test("with hint 1 over the heading Kto idzie, „Wejdź — wybierz postać” still gives that heading the focus", async () => {
  await withPage(async ({ document, root, window }) => {
    layOut(window, [...OVER_THE_LINES, [".maps-who-heading", [90, 110]]]);
    // The browser's watch of the window, which jsdom lacks, telling the screen that „Kto idzie” lies out
    // of the window, so that the bar stands.
    const watches = [];
    window.IntersectionObserver = class {
      constructor(callback) {
        this.callback = callback;
        watches.push(this);
      }
      observe(target) {
        this.target = target;
      }
      disconnect() {}
    };
    const box = { state: teamOf("Ala") };
    const tracker = trackerOver(box);
    const screen = await mapsScreen(root, tracker, box.state, []);
    assert.deepEqual(idsOn(root), ["whoGoes"], "precondition: hint 1 stands");
    // jsdom gives the focus to an inert element too, so the reach is read beside the focus.
    assert.equal(
      root.querySelector(".maps-who-heading").closest("[inert]") === null,
      true,
      "the heading is not taken out of reach",
    );
    await inAct(() => {
      for (const watch of watches)
        watch.callback(
          [{ target: watch.target, isIntersecting: false }],
          watch,
        );
    });
    const choose = [...root.querySelectorAll(".maps-choose-bar button")].find(
      (button) => button.textContent === "Wejdź — wybierz postać",
    );
    assert.ok(choose, "precondition: the bar stands");
    choose.focus();
    await press(choose);
    assert.equal(
      document.activeElement === root.querySelector(".maps-who-heading"),
      true,
      "the focus is on the heading Kto idzie",
    );
    await inAct(() => screen.dispose());
  });
});
