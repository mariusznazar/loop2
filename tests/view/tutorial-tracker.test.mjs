// The tracker of the hints of the tutorial (D-482, D-04, D-207): which single hint stands, in which
// order hints that wait stand, when a hint counts as shown and is saved, and what comes back once the
// player brings the hints back. The tracker runs in the real store of the game state, on jsdom through
// tests/view/page-document.mjs (D-264, D-268), because the store's saver builds a warning element, with
// Node's mocked timers, a date that stands still and a browser clock the case moves by hand. What the
// screens, the layer of the tutorial and the registry of the screens would tell is told by the case;
// these tests prove what the tracker decides, never what a screen draws (D-88).
import { assert, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  newGame,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { writeFirstRule } from "../../dist/browser/sim/tutorial.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const EAT = { kind: "eat", item: "berry" };

// The screens the registry tells the tracker it shows, by `onMove`; each case tells them by hand.
const HEADQUARTERS = { kind: "headquarters" };
const KNOWLEDGE = { kind: "knowledge" };
const CHARACTER_1 = { kind: "character", characterId: 1 };

/** Ala in a new game with Las open, in no map run; her program holds no rule. */
const idle = () => createCharacter(withEdgeSolved(newGame()), "Ala").state;

/** Ala's map run in Las at game minute 0, running; its copy holds no rule. */
const running = () => send(idle(), SENT, 0).state;

/** A program of one rule group holding `rules`. */
const program = (...rules) => ({
  tripPlan: { take: [], bring: [] },
  groups: [{ id: 1, name: "Program", condition: ALWAYS, rules }],
  nextGroupId: 2,
  nextRuleId: 100,
});

const DISCOVERED_NOTHING = {
  archetypes: [],
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
};

/** `state` with the band of a discovery standing, its discovery holding `items`. */
const withBand = (state, items = ["stick"]) => ({
  ...state,
  discovery: { ...DISCOVERED_NOTHING, items },
});

/** `state` with the body of its map run at `temperature` and `health`. */
const withBody = (state, temperature, health = 100) => ({
  ...state,
  run: {
    ...state.run,
    body: { ...state.run.body, temperature, health },
  },
});

/** Gives the page's continuations their turns. */
async function turns() {
  for (let round = 0; round < 8; round += 1) await Promise.resolve();
}

/**
 * Runs `body` with the store built on `state`, its tracker as `hints`, Node's mocked timers, a date
 * that stands at `CLOCK_MS` and a browser clock `body` moves with `pass`. The saves the store sends
 * are kept in `sent`, each answered at once.
 */
async function onTracker(state, body) {
  await withPage(async () => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const savedPerformance = Object.getOwnPropertyDescriptor(
      globalThis,
      "performance",
    );
    let elapsed = 0;
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: { now: () => elapsed },
    });
    const sent = [];
    const store = createStateStore({
      state,
      revision: 0,
      client: {
        saveGame(submission) {
          sent.push(submission);
          return Promise.resolve({ kind: "saved", revision: sent.length });
        },
      },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    try {
      await body({
        store,
        hints: store.hints,
        sent,
        pass: (ms) => (elapsed += ms),
      });
    } finally {
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      Object.defineProperty(globalThis, "performance", savedPerformance);
    }
  });
}

/** An act of the player that replaces the state with `change` of it. */
function change(store, changed) {
  store.act((take) => take({ state: changed(store.get()), events: [] }));
}

/** The layer drew the hint that stands, which is the one `id` names; returns what stands. */
function draw(hints, id) {
  const standing = hints.standing();
  assert.equal(standing?.id, id, `precondition: ${id} stands`);
  hints.stood(id);
  return standing;
}

const shownOf = (store) => store.get().hints.shown;

// Catches two hints standing at once, or the later of two moments standing first.
test("at the band that names the campfire the step of a discovery stands first, and the step on the campfire after its „Rozumiem”", async () => {
  // decision: D-526 "One hint of the tutorial (D-482) stands at a time: a hint whose moment comes while another step or a window stands waits and stands once that one closes, where its moment still lasts; while it waits it does not count as shown, and hints that wait stand in the order in which their moments began."
  // decision: D-207 "The game also saves the game state right after a hint of the tutorial (D-482) comes to count as shown."
  await onTracker(running(), async ({ store, hints, sent }) => {
    hints.report({ elements: { discoveryBand: true } });
    change(store, (state) => withBand(state, ["stick", "campfire"]));
    assert.deepEqual(draw(hints, "discovery"), {
      id: "discovery",
      element: "discoveryBand",
    });
    hints.press("discovery", "understood");
    await turns();
    assert.deepEqual(shownOf(store), ["discovery"]);
    assert.deepEqual(sent.at(-1).game.hints.shown, ["discovery"]);
    assert.deepEqual(hints.standing(), {
      id: "campfire",
      element: "discoveryBand",
    });
  });
});

