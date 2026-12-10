import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (action) => ({ condition: ALWAYS, action: { kind: action } });
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
// This real generator state draws 0.0074537..., below the 0.01 chance of Las — głębiej.
const HIT = 35;

/** The skills with one rank of „Mocniejsza iskra”: 10 practice give its 1 point. */
const STRONGER_ONCE = {
  sparkSpell: { practice: 10, ranks: { strongerSpark: 1 } },
};
/** The skills with the three ranks of „Mocniejsza iskra”. */
const STRONGER_FULL = {
  sparkSpell: { practice: 70, ranks: { strongerSpark: 3 } },
};
/** The skills with the bought branch „Zawierucha”: 30 practice give the 3 points it costs. */
const GALE = { gustSpell: { practice: 30, ranks: { galeOpening: 1 } } };
/** „Druga skóra” with the rank of „Zwinny odskok”, whose dodge takes 6 of the wolf's 7. */
const SECOND_SKIN_DODGING = {
  wrapSpell: { practice: 35, ranks: { secondSkin: 1 } },
  dodging: { practice: 15, ranks: { agileDodge: 1 } },
};

/**
 * A map run of Las at minute 0 whose character holds `skills`, `natureEnergy` and `wrap`, and the
 * program of `kinds`, one rule of each in order, every rule always holding.
 */
function fight({ kinds, skills = {}, natureEnergy = 100, wrap = null }) {
  const program = programFromRules(...kinds.map(rule));
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    undefined,
    skills,
  );
  return { run: { ...run, natureEnergy, wrap }, program };
}

const kinds = (result, side) =>
  result.exchanges.map((exchange) =>
    side === "creature"
      ? exchange.creatureAction.kind
      : (exchange.characterAction?.action.kind ?? null),
  );

test("„Iskra” deals 6 with no target, and 8 with a rank of „Mocniejsza iskra”", () => {
  // decision: D-144 "The mage uses the spells „Iskra”, „Podmuch” and „Zawierucha” in combat as well, each with no target."
  // decision: D-144 "„Iskra” deals 6 damage, 2 more for each bought rank of „Mocniejsza iskra”"
  const plain = fight({ kinds: ["spark"] });
  const stronger = fight({ kinds: ["spark"], skills: STRONGER_ONCE });

  const first = resolveCombat(plain.run, "wolf", plain.program).exchanges[0];
  const raised = resolveCombat(stronger.run, "wolf", stronger.program)
    .exchanges[0];

  assert.deepEqual(first.characterAction.action, { kind: "spark" });
  assert.equal(first.characterAction.damage, 6);
  assert.equal(first.characterAction.creatureHealth, 24 - 6);
  assert.equal(raised.characterAction.damage, 8);
  assert.equal(raised.characterAction.creatureHealth, 24 - 8);
});

test("a mage with 15 energy carries out one „Iskra” at 10 and passes its next rule of „Iskra” for the next", () => {
  // decision: D-141 "The turns take in M+5 the nature energy of the spells they carry out, each turn reading the nature energy as the turns before it in the same encounter left it"
  // decision: D-71 "In each game minute of combat the body, the return of nature energy and Otulina stand still, the streak grows, burning loses a minute and tiles renew, then in the last combat minute all combat turns resolve and take the nature energy of the combat spells they carry out"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  const { run, program } = fight({
    kinds: ["spark", "kick"],
    natureEnergy: 15,
  });

  const result = resolveCombat(run, "wolf", program);

  assert.deepEqual(kinds(result, "character").slice(0, 3), [
    "spark",
    "kick",
    "kick",
  ]);
  assert.equal(result.natureEnergy, 5);
  assert.equal(result.practice.sparkSpell, 1);
  assert.equal(run.natureEnergy, 15);
});

test("„Podmuch” ends the encounter in flight at the mage's action, unbeaten, paying 20 and practising once", () => {
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten, and the record of the encounter gives that end a result of its own, other than the leaving of the creature at the limit of turns."
  // decision: D-144 "„Iskra” deals 6 damage, 2 more for each bought rank of „Mocniejsza iskra”; „Podmuch” ends the encounter in flight (D-146)"
  // decision: D-150 "„Iskra” grows „Rzucanie czaru Iskra”, „Podmuch” grows „Rzucanie czaru Podmuch”"
  const { run, program } = fight({ kinds: ["gust"] });

  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.outcome, "characterFled");
  assert.equal(result.exchanges.length, 1);
  assert.equal(result.exchanges[0].creatureAction.kind, "strike");
  assert.deepEqual(result.exchanges[0].characterAction.action, {
    kind: "gust",
  });
  assert.equal(result.creatureHealth, 24);
  assert.equal(result.characterHealth, 93);
  assert.equal(result.natureEnergy, 80);
  assert.deepEqual(result.practice, { gustSpell: 1 });
});

