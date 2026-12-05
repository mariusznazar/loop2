// The hints of the tutorial on the screen of a map run (D-482, D-288, D-04): the screen is built as
// tests/view/run-screen.test.mjs builds it, with `hints`, the tracker of the hints (createHintTracker,
// hint-tracker.ts), among its controls (Choice C6), on the document imitation of
// tests/view/page-document.mjs (D-264). The frames are the shared control ReactHints; jsdom lays
// nothing out, and a frame counts as shown when no window covers it, so the boxes need no giving.
// Which frame stands where, and the moment each hint lasts, is what the screen draws from the
// tracker; these cases hold it on the real simulation. Every comparison is of plain data or of a
// handful of words (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import {
  advanceMinutes,
  createCharacter,
  mapRunEnded,
  newGame,
  nowAndNext,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createHintTracker } from "../../dist/browser/view/hint-tracker.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { WAIT_TEXT } from "../../dist/browser/view/now-lines.js";

const SENT = { mapId: "forest", characterId: 1, programId: 1 };
const REAL_MS = 1760000000000;
const ALWAYS_EXPLORE = {
  condition: { kind: "always" },
  action: { kind: "explore" },
};
// The three hints of the map run the cases below hold.
const THREE = ["streak", "noRule", "chill"];
// The calls of the tracker that end a moment, or count a hint as shown at once.
const ENDING = ["closed", "ended", "sent", "runStopped"];

const noop = () => undefined;

/** Whether an element and every ancestor up to the page's body are shown. */
function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === element.ownerDocument.body) return true;
  }
  return false;
}

/** The frames of the hints on `root`, shown or not. */
const framesOn = (root) => [...root.querySelectorAll(".hint")];

/** The id of the hint a frame shows, read from its words in the data; undefined for other words. */
function idOf(frame) {
  const words = frame.querySelector(".hint-text")?.textContent;
  return Object.keys(HINTS).find((id) => HINTS[id].text === words);
}

/** The ids of the frames on `root`, shown or not, sorted. */
const idsOn = (root) => framesOn(root).map(idOf).sort();

/** The ids of the frames a player sees on `root`, sorted. */
const visibleIdsOn = (root) => framesOn(root).filter(shown).map(idOf).sort();

/**
 * Whether the frame of hint `id` stands right after `anchor`: the next element of its parent holds
 * that frame alone, so the frame sits under the anchor with nothing between them.
 */
function frameRightAfter(anchor, id) {
  const next = anchor?.nextElementSibling ?? null;
  if (next === null) return false;
  const frames = next.matches(".hint") ? [next] : framesOn(next);
  return (
    frames.length === 1 &&
    frames[0].querySelector(".hint-text")?.textContent === HINTS[id].text
  );
}

/** The tracker's calls of `calls` from index `from` on, with the calls that end a moment. */
const endingSince = (calls, from) =>
  calls.slice(from).filter(([name]) => ENDING.includes(name));

/** The rules the copy of the map run holds, in all its rule groups. */
const copyRules = (state) =>
  state.run.copy.program.groups.reduce(
    (count, group) => count + group.rules.length,
    0,
  );

/** A manual map run of Ala's copy of program 1, running, with an empty copy: the character waits. */
const freshRun = () =>
  send(
    createProgram(createCharacter(withEdgeSolved(newGame()), "Ala").state)
      .state,
    SENT,
    REAL_MS,
  ).state;

/**
 * The screen of a map run built as the game view builds it, over `start`, a state with a map run.
 * `calls` records each call the screen makes to the tracker; with `withHints` false the controls
 * carry no `hints`, as the existing tests build them.
 */
async function harness(root, start, { withHints = true } = {}) {
  const game = { state: start };
  const store = {
    get: () => game.state,
    halted: () => false,
    act(body) {
      body((result) => {
        game.state = result.state;
      });
    },
  };
  const tracker = createHintTracker(store);
  const calls = [];
  const recorded = Object.fromEntries(
    Object.entries(tracker).map(([name, method]) => [
      name,
      (...args) => {
        calls.push([name, ...args]);
        return method(...args);
      },
    ]),
  );
  const screenState = createRunScreenState({
    game: { get: () => game.state, halted: () => false },
    reducedMotion: () => false,
  });
  const controls = {
    togglePause: noop,
    setPace: noop,
    restart: noop,
    end: noop,
    saveAndEnd: noop,
    discardAndEnd: noop,
    back: noop,
    openWindow: () => screenState.openWindow(),
    closeWindow: () => screenState.closeWindow(),
    openMap: noop,
    effectEnded: noop,
    ...(withHints ? { hints: recorded } : {}),
  };
  const panel = createProgramPanel(
    {
      editCopy: noop,
      editProgram: noop,
      createProgram: noop,
      renameProgram: noop,
      deleteProgram: noop,
      saveCopy: noop,
      saveCopyAsNew: noop,
      discardCopy: noop,
      switchProgram: noop,
    },
    "run",
    undefined,
    { state: screenState, answers: controls },
  );
  const chronicle = createChronicle(start);
  // Inside act: the screen draws its first render as it is built.
  const screen = await inAct(() =>
    createRunScreen(panel, controls, chronicle, screenState),
  );
  root.append(screen.element);
  const harnessed = {
    screen,
    screenState,
    tracker,
    calls,
    element: screen.element,
    state: () => game.state,
    /** Draws `state`, a state with a map run, as the game view draws a result of the simulation. */
    async show(state) {
      game.state = state;
      await inAct(() => screen.update(state, state.run, []));
    },
  };
  await harnessed.show(start);
  return harnessed;
}

