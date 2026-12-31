import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (action) => ({ condition: ALWAYS, action: { kind: action } });
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
// This real generator state draws 0.0074537..., below the 0.028 chance of Las — głębiej.
const HIT = 35;

/** The skills with one rank of „Mocniejsza iskra”: 10 practice give its 1 point. */
const STRONGER_ONCE = {
  sparkSpell: { practice: 10, ranks: { strongerSpark: 1 } },
};
/** The skills with the bought branch „Zawierucha”: 30 practice give the 3 points it costs. */
const GALE = { gustSpell: { practice: 30, ranks: { galeOpening: 1 } } };
/** The skills with the branch „Druga skóra” of „Otul”. */
const SECOND_SKIN = {
  wrapSpell: { practice: 35, ranks: { secondSkin: 1 } },
};

/**
 * A map run of Las at minute 0 whose character holds `skills`, `natureEnergy` and `wrap`, and the
 * program of `kinds`, one rule of each in order, every rule always holding.
 */
function fight({
  kinds,
  skills = {},
  natureEnergy = 100,
  wrap = null,
  health = 100,
}) {
  const program = programFromRules(...kinds.map(rule));
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills },
  );
  const body = { ...run.body, health };
  return { run: { ...run, natureEnergy, wrap, body }, program };
}

/** A shield of `reduction` in the second hand of the character of `run`. */
function shielded(run, reduction) {
  run.character.gear.secondHand = "hideShield";
  run.character.gearPieces.secondHand = {
    kind: "hideShield",
    numbers: { reduction, blows: 90 },
    wear: 0,
  };
}

const kinds = (result, side) =>
  result.exchanges.map((exchange) =>
    side === "creature"
      ? (exchange.creatureAction?.kind ?? null)
      : (exchange.characterAction?.action.kind ?? null),
  );

test("„Iskra” deals 12 with no target, and 14 with a rank of „Mocniejsza iskra”", () => {
  // decision: D-144 "The mage uses the spells „Iskra”, „Podmuch” and „Zawierucha” in combat as well, each with no target."
  // decision: D-144 "„Iskra” deals 12 damage, 2 more for each bought rank of „Mocniejsza iskra”"
  const plain = fight({ kinds: ["spark"] });
  const stronger = fight({ kinds: ["spark"], skills: STRONGER_ONCE });

  const first = resolveCombat(plain.run, "wolf", plain.program).exchanges[0];
  const raised = resolveCombat(stronger.run, "wolf", stronger.program)
    .exchanges[0];

  assert.deepEqual(first.characterAction.action, { kind: "spark" });
  assert.equal(first.characterAction.damage, 12);
  assert.equal(first.characterAction.creatureHealth, 24 - 12);
  assert.equal(raised.characterAction.damage, 14);
  assert.equal(raised.characterAction.creatureHealth, 24 - 14);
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
  // decision: D-144 "„Iskra” deals 12 damage, 2 more for each bought rank of „Mocniejsza iskra”; „Podmuch” ends the encounter in flight (D-146)"
  // decision: D-150 "„Iskra” grows „Rzucanie czaru Iskra”, „Podmuch” grows „Rzucanie czaru Podmuch”"
  const { run, program } = fight({ kinds: ["gust"] });

  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.outcome, "characterFled");
  assert.equal(result.exchanges.length, 1);
  assert.equal(result.exchanges[0].creatureAction, null);
  assert.deepEqual(result.exchanges[0].characterAction.action, {
    kind: "gust",
  });
  assert.equal(result.creatureHealth, 24);
  assert.equal(result.characterHealth, 100);
  assert.equal(result.natureEnergy, 80);
  assert.deepEqual(result.practice, { gustSpell: 1 });
});

