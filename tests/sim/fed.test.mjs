// Those fed on a map (D-1090): the satiety each of them holds, how it falls with the character's, the
// count of the game minutes in which none of them is hungry and the longest of its stretches. Each case
// lays them on a map of its choice for its own time.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { FED_GROUPS } from "../../dist/browser/sim/data/fed-people.js";
import { fromCarcass } from "../../dist/browser/sim/dressing.js";
import {
  couldEverFeed,
  lowestFedSatiety,
  standsOnFedTile,
} from "../../dist/browser/sim/fed.js";
import * as game from "../../dist/browser/sim/game.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { catchUp, passLoops, startLoop } from "../../dist/browser/sim/loop.js";
import * as programs from "../../dist/browser/sim/programs.js";
import {
  minuteBeforePick,
  newMapRun,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { frozen } from "./frozen.mjs";
import { withLaidMap } from "./laid-map.mjs";
import {
  addRule,
  editedProgram,
  programFromRules,
} from "./program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const FED = { at: { col: 2, row: 1 }, people: ["oldMan", "girl"] };
const IDLE = programFromRules();
const T = 1760000000000;
const MIN = 60_000;

/** A test whose map `id` holds those fed for the time of its body. */
const fedTest = (name, body, id = "forestEdge") =>
  test(name, () => withLaidMap(id, { fed: FED }, body));

/** A map run at minute 0 of Skraj lasu as it lies at the time of the call. */
const started = () =>
  newMapRun(MAPS.forestEdge, 3, IDLE, { mapId: "forestEdge", characterId: 1 })
    .run;

/** The run after `minutes` of the whole minute, with the events of all of them. */
function after(run, minutes) {
  let current = run;
  const events = [];
  for (let i = 0; i < minutes; i += 1) {
    const stepped = stepMinute(current, MAPS.forestEdge, IDLE);
    current = stepped.run;
    events.push(...stepped.events);
  }
  return { run: current, events };
}

const hungerEvents = (events) =>
  events.filter((event) => event.kind === "fedHungry");

const satieties = (run) => run.fed.map((person) => person.satiety);

/** `run` with the satiety and the dish of each of those fed as given. */
const fedWith = (run, ...people) => ({
  ...run,
  fed: people.map(([satiety, dish = null]) => ({ satiety, dish })),
});

fedTest("a map run holds each of those fed full and with no dish", () => {
  // decision: D-1090 "Each of them has a satiety of its own, which starts a map run at 100 and falls by as much as that of a character with no working dish does (D-387), and each is hungry below 30, as a character is."
  const run = started();
  assert.deepEqual(run.fed, [
    { satiety: 100, dish: null },
    { satiety: 100, dish: null },
  ]);
  assert.equal(run.fedStreak, 0);
});

test("a map run on a map without those fed holds null and counts nothing", () => {
  // decision: D-369 "The record holds a fourth thing, the longest count of the game minutes in a row in which those fed on the map stayed fed (D-136), which stands at 0 on a map with nobody to feed."
  const run = started();
  assert.equal(run.fed, null);
  assert.equal(run.fedStreak, 0);
  const later = after(run, 3).run;
  assert.equal(later.fed, null);
  assert.equal(later.fedStreak, 0);
  const team = game.createCharacter(withEdgeSolved(newKnowingGame()), "Ala");
  const onForest = game.send(
    team.state,
    { mapId: "forest", characterId: 1 },
    T,
  ).state;
  const state = game.advanceMinutes(onForest, 3).state;
  assert.equal(state.run.fed, null);
  assert.equal(state.run.longestFedStreak, 0);
});

fedTest(
  "the fed lose the character's fall of satiety, each slowed by the dish of their own",
  () => {
    // decision: D-71 "The satiety of those fed (D-1090) falls and their dish passes in the step in which the character's satiety falls."
    // decision: D-1091 "A dish works on one of those fed as on a character (D-1023): the last one given takes the place of the one before, and the soup slows the fall of satiety."
    const soup = { item: "berrySoup", minutesLeft: 2 };
    const run = fedWith(started(), [100, soup], [100]);
    const one = after(frozen(run), 1).run;
    assert.deepEqual(satieties(one), [99.7, 99.4]);
    assert.deepEqual(one.fed[0].dish, { item: "berrySoup", minutesLeft: 1 });
    const three = after(one, 2).run;
    assert.deepEqual(satieties(three), [98.8, 98.2]);
    assert.equal(three.fed[0].dish, null);
  },
);

fedTest("satiety of the fed stops at 0, and no one leaves", () => {
  const run = after(fedWith(started(), [0.2], [0]), 2).run;
  assert.deepEqual(satieties(run), [0, 0]);
  assert.equal(run.death, null);
  assert.equal(run.fedStreak, 0);
});

fedTest(
  "from 100 the count runs 116 minutes, falls to 0 in the next, and the hunger is told once",
  () => {
    // decision: D-136 "That count falls to zero in a game minute after which one of them is hungry, while the map run goes on and the hungry one neither loses health nor leaves, and with every change or switch of the program that sets the streak to zero."
    const before = after(started(), 116);
    assert.deepEqual(satieties(before.run), [30.4, 30.4]);
    assert.equal(before.run.fedStreak, 116);
    assert.deepEqual(hungerEvents(before.events), []);

    const next = after(before.run, 1);
    assert.deepEqual(satieties(next.run), [29.8, 29.8]);
    assert.equal(next.run.fedStreak, 0);
    assert.deepEqual(hungerEvents(next.events), [
      { kind: "fedHungry", minute: 117, person: "oldMan" },
      { kind: "fedHungry", minute: 117, person: "girl" },
    ]);

    const later = after(next.run, 5);
    assert.equal(later.run.fedStreak, 0);
    assert.deepEqual(hungerEvents(later.events), []);
  },
);

fedTest(
  "exactly 30 is not hungry, and one hungry of them is enough to hold the count at 0",
  () => {
    const edge = after(fedWith(started(), [30.6], [80]), 1);
    assert.equal(edge.run.fedStreak, 1);
    assert.deepEqual(hungerEvents(edge.events), []);
    const one = after({ ...fedWith(started(), [30], [80]), fedStreak: 9 }, 1);
    assert.equal(one.run.fedStreak, 0);
    assert.deepEqual(hungerEvents(one.events), [
      { kind: "fedHungry", minute: 1, person: "oldMan" },
    ]);
  },
);

fedTest("a second fall below 30 is told again", () => {
  const first = after(fedWith(started(), [30], [80]), 1).run;
  const fedAgain = fedWith(first, [30], [80]);
  assert.equal(hungerEvents(after(fedAgain, 1).events).length, 1);
});

fedTest("a minute of a fight counts, and the satiety of the fed stands", () => {
  // decision: D-131 "That count grows by one in every game minute after which none of them is hungry, those of combat included; a game minute with health lost to cold or hunger leaves it as it stands, and the hunger of one of them leaves the streak as it stands."
  const run = {
    ...fedWith(started(), [50], [50]),
    current: null,
    activeCombat: {},
    fedStreak: 4,
  };
  const fought = minuteBeforePick(run, MAPS.forestEdge).run;
  assert.equal(fought.fedStreak, 5);
  assert.deepEqual(satieties(fought), [50, 50]);
});

fedTest("the character's loss of health leaves the count of the fed", () => {
  const run = {
    ...started(),
    body: { temperature: 37, satiety: 0, health: 80 },
    streak: 7,
    fedStreak: 7,
  };
  const later = after(run, 1).run;
  assert.equal(later.streak, 0);
  assert.equal(later.fedStreak, 8);
});

fedTest("the minute of a death counts for the fed", () => {
  const run = {
    ...started(),
    body: { temperature: 30, satiety: 100, health: 0.1 },
  };
  const dead = after(run, 1).run;
  assert.ok(dead.death, "precondition: the character died");
  assert.deepEqual(satieties(dead), [99.4, 99.4]);
  assert.equal(dead.fedStreak, 1);
});

fedTest(
  "the module says whether the character stands on their tile and their lowest satiety",
  () => {
    const run = fedWith(started(), [70], [40]);
    const at = (hex) => ({ ...run, character: { ...run.character, at: hex } });
    assert.equal(standsOnFedTile(at(offsetToAxial(2, 1))), true);
    assert.equal(standsOnFedTile(at(offsetToAxial(1, 1))), false);
    assert.equal(lowestFedSatiety(run), 40);
  },
);

/** A map run of Las under one rule, its count of the fed at 9 and its longest at 12. */
function sent() {
  let state = game.createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const base = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  state = game.setProgram(state, base).state;
  state = programs.createProgram(state).state;
  state = game.send(
    state,
    { mapId: "forest", characterId: 1, programId: 1 },
    T,
  ).state;
  return {
    ...state,
    run: { ...state.run, fedStreak: 9, longestFedStreak: 12 },
  };
}

fedTest(
  "a change of the program and a switch end the count of the fed, and the longest stays",
  () => {
    // decision: D-131 "Each such edit, discard and switch sets to zero also the count of the game minutes in which those fed on the map stayed fed (D-136), which starts a map run at zero."
    const state = frozen(sent());
    const changed = game.setProgram(
      state,
      editedProgram(state.run.copy.program, addRule),
    ).state;
    const switched = programs.switchProgram(state, 2).state;
    for (const { run } of [changed, switched]) {
      assert.equal(run.fedStreak, 0);
      assert.equal(run.longestFedStreak, 12);
    }
  },
  "forest",
);

fedTest(
  "discarding the copy's rule changes ends the count of the fed, discarding a trip plan change alone keeps it",
  () => {
    // decision: D-131 "Each such edit, discard and switch sets to zero also the count of the game minutes in which those fed on the map stayed fed (D-136), which starts a map run at zero."
    const state = frozen(sent());
    // The copy holds a rule change that no edit has zeroed yet, so the discard is the act that zeroes it.
    const edited = {
      ...state,
      run: {
        ...state.run,
        copy: {
          ...state.run.copy,
          program: editedProgram(state.run.copy.program, addRule),
        },
      },
    };
    assert.equal(
      edited.run.fedStreak,
      9,
      "precondition: the count of the fed is 9",
    );
    assert.equal(programs.copyHasUnsavedChanges(edited), true);
    const discarded = programs.discardCopyChanges(edited).state;
    assert.equal(discarded.run.fedStreak, 0);
    assert.equal(discarded.run.longestFedStreak, 12);
    // A discard of a trip plan change alone is no such discard: the count stays.
    const tripOnly = game.setProgram(state, {
      ...state.run.copy.program,
      tripPlan: { take: [], bring: [{ item: "moss", count: 1 }] },
    }).state;
    assert.equal(programs.discardCopyChanges(tripOnly).state.run.fedStreak, 9);
  },
  "forest",
);

fedTest(
  "a change that keeps the streak keeps the count of the fed",
  () => {
    const state = sent();
    const kept = game.setProgram(state, {
      ...state.run.copy.program,
      tripPlan: { take: [], bring: [{ item: "moss", count: 1 }] },
    }).state;
    assert.equal(kept.run.fedStreak, 9);
  },
  "forest",
);

fedTest(
  "a map run holds the longest stretch of the count, through a fall of it",
  () => {
    let state = sent();
    state = {
      ...state,
      run: { ...state.run, fedStreak: 0, longestFedStreak: 0 },
    };
    state = game.advanceMinutes(state, 3).state;
    assert.equal(state.run.longestFedStreak, 3);
    state = {
      ...state,
      run: fedWith(state.run, [10], [10]),
    };
    state = game.advanceMinutes(state, 2).state;
    assert.equal(state.run.fedStreak, 0);
    assert.equal(state.run.longestFedStreak, 3);
  },
  "forest",
);

fedTest(
  "a saved game whose fed stand above the starting satiety loads as it stands",
  () => {
    // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
    const state = game.withSaveTime(sent(), T);
    const above = {
      ...state,
      run: {
        ...fedWith(state.run, [150], [100.5]),
        fedStreak: 0,
        longestFedStreak: 0,
      },
    };
    const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(above))));
    assert.equal(loaded.ok, true);
    assert.deepEqual(satieties(loaded.state.run), [150, 100.5]);
  },
  "forest",
);

