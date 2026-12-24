// The fox (task kamien-i-tluk, To do 11): its numbers and its one rule, the attack that reveals it,
// and the fight against it; the words of „Teraz” for it stand in tests/view/now-lines.test.mjs. The
// expectations are the task's numbers, 36 health and a strike of 8, and arithmetic written out beside
// each case.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { discover } from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";
import { completeUnderstanding } from "./understanding-fixture.mjs";

/**
 * A row of the data without its description, which the case of the descriptions holds
 * (`descriptions.test.mjs`): this file reads the other fields of a row whole.
 */
function withoutDescription(row) {
  const copy = { ...row };
  delete copy.description;
  return copy;
}

const mapId = "forest";

/** A map run of a character whose program is one rule, „Zawsze → {action}”. */
function runOf(action) {
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: action },
  });
  const run = newMapRun(MAPS[mapId], 1, program, { mapId, characterId: 1 }).run;
  return { run, program };
}

/** The fields of a map run that a minute with an attack and no finished activity reads. */
const minuteRun = {
  body: { temperature: 36 },
  character: {
    backpack: {},
    gear: newGear(),
    traits: { carryingCapacity: 15 },
  },
  campfires: [],
  tiles: [],
  practice: {},
  death: undefined,
};
const NOTHING_KNOWN = completeUnderstanding();
const attacked = (creature) => [{ kind: "attacked", minute: 181, creature }];

// Catches a wrong number or a changed rule in the fox's entry, a missing „z” form, or the icon or its
// title missing, and the fox revealed by anything but its own attack.
test("the fox has its icon, 36 health, strikes for 8 and keeps one rule, a strike, as the bear does", () => {
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  // decision: D-140 "A creature acts by pairs of condition and action kept in its data, of the same form as program rules, and an attack interrupts the action under way, which is lost"
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name"
  assert.deepEqual(withoutDescription(CREATURES.fox), {
    name: "lis",
    accusative: "lisa",
    nameWith: "lisem",
    icon: "fox-head",
    iconTitle: "Fox head icon",
    revealedBy: { kind: "attacked", creature: "fox" },
    health: 36,
    strikeDamage: 8,
    rules: [{ condition: { kind: "always" }, action: { kind: "strike" } }],
    // The fox leaves no loot (D-480).
    loot: [],
  });
});

// Catches a fox revealed by the attack of another creature, an attack of the fox that reveals no fox
// or not the set of combat, the set brought again to one who holds it, and a fox revealed again once
// the Understanding holds it.
test("the first attack of the fox reveals the fox with the set of combat, alone to one who holds the set, and an attack of the wolf does not", () => {
  // decision: D-121 "The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox; „Napraw” enters the Understanding together with its tree, „Wytwarzanie broni” (D-195), „Naostrz” with „Wytwarzanie narzędzi” and „Załataj” with „Wytwarzanie ubrań”, as „Ucisk” enters with its own."
  // decision: D-143 "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie poniżej” and „Przeciwnik ma poniżej” into the Understanding, and each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn"
  const foxAttack = discover(
    NOTHING_KNOWN,
    minuteRun,
    minuteRun,
    attacked("fox"),
  );
  assert.deepEqual(foxAttack.revealed.creatures, ["fox"]);
  assert.deepEqual(foxAttack.understanding.creatures, ["fox"]);
  assert.deepEqual(foxAttack.revealed.actions, [
    "strike",
    "throwWeapon",
    "kick",
    "kickPaw",
    "dodge",
    "spark",
    "gust",
    "gale",
    "equip",
  ]);
  assert.deepEqual(foxAttack.revealed.conditions, [
    "healthBelow",
    "opponentHealthBelow",
    "emptyPlace",
    "attackPossibleWithin",
  ]);
  assert.deepEqual(foxAttack.revealed.items, []);
  const wolfAttack = discover(
    NOTHING_KNOWN,
    minuteRun,
    minuteRun,
    attacked("wolf"),
  );
  assert.deepEqual(wolfAttack.revealed.creatures, ["wolf"]);
  const holdingSet = { ...foxAttack.understanding, creatures: [] };
  const later = discover(holdingSet, minuteRun, minuteRun, attacked("fox"));
  assert.deepEqual(later.revealed.creatures, ["fox"]);
  assert.deepEqual(later.revealed.actions, []);
  assert.equal(
    discover(foxAttack.understanding, minuteRun, minuteRun, attacked("fox")),
    null,
  );
});

// Catches a fox that dodges or strikes for another number, or has another health: twelve kicks of 3
// take its 36, and it bites in each of the twelve exchanges for 8, 96 in all, which leaves 4 of 100.
test("twelve kicks defeat the fox after twelve bites, leaving 4 health", () => {
  // decision: D-140 "A creature acts by pairs of condition and action kept in its data, of the same form as program rules, and an attack interrupts the action under way, which is lost"
  const { run, program } = runOf("kick");
  const result = resolveCombat(run, "fox", program);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.creatureHealth, 0);
  assert.equal(result.exchanges.length, 12);
  assert.ok(
    result.exchanges.every(
      (exchange) => exchange.creatureAction.kind === "strike",
    ),
    "the fox only strikes",
  );
  assert.equal(result.characterHealth, 4);
});

// Catches a fox that strikes for less or more than 8: with no rule to act on, the character gives up
// every action, and 12 bites of 8 leave 4 of 100, so the thirteenth bite kills.
test("a character that does nothing is killed by the thirteenth bite of the fox", () => {
  // decision: D-140 "A creature acts by pairs of condition and action kept in its data, of the same form as program rules, and an attack interrupts the action under way, which is lost"
  const program = programFromRules();
  const run = newMapRun(MAPS[mapId], 1, program, { mapId, characterId: 1 }).run;
  const result = resolveCombat(run, "fox", program);
  assert.equal(result.outcome, "characterDied");
  assert.equal(result.characterHealth, 0);
  assert.equal(result.creatureHealth, 36);
  assert.equal(result.exchanges.length, 13);
});
