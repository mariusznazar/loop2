// What the worn breastplate, „napierśnik”, does in a map run (D-1021): it takes 2 off each blow of a
// creature after any waiting reduction and after the shield, never brings to 0 a blow that would take
// at least 1 without it, wears by the blows that reach it and not by the minutes, breaks with an event
// (D-481), warms by 10 percent of the cooling (D-58) and takes no enchanting and no mending. Every
// number is written out by hand: the wolf strikes 7 and dodges below 8 health, a kick deals 3 to it, a
// dodge takes 5 off the next blow and a character starts with 100 health.
import assert from "node:assert/strict";
import { test } from "node:test";
import { greatRenewed } from "../../dist/browser/sim/branch-actions.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import {
  ProgramCheckError,
  checkProgram,
} from "../../dist/browser/sim/program-check.js";
import {
  finishMinute,
  newMapRun,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { wornInsulation } from "../../dist/browser/sim/worn.js";
import { programFromRules } from "./program-fixture.mjs";

/** Las with an air of 0 °C, whatever air its data gives. */
const forest = { ...MAPS.forest, ambientTemperature: 0 };
const ALWAYS = { kind: "always" };
const rules = (...actions) =>
  programFromRules(...actions.map((action) => ({ condition: ALWAYS, action })));
const IDLE = programFromRules();
const KICK = rules({ kind: "kick" });
const DODGE = rules({ kind: "dodge" });
/** The club strikes where „Kopnij w łapę” is refused, which it is once the cut lasts. */
const PAW = rules({ kind: "kickPaw" }, { kind: "kick" });

const breastplate = (wear = 0, blows = 40) => ({
  kind: "breastplate",
  numbers: { reduction: 2, insulation: 10, blows },
  wear,
});
const shield = (reduction = 2) => ({
  kind: "hideShield",
  numbers: { reduction, blows: 100 },
  wear: 0,
});

/** A map run of forest at its start wearing `gearPieces` in the slots named, with `skills` bought. */
function wearing(gearPieces, { program = IDLE, skills = {} } = {}) {
  const { run } = newMapRun(
    forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills },
  );
  const gear = { ...run.character.gear };
  for (const [slot, piece] of Object.entries(gearPieces))
    gear[slot] = piece.kind;
  return {
    ...run,
    character: {
      ...run.character,
      gear,
      gearPieces: { ...run.character.gearPieces, ...gearPieces },
    },
  };
}

const fight = (gearPieces, program = KICK, skills = {}) =>
  resolveCombat(wearing(gearPieces, { program, skills }), "wolf", program);

/** The damage of the creature's strikes in the first `count` turns. */
const blows = (result, count) =>
  result.exchanges
    .slice(0, count)
    .map((exchange) => exchange.creatureAction.damage);

test("a wolf's blow of 7 deals 5 with a breastplate, and 3 with a shield of 2 beside it", () => {
  // decision: D-1021 "The breastplate, „napierśnik”, is armour and no piece of clothing: it lowers the damage of every blow of a creature, its protection adding to that of a shield (D-144), and alone it never lowers to 0 a blow that would take at least 1 without it."
  assert.deepEqual(blows(fight({ torso: breastplate() }), 1), [5]);
  assert.deepEqual(
    blows(fight({ torso: breastplate(), secondHand: shield() }), 1),
    [3],
  );
});

test("the breastplate leaves a blow of 2 after a dodge at 1 and not at 0", () => {
  // decision: D-1021 "The breastplate, „napierśnik”, is armour and no piece of clothing: it lowers the damage of every blow of a creature, its protection adding to that of a shield (D-144), and alone it never lowers to 0 a blow that would take at least 1 without it."
  // The first strike meets no dodge: 7 - 2 = 5. The dodge sets 5, so the next is 7 - 5 = 2, then 1.
  assert.deepEqual(blows(fight({ torso: breastplate() }, DODGE), 2), [5, 1]);
});

test("the breastplate leaves a blow of 1 at 1, and a blow the shield brought to 0 at 0", () => {
  // decision: D-1021 "The breastplate, „napierśnik”, is armour and no piece of clothing: it lowers the damage of every blow of a creature, its protection adding to that of a shield (D-144), and alone it never lowers to 0 a blow that would take at least 1 without it."
  // The dodge of 6 from „Zwinny odskok” leaves 1 of the second strike; the shield of 2 takes all of it.
  const skills = { dodging: { practice: 15, ranks: { agileDodge: 1 } } };
  assert.deepEqual(
    blows(fight({ torso: breastplate() }, DODGE, skills), 2),
    [5, 1],
  );
  assert.deepEqual(
    blows(
      fight({ torso: breastplate(), secondHand: shield() }, DODGE, skills),
      2,
    ),
    [3, 0],
  );
});

test("the cut of „Kopnij w łapę” comes after the breastplate and leaves at least 1 of the blow", () => {
  // The first blow meets no cut yet. Then 7 - 2 - 2 = 3 with the shield, less the cut of 2, is 1;
  // without the shield 5 less 2 is 3.
  const skills = { kicking: { practice: 105, ranks: { pawKick: 1 } } };
  assert.deepEqual(
    blows(fight({ torso: breastplate() }, PAW, skills), 2),
    [5, 3],
  );
  assert.deepEqual(
    blows(
      fight({ torso: breastplate(), secondHand: shield() }, PAW, skills),
      2,
    ),
    [3, 1],
  );
});

