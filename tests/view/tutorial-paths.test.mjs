// The paths of steps of the tutorial (D-482, D-520, D-523): at which visit the steps of Siedziba,
// Postać and Mapy stand, the window and the steps of the first map run with their counter, and the
// order of a window and a path that fall on one entry. The visits come to the tracker from the real
// registry of the screens, whose table holds the real entries of Postać and Mapy with their builds
// replaced and plain entries for the other screens, so the registry decides what an entry is by the
// entries' own keys. The store of the game state is the real one, on jsdom through
// tests/view/page-document.mjs (D-264, D-268), with Node's mocked timers and a clock that stands
// still. What a screen and the layer of the tutorial would report is reported by the case; these
// tests prove what the tracker decides, never what a screen draws (D-88).
import { assert, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  end,
  newGame,
  send,
  setPaused,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { restoreHints } from "../../dist/browser/sim/hints.js";
import { stopLoop } from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { sendPlayer, writeFirstRule } from "../../dist/browser/sim/tutorial.js";
import { createCharacterEntry } from "../../dist/browser/view/character-entry.js";
import { createMapsEntry } from "../../dist/browser/view/maps-entry.js";
import { createScreenRegistry } from "../../dist/browser/view/screen-registry.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import {
  completedByAll,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };

const HEADQUARTERS = { kind: "headquarters" };
const KNOWLEDGE = { kind: "knowledge" };
const MAPS = { kind: "maps" };
const MAP = { kind: "map", mapId: "forest" };
const RUN = { kind: "run", characterId: 1 };
const CHARACTER_1 = { kind: "character", characterId: 1 };
const CHARACTER_2 = { kind: "character", characterId: 2 };

/** A new game with Las open and an empty team. */
const emptyTeam = () => withEdgeSolved(newGame());

/** Ala in a new game with Las open, at the camp; her program holds no rule. */
const idle = () => createCharacter(emptyTeam(), "Ala").state;

/** Ala's map run in Las at game minute 0; its copy holds no rule. */
const running = () => send(idle(), SENT, 0).state;

/** Ala's map run in Las as the player's „Wejdź” starts it from `state` (D-519). */
const playerRun = (state) => sendPlayer(state, SENT, 0).state;

/** The state a reload of the page builds the game from: `state` saved with its save time and loaded back (D-212). */
const reloaded = (state) => {
  const loaded = loadSavedGame(savedGame(withSaveTime(state, CLOCK_MS)));
  assert.equal(loaded.ok, true, "precondition: the save loads");
  return loaded.state;
};

/** `state` with the hints `shown` counted as shown, never brought back. */
const withShown = (state, ...shown) => ({
  ...state,
  hints: { shown, restored: false },
});

/** A program of one rule group holding `rules`. */
const program = (...rules) => ({
  tripPlan: { take: [], bring: [] },
  groups: [{ id: 1, name: "Program", condition: ALWAYS, rules }],
  nextGroupId: 2,
  nextRuleId: 100,
});

/** The instance a replaced build gives: an element and calls that draw nothing. */
function instanceOf(onDispose = () => undefined) {
  const element = globalThis.document.createElement("section");
  return {
    element,
    drawResult: () => undefined,
    drawReading: () => undefined,
    dispose() {
      onDispose();
      element.remove();
    },
  };
}

/** A plain entry of the table for the screens these cases do not visit for their steps. */
function plainEntry(kinds, lives, key) {
  return {
    kinds,
    lives,
    ...(key === undefined ? {} : { key }),
    build: () => instanceOf(),
  };
}

/**
 * The table of the screens in the game's order: the real entries of Postać and Mapy, each with its
 * kinds, life and key, and a build that draws nothing. Where `skillsTab` is true, Postać reports at
 * its build that the tab „Umiejętności” stands at the entry, as its screen would.
 */
function tableOf(store, skillsTab) {
  const character = createCharacterEntry({ store });
  const maps = createMapsEntry({ store, judgingCache: null });
  return [
    plainEntry(["headquarters"], "always"),
    plainEntry(["programs", "program", "function"], "always"),
    plainEntry(["run"], "always"),
    {
      ...character,
      build() {
        if (skillsTab) store.hints.report({ skillsEntry: true });
        return instanceOf(() => {
          if (skillsTab) store.hints.report({ skillsEntry: false });
        });
      },
    },
    { ...maps, build: () => instanceOf() },
    plainEntry(["knowledge"], "while-shown", () => "knowledge"),
    plainEntry(["accounts"], "while-shown", () => "accounts"),
    plainEntry(["journeyPage"], "while-shown", () => "journeyPage"),
    plainEntry(["journey"], "while-shown", () => "journey"),
  ];
}

