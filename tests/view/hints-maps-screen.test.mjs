// The hints of the tutorial on the screen Mapy (D-482, D-04): the screen is built as
// tests/view/send-card.test.mjs builds it, with `hints`, the tracker of the hints (createHintTracker,
// hint-tracker.ts), among its controls (Choice C6), on the document imitation of
// tests/view/page-document.mjs (D-264). Hint 1 (`whoGoes`) stands on the page of an open map, at the list
// „Program” of the card „Wyślij na wyprawę” (send-card.tsx), its frame laid down from the top edge of that
// list, over the list, „Wejdzie: …” and the clipped-plan warning, and over no tile, no heading of the card
// and no „Wejdź jako {imię} →”. Where the frame lies in a real window, at the two sizes, is the browser
// check's (D-88): jsdom lays nothing out. Every comparison is of plain data or of a handful of words (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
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
// The map of the page the cases open: the first map, open from the start of a game.
const MAP = "forestEdge";
// The value of `Node.DOCUMENT_POSITION_FOLLOWING`: the other node comes after this one.
const FOLLOWING = 4;

/** A new game whose team holds the named characters, numbered from 1 in the order given. */
function teamOf(...names) {
  let state = newGame();
  for (const name of names) state = createCharacter(state, name).state;
  return completedByAll(withEdgeSolved(state));
}

/** The props the page gives the screen for the state, with the page of `MAP` open. */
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

/** The label of the list „Program” of the picked character on the card, the first thing of the list's block. */
const programLabel = (root) => root.querySelector(".send-card-program-label");

/**
 * The value a plain rule of the game's stylesheets declares for an element as the first of `properties` a
 * rule holds, or null: jsdom drops a declaration that holds `var()` in a shorthand from its computed
 * style. Blocks of `@media` are left out, as jsdom leaves them out.
 */
function declaredBy({ document }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  return (element, ...properties) => {
    let last = null;
    for (const rule of document.styleSheets[0].cssRules) {
      if (
        rule.selectorText === undefined ||
        !element.matches(rule.selectorText)
      )
        continue;
      const value = properties
        .map((property) => rule.style.getPropertyValue(property))
        .find((each) => each !== "");
      if (value !== undefined) last = value;
    }
    return last;
  };
}

// Catches a screen that draws hint 1 elsewhere than at the list „Program” of the card — at the heading, the
// tiles or the main button, as the frame of the earlier card did — a screen that draws another frame in its
// place, and a screen that draws no frame on the page of an open map with a character.
test("on the page of an open map with a character, hint 1 stands at the list Program of the card Wyślij na wyprawę, with its words from the data", async () => {
  // decision: D-482 "The game teaches with short hints standing at the place they speak of, their text in the game's data, and it leads the player along no path."
  // decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
  await withPage(async ({ root }) => {
    const box = { state: teamOf("Ala", "Bartek") };
    const tracker = trackerOver(box);
    const screen = await mapsScreen(root, tracker, box.state, []);
    assert.equal(
      root.querySelector(".send-card .send-card-heading")?.textContent,
      "Wyślij na wyprawę",
      "precondition: the card of the open map stands",
    );
    assert.deepEqual(
      [...root.querySelectorAll(".send-card .pick-cell-name")].map(
        (name) => name.textContent,
      ),
      ["Ala", "Bartek"],
      "precondition: the tiles of both characters stand, Ala first in the order of D-54",
    );
    assert.deepEqual(idsOn(root), ["whoGoes"], "hint 1 alone stands");
    const frame = framesOn(root)[0];
    assert.equal(
      frame.querySelector(".hint-text").textContent,
      HINTS.whoGoes.text,
      "hint 1 with its words from the game's data",
    );
    assert.ok(
      frame.closest(".send-card-program") !== null,
      "the frame stands in the block of the list Program",
    );
    assert.ok(
      root.querySelector(".send-card-heading").compareDocumentPosition(frame) &
        FOLLOWING,
      "hint 1 stands under the heading of the card",
    );
    assert.ok(
      frame.compareDocumentPosition(programLabel(root)) & FOLLOWING,
      "hint 1 stands before the list Program, at its top edge",
    );
    for (const tile of root.querySelectorAll(".send-card .pick-tile"))
      assert.ok(
        tile.compareDocumentPosition(frame) & FOLLOWING,
        "the tiles stand before the frame",
      );
    assert.ok(
      frame.compareDocumentPosition(
        root.querySelector(".send-card-enter button"),
      ) & FOLLOWING,
      "„Wejdź jako {imię} →” stands after the frame",
    );
    await inAct(() => screen.dispose());
  });
});