test("the breastplate wears one blow at each blow that reaches it, one the shield takes whole included", () => {
  // decision: D-1021 "It wears by the blows of creatures that reach it, as a shield does, and not by the time it is worn, and it warms the character only weakly (D-58)."
  // Six bites, and the wolf's seventh turn is its dodge, which no blow reaches.
  assert.deepEqual(
    fight({ torso: breastplate() }).gearPieces.torso,
    breastplate(6),
  );
  assert.deepEqual(
    fight({ torso: breastplate(), secondHand: shield(9) }).gearPieces.torso,
    breastplate(6),
  );
});

test("a blow that a dodge brought to 0 wears no breastplate", () => {
  // Two ranks written into the skills, above what the data allow, make a dodge of the whole bite.
  const skills = { dodging: { practice: 15, ranks: { agileDodge: 2 } } };
  const result = fight({ torso: breastplate() }, DODGE, skills);
  assert.equal(result.characterHealth, 95);
  assert.deepEqual(result.gearPieces.torso, breastplate(1));
});

test("a breastplate breaks at its blows and protects no further", () => {
  const result = fight({ torso: breastplate(0, 3) });
  assert.deepEqual(blows(result, 6), [5, 5, 5, 7, 7, 7]);
  assert.equal(result.gear.torso, null);
  assert.equal(result.gearPieces.torso, null);
});

/** The minute in which the turns of a fight with the wolf resolve, in a run wearing `gearPieces`. */
function resolvedFight(gearPieces) {
  const run = wearing(gearPieces, { program: KICK });
  const activeCombat = {
    creatureId: "wolf",
    attackMinute: 0,
    resolveMinute: 30,
  };
  return finishMinute(
    {
      run: { ...run, minute: 30, current: null, activeCombat },
      events: [],
      picks: false,
    },
    forest,
    KICK,
  );
}

test("the break of a breastplate in a fight gives one event of a broken piece, after the turn that broke it", () => {
  // decision: D-481 "The break of the breastplate, „napierśnik”, gives one event of the simulation and one entry of the chronicle, as the break of a piece of clothing does."
  const { events } = resolvedFight({ torso: breastplate(0, 3) });
  assert.deepEqual(
    events.slice(0, 5).map((event) => event.kind),
    [
      "combatExchange",
      "combatExchange",
      "combatExchange",
      "pieceBroke",
      "combatExchange",
    ],
  );
  assert.deepEqual(
    events.filter((event) => event.kind === "pieceBroke"),
    [{ kind: "pieceBroke", minute: 30, item: "breastplate" }],
  );
});

test("a fight that leaves the breastplate whole and one that breaks a shield give no event of a broken piece", () => {
  const broken = { ...shield(), numbers: { reduction: 2, blows: 3 } };
  const { events } = resolvedFight({
    torso: breastplate(),
    secondHand: broken,
  });
  assert.equal(
    events.some((event) => event.kind === "pieceBroke"),
    false,
  );
});

test("a breastplate takes 10 percent of the cooling, added to the other clothing up to the cap of 70", () => {
  // decision: D-58 "The insulation of the breastplate (D-1021), which is no clothing, adds to theirs under the same cap."
  const legs = (insulation) => ({
    kind: "fiberLeggings",
    numbers: { insulation, minutes: 600 },
    wear: 0,
  });
  const percent = (gearPieces) => wornInsulation(wearing(gearPieces).character);
  assert.equal(percent({ torso: breastplate() }), 10);
  assert.equal(percent({ torso: breastplate(), legs: legs(12) }), 22);
  assert.equal(percent({ torso: breastplate(), legs: legs(65) }), 70);
});

test("the minutes of a map run slow the cooling under a breastplate and take no blow from it", () => {
  // decision: D-71 "The breastplate (D-1021) wears by blows alone and bears no minute in that step."
  // decision: D-1021 "It wears by the blows of creatures that reach it, as a shield does, and not by the time it is worn, and it warms the character only weakly (D-58)."
  // An air of 0 °C cools a bare body by 0.024 a minute, of which the breastplate takes a tenth.
  let run = wearing({ torso: breastplate() });
  run = stepMinute(run, forest, IDLE).run;
  assert.ok(Math.abs(run.body.temperature - 36.9784) < 5e-7);
  for (let i = 0; i < 100; i += 1) run = stepMinute(run, forest, IDLE).run;
  assert.deepEqual(run.character.gearPieces.torso, breastplate());
});

test("a breastplate does not count as a shield: „Kontra” still wounds the creature at the dodge", () => {
  const skills = { dodging: { practice: 105, ranks: { counter: 1 } } };
  const result = fight({ torso: breastplate() }, DODGE, skills);
  assert.equal(result.exchanges[0].characterAction.damage, 2);
});

test("„Wielka odnowa” mends the weapon in the hand and leaves the breastplate worn as it was", () => {
  const club = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 16 };
  const { character } = wearing({ mainHand: club, torso: breastplate(30) });
  const mended = greatRenewed(character);
  assert.equal(mended.gearPieces.mainHand.wear, 10);
  assert.deepEqual(mended.gearPieces.torso, breastplate(30));
});

test("„Zaklnij ciepłem”, „Załataj” and „Napraw” do not take a breastplate", () => {
  // decision: D-1021 "Neither chance nor its maker changes its protection, and the mage does not enchant it."
  for (const kind of ["enchantWarmth", "patch", "repair"])
    assert.throws(
      () => checkProgram(rules({ kind, item: "breastplate" }), null),
      ProgramCheckError,
      kind,
    );
  const run = wearing({ torso: breastplate(30) });
  assert.equal(
    actionRefusal(run, { kind: "enchantWarmth", item: "fiberTunic" }),
    "nic do zaklęcia",
  );
});
