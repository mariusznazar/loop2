// The button „▶ Jak {imię} wybiera” of the header of the program of a map run and the pause of the
// animation of the pick it plays (D-518, D-322, D-368) on jsdom through tests/view/page-document.mjs
// (D-264): the game view is built as the page builds it and the button, „Wznów”, „Restart” and „Zakończ”
// are pressed as a player presses them, the game state read back from the document the view keeps
// (`keep`). The state of the screen alone is driven in the last cases. What the lighting looks like is
// the stylesheet's and is checked in the browser (D-88); here the marks stand or do not, and the map
// run stands in the pause or goes on. Every comparison is of plain data or of a handful of words (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const RUN_ADDRESS = "#/postac/1/przejscie";
const SENT = { mapId: "forest", characterId: 1, programId: 1 };
// No stick lies below 0, so this condition never holds.
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const ALWAYS = { kind: "always" };
const BUTTON = "▶ Jak Ala wybiera";

/** The marks the pick reads in `RULES` give, from the top: the group holds, the first rule does not, the second wins. */
const MARKS = ["grupa spełniona", "✗ nie pasuje", "✓ wygrywa"];
const RULES = [
  { condition: NEVER, action: { kind: "explore" } },
  { condition: ALWAYS, action: { kind: "explore" } },
];

/** A stand-in for `performance` that a case moves by hand (the page's React measures through it). */
const handClock = (now) => ({
  now,
  measure: () => undefined,
  clearMeasures: () => undefined,
});

/** Runs `body` on a page of its own in the computer layout, with mocked timers and a still date. */
async function onPage(body) {
  await withPage(async ({ root }) => {
    Object.defineProperty(globalThis.window, "innerWidth", {
      value: 1280,
      configurable: true,
    });
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    let now = 0;
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: handClock(() => now),
    });
    try {
      await body({
        root,
        pass: (ms) => {
          now += ms;
        },
        reading: () => inAct(() => mock.timers.tick(200)),
      });
    } finally {
      Object.defineProperty(globalThis, "performance", saved);
      mock.timers.reset();
      date.mock.restore();
    }
  });
}

const all = (root) => [root, ...root.querySelectorAll("*")];
const byClass = (root, name) =>
  all(root).filter((element) => element.classList.contains(name));
const buttonIn = (root, text) =>
  all(root).find(
    (element) =>
      element.localName === "button" &&
      (element.textContent === text ||
        element.getAttribute("aria-label") === text),
  );

/** Whether an element and every ancestor up to the page's body are shown. */
function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === globalThis.document.body) return true;
  }
  return false;
}

/** The address of the page with a history of its own, as the page's tests build it. */
function fakeAddress(hash) {
  const entries = [hash];
  return {
    hash: () => entries[entries.length - 1],
    go: (next) => entries.push(next),
    replace: (next) => {
      entries[entries.length - 1] = next;
    },
    reload: () => undefined,
    onChange: () => () => undefined,
  };
}

/** The game of `state` built in the page as a reload at the map run's address builds it. */
async function viewOf(state) {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  const view = await inAct(() =>
    createGameView({
      client: { saveGame: () => new Promise(() => undefined) },
      state,
      revision: 1,
      address: fakeAddress(RUN_ADDRESS),
      entry: "address",
      onScreen: () => {},
      onConflict: () => {},
      onOutdated: () => {},
      onSignedOut: () => {},
    }),
  );
  globalThis.document.body.append(view.element);
  return view;
}

const heldState = (view) => inAct(() => view.keep().document.game);
const runScreenOf = (root) => byClass(root, "run-screen")[0];
const headerButton = (root, text) =>
  buttonIn(byClass(runScreenOf(root), "run-header")[0], text);
/** The button of the animation, in the header of the program. */
const playButton = (root) =>
  buttonIn(
    byClass(runScreenOf(root), "program-actions")[0] ?? runScreenOf(root),
    BUTTON,
  );
const marksOf = (root) =>
  byClass(runScreenOf(root), "scan-mark").map((mark) => mark.textContent);
const lightsOf = (root) => byClass(runScreenOf(root), "scan-light");

/** Ala's map run of Las under `RULES`, going on, the hints of the tutorial counted as shown. */
function going() {
  const camp = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const program = programFromRules(...RULES);
  const state = send(setProgram(camp, program).state, SENT, 0).state;
  return { ...state, hints: { shown: Object.keys(HINTS), restored: false } };
}

/** The map run of `state` ended in a completion in its game minute 480. */
const completed = (state) => ({
  ...state,
  paused: false,
  run: { ...state.run, minute: 480, completion: { minute: 480 } },
});