fedTest("an earning loop ends the same minute by minute and caught up", () => {
  const fresh = completedByAll({
    ...game.createCharacter(
      game.setProgram(newKnowingGame(), IDLE).state,
      "Ala",
    ).state,
    solvedMaps: ["forestEdge"],
  });
  const looping = game.withSaveTime(
    startLoop(fresh, { mapId: "forestEdge", characterId: 1 }, T).state,
    T,
  );
  assert.equal(looping.loops[1].run.fedStreak, 0);
  // By hand: 100 - 0.6 * 100 = 40, and 100 - 0.6 * 130 = 22, below 30 from minute 117.
  for (const [minutes, satiety, streak] of [
    [100, 40, 100],
    [130, 22, 0],
  ]) {
    let open = looping;
    let clock = T;
    for (let i = 0; i < minutes; i += 1) {
      const passed = passLoops(open, clock, clock + MIN);
      open = passed.state;
      clock = passed.clockMs;
    }
    const caught = catchUp(looping, T + minutes * MIN).state;
    for (const state of [open, caught]) {
      const { run } = state.loops[1];
      assert.deepEqual(satieties(run), [satiety, satiety]);
      assert.equal(run.fedStreak, streak);
    }
  }
});

// Catches a carcass asked for by one step of the chain of a thing only, not through what it is made of.
test("a thing is had from a carcass where it is dressed from one or made of a thing that is", () => {
  for (const item of ["meat", "driedMeat", "stew"])
    assert.equal(fromCarcass(item), true, item);
  for (const item of ["berry", "driedBerry", "berrySoup"])
    assert.equal(fromCarcass(item), false, item);
});