// Catches a screen that draws no frame for the first minute of a manual map run, one drawing the
// frame of hint 3 under the header or the frame of hint 2 under „Teraz”, one drawing hints the
// moment does not hold (a third frame), and one that draws the frames in the same place.
test("in the first minute of a manual map run, with the copy holding no rule and the character waiting, hint 2 stands right under the header and hint 3 right under the row Teraz, and no other hint stands", async () => {
  // decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
  // decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
  await withPage(async ({ root }) => {
    const state = advanceMinutes(freshRun(), 1).state;
    assert.equal(state.run.minute, 1, "precondition: the first minute");
    assert.equal(copyRules(state), 0, "precondition: the copy holds no rule");
    assert.equal(
      nowAndNext(state)?.now.kind,
      "wait",
      "precondition: the character waits",
    );
    const { element } = await harness(root, state);
    assert.ok(
      element.querySelector(".now-row")?.textContent.includes(WAIT_TEXT),
      "precondition: the row Teraz writes the wait",
    );
    assert.deepEqual(idsOn(element), ["noRule", "streak"]);
    assert.ok(
      frameRightAfter(element.querySelector(".run-header"), "streak"),
      "hint 2 right under the header",
    );
    assert.ok(
      frameRightAfter(element.querySelector(".now-row"), "noRule"),
      "hint 3 right under the row Teraz",
    );
  });
});

// Catches hint 3 left standing after the copy has its first rule, whether the player wrote it or the
// game did at the first chill (D-123), and a frame that is not there while the character waits.
test("hint 3 goes at the copy's first rule, whether the player writes it or the game does at the first chill", async () => {
  // decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  await withPage(async ({ root }) => {
    const first = advanceMinutes(freshRun(), 1).state;
    const harnessed = await harness(root, first);
    const beforeChill = advanceMinutes(first, 82).state;
    assert.equal(
      beforeChill.run.minute,
      83,
      "precondition: a minute before the chill",
    );
    assert.equal(
      copyRules(beforeChill),
      0,
      "precondition: the copy holds no rule",
    );
    await harnessed.show(beforeChill);
    assert.ok(
      frameRightAfter(harnessed.element.querySelector(".now-row"), "noRule"),
      "hint 3 right under the row Teraz while the copy holds no rule",
    );

    const chill = advanceMinutes(first, 83).state;
    assert.equal(chill.run.minute, 84, "precondition: the first chill");
    assert.equal(
      copyRules(chill),
      1,
      "precondition: the game writes the first rule",
    );
    await harnessed.show(chill);
    assert.equal(
      idsOn(harnessed.element).includes("noRule"),
      false,
      "hint 3 gone once the game has written the copy's first rule",
    );

    const player = setProgram(first, programFromRules(ALWAYS_EXPLORE)).state;
    assert.equal(copyRules(player), 1, "precondition: the player's first rule");
    await harnessed.show(player);
    assert.equal(
      idsOn(harnessed.element).includes("noRule"),
      false,
      "hint 3 gone once the player writes the copy's first rule",
    );
  });
});

// Catches the frame of hint 6 drawn beside the four cells rather than under them, and drawn under
// the cells while an explanation of a value stands open beneath them.
test("while the character is chilled, hint 6 stands right under the four cells of the body row, and right under the explanation of a value while one stands open", async () => {
  // decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
  // decision: D-482 "The game teaches with short hints standing at the place they speak of, their text in the game's data, and it leads the player along no path."
  await withPage(async ({ root }) => {
    const state = advanceMinutes(freshRun(), 100).state;
    assert.equal(state.run.minute, 84, "precondition: the first chill");
    assert.ok(
      state.run.body.temperature < BALANCE.body.chilledBelow,
      "precondition: the character is chilled",
    );
    const { element } = await harness(root, state);
    const cells = element.querySelector(".body-cells");
    assert.ok(cells, "precondition: the four cells stand");
    assert.ok(
      frameRightAfter(cells, "chill"),
      "hint 6 right under the four cells",
    );

    const cell = [...element.querySelectorAll(".body-row button")].find(
      (button) => button.getAttribute("aria-expanded") === "false",
    );
    assert.ok(cell, "precondition: a value cell that can open");
    await press(cell);
    const explanation = element.querySelector(".body-explanation");
    assert.ok(explanation, "precondition: an explanation stands open");
    assert.ok(
      frameRightAfter(explanation, "chill"),
      "hint 6 right under the explanation while it stands open",
    );
    assert.equal(
      frameRightAfter(cells, "chill"),
      false,
      "hint 6 not under the cells while the explanation stands between",
    );
  });
});

