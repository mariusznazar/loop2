// The one fault or none that each rule of a program has before and during a map run (D-305), and
// whether that fault is in sight in a map run.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  faultInSight,
  ruleFaults,
} from "../../dist/browser/sim/rule-faults.js";
import { reachOf } from "../../dist/browser/sim/understanding.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const stockBelow = (value, item = "stick") => ({
  kind: "itemBelow",
  item,
  value,
});
const atLeast = (value, item = "stick") => ({
  kind: "itemAtLeast",
  item,
  value,
});
const satietyBelow = (value) => ({ kind: "satietyBelow", value });
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });

const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const GATHER = { kind: "gather", resource: "stick" };
const PATROL = { kind: "patrol", resource: "stick" };
const CAMPFIRE = { kind: "craftCampfire" };
const craft = (item) => ({ kind: "craft", item });
const equip = (item) => ({ kind: "equip", item });

const rule = (condition, action) => ({ condition, action });
const gather = (value) => rule(stockBelow(value), GATHER);
const campfire = (condition = ALWAYS) => rule(condition, CAMPFIRE);
const group = (condition, ...rules) => ({ condition, rules });

/** A program of the groups given, its rules numbered from 1 in the order they stand. */
function programOf(...groups) {
  let ruleId = 0;
  return {
    groups: groups.map((each, index) => ({
      id: index + 1,
      name: `Grupa ${index + 1}`,
      condition: each.condition,
      rules: each.rules.map((one) => ({ ...one, id: ++ruleId })),
    })),
    tripPlan: { take: [], bring: [] },
    nextGroupId: groups.length + 1,
    nextRuleId: ruleId + 1,
  };
}

const oneGroup = (...rules) => programOf(group(ALWAYS, ...rules));

/** The branches „Pełna garść” and „Obchód”, one rank each. */
const gathering = (...branches) => ({
  smallItemGathering: {
    practice: 0,
    ranks: Object.fromEntries(branches.map((id) => [id, 1])),
  },
});

/** The faults of a program with an empty backpack and gear on Skraj lasu, where nothing attacks. */
function faultsOf(program, given = {}) {
  const {
    skills = {},
    mapId = "forestEdge",
    stick = 0,
    held = {},
    take = [],
  } = given;
  const state = newKnowingGame();
  const run = { mapId, character: { id: 0, skills } };
  const backpack = Object.fromEntries(
    Object.keys(ITEMS).map((item) => [item, item === "stick" ? stick : 0]),
  );
  return ruleFaults({
    program: { ...program, tripPlan: { take, bring: [] } },
    reach: reachOf({ ...state, run }),
    skills,
    mapId,
    backpack,
    gear: { ...newGear(), ...held },
  });
}

const threshold = (needed, below, gatherer = 1, neededBy = "action") => ({
  kind: "threshold",
  item: "stick",
  needed,
  neededBy,
  gatherer,
  below,
});

// decision: D-305 "The explanation names one reason, the first that holds of these three: the conditions of the rule and of its rule group can never hold together; one rule „Wędruj” above it, whose conditions hold whenever this rule's do, always wins, which is said of no rule that can start in combat; or the condition „Mam co najmniej” or the action asks for more pieces of an item than the character has or can gather, every rule that gathers the item and can itself start stopping below that number by „Zapas poniżej”."
/** Runs `body` with `key` of `row` set to `value`, a row of the game data as it may one day stand. */
function withData(row, key, value, body) {
  const kept = row[key];
  row[key] = value;
  try {
    body();
  } finally {
    if (kept === undefined) delete row[key];
    else row[key] = kept;
  }
}

/** Runs `body` while „Wytwórz — pochodnia”, a recipe of the mage, uses up the pieces of `uses`. */
function withTorchOf(uses, body) {
  const recipe = {
    uses: Object.entries(uses).map(([item, count]) => ({ item, count })),
    minutes: 5,
  };
  withData(ITEMS.torch, "recipe", recipe, body);
}

