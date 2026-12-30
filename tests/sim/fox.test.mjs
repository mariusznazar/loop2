// The fox (D-1240): its numbers, its moves, the attack that reveals it,
// and the fight against it; the words of „Teraz” for it stand in tests/view/now-lines.test.mjs. The
// expectations are the fox's numbers, 30 health and bites of 4 and 10, and arithmetic written out beside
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
    skills: {},
  },
  campfires: [],
  tiles: [],
  practice: {},
  death: undefined,
};
const NOTHING_KNOWN = completeUnderstanding();
const attacked = (creature) => [{ kind: "attacked", minute: 181, creature }];

// Catches a wrong number, move or rule in the fox's entry, a missing „z” form, or the icon or its
// title missing, and the fox revealed by anything but its own attack.
test("the fox has its icon, 30 health, bites for 4 and 10 and keeps one rule, a strike, as the bear does", () => {
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  // decision: D-1240 "The fox has 30 health and its moves are a bite of 4, an ordinary blow, and a strong bite of 10, a strong blow; it has no defence."
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name"
  const bite = { frame: 0 };
  assert.deepEqual(withoutDescription(CREATURES.fox), {
    name: "lis",
    accusative: "lisa",
    nameWith: "lisem",
    icon: "fox",
    revealedBy: { kind: "attacked", creature: "fox" },
    health: 30,
    strikeDamage: 10,
    rules: [{ condition: { kind: "always" }, action: { kind: "strike" } }],
    moves: [
      {
        ...bite,
        id: "bite",
        kind: "blow",
        damage: 4,
        announced: "szykuje się do ukąszenia",
        carriedOut: "kąsa",
      },
      {
        ...bite,
        id: "strongBite",
        kind: "strongBlow",
        damage: 10,
        announced: "szykuje się do mocnego ukąszenia",
        carriedOut: "mocno kąsa",
      },
    ],
    // The fox leaves no loot (D-480).
    loot: [],
  });
});

// Catches a fox revealed by the attack of another creature, an attack of the fox that reveals no fox
// or not the set of combat, the set brought again to one who holds it, and a fox revealed again once
// the Understanding holds it.
test("the first attack of the fox reveals the fox with the set of combat, alone to one who holds the set, and an attack of the wolf does not", () => {
  // decision: D-121 "The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox; „Napraw” enters the Understanding together with its tree, „Wytwarzanie broni” (D-195), „Naostrz” with „Wytwarzanie narzędzi” and „Załataj” with „Wytwarzanie ubrań”, as „Ucisk” enters with its own."
  // decision: D-143 "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding, and each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn"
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
    "dodge",
    "spark",
    "gust",
    "gale",
    "equip",
  ]);
  assert.deepEqual(foxAttack.revealed.conditions, [
    "staminaBelow",
    "healthBelow",
    "opponentHealthBelow",
    "opponentPrepares",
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

// Catches a fox that dodges or bites for another number, or has another health: ten kicks of 3 take
// its 30, and it bites in the first nine rounds, five times for 4 and four times for 10, 60 in all,
// which leaves 40 of 100.
test("ten kicks defeat the fox after nine bites, leaving 40 health", () => {
  // decision: D-1240 "A creature repeats one fixed sequence of moves kept in the game's data, from its first move in every fight"
  // decision: D-140 "A creature that the character's action beats carries out no move."
  const { run, program } = runOf("kick");
  const result = resolveCombat(run, "fox", program);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.creatureHealth, 0);
  assert.equal(result.exchanges.length, 10);
  assert.deepEqual(
    result.exchanges.map((exchange) => exchange.creatureAction?.damage ?? null),
    [4, 10, 4, 10, 4, 10, 4, 10, 4, null],
  );
  assert.equal(result.characterHealth, 40);
});

// Catches a fox that bites for less or more: with no rule to act on, the character gives up every
// action, and seven pairs of bites of 4 and 10 leave 2 of 100, so the fifteenth bite kills.
test("a character that does nothing is killed by the fifteenth bite of the fox", () => {
  // decision: D-146 "A character that finds no feasible rule whose action it can carry out in combat gives up its action of that turn; every resolved encounter starts the cooldown again, and combat wounds leave the streak as it stands"
  const program = programFromRules();
  const run = newMapRun(MAPS[mapId], 1, program, { mapId, characterId: 1 }).run;
  const result = resolveCombat(run, "fox", program);
  assert.equal(result.outcome, "characterDied");
  assert.equal(result.characterHealth, 0);
  assert.equal(result.creatureHealth, 30);
  assert.equal(result.exchanges.length, 15);
});