// D-482: the frame stands where the rule of the styleguide puts it, its top edge on the top edge of the list
// „Program”, and takes no height there. Catches the earlier rule, which lays the frame upward over the tiles and
// the heading of the card (its bottom edge on the list's top edge), and a place that takes height and moves the
// list. jsdom lays nothing out, so the case reads the rules the real stylesheet gives the place; where the frame
// really lies is the browser check's (D-88).
test("the place of hint 1 lies on the top edge of the list Program, laid down from there, out of the flow so that it moves nothing", async () => {
  // decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
  await withPage(async (page) => {
    const declared = declaredBy(page);
    const box = { state: teamOf("Ala") };
    const screen = await mapsScreen(page.root, trackerOver(box), box.state, []);
    const place = page.root.querySelector(".send-card-program > .hint-place");
    assert.ok(place, "the place of the frame stands in the block of the list");
    assert.equal(declared(place, "position"), "absolute", "out of the flow");
    assert.ok(
      ["0", "0px"].includes(declared(place, "top")),
      "its top edge on the top edge of the block of the list",
    );
    assert.notEqual(
      declared(place, "bottom"),
      "100%",
      "not laid upward over the lines above the list",
    );
    assert.equal(
      declared(page.root.querySelector(".send-card-program"), "position"),
      "relative",
      "the block of the list holds the place",
    );
    await inAct(() => screen.dispose());
  });
});

// Catches a screen that draws hint 1 on the card before any character is in the team, which the
// game does not hold yet: the moment of hint 1 begins with a page of an open map drawn with a
// character.
test("while the team is empty, the page of an open map draws no hint", async () => {
  // decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
  await withPage(async ({ root }) => {
    const box = { state: withEdgeSolved(newGame()) };
    const tracker = trackerOver(box);
    const screen = await mapsScreen(root, tracker, box.state, []);
    assert.ok(
      root.querySelector(".send-card-empty"),
      "precondition: the card says the team has no character",
    );
    assert.deepEqual(framesOn(root), [], "no hint while the team is empty");
    await inAct(() => screen.dispose());
  });
});

