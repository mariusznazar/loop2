// The hints of the tutorial on the screen Mapy (D-482, D-04): the screen is built as
// tests/view/maps-screen.test.mjs builds it, with `hints`, the tracker of the hints (createHintTracker,
// hint-tracker.ts), among its controls (Choice C6), on the document imitation of
// tests/view/page-document.mjs (D-264). Hint 1 (`whoGoes`) stands on the card of an open map above
// the list „Program:” of the first character of „Kto idzie”. These cases fail until the screen takes
// the tracker (Slice 14). Every comparison is of plain data or of a handful of words (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { createHintTracker } from "../../dist/browser/view/hint-tracker.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;
// The map of the card the cases open: the first map, open from the start of a game.
const MAP = "forestEdge";
// The value of `Node.DOCUMENT_POSITION_FOLLOWING`: the other node comes after this one.
const FOLLOWING = 4;

/** A new game whose team holds the named characters, numbered from 1 in the order given. */
function teamOf(...names) {
  let state = newGame();
  for (const name of names) state = createCharacter(state, name).state;
  return withEdgeSolved(state);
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
 * to the tracker.
 */
async function mapsScreen(root, tracker, state, calls) {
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