// Catches a hint counted as shown while it waits, and a hint that waited standing after its moment.
test("a step whose moment comes while another stands waits, counts as nothing, and is lost once its moment ends", async () => {
  // decision: D-526 "One hint of the tutorial (D-482) stands at a time: a hint whose moment comes while another step or a window stands waits and stands once that one closes, where its moment still lasts; while it waits it does not count as shown, and hints that wait stand in the order in which their moments began."
  await onTracker(running(), async ({ store, hints }) => {
    hints.report({ elements: { discoveryBand: true, temperatureCell: true } });
    change(store, (state) => withBand(state));
    draw(hints, "discovery");
    change(store, (state) => withBody(state, 34));
    assert.equal(hints.standing().id, "discovery", "the chill waits");
    change(store, (state) => withBody(state, 36));
    hints.press("discovery", "understood");
    assert.equal(hints.standing(), null);
    assert.deepEqual(shownOf(store), ["discovery"]);
  });
});

// Catches hints that wait standing in the order of the data, not of their moments.
test("hints that wait stand in the order their moments began", async () => {
  // decision: D-526 "One hint of the tutorial (D-482) stands at a time: a hint whose moment comes while another step or a window stands waits and stands once that one closes, where its moment still lasts; while it waits it does not count as shown, and hints that wait stand in the order in which their moments began."
  // The data hold the step of a discovery before the step of a chill; here the chill comes first.
  await onTracker(running(), async ({ store, hints }) => {
    hints.report({
      elements: {
        unsavedBar: true,
        temperatureCell: true,
        discoveryBand: true,
      },
    });
    change(store, (state) => setProgram(state, program()).state);
    change(
      store,
      (state) =>
        setProgram(
          state,
          program({ id: 1, condition: ALWAYS, action: EXPLORE }),
        ).state,
    );
    draw(hints, "copyChange");
    change(store, (state) => withBody(state, 34));
    change(store, (state) => withBand(state));
    hints.press("copyChange", "understood");
    assert.equal(hints.standing().id, "chill");
    hints.press("chill", "understood");
    assert.equal(hints.standing().id, "discovery");
  });
});

// Catches a hint counted at the end of a moment in which it never stood.
test("a step of a later moment counts as shown once it has stood and its moment ends, and not where it never stood", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them"
  // decision: D-525 "A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen"
  await onTracker(running(), async ({ store, hints, sent }) => {
    change(store, (state) => withBody(state, 34));
    assert.equal(hints.standing(), null, "its cell is not on the screen");
    change(store, (state) => withBody(state, 36));
    assert.deepEqual(shownOf(store), []);
    hints.report({ elements: { temperatureCell: true } });
    change(store, (state) => withBody(state, 34));
    assert.deepEqual(draw(hints, "chill"), {
      id: "chill",
      element: "temperatureCell",
    });
    change(store, (state) => withBody(state, 36));
    await turns();
    assert.equal(hints.standing(), null);
    assert.deepEqual(shownOf(store), ["chill"]);
    assert.deepEqual(sent.at(-1).game.hints.shown, ["chill"]);
  });
});

// Catches a step that stands over what hides its element, or that counts while hidden.
test("a step of a later moment stands only while its element is on the screen, and stands again when it comes back", async () => {
  // decision: D-525 "A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen; while it is hidden, such as the row of a rule under the editing that stands in place of the list (D-288), in a folded rule group or under a tab of the phone layout that is not picked, and for the animation the list of the program, they do not stand and do not count as shown, and they stand once the element comes back, where the moment still lasts"
  await onTracker(running(), async ({ store, hints }) => {
    hints.report({ elements: { discoveryBand: true } });
    change(store, (state) => withBand(state));
    draw(hints, "discovery");
    hints.report({ elements: { discoveryBand: false } });
    assert.equal(hints.standing(), null);
    assert.deepEqual(shownOf(store), []);
    hints.report({ elements: { discoveryBand: true } });
    assert.equal(hints.standing().id, "discovery");
    assert.deepEqual(shownOf(store), []);
  });
});