/**
 * Runs `body` with the store built on `state`, its tracker as `hints`, and the registry started on
 * the screen `first`, telling the tracker of each change of screen. The saves the store sends are
 * kept in `sent`, each answered at once.
 */
async function onGame(state, first, body, { skillsTab = false } = {}) {
  await withPage(async () => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const savedPerformance = Object.getOwnPropertyDescriptor(
      globalThis,
      "performance",
    );
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: { now: () => 0 },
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
    const registry = createScreenRegistry({
      element: globalThis.document.createElement("div"),
      entries: tableOf(store, skillsTab),
      first,
      address: { go: () => undefined, replace: () => undefined },
      state: () => store.get(),
      onPlace: () => undefined,
      onMove: (screen, entering) => store.hints.moved(screen, entering),
    });
    registry.start();
    try {
      await body({ store, hints: store.hints, registry, sent });
    } finally {
      registry.dispose();
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      Object.defineProperty(globalThis, "performance", savedPerformance);
    }
  });
}

/** Gives the page's continuations their turns. */
async function turns() {
  for (let round = 0; round < 8; round += 1) await Promise.resolve();
}

/** An act of the player that replaces the state with `changed` of it. */
function change(store, changed) {
  store.act((take) => take(changed(store.get())));
}

const shownOf = (store) => store.get().hints.shown;

// Catches the steps of Siedziba counted at a visit of an empty team, standing at a team with no
// character at the camp, or waiting for the next visit once the first character is created.
test("Siedziba of an empty team stands with no step, and its first step stands right after the first character is created", async () => {
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown."
  // decision: D-51 "A new game starts with an empty team, and the player creates the first character in the headquarters before sending any character to a game map."
  await onGame(
    emptyTeam(),
    HEADQUARTERS,
    async ({ store, hints, registry }) => {
      assert.equal(hints.standing(), null, "the team is empty");
      registry.show(KNOWLEDGE, "go");
      registry.show(HEADQUARTERS, "go");
      assert.equal(hints.standing(), null, "the team is still empty");
      assert.deepEqual(shownOf(store), []);
      change(store, (state) => createCharacter(state, "Ala"));
      assert.deepEqual(hints.standing(), { id: "headquartersSteps", step: 0 });
      assert.deepEqual(hints.stepCounter(), { number: 1, of: 3 });
      assert.deepEqual(shownOf(store), [], "nothing counts before the last");
    },
  );
  await onGame(running(), HEADQUARTERS, async ({ store, hints }) => {
    assert.equal(hints.standing(), null, "Ala, the one character, is away");
    change(store, end);
    assert.deepEqual(hints.standing(), { id: "headquartersSteps", step: 0 });
  });
});

// Catches the steps of Postać read from any character at the camp and not from the one the screen
// shows, a move from one character to another taken for no entry, and a path that stood counted.
test("the steps of Postać stand at the entry to a character at the camp, and once the character the screen shows comes back to the camp", async () => {
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown."
  // Ala is in a map run and Ola at the camp.
  const two = send(createCharacter(idle(), "Ola").state, SENT, 0).state;
  await onGame(two, CHARACTER_1, async ({ store, hints, registry }) => {
    assert.equal(hints.standing(), null, "Ala, whom the screen shows, is away");
    registry.show(CHARACTER_2, "go");
    assert.deepEqual(hints.standing(), { id: "characterSteps", step: 0 });
    hints.stood("characterSteps");
    hints.press("characterSteps", "next");
    registry.show(CHARACTER_1, "go");
    assert.equal(hints.standing(), null, "Ala is still away");
    change(store, end);
    assert.deepEqual(
      hints.standing(),
      { id: "characterSteps", step: 0 },
      "the path left halfway comes back whole",
    );
    await turns();
    assert.deepEqual(shownOf(store), []);
  });
});

