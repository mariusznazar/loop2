// The picks of a rule in a journey (D-289, D-310): the notes and reasons speak of the land and of the
// revealed world, and the times, prices and reasons are those of the character on its tile. The picks read
// the state a journey is shown in (`outing.ts`). Importing the module must not touch the DOM.
import assert from "node:assert/strict";
import { test } from "node:test";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import {
  newJourneyWorld,
  revealJourneyTile,
} from "../../dist/browser/sim/journey-world.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
import { variableThingCells } from "../../dist/browser/view/function-picks.js";
import {
  actionPriceText,
  actionTime,
  offeredResources,
  resourcesOfRun,
} from "../../dist/browser/view/program-editor.js";
import { editingReadings } from "../../dist/browser/view/rule-panel-edits.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionPickGroups,
  mayBePicked,
} from "../../dist/browser/view/rule-picks.js";
import {
  functionOf,
  rule,
  thing,
  thingVariable,
  withVariables,
} from "../sim/function-fixture.mjs";
import {
  ALWAYS,
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";

const SEED = 7;
const CAMP = { q: 0, r: 0 };
const EXPLORE = { kind: "explore" };

const landOf = (at) => journeyTile(SEED, at).land;
const lying = (at) => journeyTile(SEED, at).resources.map(({ id }) => id);

/** The first place, by rows around the camp, whose tile of the world `wanted` takes. */
function placeWhere(wanted) {
  for (let r = -40; r <= 40; r += 1)
    for (let q = -40; q <= 40; q += 1) if (wanted({ q, r })) return { q, r };
  throw new Error("no such place");
}

const STICK_NO_MOSS = placeWhere(
  (at) => lying(at).includes("stick") && !lying(at).includes("moss"),
);
const DEAD_ZONE = placeWhere((at) => landOf(at) === "deadZone");

/**
 * The shown state of a journey of „Ala” standing at `at`, with the camp and `revealed` known and the ranks
 * `{ skill: { branch: rank } }`.
 */
function journey({ at = CAMP, revealed = [], ranks = {} } = {}) {
  const state = setOff(atCamp(tripProgram({}, always(EXPLORE))));
  const skills = Object.fromEntries(
    Object.entries(ranks).map(([skill, held]) => [
      skill,
      { practice: 0, ranks: held },
    ]),
  );
  return journeyShown(
    withJourney(state, {
      world: revealed.reduce(revealJourneyTile, newJourneyWorld(SEED)),
      seed: SEED,
      character: { ...state.journey.character, at, skills },
    }),
  );
}

const targets = (state) =>
  Object.fromEntries(
    actionTargetStep(state, { kind: "gather", resource: "stick" }).cells.map(
      (cell) => [cell.value, [cell.greyed, cell.reason, cell.note]],
    ),
  );

const sensed = (state) =>
  Object.fromEntries(
    actionTargetStep(state, { kind: "sense", resource: "stick" }).cells.map(
      (cell) => [cell.value, [cell.greyed, cell.reason, cell.note]],
    ),
  );

const actions = (state) =>
  Object.fromEntries(
    actionPickGroups(state, EXPLORE).flatMap((group) =>
      group.cells.map((cell) => [cell.value, [cell.greyed, cell.reason]]),
    ),
  );

const LIES = [false, null, "leży w odkrytym świecie"];
const ABSENT = [true, "nie ma go w odkrytym świecie", null];
const UNSEEN_OPEN = [false, null, "nie ma go w odkrytym świecie"];

// Catches a journey's pick that reads a game map it does not have, that counts the tile of a land not yet
// revealed, or that says „na tej mapie”.
test("in a journey a thing lies in the revealed world only once a revealed tile holds it", () => {
  // decision: D-310 "In a journey a text of the game that says „na tej mapie”, „wyprawa” or „przejście” on a map says „w tej krainie”, „w odkrytym świecie” or „podróż” in their place, so the reason of a suppressed skill reads „wygaszone w tej krainie”."
  assert.deepEqual(targets(journey()).stick, ABSENT);

  const known = targets(journey({ revealed: [STICK_NO_MOSS] }));
  assert.deepEqual(known.stick, LIES);
  assert.deepEqual(known.moss, ABSENT);
});

// Catches a journey that greys „Wyczuj” or a thing not yet seen in its pick, that opens another action
// with it, or that warns at the rule that the spell is certain not to run.
test("in a journey „Wyczuj” stays open for a thing not yet seen", () => {
  // decision: D-310 "In a journey the pick of „Wyczuj” leaves open each thing not yet seen, with the note „nie ma go w odkrytym świecie”, and no sign at a rule says that such a rule is certain not to run, since the spell reveals the nearest unrevealed tile the thing lies on."
  const nothingSeen = journey();
  assert.deepEqual(actions(nothingSeen).sense, [false, null]);
  assert.deepEqual(actions(nothingSeen).gather, [
    true,
    "nie ma go w odkrytym świecie",
  ]);
  assert.deepEqual(sensed(nothingSeen).stick, UNSEEN_OPEN);

  const known = journey({ revealed: [STICK_NO_MOSS] });
  assert.deepEqual(sensed(known).stick, LIES);
  assert.deepEqual(sensed(known).moss, UNSEEN_OPEN);
  assert.deepEqual(targets(known).moss, ABSENT);
  const spell = { kind: "sense", resource: "moss" };
  assert.equal(mayBePicked(known, spell), true);
  assert.equal(actionRefusal(known.run, spell), null);
});

/** The greyed state and the reason of each cell that takes a resource, and of „Zapas”, of `state`. */
function targetless(state) {
  const conditions = Object.fromEntries(
    conditionPickGroups(state, ALWAYS).flatMap((group) =>
      group.cells.map((cell) => [cell.value, [cell.greyed, cell.reason]]),
    ),
  );
  const { walkTo, gather, patrol, summon } = actions(state);
  const { hereBelow, itemBelow } = conditions;
  return { walkTo, gather, patrol, summon, hereBelow, itemBelow };
}

const knowing = (state, items) => ({
  ...state,
  understanding: { ...state.understanding, items },
});

const BOUGHT = {
  smallItemGathering: { patrol: 1 },
  senseSpell: { summoning: 1 },
};
const OPEN = [false, null];
const NOT_IN_WORLD = [true, "nie ma go w odkrytym świecie"];
const NO_TARGET = [true, "nie znasz jeszcze celu"];

// Catches a journey that reads „nie znasz jeszcze celu” to a player who knows a thing the action or the
// condition may take, one that reads „nie ma go w odkrytym świecie” to a player who knows none, a new
// reason on „Zapas”, which takes from the backpack, and one put before the reason of a branch.
test("in a journey a cell with no resource to take on a revealed tile says whether the player knows one", () => {
  // decision: D-310 "In a journey an action other than „Wyczuj”, or a condition, that needs a resource reads „nie ma go w odkrytym świecie” where the player knows such a resource and none lies on a revealed tile, in place of the „nie znasz jeszcze celu” of D-289, which one who knows none reads."
  const nothingSeen = journey({ ranks: BOUGHT });
  assert.deepEqual(targetless(nothingSeen), {
    walkTo: NOT_IN_WORLD,
    gather: NOT_IN_WORLD,
    patrol: NOT_IN_WORLD,
    summon: NOT_IN_WORLD,
    hereBelow: NOT_IN_WORLD,
    itemBelow: OPEN,
  });
  assert.deepEqual(targetless(knowing(nothingSeen, [])), {
    walkTo: NO_TARGET,
    gather: NO_TARGET,
    patrol: NO_TARGET,
    summon: NO_TARGET,
    hereBelow: NO_TARGET,
    itemBelow: NO_TARGET,
  });
  // „Przywołaj” takes food alone, and a stick is none.
  const stickAlone = targetless(knowing(nothingSeen, ["stick"]));
  assert.deepEqual(stickAlone.gather, NOT_IN_WORLD);
  assert.deepEqual(stickAlone.summon, NO_TARGET);
  assert.deepEqual(actions(journey()).patrol, [true, "gałąź niewykupiona"]);

  const seen = targetless(journey({ revealed: [STICK_NO_MOSS] }));
  assert.deepEqual(seen.gather, OPEN);
  assert.deepEqual(seen.hereBelow, OPEN);
});

// Catches a thing of a variable greyed although only „Wyczuj” uses it, and one left open although another
// action needs it to lie.
test("in a journey a thing of a variable that „Wyczuj” alone uses stays open", () => {
  const senses = rule(1, ALWAYS, thing(1, { kind: "sense", resource: "moss" }));
  const gathers = rule(
    2,
    ALWAYS,
    thing(1, { kind: "gather", resource: "moss" }),
  );
  const mossOf = (rules) => {
    const used = withVariables(
      functionOf(5, "Szukaj", rules),
      thingVariable(1, "moss"),
    );
    const { run } = journey({ revealed: [STICK_NO_MOSS] });
    const [cell] = variableThingCells(used, 1, "moss", [], run);
    return [cell.greyed, cell.reason, cell.note];
  };

  assert.deepEqual(mossOf([senses]), UNSEEN_OPEN);
  assert.deepEqual(mossOf([senses, gathers]), ABSENT);
});

// Catches the choice of an action or the number of a thing offering what lies on no revealed tile.
test("in a journey the resources offered are those of the revealed tiles", () => {
  assert.deepEqual(offeredResources(journey()), []);
  assert.deepEqual(
    offeredResources(journey({ revealed: [STICK_NO_MOSS] })).sort(),
    lying(STICK_NO_MOSS).sort(),
  );
});

// Catches a thing of a variable greyed by a map the journey does not have, or left open where it lies on no
// revealed tile.
test("in a journey a thing of a variable that lies on no revealed tile stands greyed", () => {
  // decision: D-310 "In a journey a text of the game that says „na tej mapie”, „wyprawa” or „przejście” on a map says „w tej krainie”, „w odkrytym świecie” or „podróż” in their place"
  const gather = withVariables(
    functionOf(5, "Zbieraj", [
      rule(1, ALWAYS, thing(1, { kind: "gather", resource: "stick" })),
    ]),
    thingVariable(1, "stick"),
  );
  const { run } = journey({ revealed: [STICK_NO_MOSS] });
  const cells = variableThingCells(gather, 1, "moss", ["stick"], run);

  assert.deepEqual(
    cells.map(({ value, reason }) => [value, reason]),
    [
      ["stick", null],
      ["moss", "nie ma go w odkrytym świecie"],
    ],
  );
});

// Catches the reason of the map in a journey, and a reason read anywhere but on the character's tile.
test("a spell suppressed where the character of a journey stands reads „wygaszone w tej krainie”", () => {
  // decision: D-310 "In a journey a text of the game that says „na tej mapie”, „wyprawa” or „przejście” on a map says „w tej krainie”, „w odkrytym świecie” or „podróż” in their place, so the reason of a suppressed skill reads „wygaszone w tej krainie”."
  assert.deepEqual(actions(journey({ at: DEAD_ZONE })).wrap, [
    true,
    "wygaszone w tej krainie",
  ]);
  assert.deepEqual(actions(journey()).wrap, [false, null]);
});

// Catches a time or a price of the character's skills on a tile whose land suppresses them, or the step of a
// movement read from a map.
test("in a journey the times and prices are those of the character on its tile", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const ranks = { flameSpell: { quickHand: 2, cleanFlame: 1 } };
  const shown = (state) => [
    actionTime(state, "wander"),
    actionTime(state, "lightCampfire"),
    actionPriceText(state, "lightCampfire"),
  ];

  assert.deepEqual(shown(journey({ ranks })), [
    "5 min",
    "3 min",
    "10 energii natury",
  ]);
  assert.deepEqual(shown(journey({ at: DEAD_ZONE, ranks })), [
    "5 min",
    "5 min",
    "2 patyki, 10 energii natury",
  ]);
});

// Catches the editing of a rule of the copy reading the goal of a map in a journey.
test("the editing of a rule in a journey asks no map for its goal", () => {
  const state = journey();
  const [group] = state.run.copy.program.groups;
  const readings = editingReadings(
    state,
    true,
    "map",
    group.id,
    group.rules[0],
    group.rules[0].action,
    undefined,
  );

  assert.equal(readings.solving, undefined);
});

// Catches the resources of a journey kept from before a tile was revealed.
test("the resources of a journey follow each tile it reveals", () => {
  const bare = placeWhere((at) => !lying(at).includes("moss"));
  const mossy = placeWhere((at) => lying(at).includes("moss"));
  const world = revealJourneyTile(newJourneyWorld(SEED), bare);
  assert.equal(resourcesOfRun({ world }).has("moss"), false);
  assert.equal(
    resourcesOfRun({ world: revealJourneyTile(world, mossy) }).has("moss"),
    true,
  );
});
