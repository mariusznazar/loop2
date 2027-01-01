// The journeys and what opens them (D-1471): the solving of one map, the action „Idź — obóz” that the
// player learns with it (D-118) and keeps through a reset (D-402), and what the data of the lands and
// the reasons of the rules say in a journey (D-310).
import assert from "node:assert/strict";
import { test } from "node:test";
import { LANDS, landTemperatures } from "../../dist/browser/sim/data/lands.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  startJourney,
} from "../../dist/browser/sim/journey.js";
import {
  journeysOpen,
  opensJourneys,
  withJourneyLessons,
} from "../../dist/browser/sim/journey-opening.js";
import { withRecipe } from "../../dist/browser/sim/map-recipe.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  actionOutsideReason,
  newUnderstanding,
} from "../../dist/browser/sim/understanding.js";
import {
  aboutToEnter,
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "./journey-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
import {
  completeRevelation,
  completedByAll,
  newKnowingGame,
} from "./understanding-fixture.mjs";

const REAL_MS = 1_760_000_000_000;
const SIGNPOSTS = ["wander", "campDistanceBelow", "farthestBelow", "inLand"];
const signpostsKnown = ({ understanding: { actions, conditions } }) =>
  SIGNPOSTS.filter((id) => actions.includes(id) || conditions.includes(id));
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
const EXPLORING = programFromRules({
  condition: { kind: "always" },
  action: { kind: "explore" },
});

const knowsTheWay = (state) =>
  state.understanding.actions.includes("walkToCamp");

/** A game that knows everything but „Idź — obóz”, with Ala in the team and the maps `solved`. */
function unlearned(solved = ["forestEdge", "forest"]) {
  const game = { ...newKnowingGame(), solvedMaps: solved };
  const actions = game.understanding.actions.filter((a) => a !== "walkToCamp");
  return createCharacter(
    setProgram(
      { ...game, understanding: { ...game.understanding, actions } },
      EXPLORING,
    ).state,
    "Ala",
  ).state;
}

/** A run of „Las — głębiej” one game minute from its completion: 540 minutes and two attacks beaten. */
const oneShort = (run) => ({
  ...run,
  body: { ...HEALTHY },
  streak: 539,
  defeatedAttacks: 2,
  current: {
    activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

/** `game` with Ala sent to `mapId` by hand, one game minute from the completion of „Las — głębiej”. */
function sentOneShort(game, mapId = "forestDeep") {
  const characterId = game.team.characters[0].id;
  const state = send(game, { mapId, characterId }, REAL_MS).state;
  return { ...state, run: oneShort(state.run) };
}

const discovered = (events) =>
  events.filter((event) => event.kind === "discovered");

test("the journeys are open once „Las — głębiej” is solved, and not before", () => {
  // decision: D-1471 "A character can go on a journey once the map „Las — głębiej” is solved, and every land stands in the world from the first journey, a land whose map the player has not solved included."
  assert.equal(journeysOpen([]), false);
  assert.equal(journeysOpen(["forestEdge", "forest", "forestPack"]), false);
  assert.equal(journeysOpen(["forestEdge", "forest", "forestDeep"]), true);
});

test("the solving of „Las — głębiej” alone opens the journeys", () => {
  assert.equal(opensJourneys("forestDeep"), true);
  assert.equal(opensJourneys("forest"), false);
});

// A list of its own: an action and a condition more than the game teaches with the journeys.
const LESSONS = {
  actions: ["walkToCamp", "walkTo"],
  conditions: ["healthBelow"],
};
const HOLDING = {
  trees: [],
  actions: ["explore"],
  conditions: ["always"],
  items: [],
  creatures: [],
  archetypes: [],
};

test("what a list of the journeys names is learned by whoever has the opening map solved", () => {
  assert.deepEqual(withJourneyLessons(HOLDING, ["forestDeep"], LESSONS), {
    ...HOLDING,
    actions: ["explore", "walkToCamp", "walkTo"],
    conditions: ["always", "healthBelow"],
  });
  assert.equal(withJourneyLessons(HOLDING, ["forest"], LESSONS), HOLDING);
});

test("the solving that opens the journeys announces what a list of them names", () => {
  const solving = { completion: { minute: 1 }, mapId: "forestDeep" };
  const learned = withRecipe(solving, {}, HOLDING, null, LESSONS);
  assert.deepEqual(
    learned.revealed,
    completeRevelation({
      actions: ["walkTo", "walkToCamp"],
      conditions: ["healthBelow"],
    }),
  );
  assert.deepEqual(learned.understanding.conditions, ["always", "healthBelow"]);

  // A condition alone is announced too, and what is held already is not again.
  const known = { ...HOLDING, actions: ["explore", "walkToCamp", "walkTo"] };
  assert.deepEqual(
    withRecipe(solving, {}, known, null, LESSONS).revealed,
    completeRevelation({ conditions: ["healthBelow"] }),
  );
  assert.equal(
    withRecipe(solving, {}, learned.understanding, null, LESSONS),
    null,
  );
});

test("what a list of the journeys names and no event reveals waits for the journeys", () => {
  // decision: D-128 "An action or a condition that no event reveals and the journeys teach has none there either: it stands on the list of what the journeys teach, and the Understanding of a new game does not hold it."
  // „Eksploruj” and „Zawsze” have no revealing event, so the list alone can hold them back.
  const lessons = {
    actions: ["walkToCamp", "explore"],
    conditions: ["always", "campDistanceBelow", "farthestBelow", "inLand"],
  };
  const start = newUnderstanding(lessons);
  assert.deepEqual(start.actions, []);
  assert.deepEqual(start.conditions, []);

  const solving = { completion: { minute: 1 }, mapId: "forestDeep" };
  assert.deepEqual(
    withRecipe(solving, {}, start, null, lessons).revealed,
    completeRevelation({
      actions: ["explore", "walkToCamp"],
      conditions: ["always", "campDistanceBelow", "farthestBelow", "inLand"],
    }),
  );
});

test("no journey starts while the journeys are not open", () => {
  // decision: D-1471 "A character can go on a journey once the map „Las — głębiej” is solved, and every land stands in the world from the first journey, a land whose map the player has not solved included."
  const state = atCamp(tripProgram({}, always({ kind: "wander" })));
  const closed = { ...state, solvedMaps: ["forestEdge", "forest"] };
  assert.throws(
    () => startJourney(closed, { characterId: 1 }, REAL_MS),
    /journeys are not open/,
  );
});

test("the minute that solves „Las — głębiej” reveals „Idź — obóz”, and nothing else", () => {
  // decision: D-118 "The action „Idź — obóz” enters it too by the completion of „Las — głębiej”, which opens the journeys (D-1471), and whoever has that map solved holds the action after the load of an older saved game state and keeps it through a reset of „Odkrycia” alone."
  const before = sentOneShort(unlearned());
  const result = advanceMinutes(before, 1);
  assert.deepEqual(result.state.run.completion, { minute: 1 });
  assert.deepEqual(result.state.understanding, {
    ...before.understanding,
    actions: [...before.understanding.actions, "walkToCamp"],
  });
  const revealed = completeRevelation({ actions: ["walkToCamp"] });
  assert.deepEqual(result.state.discovery, revealed);
  assert.deepEqual(discovered(result.events), [
    { kind: "discovered", minute: 1, ...revealed },
  ]);
});

test("„Idź — obóz” stands with what else the minute revealed, in one discovery", () => {
  const game = unlearned();
  const items = game.understanding.items.filter((item) => item !== "stick");
  const sent = sentOneShort({
    ...game,
    understanding: { ...game.understanding, items },
  });
  const { q, r } = sent.run.character.at;
  const tiles = sent.run.tiles.map((tile) =>
    tile.at.q === q && tile.at.r === r
      ? { ...tile, revealed: false, stock: { ...tile.stock, stick: 1 } }
      : tile,
  );
  const result = advanceMinutes({ ...sent, run: { ...sent.run, tiles } }, 1);
  const events = discovered(result.events);
  assert.equal(events.length, 1);
  assert.deepEqual(events[0].actions, ["walkToCamp"]);
  assert.deepEqual(events[0].items, ["stick"]);
});

test("the completion of another map gives no „Idź — obóz”", () => {
  const before = sentOneShort(unlearned(["forestEdge"]), "forest");
  const result = advanceMinutes(before, 1);
  assert.deepEqual(result.state.run.completion, { minute: 1 });
  assert.equal(knowsTheWay(result.state), false);
});

test("an earning loop that completes „Las — głębiej” gives no „Idź — obóz”", () => {
  const game = completedByAll(
    unlearned(["forestEdge", "forest", "forestDeep"]),
  );
  const characterId = game.team.characters[0].id;
  const looping = startLoop(
    game,
    { mapId: "forestDeep", characterId },
    REAL_MS,
  ).state;
  const loop = looping.loops[characterId];
  const short = {
    ...looping,
    loops: { [characterId]: { ...loop, run: oneShort(loop.run) } },
  };
  const passed = advanceLoopRun(short, characterId, 1).state;
  assert.deepEqual(passed.loops[characterId].run.completion, { minute: 1 });
  const taken = endLoopRun(passed, characterId, REAL_MS).state;
  assert.equal(knowsTheWay(taken), false);
});

test("a reset of „Odkrycia” keeps „Idź — obóz” while „Las — głębiej” is solved, and „Mapy” closes the journeys", () => {
  // decision: D-118 "The action „Idź — obóz” enters it too by the completion of „Las — głębiej”, which opens the journeys (D-1471), and whoever has that map solved holds the action after the load of an older saved game state and keeps it through a reset of „Odkrycia” alone."
  const solved = advanceMinutes(sentOneShort(unlearned()), 1).state;
  const reset = (state, fields) =>
    resetByScope(
      state,
      {
        characters: false,
        chest: false,
        maps: false,
        discoveries: false,
        programs: false,
        ...fields,
      },
      REAL_MS,
    ).state;

  const forgotten = reset(solved, { discoveries: true });
  assert.equal(knowsTheWay(forgotten), true);
  // decision: D-118 "The whole of „Wędruj” and the conditions „Odległość od obozu”, „Najdalej w tej podróży” and „Jestem w” enter and stay as „Idź — obóz” does."
  // decision: D-118 "A load of an older saved game state and a reset of „Odkrycia” give them with no announcement."
  assert.deepEqual(signpostsKnown(forgotten), SIGNPOSTS);
  assert.equal(forgotten.discovery, null);
  assert.equal(journeysOpen(forgotten.solvedMaps), true);
  const loaded = loadSavedGame(savedGame(withSaveTime(forgotten, REAL_MS)));
  assert.ok(loaded.ok, "precondition: the load takes the state");
  assert.equal(knowsTheWay(loaded.state), true);

  const closed = reset(solved, { maps: true });
  assert.equal(journeysOpen(closed.solvedMaps), false);
  assert.equal(knowsTheWay(closed), true);

  const both = reset(solved, { discoveries: true, maps: true });
  assert.equal(knowsTheWay(both), false);

  const unsolved = reset(unlearned(), { discoveries: true });
  assert.equal(knowsTheWay(unsolved), false);
  assert.deepEqual(signpostsKnown(unsolved), []);
});

test("the temperatures of a land read as the page of the journey writes them", () => {
  assert.deepEqual(Object.keys(LANDS).map(landTemperatures), [
    "0 do −9 °C",
    "−13 do −22 °C",
    "37 °C",
  ]);
});

test("a skill suppressed on a journey reads „wygaszone w tej krainie”", () => {
  // decision: D-310 "In a journey a text of the game that says „na tej mapie”, „wyprawa” or „przejście” on a map says „w tej krainie”, „w odkrytym świecie” or „podróż” in their place, so the reason of a suppressed skill reads „wygaszone w tej krainie”."
  // The world of seed 1: a tile of forest beside a tile of the dead zone, which suppresses the spells.
  const forest = { q: -13, r: -14 };
  const deadZone = { q: -14, r: -13 };
  const gone = setOff(
    atCamp(
      tripProgram({}, always({ kind: "wrap" }), always({ kind: "wander" })),
    ),
  );
  const before = withJourney(aboutToEnter(gone, 1, forest, deadZone), {
    wrap: null,
    natureEnergy: 100,
  });
  const shown = journeyShown(advanceJourney(before, 1).state);

  assert.deepEqual(ruleSigns(shown).judgement.rules[1], {
    bar: "blocked",
    reason: "wygaszone w tej krainie",
  });
  assert.equal(
    actionOutsideReason(shown, { kind: "wrap" }),
    "wygaszone w tej krainie",
  );
});