// Catches the step of a rule that cannot start standing with no amber bar on the screen.
test("the step of a rule that cannot start stands at an amber bar on the screen while any bar is amber", async () => {
  // decision: D-527 "The step of that moment stands at the highest amber bar on the screen and stays at it while that bar is amber; when that bar stops being amber, the step moves to the highest other amber bar on the screen, and the moment lasts while any bar is amber."
  const team = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const amber = send(
    setProgram(
      team,
      program(
        { id: 1, condition: ALWAYS, action: EXPLORE },
        { id: 2, condition: ALWAYS, action: EAT },
      ),
    ).state,
    SENT,
    0,
  ).state;
  await onTracker(amber, async ({ hints }) => {
    assert.equal(hints.standing(), null, "no amber bar on the screen yet");
    hints.report({ elements: { amberBar: true } });
    assert.deepEqual(hints.standing(), {
      id: "ruleCannotStart",
      element: "amberBar",
    });
  });
});

// Catches the steps of a screen counted at their first step, and a path left halfway kept halfway.
test("the steps of a visit go one after another, a visit left halfway brings them back whole, and they count together after the last", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them"
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it"
  await onTracker(idle(), async ({ store, hints, sent }) => {
    assert.equal(hints.standing(), null);
    hints.moved(HEADQUARTERS, true);
    assert.deepEqual(draw(hints, "headquartersSteps"), {
      id: "headquartersSteps",
      step: 0,
    });
    hints.press("headquartersSteps", "next");
    assert.deepEqual(hints.standing(), { id: "headquartersSteps", step: 1 });
    hints.moved(KNOWLEDGE, true);
    assert.equal(hints.standing(), null);
    hints.moved(HEADQUARTERS, true);
    assert.deepEqual(hints.standing(), { id: "headquartersSteps", step: 0 });
    hints.press("headquartersSteps", "next");
    hints.press("headquartersSteps", "next");
    assert.deepEqual(shownOf(store), [], "nothing counts before the last");
    hints.press("headquartersSteps", "understood");
    await turns();
    assert.equal(hints.standing(), null);
    assert.deepEqual(shownOf(store), ["headquartersSteps"]);
    assert.deepEqual(sent.at(-1).game.hints.shown, ["headquartersSteps"]);
  });
});

// Catches the window of the first skills standing over the first step of Postać, or lost after „Pomiń”.
test("at one entry the steps of Postać stand first, and the window of the first skills after „Pomiń”", async () => {
  // decision: D-523 "Where the window and the steps of the first visit of Postać fall on one entry, the steps stand first, and the window stands after the last step or after „Pomiń”."
  await onTracker(idle(), async ({ store, hints }) => {
    hints.moved(CHARACTER_1, true);
    hints.report({ skillsEntry: true });
    draw(hints, "characterSteps");
    hints.press("characterSteps", "skip");
    assert.deepEqual(draw(hints, "skillsWindow"), { id: "skillsWindow" });
    hints.press("skillsWindow", "showSkills");
    assert.equal(hints.standing(), null);
    assert.deepEqual(shownOf(store), ["characterSteps", "skillsWindow"]);
  });
});

/** The places of the steps of the first map run that stand one after another, the rule written at its step. */
function walkFirstRun(store, hints) {
  draw(hints, "firstRunWindow");
  hints.press("firstRunWindow", "next");
  const places = [];
  for (let standing = hints.standing(); standing?.id === "firstRunSteps";) {
    places.push(standing.step);
    hints.stood("firstRunSteps");
    // The layer carries out the step of the first rule before it goes on.
    if (standing.step === 5)
      store.act((take) => take(writeFirstRule(store.get())));
    hints.press("firstRunSteps", standing.step === 6 ? "resume" : "next");
    standing = hints.standing();
  }
  return places;
}

