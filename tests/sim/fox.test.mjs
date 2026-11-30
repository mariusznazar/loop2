// The fox (task kamien-i-tluk, To do 11): its numbers and its one rule, the attack that reveals it,
// the fight against it and the words of „Teraz” for it. The expectations are the task's numbers,
// 36 health and a strike of 8, and arithmetic written out beside each case.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { discover } from "../../dist/browser/sim/understanding.js";
import { nowRows } from "../../dist/browser/view/now-lines.js";
import { programFromRules } from "./program-fixture.mjs";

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
  character: { backpack: {} },
  campfires: [],
  tiles: [],
  practice: {},
  death: undefined,
};
const NOTHING_KNOWN = {
  actions: [],
  conditions: [],
  creatures: [],
  trees: [],
  items: [],
};
const attacked = (creature) => [{ kind: "attacked", minute: 181, creature }];

// Catches a wrong number or a changed rule in the fox's entry, a missing „z” form, or the icon or its
// title missing, and the fox revealed by anything but its own attack.
test("the fox has its icon, 36 health, strikes for 8 and keeps one rule, a strike, as the bear does", () => {
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  // decision: D-140 "A creature acts by pairs of condition and action kept in its data, of the same form as program rules, and an attack interrupts the action under way, which is lost"
  // decision: D-416 "Each thing of the Understanding on the screen stands with its icon from the game's data and its name, and a creature has its icon in the data"
  assert.deepEqual(CREATURES.fox, {
    name: "lis",
    nameWith: "lisem",
    icon: "fox-head",
    iconTitle: "Fox head icon",
    revealedBy: { kind: "attacked", creature: "fox" },
    health: 36,
    strikeDamage: 8,
    rules: [{ condition: { kind: "always" }, action: { kind: "strike" } }],
  });
});

// Catches a fox revealed by the attack of another creature, an attack of the fox that reveals no fox,
// and a fox revealed again once the Understanding holds it.
test("the first attack of the fox reveals the fox alone, and an attack of the wolf does not", () => {
  // decision: D-121 "The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox; „Napraw” enters the Understanding together with its tree, „Wytwarzanie prostych narzędzi” (D-195), as „Ucisk” enters with its own."
  const foxAttack = discover(
    NOTHING_KNOWN,
    minuteRun,
    minuteRun,
    attacked("fox"),
  );
  assert.deepEqual(foxAttack.revealed.creatures, ["fox"]);
  assert.deepEqual(foxAttack.understanding.creatures, ["fox"]);
  assert.deepEqual(foxAttack.revealed.actions, []);
  assert.deepEqual(foxAttack.revealed.items, []);

  const wolfAttack = discover(
    NOTHING_KNOWN,
    minuteRun,
    minuteRun,
    attacked("wolf"),
  );
  assert.deepEqual(wolfAttack.revealed.creatures, ["wolf"]);

  const known = { ...NOTHING_KNOWN, creatures: ["fox"] };
  assert.equal(discover(known, minuteRun, minuteRun, attacked("fox")), null);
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

// Catches the fox's name read in the nominative or built by the view's own rule in place of the
// field of its data.
test("„Teraz” in the minutes of an attack by the fox says „Walczy z lisem”", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” throughout the combat minutes, including the resolution minute even if the next ordinary action starts there, while death or completion takes precedence and combat death reads „Mag zginął w walce”"
  // decision: D-334 "In the minutes of an attack it holds „Walczy z wilkiem” alone"
  const { program } = runOf("kick");
  const rows = nowRows(
    {
      now: { kind: "combat", creatureId: "fox" },
      next: { kind: "none" },
    },
    program,
  );
  assert.deepEqual(rows.now, {
    icon: null,
    text: "Walczy z lisem",
    role: "text",
    right: null,
  });
});