// Catches a button missing from the header of the program, one worded otherwise, a click that lets the
// map run go on under the marks, and marks that are not the pick's (they come from `readPick`).
test("the button „▶ Jak {imię} wybiera” plays the marks of the pick and holds the map run in the pause until „Wznów”, which takes the marks off and resumes it", async () => {
  // decision: D-518 "While it plays the map run stands in the same pause as after „Pauza”, which lasts after it until „Wznów”."
  // decision: D-322 "While the player's pause holds a map run, or the same pause in which the first map run of a game begins or the animation of the pick holds it, the scene is greyed with `grayscale(1) brightness(0.5)` and all its motion, the fire and the mage together, stands still."
  await onPage(async ({ root, pass, reading }) => {
    const view = await viewOf(going());
    assert.ok(
      playButton(root),
      "the button stands in the header of the program",
    );
    assert.deepEqual(marksOf(root), [], "nothing plays before the click");
    assert.equal((await heldState(view)).paused, false);
    await press(playButton(root));
    assert.deepEqual(marksOf(root), MARKS);
    const held = await heldState(view);
    assert.equal(held.paused, true, "the map run stands in the pause");
    pass(60_000);
    await reading();
    assert.equal(
      (await heldState(view)).run.minute,
      held.run.minute,
      "no game minute passes under the marks",
    );
    await press(headerButton(root, "Wznów"));
    assert.deepEqual(marksOf(root), [], "the marks are off");
    assert.equal((await heldState(view)).paused, false, "the map run goes on");
    await inAct(() => view.dispose());
  });
});

// Catches the mark of a group put inside the unbreakable line of the group's counts: in the phone
// layout that line cannot wrap, so the mark made the page scroll to the side (checked in the browser at
// 360 px; the width itself is not read on jsdom, D-88).
test("the mark of a group stands in the title of its header outside the unbreakable line of its counts, so it can wrap", async () => {
  // decision: D-518 "The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule."
  await onPage(async ({ root }) => {
    const view = await viewOf(going());
    await press(playButton(root));
    const marks = byClass(runScreenOf(root), "scan-mark").filter((mark) =>
      mark.closest(".rule-list-header"),
    );
    assert.deepEqual(
      marks.map((mark) => mark.textContent),
      ["grupa spełniona"],
    );
    assert.ok(
      marks[0].parentElement.classList.contains("rule-list-title"),
      "the mark is an item of the title, which wraps",
    );
    assert.equal(marks[0].closest(".rule-list-meta"), null);
    await inAct(() => view.dispose());
  });
});

// Catches a click during the play that lets it run on from where it stood, and one that lifts the pause.
test("a click on the button while it plays starts it again from the top, and the pause stays until a single „Wznów”", async () => {
  // decision: D-518 "While the animation plays, a click on its button in the header of the program or on „Pokaż jeszcze raz” of its step starts it again from the top, „Rozumiem” stops it and closes its step, „Wznów” ends it, takes its marks off and resumes the map run, and „Restart” and „Zakończ” end it together with the map run."
  await onPage(async ({ root }) => {
    const view = await viewOf(going());
    await press(playButton(root));
    const before = lightsOf(root);
    assert.equal(before.length, 3, "a light stands on each row the pick reads");
    await press(playButton(root));
    const after = lightsOf(root);
    assert.equal(after.length, 3);
    assert.ok(
      after.every((light) => !before.includes(light)),
      "the lights are drawn anew, so the animation begins from the top",
    );
    assert.deepEqual(marksOf(root), MARKS);
    assert.equal((await heldState(view)).paused, true);
    await press(headerButton(root, "Wznów"));
    assert.equal((await heldState(view)).paused, false, "one „Wznów” resumes");
    assert.deepEqual(marksOf(root), []);
    await inAct(() => view.dispose());
  });
});

// Catches a click that resumes a map run the player paused with „Pauza”, and a „Wznów” that leaves the marks.
test("a map run the player paused with „Pauza” stays paused under the play, and „Wznów” ends both", async () => {
  // decision: D-518 "While it plays the map run stands in the same pause as after „Pauza”, which lasts after it until „Wznów”."
  await onPage(async ({ root }) => {
    const view = await viewOf(going());
    await press(headerButton(root, "Pauza"));
    await press(playButton(root));
    assert.deepEqual(marksOf(root), MARKS);
    assert.equal((await heldState(view)).paused, true);
    await press(headerButton(root, "Wznów"));
    assert.deepEqual(marksOf(root), []);
    assert.equal((await heldState(view)).paused, false);
    await inAct(() => view.dispose());
  });
});

// Catches a „Restart” or a „Zakończ” that leaves the marks standing over the map run that follows or over none.
test("„Restart” and „Zakończ” end the play with the map run", async () => {
  // decision: D-518 "While the animation plays, a click on its button in the header of the program or on „Pokaż jeszcze raz” of its step starts it again from the top, „Rozumiem” stops it and closes its step, „Wznów” ends it, takes its marks off and resumes the map run, and „Restart” and „Zakończ” end it together with the map run."
  await onPage(async ({ root }) => {
    const view = await viewOf(going());
    await press(playButton(root));
    assert.deepEqual(marksOf(root), MARKS);
    await press(headerButton(root, "Restart"));
    assert.deepEqual(marksOf(root), [], "the restarted map run plays nothing");
    const restarted = await heldState(view);
    assert.equal(restarted.paused, false, "the restarted map run goes on");
    assert.equal(restarted.run.minute, 0);
    await press(playButton(root));
    assert.deepEqual(marksOf(root), MARKS);
    await press(headerButton(root, "Zakończ"));
    assert.equal((await heldState(view)).run, null);
    assert.deepEqual(marksOf(root), [], "the ended map run leaves no marks");
    await inAct(() => view.dispose());
  });
});