/** A map run on Skraj lasu, its tiles revealed, with the backpack given. */
function runWith(backpack = {}, change = {}) {
  const state = newKnowingGame();
  const created = createCharacter(state, "Ala").state;
  const [character] = created.team.characters;
  const { run } = send(
    created,
    { mapId: "forestEdge", characterId: character.id },
    0,
  ).state;
  return {
    ...run,
    tiles: run.tiles.map((tile) => ({ ...tile, revealed: true })),
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...backpack },
    },
    ...change,
  };
}

/** Whether the fault of the rule `ruleId` of `program` is in sight in `run`. */
function inSight(program, ruleId, run) {
  return faultInSight(run, program, reachOf(newKnowingGame()), ruleId);
}

// The survivors of the mutation run that change what the task asks for: what the code answers there today.
test("373: two items lack, one of them still gathered: the game waits", () => {
  const moss = { kind: "gather", resource: "moss" };
  const program = oneGroup(gather(3), rule(stockBelow(3, "moss"), moss), rule(ALWAYS, craft("torch")));
  withTorchOf({ stick: 6, moss: 6 }, () => {
    assert.equal(inSight(program, 3, runWith({ stick: 3, moss: 1 })), false);
    assert.equal(inSight(program, 3, runWith({ stick: 3, moss: 3 })), true);
  });
});
test("99: a rule of a branch not bought or of a thing not discovered gets no threshold", () => {
  const sense = { ...PATROL, resource: "moss" };
  const program = oneGroup(gather(4), rule(atLeast(6), sense));
  assert.equal(faultsOf(program)[2], undefined);
  assert.deepEqual(faultsOf(program, { skills: gathering("patrol") })[2], threshold(6, 4, 1, "rule"));
});
test("99: a patrol not bought does not raise the bound", () => {
  const program = oneGroup(gather(4), rule(stockBelow(2), PATROL), campfire());
  assert.deepEqual(faultsOf(program)[3], threshold(6, 4));
});
test("199/202/206: a source of another item does not silence", () => {
  assert.deepEqual(faultsOf(oneGroup(gather(4), campfire(), rule(ALWAYS, craft("torch"))))[2], threshold(6, 4));
  assert.deepEqual(faultsOf(oneGroup(gather(4), campfire()), { take: [{ item: "moss", count: 9 }] })[2], threshold(6, 4));
  assert.deepEqual(faultsOf(oneGroup(gather(4), campfire()), { mapId: "forestDeep" })[2], threshold(6, 4));
});
test("290-298: „Zapas poniżej” inside a list of conditions does not hide the fault, another part does", () => {
  const p = (...parts) => oneGroup(gather(4), campfire(all(...parts)));
  assert.equal(inSight(p(stockBelow(5), ALWAYS), 2, runWith({ stick: 4 })), true);
  assert.equal(inSight(p(stockBelow(5), satietyBelow(1)), 2, runWith({ stick: 4 })), false);
});
test("337/370: other rules keep their conditions while one is judged", () => {
  const program = oneGroup(gather(4), rule(stockBelow(1, "moss"), WANDER), campfire());
  assert.equal(inSight(program, 3, runWith({ stick: 4 })), true);
});
test("122: „Mam co najmniej” of the item gathered bounds no gathering", () => {
  assert.deepEqual(faultsOf(oneGroup(rule(atLeast(1), GATHER), campfire())), {});
});
test("296: a „Zapas poniżej” that does not hold now stays read as it is", () => {
  assert.equal(inSight(oneGroup(gather(4), campfire(stockBelow(3))), 2, runWith({ stick: 4 })), false);
});
test("156-183: „Załóż” of a club, in another place than the bandage, puts back no bandage", () => {
  const bandages = faultsOf(oneGroup(gather(4), rule(ALWAYS, equip("club")), campfire()));
  assert.deepEqual(bandages[3], threshold(6, 4));
});