// Catches the steps of Mapy standing first on the page of a map, at a move from that page to the
// catalogue within the visit, or from a step other than the first; and „Dalej” to the page of a map
// taken for a new visit.
test("a visit of Mapy that begins on the page of a map shows no step, and the steps stand from the first at the next visit of the catalogue", async () => {
  // decision: D-520 "A visit of Mapy that begins on the page of a map, after a reload of the page in the middle of the steps or at an entry straight at the address of that page, is no visit at which the steps of the first visit of Mapy stand: they wait for a visit of the catalogue and stand from „1 z 3”."
  const visited = withShown(idle(), "headquartersSteps");
  await onGame(visited, MAP, async ({ hints, registry }) => {
    assert.equal(hints.standing(), null, "the visit begins on the map's page");
    registry.show(MAPS, "go");
    assert.equal(hints.standing(), null, "the same visit, on the catalogue");
    registry.show(HEADQUARTERS, "go");
    registry.show(MAPS, "go");
    assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 0 });
    assert.deepEqual(hints.stepCounter(), { number: 1, of: 3 });
    hints.press("mapsSteps", "next");
    // „Dalej” of the first step opens the page of a map, where the second step stands.
    registry.show(MAP, "go");
    assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 1 });
    assert.deepEqual(hints.stepCounter(), { number: 2, of: 3 });
  });
  await onGame(running(), MAPS, async ({ store, hints, registry }) => {
    assert.equal(hints.standing(), null, "no character is at the camp");
    registry.show(MAP, "go");
    change(store, end);
    assert.equal(hints.standing(), null, "the page of a map has no first step");
    registry.show(MAPS, "go");
    assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 0 });
  });
});

// Catches a visit that goes on at the bringing back taken for the next visit, where the steps could
// not stand at the bringing back and come to be able to during that visit.
test("brought back during a visit with no character at the camp, the steps of Siedziba wait for its next visit", async () => {
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown."
  const away = withShown(running(), "headquartersSteps");
  await onGame(away, HEADQUARTERS, async ({ store, hints, registry }) => {
    hints.restore();
    change(store, end);
    assert.equal(hints.standing(), null, "the visit of the bringing back");
    registry.show(KNOWLEDGE, "go");
    registry.show(HEADQUARTERS, "go");
    assert.deepEqual(hints.standing(), { id: "headquartersSteps", step: 0 });
  });
});

/**
 * Goes through the steps of the first map run that stand, from the one that stands now, the layer
 * writing the rule at the step of the first rule before it goes on; returns the counters read.
 */
function walkSteps(store, hints) {
  const counters = [];
  for (let standing = hints.standing(); standing?.id === "firstRunSteps";) {
    counters.push(hints.stepCounter());
    hints.stood("firstRunSteps");
    let act = "next";
    if (standing.step === 5) {
      store.act((take) => take(writeFirstRule(store.get())));
      act = "addRule";
    } else if (standing.step === 6) act = "resume";
    hints.press("firstRunSteps", act);
    standing = hints.standing();
  }
  return counters;
}

const counted = (of, ...numbers) => numbers.map((number) => ({ number, of }));