// Catches a screen that keeps hint 1 standing on the card after the next „Wejdź” of a character, and
// a store that does not tell its tracker of the „Wejdź”: the moment of hint 1 ends with it.
test("after the next Wejdź of a character, once hint 1 stood, the page draws no hint", async () => {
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
test("the player leaves Mapy and comes back before any Wejdź: hint 1 stands on the page again", async () => {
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

// The boxes of hint 1 as the page lays it out, given by hand since jsdom lays nothing out: the heading and the
// tiles of the card lie above the frame, the frame lies down from the top edge of the list „Program” over the
// list and „Wejdzie: …”, and „Wejdź jako {imię} →” and the row of the buttons lie below its bottom edge.
const OVER_THE_LIST = [
  [".hint", [200, 300]],
  [".send-card-heading", [90, 110]],
  [".send-card-tiles", [120, 190]],
  [".send-card-program select", [205, 235]],
  [".send-card-enters", [245, 265]],
  [".send-card-enter button", [310, 360]],
  [".send-card-foot", [370, 400]],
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

// Catches a screen on which the keyboard reaches what hint 1, laid down over the list „Program”, hides: the
// list, and a screen that takes out of reach what the frame does not cover: the tiles a player picks the
// character with, „Wejdź jako {imię} →” and the buttons of the row under it.
test("while hint 1 stands, the list Program under its frame is out of reach, the tiles and Wejdź jako below and above it are not, and „✕” gives the list back", async () => {
  // decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"
  await withPage(async ({ root, window }) => {
    layOut(window, OVER_THE_LIST);
    const box = { state: teamOf("Ala", "Bartek") };
    const tracker = trackerOver(box);
    const screen = await mapsScreen(root, tracker, box.state, []);
    assert.deepEqual(idsOn(root), ["whoGoes"], "precondition: hint 1 stands");
    const inReach = (selector) =>
      root.querySelector(selector).closest("[inert]") === null;
    assert.deepEqual(
      {
        firstTile: inReach(".send-card .pick-tile"),
        program: inReach(".send-card-program select"),
        enter: inReach(".send-card-enter button"),
        judge: inReach(".send-card-judge button"),
        close: inReach(".hint button"),
      },
      {
        firstTile: true,
        program: false,
        enter: true,
        judge: true,
        close: true,
      },
    );
    assert.equal(
      [...root.querySelectorAll(".send-card .pick-tile")].every(
        (tile) => tile.closest("[inert]") === null,
      ),
      true,
      "every tile stays in reach, so the player can pick the character",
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

// Catches the focus „Puść w pętlę” gives to the tile of the character the pick passed to, or to the heading
// of the card, taken by the „✕” of hint 1: the frame lies over the list and not over the tile or the heading,
// so it takes nothing there and the focus stands where the rule of the card puts it.
test("after „Puść w pętlę” with hint 1 standing the focus goes to the tile of the character the pick passed to, and with no such character to the heading of the card, not to the frame's „✕”", async () => {
  // decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"
  await withPage(async ({ document, root, window }) => {
    layOut(window, OVER_THE_LIST);
    const box = { state: teamOf("Ala", "Bartek") };
    const tracker = trackerOver(box);
    const loops = [];
    const screen = await mapsScreen(root, tracker, box.state, [], {
      judge: () => ({
        results: Array.from({ length: 12 }, () => ({ kind: "solved" })),
        equipment: [],
      }),
      startLoop(shown) {
        const characterId = loops.length + 1;
        loops.push(characterId);
        box.state = startLoop(
          box.state,
          { mapId: MAP, characterId },
          NOW,
        ).state;
        shown.update(propsOf(box.state));
      },
    });
    assert.deepEqual(idsOn(root), ["whoGoes"], "precondition: hint 1 stands");
    const closeButton = () => root.querySelector(".hint button");
    const waitForLoops = async (count) => {
      await inAct(async () => {
        for (let round = 0; round < 400 && loops.length < count; round += 1)
          await new Promise((resolve) => setTimeout(resolve, 5));
      });
      assert.equal(loops.length, count, "precondition: the earning loop runs");
    };
    const press1 = async (count) => {
      const loop = root.querySelector(".send-card-loop button");
      loop.focus();
      await press(loop);
      await waitForLoops(count);
    };

    await press1(1);
    const bartek = [...root.querySelectorAll(".send-card .pick-tile")].find(
      (tile) => tile.querySelector(".pick-cell-name").textContent === "Bartek",
    );
    assert.equal(
      document.activeElement === bartek,
      true,
      "the focus is on the tile of Bartek, to whom the pick passed",
    );
    assert.equal(document.activeElement === closeButton(), false);

    await press1(2);
    assert.equal(
      document.activeElement === root.querySelector(".send-card-heading"),
      true,
      "no character takes a pick: the focus is on the heading of the card",
    );
    await inAct(() => screen.dispose());
  });
});

// Catches the heading of the card, which takes the focus from the script alone, taken out of reach as a control
// under hint 1, so that „Wejdź — wybierz postać” of the bar at the bottom of the screen neither moves the focus
// nor brings the card into view.
test("with hint 1 standing, „Wejdź — wybierz postać” still gives the heading of the card the focus", async () => {
  // decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"
  await withPage(async ({ document, root, window }) => {
    layOut(window, OVER_THE_LIST);
    // The browser's watch of the window, which jsdom lacks, telling the screen that the card lies out of the
    // window, so that the bar stands.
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
      root.querySelector(".send-card-heading").closest("[inert]") === null,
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
      document.activeElement === root.querySelector(".send-card-heading"),
      true,
      "the focus is on the heading of the card",
    );
    await inAct(() => screen.dispose());
  });
});