// Catches a frame of one of the three hints left on the screen after the map run has ended, and a
// frame reported as stood while the end-of-run window covers the screen.
test("after the end of the map run no frame of the three hints stands, and while the end-of-run window stands no frame is reported as stood", async () => {
  // decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  await withPage(async ({ root }) => {
    const { element, calls, screenState, show } = await harness(
      root,
      advanceMinutes(freshRun(), 1).state,
    );
    assert.ok(
      visibleIdsOn(element).some((id) => THREE.includes(id)),
      "precondition: a frame of the three stands before the run ends",
    );
    // A span stops at each discovery, so the run is passed on until it ends.
    let ended = freshRun();
    while (!mapRunEnded(ended.run)) ended = advanceMinutes(ended, 243).state;
    assert.equal(mapRunEnded(ended.run), true, "precondition: the run ended");
    const mark = calls.length;
    await show(ended);
    // The window stands once the player is on the screen of the ended map run (D-368).
    await inAct(() => screenState.entered());
    assert.ok(
      element.querySelector(".end-window"),
      "precondition: the end-of-run window stands",
    );
    assert.deepEqual(
      visibleIdsOn(element).filter((id) => THREE.includes(id)),
      [],
      "no frame of the three shown after the end",
    );
    assert.deepEqual(
      calls.slice(mark).filter(([name]) => name === "stood"),
      [],
      "no frame reported as stood while the window stands",
    );
  });
});

// Catches the „✕” of a frame that does not tell the tracker it was closed, which leaves the hint to
// stand again at the next drawing.
test("the close button of a frame tells the tracker the hint is closed", async () => {
  // decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
  await withPage(async ({ root }) => {
    const { element, calls } = await harness(
      root,
      advanceMinutes(freshRun(), 1).state,
    );
    const frame = framesOn(element).find((each) => idOf(each) === "streak");
    assert.ok(frame, "precondition: the frame of hint 2 stands");
    const mark = calls.length;
    await press(frame.querySelector("button"));
    assert.deepEqual(
      calls.slice(mark).filter(([name]) => name === "closed"),
      [["closed", "streak"]],
      "closed, once, for hint 2",
    );
  });
});

// Catches a screen that reads the tracker only as the page draws it, so that a change of the
// tracker with no new game state leaves a frame standing until something else draws the screen.
test("the screen draws a change of the tracker made with no drawing by the page", async () => {
  // decision: D-407 "The game state lives in a store outside React and the state of the screen Przejście, which is the question „Zapisać, odrzucić, wrócić?” and the end-of-run window, in a module of its own outside React; memory several screens share is a memory of the page, given to the factories of the screens and read through `useSyncExternalStore`"
  await withPage(async ({ root }) => {
    const { element, tracker } = await harness(
      root,
      advanceMinutes(freshRun(), 1).state,
    );
    assert.deepEqual(idsOn(element), ["noRule", "streak"], "precondition");
    await inAct(() => tracker.closed("streak"));
    assert.deepEqual(idsOn(element), ["noRule"], "the frame of hint 2 is gone");
  });
});

// Catches a hidden screen drawing its frames, or telling the tracker a call that ends a moment, and
// a frame that does not come back when the screen is shown again.
test("a hidden screen draws no frame and tells the tracker nothing that ends a moment, and its frames come back when it is shown", async () => {
  // decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  await withPage(async ({ root }) => {
    const state = advanceMinutes(freshRun(), 1).state;
    const { element, calls, show } = await harness(root, state);
    assert.deepEqual(visibleIdsOn(element), ["noRule", "streak"]);
    const mark = calls.length;
    element.hidden = true;
    await show(state);
    assert.deepEqual(visibleIdsOn(element), [], "no frame drawn while hidden");
    assert.deepEqual(
      endingSince(calls, mark),
      [],
      "no call that ends a moment while hidden",
    );
    element.hidden = false;
    await show(state);
    assert.deepEqual(
      visibleIdsOn(element),
      ["noRule", "streak"],
      "the frames back on return",
    );
  });
});

// Catches a screen built with controls that carry no `hints` drawing a hint it was never given:
// the existing screens of the map run keep none (Choice C6).
test("a screen built with controls that carry no hints draws no hint", async () => {
  // decision: D-482 "The game teaches with short hints standing at the place they speak of, their text in the game's data, and it leads the player along no path."
  await withPage(async ({ root }) => {
    const { element } = await harness(
      root,
      advanceMinutes(freshRun(), 1).state,
      { withHints: false },
    );
    assert.deepEqual(framesOn(element), [], "no frame without a tracker");
  });
});