// Catches the window or the steps of the first map run standing off the screen of the map run, a
// counter that changes its total once the first rule is written, and the step of the first rule
// standing for a copy that holds a rule.
test("on the screen of the first map run the window stands, „Pokaż mi ekran” brings step 1, and the counter reads 7 for a copy with no rule and 6 for one with a rule", async () => {
  // decision: D-482 "The steps then go over the scene, „Teraz” and „Potem”, the body row, the solving condition with the streak and the program, and, where the copy holds no program rule, a step offers „Zawsze → Eksploruj”, whose button writes that rule into the copy and its program as D-123 writes its rule; the last step resumes the map run, which waits paused until then."
  const visited = withShown(idle(), "headquartersSteps", "mapsSteps");
  await onGame(visited, MAP, async ({ store, hints, registry }) => {
    store.send(SENT);
    assert.equal(hints.standing(), null, "the page of the map still shows");
    registry.show(RUN, "go");
    assert.deepEqual(hints.standing(), { id: "firstRunWindow" });
    hints.stood("firstRunWindow");
    hints.press("firstRunWindow", "next");
    assert.deepEqual(hints.standing(), { id: "firstRunSteps", step: 0 });
    assert.deepEqual(walkSteps(store, hints), counted(7, 1, 2, 3, 4, 5, 6, 7));
    await turns();
    assert.deepEqual(shownOf(store), [
      "headquartersSteps",
      "mapsSteps",
      "firstRunWindow",
      "firstRunSteps",
    ]);
  });
  const ruled = setProgram(
    visited,
    program({ id: 1, condition: ALWAYS, action: EXPLORE }),
  ).state;
  await onGame(ruled, MAP, async ({ store, hints, registry }) => {
    store.send(SENT);
    registry.show(RUN, "go");
    hints.press("firstRunWindow", "next");
    assert.deepEqual(walkSteps(store, hints), counted(6, 1, 2, 3, 4, 5, 6));
  });
  await onGame(visited, MAP, async ({ store, hints, registry }) => {
    store.send(SENT);
    registry.show(RUN, "go");
    hints.press("firstRunWindow", "next");
    for (let step = 0; step < 4; step += 1)
      hints.press("firstRunSteps", "next");
    assert.deepEqual(
      hints.standing(),
      { id: "firstRunSteps", step: 4 },
      "precondition: the step of the program stands",
    );
    // The copy comes to hold a rule otherwise than by the step of the first rule.
    store.act((take) => take(writeFirstRule(store.get())));
    hints.press("firstRunSteps", "next");
    assert.deepEqual(hints.standing(), { id: "firstRunSteps", step: 6 });
  });
});

// Catches the steps of the first map run lost at a reload in their middle, standing again at a step
// other than the first, or standing on another screen than that of the map run.
test("steps of the first map run left in the middle by a reload stand again from step 1 on the screen of that map run", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them"
  // The window counted at its button, and the map run still waits paused at its first minute.
  const middle = reloaded(
    withShown(playerRun(idle()), "headquartersSteps", "firstRunWindow"),
  );
  await onGame(middle, HEADQUARTERS, async ({ store, hints, registry }) => {
    assert.equal(hints.standing(), null, "Siedziba shows");
    registry.show(RUN, "go");
    assert.deepEqual(hints.standing(), { id: "firstRunSteps", step: 0 });
    assert.deepEqual(hints.stepCounter(), { number: 1, of: 7 });
    assert.deepEqual(walkSteps(store, hints), counted(7, 1, 2, 3, 4, 5, 6, 7));
  });
});

// Catches a first map run left by a reload under its window, which counts only at its button, with
// no tutorial at all; and a map run begun running taken for a first one, though a reload brings it
// back paused at its first minute as well.
test("a first map run left by a reload under its window, still paused at its first minute, gets the window and then the steps from step 1", async () => {
  // decision: D-519 "After a reload of the page, the window and the steps of the first map run (D-482) stand on a map run that goes on only while it carries that mark, so a map run that comes back paused from the saved game (D-212) without it gets neither."
  const underWindow = reloaded(
    withShown(playerRun(idle()), "headquartersSteps"),
  );
  await onGame(underWindow, RUN, async ({ store, hints }) => {
    assert.deepEqual(hints.standing(), { id: "firstRunWindow" });
    hints.press("firstRunWindow", "next");
    assert.deepEqual(hints.standing(), { id: "firstRunSteps", step: 0 });
    assert.deepEqual(walkSteps(store, hints), counted(7, 1, 2, 3, 4, 5, 6, 7));
  });
  const begunRunning = reloaded(withShown(running(), "headquartersSteps"));
  assert.deepEqual(
    [begunRunning.paused, begunRunning.run.minute],
    [true, 0],
    "precondition: the reload brings it back paused at its first minute",
  );
  await onGame(begunRunning, RUN, async ({ hints }) => {
    assert.equal(hints.standing(), null, "the map run began running");
  });
});