test("after a flight in minute E the next attack may come in E+46 and not in E+45; the flight beats no attack", () => {
  // decision: D-142 "After an encounter that „Podmuch” ended in flight the next attack may come once more than half the map's cooldown has passed since the end of that encounter, in place of the full cooldown."
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten"
  // decision: D-141 "The turns take in M+5 the nature energy of the spells they carry out"
  const map = MAPS.forestPack;
  const program = programFromRules(rule("gust"));
  const started = newMapRun(map, 1, program, {
    mapId: "forestPack",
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
  assert.equal(run.body.health, 100);

  const waiting = {
    ...run,
    minute: 186 + 44,
    body: HEALTHY,
    attackRandom: HIT,
    current: {
      activity: { kind: "wait" },
      startMinute: 186 + 44,
      endMinute: 400,
      stepTo: null,
    },
  };
  const halfMinute = stepMinute(waiting, map, program).run;
  assert.equal(halfMinute.minute, 186 + 45);
  assert.equal(halfMinute.activeCombat, null);
  assert.equal(halfMinute.attackRandom, HIT);
  const pastHalf = stepMinute(halfMinute, map, program).run;
  assert.equal(pastHalf.activeCombat?.attackMinute, 186 + 46);
});

test("each round „Zawierucha” takes counts in the 40 rounds, and each cast grows the tree of „Podmuch”", () => {
  // decision: D-146 "The current data limits an encounter to 40 rounds, in each of which the character has an action and a defence; if both survive that limit the creature leaves and the attack remains unbeaten"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  // A shield of 10 takes every blow of the wolf whole, so the character outlasts the 40 rounds. The
  // casts at 100, 70 and 40 nature energy, in rounds 1, 4 and 7, take rounds 2, 3, 5, 6, 8 and 9.
  const { run, program } = fight({ kinds: ["gale"], skills: GALE });
  shielded(run, 10);

  const result = resolveCombat(run, "wolf", program);

  assert.deepEqual(kinds(result, "creature").slice(0, 10), [
    "strike",
    "lost",
    "lost",
    "strike",
    "lost",
    "lost",
    "strike",
    "lost",
    "lost",
    "strike",
  ]);
  assert.equal(result.exchanges.length, 40);
  assert.equal(result.outcome, "creatureDeparted");
  assert.equal(result.natureEnergy, 10);
  assert.equal(result.practice.gustSpell, 3);
});

test("with „Druga skóra” a bite the shield brought to 0 counts against Otulina, which takes no damage off", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows"
  // decision: D-141 "The turns take in M+5 the nature energy of the spells they carry out, each turn reading the nature energy as the turns before it in the same encounter left it, and the creature's blows count against Otulina with „Druga skóra” there."
  // decision: D-71 "In each game minute of combat the body, the return of nature energy and Otulina stand still, the streak grows, burning loses a minute and tiles renew, then in the last combat minute all combat turns resolve and take the nature energy of the combat spells they carry out, the creature's blows counting against Otulina with „Druga skóra”"
  const { run, program } = fight({
    kinds: [],
    skills: SECOND_SKIN,
    wrap: { kind: "lasting", blowsLeft: 3 },
  });
  // A shield of 4 takes the whole of a bite of 4 and leaves 6 of a leap of 10.
  shielded(run, 4);

  const result = resolveCombat(run, "wolf", program);

  assert.deepEqual(
    result.exchanges
      .slice(0, 3)
      .map(({ creatureAction }) => [
        creatureAction.damage,
        creatureAction.characterHealth,
      ]),
    [
      [0, 100],
      [6, 94],
      [0, 94],
    ],
  );
  assert.equal(result.wrap, null);
  assert.deepEqual(run.wrap, { kind: "lasting", blowsLeft: 3 });
});

// Catches „Druga skóra” breaking at the fourth blow in place of the third: an encounter that ends right
// after the third blow leaves an Otulina of no blow in place of none.
test("with „Druga skóra” an encounter that ends right after the third bite leaves no Otulina", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows"
  // decision: D-141 "The turns take in M+5 the nature energy of the spells they carry out, each turn reading the nature energy as the turns before it in the same encounter left it, and the creature's blows count against Otulina with „Druga skóra” there."
  // The wolf's 4, 10 and 4 take the character at 18 health in the third turn.
  const { run, program } = fight({
    kinds: [],
    skills: SECOND_SKIN,
    wrap: { kind: "lasting", blowsLeft: 3 },
    health: 18,
  });

  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.exchanges.length, 3);
  assert.equal(result.outcome, "characterDied");
  assert.equal(result.wrap, null);
});

test("with „Druga skóra” two bites leave Otulina one blow, and Otulina of minutes keeps its minutes", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows"
  // decision: D-141 "The turns take in M+5 the nature energy of the spells they carry out, each turn reading the nature energy as the turns before it in the same encounter left it, and the creature's blows count against Otulina with „Druga skóra” there."
  // The wolf's 4 and 10 take the character at 14 health in the second turn.
  const twoBites = (wrap) => {
    const { run, program } = fight({
      kinds: [],
      skills: SECOND_SKIN,
      wrap,
      health: 14,
    });
    return resolveCombat(run, "wolf", program);
  };

  const lasting = twoBites({ kind: "lasting", blowsLeft: 3 });

  assert.equal(lasting.exchanges.length, 2);
  assert.deepEqual(lasting.wrap, { kind: "lasting", blowsLeft: 1 });
  assert.deepEqual(twoBites({ kind: "timed", minutesLeft: 40 }).wrap, {
    kind: "timed",
    minutesLeft: 40,
  });
});