test("after a flight in minute E the next attack may come in E+91 and not in E+90; the flight beats no attack", () => {
  // decision: D-142 "After an encounter that „Podmuch” ended in flight the next attack may come once more than half the map's cooldown has passed since the end of that encounter, in place of the full cooldown."
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten"
  // decision: D-141 "The turns take in M+5 the nature energy of the spells they carry out"
  const map = MAPS.forestDeep;
  const program = programFromRules(rule("gust"));
  const started = newMapRun(map, 1, program, {
    mapId: "forestDeep",
    characterId: 1,
  }).run;
  const activeCombat = {
    creatureId: "wolf",
    attackMinute: 181,
    resolveMinute: 186,
  };
  let run = {
    ...started,
    minute: 181,
    body: HEALTHY,
    current: null,
    activeCombat,
    lastCombat: { ...activeCombat, result: null },
  };
  for (let minute = 182; minute <= 186; minute += 1)
    run = stepMinute(run, map, program).run;
  assert.equal(run.lastCombat.result.outcome, "characterFled", "precondition");
  assert.equal(run.attackCooldownStart, 186);
  assert.equal(run.defeatedAttacks, 0);
  assert.equal(run.natureEnergy, 80);
  assert.equal(run.body.health, 93);

  const waiting = {
    ...run,
    minute: 186 + 89,
    body: HEALTHY,
    attackRandom: HIT,
    current: {
      activity: { kind: "wait" },
      startMinute: 186 + 89,
      endMinute: 400,
      stepTo: null,
    },
  };
  const halfMinute = stepMinute(waiting, map, program).run;
  assert.equal(halfMinute.minute, 186 + 90);
  assert.equal(halfMinute.activeCombat, null);
  assert.equal(halfMinute.attackRandom, HIT);
  const pastHalf = stepMinute(halfMinute, map, program).run;
  assert.equal(pastHalf.activeCombat?.attackMinute, 186 + 91);
});

test("„Zawierucha” takes the wolf's next two actions, each a turn of the record, and the encounter goes on", () => {
  // decision: D-140 "After „Zawierucha” the creature loses its next two turns and the encounter goes on."
  // decision: D-144 "„Iskra” deals 6 damage, 2 more for each bought rank of „Mocniejsza iskra”; „Podmuch” ends the encounter in flight (D-146); „Zawierucha”, which the bought branch „Zawierucha” of „Rzucanie czaru Podmuch” opens, takes the creature's next two turns (D-140)"
  // decision: D-150 "„Iskra” grows „Rzucanie czaru Iskra”, „Podmuch” grows „Rzucanie czaru Podmuch”, and „Zawierucha”, which a branch of that tree opens, grows „Rzucanie czaru Podmuch” as well"
  const { run, program } = fight({
    kinds: ["gale", "kick"],
    skills: GALE,
    natureEnergy: 30,
  });

  const result = resolveCombat(run, "wolf", program);

  assert.deepEqual(kinds(result, "creature").slice(0, 4), [
    "strike",
    "lost",
    "lost",
    "strike",
  ]);
  assert.deepEqual(kinds(result, "character").slice(0, 4), [
    "gale",
    "kick",
    "kick",
    "kick",
  ]);
  assert.equal(result.exchanges[3].creatureAction.characterHealth, 86);
  assert.equal(result.natureEnergy, 0);
  assert.equal(result.practice.gustSpell, 1);
});

test("a second „Zawierucha” sets the lost turns back to two, and each lost turn counts in the 40 turns", () => {
  // decision: D-140 "After „Zawierucha” the creature loses its next two turns and the encounter goes on."
  // decision: D-146 "The current data limits an encounter to 40 combat turns, each an exchange with at most one action of each side; if both survive that limit the creature leaves and the attack remains unbeaten"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  const { run, program } = fight({
    kinds: ["gale", "dodge"],
    skills: GALE,
    natureEnergy: 100,
  });

  const result = resolveCombat(run, "wolf", program);

  // Three casts at 100, 70 and 40, each in a turn whose wolf's action has come: lost turns 2 to 5.
  assert.deepEqual(kinds(result, "character").slice(0, 4), [
    "gale",
    "gale",
    "gale",
    "dodge",
  ]);
  assert.deepEqual(kinds(result, "creature").slice(0, 6), [
    "strike",
    "lost",
    "lost",
    "lost",
    "lost",
    "strike",
  ]);
  assert.equal(result.exchanges.length, 40);
  assert.equal(result.outcome, "creatureDeparted");
  assert.equal(
    kinds(result, "creature").filter((kind) => kind === "lost").length,
    4,
  );
  // The first bite takes 7, and the 35 bites of turns 6 to 40 take 7 − 5 each after a dodge.
  assert.equal(result.characterHealth, 100 - 7 - 35 * 2);
  assert.equal(result.natureEnergy, 10);
  assert.equal(result.practice.gustSpell, 3);
});