// Catches the window and steps of the first map run begun at no „Wejdź”, the step of the first rule
// standing for a copy that holds a rule, and the steps counted before the last.
test("„Wejdź” brings the window of the first map run and then its steps, the step of the first rule only for a copy with no rule", async () => {
  // decision: D-482 "At the first map run the window shows how the character carries out its program again and again: it reads the program from the top, takes the first program rule whose condition holds, does its action and begins again."
  await onTracker(idle(), async ({ store, hints }) => {
    store.send(SENT);
    assert.deepEqual(walkFirstRun(store, hints), [0, 1, 2, 3, 4, 5, 6]);
    assert.deepEqual(shownOf(store), ["firstRunWindow", "firstRunSteps"]);
  });
  const ruled = setProgram(
    idle(),
    program({ id: 1, condition: ALWAYS, action: EXPLORE }),
  ).state;
  await onTracker(ruled, async ({ store, hints }) => {
    store.send(SENT);
    assert.deepEqual(walkFirstRun(store, hints), [0, 1, 2, 3, 4, 6]);
  });
});

// Catches „Pomiń samouczek” of the window leaving the steps to stand after it.
test("„Pomiń samouczek” in the window of the first map run counts its steps as shown too", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them"
  await onTracker(idle(), async ({ store, hints }) => {
    store.send(SENT);
    draw(hints, "firstRunWindow");
    hints.press("firstRunWindow", "skip");
    assert.equal(hints.standing(), null);
    assert.deepEqual(shownOf(store), ["firstRunWindow", "firstRunSteps"]);
  });
});

/** Ala in no map run, with Las solved by her, so that she can go into an earning loop there. */
const loopable = () => completedByAll({ ...idle(), solvedMaps: ["forest"] });

// Catches a „Restart” read from the state alone, which holds a run before and after, so that the
// steps of the first map run stand on the restarted run; and an earning loop taken for „Wejdź”.
test("a „Restart” ends the moment of the first map run, a path left halfway counting nothing, and an earning loop starts none", async () => {
  // decision: D-519 "Every other map run the player starts, a map run restart of the first included, begins running."
  await onTracker(idle(), async ({ store, hints }) => {
    store.send(SENT);
    draw(hints, "firstRunWindow");
    hints.press("firstRunWindow", "next");
    hints.press("firstRunSteps", "next");
    store.act((take) => take(restart(store.get())));
    assert.equal(hints.standing(), null);
    assert.deepEqual(shownOf(store), ["firstRunWindow"]);
  });
  await onTracker(loopable(), async ({ store, hints }) => {
    store.startLoop(SENT);
    assert.equal(hints.standing(), null);
  });
});

// Catches a moment that lasts at the bringing back left to its next occurrence, or to the closing of the menu
// „Konto”, under which a step of a later moment, which takes nothing out of reach, may stand; and a window, which
// would dim the open menu, standing under it.
test("brought back, the step of a discovery whose band still stands stands at once with the menu „Konto” open, and the bringing back is saved; a window waits for the menu to close", async () => {
  // decision: D-528 "A moment that lasts when the player brings the hints back (D-280), such as a discovery whose band still stands on the screen, is the next occurrence of that moment (D-482), so its step stands at once."
  const shown = {
    ...withBand(running()),
    hints: { shown: ["discovery"], restored: false },
  };
  await onTracker(shown, async ({ store, hints, sent }) => {
    hints.report({ elements: { discoveryBand: true }, accountMenu: true });
    assert.equal(hints.standing(), null, "precondition: it counts as shown");
    hints.restore();
    await turns();
    assert.deepEqual(store.get().hints, { shown: [], restored: true });
    assert.deepEqual(sent.at(-1).game.hints, { shown: [], restored: true });
    assert.deepEqual(hints.standing(), {
      id: "discovery",
      element: "discoveryBand",
    });
  });
  await onTracker(running(), async ({ hints }) => {
    hints.report({ bracketEditing: true, accountMenu: true });
    assert.equal(hints.standing(), null, "the menu „Konto” stands open");
    hints.report({ accountMenu: false });
    assert.deepEqual(hints.standing(), { id: "bracketWindow" });
  });
  await onTracker(idle(), async ({ hints }) => {
    hints.report({ accountMenu: true });
    hints.moved(HEADQUARTERS, true);
    assert.equal(hints.standing(), null, "a path of steps waits too");
    hints.report({ accountMenu: false });
    assert.deepEqual(hints.standing(), { id: "headquartersSteps", step: 0 });
  });
});