// Catches a button that stands over the end-of-run window, one that is gone after it is closed, a
// pause that a map run that has ended does not need, and marks of another minute than the stopped one.
test("on a map run that has ended the button stands once the window is closed and plays the marks with no pause", async () => {
  // decision: D-518 "On a map run that has ended, in a death or a completion, its button stands in the header of the program once the player has closed the end-of-run window, and it plays the marks of the map run's last game minute with no pause and no step, the pause of the first paragraph holding only a map run that still goes on."
  await onPage(async ({ root }) => {
    const view = await viewOf(completed(going()));
    assert.ok(
      !shown(playButton(root)),
      "the window covers the screen with its header",
    );
    await press(buttonIn(runScreenOf(root), "Zamknij okno"));
    assert.ok(
      shown(playButton(root)),
      "the button stands once the window is closed",
    );
    const before = await heldState(view);
    await press(playButton(root));
    assert.deepEqual(marksOf(root), MARKS);
    const after = await heldState(view);
    assert.equal(after.paused, false, "no pause is set");
    assert.equal(
      after.run.minute,
      before.run.minute,
      "the stopped minute stays",
    );
    assert.equal(
      buttonIn(runScreenOf(root), "Wznów"),
      undefined,
      "no step and no „Wznów”",
    );
    await press(headerButton(root, "Restart"));
    assert.deepEqual(marksOf(root), [], "„Restart” ends it with the map run");
    await inAct(() => view.dispose());
  });
});

/** The state of the screen over `state`, which the case changes through `game.state`. */
function screenOf(state) {
  const game = { state, halted: false };
  const screen = createRunScreenState({
    game: { get: () => game.state, halted: () => game.halted },
    reducedMotion: () => false,
  });
  const take = (next, events = []) => {
    game.state = next;
    screen.taken({
      result: { state: next, events },
      before: state,
      copyAct: undefined,
      endedRun: false,
    });
  };
  return { screen, game, take };
}

// Catches a play that is asked for where no map run stands, a number that stays the same for a play
// asked for again (the list would not start from the top), and a play that outlives its map run.
test("the state of the screen numbers each play, ends it with the map run that starts or ends, and plays none without a map run or after halt", () => {
  // decision: D-518 "While the animation plays, a click on its button in the header of the program or on „Pokaż jeszcze raz” of its step starts it again from the top, „Rozumiem” stops it and closes its step, „Wznów” ends it, takes its marks off and resumes the map run, and „Restart” and „Zakończ” end it together with the map run."
  const state = going();
  const { screen, game, take } = screenOf(state);
  assert.equal(screen.snapshot().pick, null);
  assert.equal(screen.playPick(), true);
  const first = screen.snapshot().pick;
  assert.deepEqual(
    first.rows.map((row) => [row.kind, row.found]),
    [
      ["group", "holds"],
      ["rule", "doesNotHold"],
      ["rule", "wins"],
    ],
  );
  assert.equal(screen.playPick(), true);
  assert.ok(screen.snapshot().pick.round > first.round, "a new number");
  take(state);
  assert.notEqual(
    screen.snapshot().pick,
    null,
    "a result that starts nothing leaves it",
  );
  take(setPaused(state, true).state);
  assert.notEqual(screen.snapshot().pick, null, "so does the pause");
  take(state, [{ kind: "mapRunStarted", seed: 1 }]);
  assert.equal(screen.snapshot().pick, null, "a map run that starts takes it");
  screen.playPick();
  take(state, [{ kind: "mapRunEnded" }]);
  assert.equal(screen.snapshot().pick, null, "a map run that ends takes it");
  screen.playPick();
  take({ ...state, run: null });
  assert.equal(screen.snapshot().pick, null, "no map run, no play");
  assert.equal(screen.playPick(), false, "none is asked for without a map run");
  game.state = state;
  game.halted = true;
  assert.equal(screen.playPick(), false, "none is asked for after halt");
  game.halted = false;
  screen.playPick();
  screen.stopPick();
  assert.equal(screen.snapshot().pick, null);
  screen.playPick();
  screen.left();
  assert.equal(screen.snapshot().pick, null, "leaving the screen ends it");
});

// Catches a state that calls its listeners for a play that changed nothing, and one that does not call them for one that did.
test("a play started or ended calls the listeners, and a play ended where none stands calls none", () => {
  const { screen } = screenOf(going());
  let calls = 0;
  screen.subscribe(() => {
    calls += 1;
  });
  screen.playPick();
  assert.equal(calls, 1);
  screen.stopPick();
  assert.equal(calls, 2);
  screen.stopPick();
  assert.equal(calls, 2, "nothing changed");
});