test("with „Druga skóra” the third bite breaks Otulina, a bite the dodge and the shield brought to 0 counted, and Otulina takes no damage off", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows"
  // decision: D-141 "The turns take in M+5 the nature energy of the spells they carry out, each turn reading the nature energy as the turns before it in the same encounter left it, and the creature's blows count against Otulina with „Druga skóra” there."
  // decision: D-71 "In each game minute of combat the body, the return of nature energy and Otulina stand still, the streak grows, burning loses a minute and tiles renew, then in the last combat minute all combat turns resolve and take the nature energy of the combat spells they carry out, the creature's blows counting against Otulina with „Druga skóra”"
  const { run, program } = fight({
    kinds: ["dodge"],
    skills: SECOND_SKIN_DODGING,
    wrap: { kind: "lasting", blowsLeft: 3 },
  });
  // A shield of 2 in the second hand takes 2 of the first bite and the 1 the dodge of 6 leaves.
  run.character.gear.secondHand = "hideShield";
  run.character.gearPieces.secondHand = {
    kind: "hideShield",
    numbers: { reduction: 2, blows: 20 },
    wear: 0,
  };

  const result = resolveCombat(run, "wolf", program);

  assert.deepEqual(
    result.exchanges.slice(0, 3).map((exchange) => exchange.creatureAction),
    [
      { kind: "strike", damage: 5, characterHealth: 95 },
      { kind: "strike", damage: 0, characterHealth: 95 },
      { kind: "strike", damage: 0, characterHealth: 95 },
    ],
  );
  assert.equal(result.wrap, null);
  assert.deepEqual(run.wrap, { kind: "lasting", blowsLeft: 3 });
});

// Catches „Druga skóra” breaking at the fourth bite in place of the third: an encounter that ends right
// after the third bite leaves an Otulina of no blow in place of none.
test("with „Druga skóra” an encounter that ends right after the third bite leaves no Otulina", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows"
  // decision: D-141 "The turns take in M+5 the nature energy of the spells they carry out, each turn reading the nature energy as the turns before it in the same encounter left it, and the creature's blows count against Otulina with „Druga skóra” there."
  // „Iskra” of one rank of „Mocniejsza iskra” deals 8, so the wolf's 24 health falls in the third turn,
  // after its third bite.
  const { run, program } = fight({
    kinds: ["spark"],
    skills: {
      wrapSpell: { practice: 35, ranks: { secondSkin: 1 } },
      ...STRONGER_ONCE,
    },
    wrap: { kind: "lasting", blowsLeft: 3 },
  });

  const result = resolveCombat(run, "wolf", program);

  assert.deepEqual(kinds(result, "creature"), ["strike", "strike", "strike"]);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.wrap, null);
});

test("with „Druga skóra” two bites leave Otulina one blow, and Otulina of minutes keeps its minutes", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows"
  // decision: D-141 "The turns take in M+5 the nature energy of the spells they carry out, each turn reading the nature energy as the turns before it in the same encounter left it, and the creature's blows count against Otulina with „Druga skóra” there."
  const lasting = fight({
    kinds: ["spark"],
    skills: STRONGER_FULL,
    wrap: { kind: "lasting", blowsLeft: 3 },
  });
  const timed = fight({
    kinds: ["spark"],
    skills: STRONGER_FULL,
    wrap: { kind: "timed", minutesLeft: 40 },
  });

  const twoBites = resolveCombat(lasting.run, "wolf", lasting.program);
  const minutes = resolveCombat(timed.run, "wolf", timed.program);

  assert.deepEqual(kinds(twoBites, "creature"), ["strike", "strike"]);
  assert.equal(twoBites.outcome, "creatureDefeated");
  assert.deepEqual(twoBites.wrap, { kind: "lasting", blowsLeft: 1 });
  assert.deepEqual(minutes.wrap, { kind: "timed", minutesLeft: 40 });
});