// Catches a warning rule that names the wrong character, or that warns where other food feeds them.
test("only a character who could never dress a carcass can never feed those who eat what comes from one", () => {
  // decision: D-1331 "The warning follows what the character can do and not the name of its archetype"
  assert.equal(couldEverFeed("elementalMage", "forestUprooted"), false);
  assert.equal(couldEverFeed("craftsman", "forestUprooted"), false);
  assert.equal(couldEverFeed("cook", "forestUprooted"), true);
  // The wanderers eat what a character eats, and Las holds no one to feed.
  assert.equal(couldEverFeed("elementalMage", "forestCrossroads"), true);
  assert.equal(couldEverFeed("elementalMage", "forest"), true);
  // One thing on a list that no carcass gives is enough to feed them.
  const { eats } = FED_GROUPS.lynxes;
  eats.berry = 50;
  try {
    assert.equal(couldEverFeed("elementalMage", "forestUprooted"), true);
  } finally {
    delete eats.berry;
  }
  // The answer moves with what an archetype can do, its name unchanged.
  const mage = ARCHETYPES.elementalMage.predispositions;
  const cook = ARCHETYPES.cook.predispositions;
  const dressingAt = cook.indexOf("dressing");
  mage.push("dressing");
  cook.splice(dressingAt, 1);
  try {
    assert.equal(couldEverFeed("elementalMage", "forestUprooted"), true);
    assert.equal(couldEverFeed("cook", "forestUprooted"), false);
  } finally {
    mage.pop();
    cook.splice(dressingAt, 0, "dressing");
  }
});
