// The spells „Żar” and „Szron” (D-582): the mage casts them by its program, and neither is cast while its
// effect lasts on the creature. Every expected number is written out by hand: the bear starts with 66
// health, „Żar” costs 15 nature energy and takes 3 health in each of 4 turns of the creature, „Szron”
// costs 25 and takes the creature's next turn, and „Iskra” costs 10 and deals 12.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { judgeProgram } from "../../dist/browser/sim/program.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const rule = (action) => ({
  condition: { kind: "always" },
  action: { kind: action },
});
/** A map run of a character with `natureEnergy` whose program holds one rule of each of `kinds`. */
function armed(kinds, natureEnergy) {
  const program = programFromRules(...kinds.map(rule));
  const { run } = newMapRun(MAPS.forest, 1, program, {
    mapId: "forest",
    characterId: 1,
  });
  return { run: { ...run, natureEnergy }, program };
}

function fight(kinds, natureEnergy) {
  const { run, program } = armed(kinds, natureEnergy);
  return resolveCombat(run, "bear", program);
}

/** The action of the character in each of the first `turns` turns, null for a turn with none. */
const casts = (result, turns) =>
  result.exchanges
    .slice(0, turns)
    .map((turn) => turn.characterAction?.action.kind ?? null);
const creatureKinds = (result, turns) =>
  result.exchanges
    .slice(0, turns)
    .map((turn) => turn.creatureAction?.kind ?? null);

test("„Żar” burns the bear and is cast again only once the burning has ended", () => {
  // decision: D-150 "„Żar” grows „Rzucanie czaru Żar” and „Szron” grows „Rzucanie czaru Szron”"
  // decision: D-582 "„Żar” is not carried out while the creature burns, and neither „Szron” nor „Zawierucha” is cast while the creature loses turns, whatever took them."
  // 15 + 3 × 10 + 15 + 10 = 70 nature energy pays exactly these six casts, and the last beats the bear.
  const result = fight(["ember", "spark"], 70);

  assert.deepEqual(casts(result, 7), [
    "ember",
    "spark",
    "spark",
    "spark",
    "ember",
    "spark",
  ]);
  assert.deepEqual(
    result.exchanges
      .slice(0, 4)
      .map((turn) => turn.creatureEffects?.burn?.ends),
    [false, false, false, true],
  );
  assert.equal(result.natureEnergy, 0);
  assert.equal(result.practice.emberSpell, 2);
  assert.equal(result.practice.sparkSpell, 4);
});

test("„Szron” takes the bear's next turn and is cast again only once it has passed", () => {
  // decision: D-582 "„Żar” is not carried out while the creature burns, and neither „Szron” nor „Zawierucha” is cast while the creature loses turns, whatever took them."
  // 25 + 10 + 25 + 10 = 70 nature energy pays exactly these four casts.
  const result = fight(["frost", "spark"], 70);

  assert.deepEqual(casts(result, 5), [
    "frost",
    "spark",
    "frost",
    "spark",
    null,
  ]);
  assert.deepEqual(creatureKinds(result, 6), [
    "strike",
    "lost",
    "strike",
    "lost",
    "strike",
    "strike",
  ]);
  assert.equal(result.natureEnergy, 0);
  assert.equal(result.practice.frostSpell, 2);
  assert.equal(result.practice.sparkSpell, 2);
});

test("a spell whose price the nature energy does not reach is passed over", () => {
  // 14 pays „Iskra” but not „Żar”; 24 pays „Iskra” twice but not „Szron”.
  assert.deepEqual(casts(fight(["ember", "spark"], 14), 2), ["spark", null]);
  assert.deepEqual(casts(fight(["frost", "spark"], 24), 3), [
    "spark",
    "spark",
    null,
  ]);
});

test("a spell whose effect lasts refuses with „trwa walka”, before the lack of nature energy", () => {
  // decision: D-309 "In a later turn of combat, a rule with „Żar” or „Szron” whose effect still lasts on the creature (D-582) has the reason „trwa walka” too, with no words of its own, and the signs of the rules, which read the first turn, do not show it."
  const { run, program } = armed(["ember", "frost"], 0);
  const lasting = {
    burn: { kind: "burn", turns: 1, damage: 3, recast: "refused" },
    stun: { kind: "stun", turns: 1, recast: "refused" },
  };
  const combat = { health: 100, opponentHealth: 66 };

  const burning = judgeProgram({ ...run, lasting }, program, { combat });
  assert.equal(burning.rules[1].reason, "trwa walka");
  assert.equal(burning.rules[2].reason, "trwa walka");

  const first = judgeProgram(run, program, { combat });
  assert.equal(first.rules[1].reason, "brak energii natury: 0 z 15");
  assert.equal(first.rules[2].reason, "brak energii natury: 0 z 25");
});