// Catches a later map run, paused by the player at its first minute after the hints were brought back,
// that a reload takes for the first map run and puts the window and the steps on.
test("a later map run paused at once after the hints were brought back and left by a reload gets no window and no steps", async () => {
  // decision: D-528 "Brought back, the steps of a screen return at its next visit, those of the first map run at the next map run the player starts"
  // decision: D-519 "After a reload of the page, the window and the steps of the first map run (D-482) stand on a map run that goes on only while it carries that mark"
  const shown = withShown(
    idle(),
    "headquartersSteps",
    "mapsSteps",
    "firstRunWindow",
    "firstRunSteps",
  );
  const later = playerRun(shown);
  assert.equal(later.paused, false, "precondition: a later map run runs");
  const pausedAtOnce = setPaused(restoreHints(later), true).state;
  assert.deepEqual(
    [pausedAtOnce.run.minute, pausedAtOnce.hints.shown],
    [0, []],
    "precondition: paused at its first minute, every hint brought back",
  );
  await onGame(reloaded(pausedAtOnce), RUN, async ({ hints }) => {
    assert.equal(hints.standing(), null);
  });
  // The map run the player starts next is the first after the bringing back: its window stands.
  await onGame(
    end(reloaded(pausedAtOnce)).state,
    MAP,
    async ({ store, hints, registry }) => {
      store.send(SENT);
      registry.show(RUN, "go");
      assert.deepEqual(hints.standing(), { id: "firstRunWindow" });
    },
  );
});

// Catches the window of the first skills standing over the first step of Postać where the screen
// reports its tab at the entry, or lost after the last step.
test("at an entry to Postać that shows the tab „Umiejętności”, the steps stand first and the window of the first skills after the last step", async () => {
  // decision: D-523 "Where the window and the steps of the first visit of Postać fall on one entry, the steps stand first, and the window stands after the last step or after „Pomiń”."
  const visited = withShown(idle(), "headquartersSteps");
  await onGame(
    visited,
    HEADQUARTERS,
    async ({ store, hints, registry }) => {
      registry.show(CHARACTER_1, "go");
      assert.deepEqual(hints.standing(), { id: "characterSteps", step: 0 });
      hints.press("characterSteps", "next");
      hints.press("characterSteps", "next");
      hints.press("characterSteps", "understood");
      assert.deepEqual(hints.standing(), { id: "skillsWindow" });
      await turns();
      assert.deepEqual(shownOf(store), ["headquartersSteps", "characterSteps"]);
    },
    { skillsTab: true },
  );
});

// Catches the window of the first skills standing first where its moment began before the steps of
// Postać at the same entry, and both waited.
test("where the window of the first skills began first at an entry and waits with the steps of Postać, the steps stand first", async () => {
  // decision: D-523 "Where the window and the steps of the first visit of Postać fall on one entry, the steps stand first, and the window stands after the last step or after „Pomiń”."
  const loopable = completedByAll({
    ...withShown(idle(), "headquartersSteps"),
    solvedMaps: ["forestEdge", "forest"],
  });
  await onGame(
    loopable,
    HEADQUARTERS,
    async ({ store, hints, registry }) => {
      store.startLoop(SENT);
      hints.report({ accountMenu: true });
      registry.show(CHARACTER_1, "go");
      // Ala is in an earning loop, so the window began at the entry and the steps did not.
      change(store, (state) => stopLoop(state, 1));
      hints.report({ accountMenu: false });
      assert.deepEqual(hints.standing(), { id: "characterSteps", step: 0 });
      hints.press("characterSteps", "skip");
      assert.deepEqual(hints.standing(), { id: "skillsWindow" });
    },
    { skillsTab: true },
  );
});

// Catches a window that stands over the open menu „Konto” at the bringing back, or that waits for a
// next editing though the editing with a bracket is still open when the menu closes.
test("brought back with an editing with a bracket open, the window of the first bracket stands once the menu „Konto” closes", async () => {
  // decision: D-528 "Brought back, the window of the first skills (D-523) stands at the next entry to the screen Postać on which the tab „Umiejętności” stands, and the window of the first bracket (D-524) at the next editing of a program rule or of a rule group in which a bracket stands: at once where such an editing is open when the hints are brought back, and, while the menu „Konto” with the button that brings them back still stands open (D-285), once the player closes it, where the editing with a bracket is still open."
  const shown = withShown(running(), "bracketWindow");
  await onGame(shown, RUN, async ({ hints }) => {
    hints.report({ bracketEditing: true, accountMenu: true });
    assert.equal(hints.standing(), null, "precondition: it counts as shown");
    hints.restore();
    assert.equal(hints.standing(), null, "the menu „Konto” stands open");
    hints.report({ accountMenu: false });
    assert.deepEqual(hints.standing(), { id: "bracketWindow" });
  });
});