// Catches an entry that goes on at the bringing back taken for the next occurrence of its moment.
test("brought back, the steps of a visit that goes on wait for the next visit, and those of a first map run that goes on for the next map run", async () => {
  // decision: D-528 "Brought back, the steps of a screen return at its next visit, those of the first map run at the next map run the player starts, and every other hint at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, the step on the campfire, whose band of discovery does not come a second time, also standing in the editing of a program rule at an action of crafting, lighting or feeding the campfire."
  const visited = {
    ...idle(),
    hints: { shown: ["headquartersSteps"], restored: false },
  };
  await onTracker(visited, async ({ hints }) => {
    hints.moved(HEADQUARTERS, true);
    assert.equal(hints.standing(), null, "precondition: they count as shown");
    hints.restore();
    assert.equal(hints.standing(), null);
    hints.moved(KNOWLEDGE, true);
    hints.moved(HEADQUARTERS, true);
    assert.deepEqual(hints.standing(), { id: "headquartersSteps", step: 0 });
  });
  await onTracker(idle(), async ({ store, hints }) => {
    store.send(SENT);
    draw(hints, "firstRunWindow");
    hints.press("firstRunWindow", "skip");
    hints.restore();
    assert.equal(hints.standing(), null);
    store.act((take) => take(restart(store.get())));
    assert.equal(hints.standing(), null, "a „Restart” is no map run started");
  });
});

// Catches the step on the campfire at its second place before the hints are brought back, or while
// the band that names the campfire still stands.
test("the step on the campfire stands at a pick of crafting, lighting or feeding the campfire only once the hints are back and the band has passed", async () => {
  // decision: D-528 "Brought back, the steps of a screen return at its next visit, those of the first map run at the next map run the player starts, and every other hint at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, the step on the campfire, whose band of discovery does not come a second time, also standing in the editing of a program rule at an action of crafting, lighting or feeding the campfire."
  await onTracker(running(), async ({ store, hints }) => {
    hints.report({
      pickedAction: "craftCampfire",
      elements: { ruleActionPick: true },
    });
    assert.equal(hints.standing(), null, "the hints were never brought back");
    hints.report({ pickedAction: null });
    hints.restore();
    change(store, (state) => withBand(state, ["campfire"]));
    hints.report({ pickedAction: "lightCampfire" });
    assert.equal(hints.standing(), null, "the band still stands");
    hints.report({ pickedAction: null });
    change(store, (state) => ({ ...state, discovery: null }));
    hints.report({ pickedAction: "feedCampfire" });
    assert.deepEqual(draw(hints, "campfire"), {
      id: "campfire",
      element: "ruleActionPick",
    });
    hints.report({ pickedAction: "explore" });
    await turns();
    assert.equal(hints.standing(), null);
    assert.deepEqual(shownOf(store), ["campfire"]);
  });
});

// Catches a hint standing on the screen of a map run that has ended, such as the window of the first bracket at an
// editing opened there, or one that, once the player leaves that screen, still waits where its moment lasts.
test("no hint stands on the screen of a map run that has ended, and one whose moment lasts stands on another screen", async () => {
  // decision: D-526 "On the screen of a map run or a journey that has ended, no hint stands, an editing opened there included"
  const ended = (state) => ({
    ...state,
    run: { ...state.run, death: { minute: 5, cause: "cold" } },
  });
  await onTracker(ended(running()), async ({ hints }) => {
    hints.moved({ kind: "run", characterId: 1 }, true);
    hints.report({ bracketEditing: true });
    assert.equal(hints.standing(), null);
    hints.moved({ kind: "program", programId: 1 }, true);
    assert.deepEqual(hints.standing(), { id: "bracketWindow" });
  });
});

// Catches a store that does not tell its tracker of a result of a reading of the clock, so that a
// moment the passing of time ends counts nothing, or a mark no save carries.
test("a reading that ends the moment of a step that stood counts it as shown and a save carries it", async () => {
  // decision: D-207 "The game also saves the game state right after a hint of the tutorial (D-482) comes to count as shown."
  await onTracker(
    withBody(running(), 34, 0.1),
    async ({ store, hints, sent, pass }) => {
      hints.report({ elements: { temperatureCell: true } });
      draw(hints, "chill");
      pass(1000);
      store.act(() => undefined);
      await turns();
      assert.equal(
        store.get().run.death?.cause,
        "cold",
        "precondition: the run ended",
      );
      assert.deepEqual(shownOf(store), ["chill"]);
      assert.deepEqual(sent.at(-1).game.hints.shown, ["chill"]);
    },
  );
});
