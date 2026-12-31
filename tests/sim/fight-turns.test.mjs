// A round of a fight: the creature announces a blow and whether it can defend, the character acts and
// the creature reacts, the creature strikes and the character defends, and both get strength back
// (D-140, D-1260 to D-1263). Every expected number is written out by hand: the fox has 24 health, no
// defence and bites for 3 and 8; the wolf has 24, bites for 4, leaps for 10 and dodges for 30 of its 30
// stamina; the bear has 66, strikes for 7, 7 and 24 and strikes back for 15 with 100 of its 100
// stamina, of which 50 come back a round. A character of stamina has 100 and gets 20 back a round:
// „Uderz” and „Rzuć” take 40 and „Odskocz” 10; of a mage's nature energy they take 4 and 5. A stick
// deals 6 and a kick 3; „Iskra” deals 12 for 10 nature energy, „Żar” burns 3 for 4 turns for 15, „Szron”
// costs 25 and „Zawierucha” 30.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  attackContext,
  resolveCombat,
  resolveTurns,
} from "../../dist/browser/sim/combat.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { advanceMinutes } from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  expandedProgram,
  innerRuleId,
} from "../../dist/browser/sim/program-functions.js";
import { judgeProgram } from "../../dist/browser/sim/program.js";
import { dodgeDraw } from "../../dist/browser/sim/random.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { attackedRun } from "./attack-fixture.mjs";
import {
  functionOf,
  number,
  numberVariable,
  rule as numbered,
  thing,
  thingVariable,
  withVariables,
} from "./function-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const ALWAYS = { kind: "always" };
const prepares = (move) => ({ kind: "opponentPrepares", move });
const rule = (action, condition = ALWAYS) => ({ condition, action });
const does = (kind) => ({ kind });
const strike = (item) => ({ kind: "strike", item });
const CLUB = strike("club");
/** A condition that never holds in a fight here. */
const NEVER = { kind: "healthBelow", value: 1 };
const THROW = { kind: "throwWeapon", item: "club" };
/** The game minute of every attack here. */
const MINUTE = 200;

/** A piece of `item` with `numbers` in place of its own, enchanted where a power is named. */
function piece(item, numbers, power, value) {
  const made = pieceOfKind(item);
  return {
    ...made,
    numbers: { ...made.numbers, ...numbers },
    ...(power && { enchantment: { kind: power, value } }),
  };
}
const club = (damage, power, value) =>
  piece("club", { damage, blows: 90 }, power, value);
const shield = (reduction) => piece("hideShield", { reduction, blows: 90 });
const breastplate = (reduction) =>
  piece("breastplate", { reduction, blows: 90 });

/** The first seed at which the dodges of each side named come out, round by round, as listed. */
function seedWhere(dodges) {
  const chances = { character: 0.7, creature: 0.3 };
  for (let seed = 1; seed < 100_000; seed += 1)
    if (
      Object.entries(dodges).every(([side, rounds]) =>
        rounds.every(
          (succeeds, index) =>
            dodgeDraw(seed, MINUTE, index + 1, side) < chances[side] ===
            succeeds,
        ),
      )
    )
      return seed;
  throw new Error("no seed gives these dodges");
}

/**
 * A fight by `rules`, the character wearing `pieces` by their slots, with sticks in its backpack; a
 * mage where `mage`, otherwise a character of stamina. The rules may use `functions`.
 */
function fight(
  rules,
  {
    creature = "fox",
    pieces = {},
    skills = {},
    health = 100,
    mage = false,
    natureEnergy = 100,
    wrap = null,
    seed = 1,
    resolve = resolveCombat,
    functions = [],
  } = {},
) {
  const program = expandedProgram(programFromRules(...rules), functions);
  const { run } = newMapRun(
    MAPS.forest,
    seed,
    program,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy: mage },
  );
  const gear = { ...run.character.gear };
  for (const [slot, { kind }] of Object.entries(pieces)) gear[slot] = kind;
  const character = {
    ...run.character,
    gear,
    gearPieces: { ...run.character.gearPieces, ...pieces },
    backpack: { ...run.character.backpack, stick: 5 },
  };
  const body = { ...run.body, health };
  const activeCombat = {
    creatureId: creature,
    attackMinute: MINUTE,
    resolveMinute: MINUTE + 5,
  };
  return resolve(
    { ...run, character, body, natureEnergy, wrap, activeCombat },
    creature,
    program,
  );
}

const first = (result, rounds, read) =>
  result.exchanges.slice(0, rounds).map(read);
const announced = (result, rounds) =>
  first(result, rounds, (round) => round.announced);
/** What the creature did in its turn: the damage of a blow, „missed”, or the kind of any other part. */
const moves = (result, rounds) =>
  first(result, rounds, ({ creatureAction }) => {
    if (creatureAction?.kind !== "strike") return creatureAction?.kind ?? null;
    return creatureAction.missed ? "missed" : creatureAction.damage;
  });
const actions = (result, rounds) =>
  first(result, rounds, (round) => round.characterAction?.action.kind ?? null);
const dealt = (result, rounds) =>
  first(result, rounds, (round) => round.characterAction?.damage ?? null);
const reactions = (result, rounds) =>
  first(result, rounds, (round) => round.characterAction?.reaction);
const defences = (result, rounds) =>
  first(result, rounds, (round) => round.creatureAction?.defence);
const burns = (result, rounds) =>
  first(result, rounds, (round) => round.creatureEffects?.burn);
/** The strength of one side after the character's turn, after the creature's and after the return. */
const strengths = (result, rounds, side) =>
  first(result, rounds, ({ strengths: of }) => [
    of?.afterCharacter[side],
    of?.afterCreature[side],
    of?.afterReturn[side],
  ]);

test("each creature repeats its own sequence of blows from its first one", () => {
  // decision: D-1240 "A creature repeats one fixed sequence of moves kept in the game's data, from its first move in every fight, with no draw and no condition."
  const idle = (creature) => fight([], { creature });
  assert.deepEqual(announced(idle("wolf"), 5), [0, 1, 0, 1, 0]);
  assert.deepEqual(moves(idle("wolf"), 5), [4, 10, 4, 10, 4]);
  assert.deepEqual(moves(idle("bear"), 5), [7, 7, 24, 7, 7]);
  assert.deepEqual(moves(idle("fox"), 4), [3, 8, 3, 8]);
});

test("the character's turn comes first, and a creature its action beats strikes no blow", () => {
  // decision: D-140 "A creature that the character's action beats carries out no move."
  const result = fight([rule(CLUB)], { pieces: { mainHand: club(12) } });
  assert.deepEqual(moves(result, 3), [3, null]);
  assert.equal(result.exchanges.at(-1).announced, 1);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.characterHealth, 97);
});

test("„Podmuch” ends the fight before the announced blow", () => {
  const result = fight([rule(does("gust"))], { mage: true });
  assert.deepEqual(moves(result, 2), [null]);
  assert.equal(result.outcome, "characterFled");
  assert.equal(result.characterHealth, 100);
});

test("a strike takes 40 stamina, 20 come back after both turns, and one out of reach is passed over", () => {
  // decision: D-1260 "The resources come back at the end of a round, after both turns, also in a round in which the creature loses its turn."
  // decision: D-1260 "An action whose cost the resource does not reach is passed over, as any action not feasible then (D-177)."
  const result = fight([rule(CLUB)], { pieces: { mainHand: club(1) } });
  assert.deepEqual(strengths(result, 6, "character"), [
    [60, 60, 80],
    [40, 40, 60],
    [20, 20, 40],
    [0, 0, 20],
    [20, 20, 40],
    [0, 0, 20],
  ]);
  assert.equal(actions(result, 5)[4], null);
  assert.deepEqual(strengths(result, 1, "creature"), [[null, null, null]]);
});

test("a character that rests keeps its stamina at the maximum", () => {
  const result = fight([rule(does("kick"))]);
  assert.deepEqual(strengths(result, 1, "character"), [[100, 100, 100]]);
});

test("a mage pays a strike and a dodge with nature energy, which does not come back", () => {
  // decision: D-141 "The turns take the nature energy of the other actions of a fight that cost it in the same way (D-175)."
  const result = fight([rule(does("dodge")), rule(CLUB)], {
    mage: true,
    natureEnergy: 50,
    pieces: { mainHand: club(12) },
  });
  assert.deepEqual(strengths(result, 2, "character"), [
    [46, 41, 41],
    [37, 37, 37],
  ]);
  assert.equal(result.natureEnergy, 37);
});

test("an action out of reach names the strength it lacks", () => {
  // decision: D-177 "An action of a fight that the character's resource does not reach is passed over in the same way, its rule naming „brak wytrzymałości: {ma} z {trzeba}” where the resource is stamina (D-1260)."
  const program = programFromRules(rule(strike("stick")));
  const judged = (mage, natureEnergy, stamina) => {
    const { run } = newMapRun(
      MAPS.forest,
      1,
      program,
      { mapId: "forest", characterId: 1 },
      { hasNatureEnergy: mage },
    );
    const { character } = run;
    const backpack = { ...character.backpack, stick: 1 };
    return judgeProgram(
      { ...run, natureEnergy, character: { ...character, backpack } },
      program,
      { combat: { health: 100, opponentHealth: 24, stamina } },
    ).rules[1];
  };
  assert.deepEqual(judged(false, 100, 39), {
    bar: "blocked",
    reason: "brak wytrzymałości: 39 z 40",
  });
  assert.equal(judged(false, 100, 40).bar, "go");
  assert.deepEqual(judged(true, 3, undefined), {
    bar: "blocked",
    reason: "brak energii natury: 3 z 4",
  });
  assert.equal(judged(true, 4, undefined).bar, "go");
});

test("„Odskocz” answers in the creature's turn, misses any blow whole or fails, and costs both times", () => {
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon"
  // decision: D-193 "Eating has its effect when the food is eaten, even at full satiety; a dodge has its effect when any blow of a creature missed by it, counted in the turn of that blow."
  const dodged = (character) =>
    fight([rule(CLUB), rule(does("dodge"))], {
      pieces: { mainHand: club(8) },
      seed: seedWhere({ character }),
    });
  const result = dodged([true, false]);
  assert.deepEqual(actions(result, 3), ["strike", "strike", "strike"]);
  assert.deepEqual(moves(result, 3), ["missed", 8, null]);
  const defence = { kind: "dodge", ruleId: 2, damage: 0 };
  assert.deepEqual(defences(result, 2), [
    { ...defence, avoided: true, creatureHealth: 16 },
    { ...defence, avoided: false, creatureHealth: 8 },
  ]);
  assert.deepEqual(strengths(result, 2, "character"), [
    [60, 50, 70],
    [30, 20, 40],
  ]);
  assert.equal(result.characterHealth, 92);
  assert.equal(result.practice.dodging, 1);
  assert.deepEqual(result.ruleStarts, { 1: 3, 2: 2 });
  assert.deepEqual(moves(dodged([false, true]), 3), [3, "missed", null]);
});

test("the dodges succeed as often as their chances say", () => {
  // decision: D-1261 "A dodge of the character and a dodge of a creature succeed with a chance in percent that the game's data give, and nothing else of a fight is drawn."
  let character = 0;
  let creature = 0;
  for (let seed = 1; seed <= 2000; seed += 1) {
    const result = fight([rule(does("dodge")), rule(does("kick"))], {
      creature: "wolf",
      health: 1,
      seed,
    });
    if (defences(result, 1)[0].avoided) character += 1;
    if (reactions(result, 1)[0].avoided) creature += 1;
  }
  assert.ok(character > 1300 && character < 1500, `character: ${character}`);
  assert.ok(creature > 500 && creature < 700, `creature: ${creature}`);
});

test("the same attack gives the same draws in the same rounds after a change of the program", () => {
  // decision: D-1261 "Whether a dodge succeeds depends on the seed of the map run, the minute of the attack, the round and the side that dodges, and not on the program or on the draws before it."
  // decision: D-141 "An edit of the program during the encounter leaves the draws of its dodges (D-1261) as they were."
  const draws = { character: new Set(), creature: new Set() };
  for (let seed = 1; seed <= 20; seed += 1) {
    const more = { creature: "wolf", seed, pieces: { mainHand: club(1) } };
    const kicking = fight([rule(does("kick")), rule(does("dodge"))], more);
    // 86 health after the bite and the leap: its first two rounds draw nothing for either side.
    const wounded = { kind: "healthBelow", value: 87 };
    const later = fight(
      [rule(does("dodge"), wounded), rule(CLUB, wounded)],
      more,
    );
    for (const round of [2, 3]) {
      const read = (result) => {
        const { characterAction, creatureAction } = result.exchanges[round];
        return [
          characterAction.reaction.avoided,
          creatureAction.defence.avoided,
        ];
      };
      assert.deepEqual(read(later), read(kicking), `seed ${seed}, ${round}`);
      draws.creature.add(read(kicking)[0]);
      draws.character.add(read(kicking)[1]);
    }
    assert.deepEqual(actions(later, 2), [null, null], "precondition");
  }
  assert.equal(draws.character.size, 2, "precondition: both results drawn");
  assert.equal(draws.creature.size, 2, "precondition: both results drawn");
});

test("a creature that loses its turn is not dodged, and nothing is paid", () => {
  // decision: D-144 "In a round in which the creature strikes no blow the character does not dodge and pays nothing."
  const result = fight([rule(does("dodge")), rule(does("frost"))], {
    mage: true,
  });
  assert.deepEqual(actions(result, 2), ["frost", null]);
  assert.deepEqual(result.exchanges[1].creatureAction, { kind: "lost" });
  assert.deepEqual(strengths(result, 2, "character"), [
    [75, 70, 70],
    [70, 70, 70],
  ]);
});

test("a dodge without the strength for it is no failed dodge, and no rule with it leaves no trace", () => {
  const defended = (...more) =>
    defences(
      fight([rule(CLUB), ...more], { pieces: { mainHand: club(1) } }),
      4,
    );
  // The stamina before the creature strikes: 60, 30, 0, and 20 where no strike could be paid.
  assert.deepEqual(
    defended(rule(does("dodge"))).map((defence) => defence.kind),
    ["dodge", "dodge", "noStrength", "dodge"],
  );
  assert.deepEqual(defended(), [null, null, null, null]);
  assert.deepEqual(defended(rule(does("dodge"), NEVER)), defended());
});

test("the defence reads the state the character's turn left", () => {
  // decision: D-1263 "A program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, and in the creature's turn the first feasible rule with „Odskocz”, its condition read on the state after the character's turn."
  const result = fight([
    rule(does("dodge"), { kind: "opponentHealthBelow", value: 22 }),
    rule(does("kick")),
  ]);
  assert.deepEqual(actions(result, 1), ["kick"]);
  assert.equal(defences(result, 1)[0].kind, "dodge");
});

test("a wolf that dodges a strike or a kick takes nothing of it, and the strike is paid", () => {
  // decision: D-1262 "A blow that a creature dodged wounds nothing, gives no practice, wears no weapon and starts no power of an enchanted weapon, and it takes its cost from the character's resource all the same."
  const seed = seedWhere({ creature: [true, false] });
  const more = { creature: "wolf", seed, health: 14 };
  const pieces = { mainHand: club(5, "ember", 5) };
  // The character dies by the leap of the second round.
  const struck = fight([rule(CLUB)], { ...more, pieces });
  const kicked = fight([rule(does("kick"))], more);
  for (const [result, damage] of [
    [struck, 5],
    [kicked, 3],
  ]) {
    assert.deepEqual(dealt(result, 2), [0, damage]);
    assert.deepEqual(reactions(result, 2), [
      { kind: "dodge", avoided: true },
      { kind: "dodge", avoided: false },
    ]);
    assert.deepEqual(
      first(result, 2, (round) => round.characterAction.missed),
      [true, false],
    );
    assert.deepEqual(strengths(result, 1, "creature"), [[0, 0, 30]]);
    assert.equal(result.exchanges[0].characterAction.creatureHealth, 24);
  }
  assert.equal(struck.gearPieces.mainHand.wear, 1);
  assert.deepEqual(struck.practice, { oneHandedCombat: 1 });
  assert.deepEqual(kicked.practice, { kicking: 1 });
  assert.equal("power" in struck.exchanges[0].characterAction, false);
  assert.equal(struck.exchanges[1].characterAction.power, "ember");
  assert.equal(strengths(struck, 1, "character")[0][0], 60);
});

test("a spell and a throw hit a wolf that would dodge, and take none of its stamina", () => {
  // decision: D-1262 "A creature whose data give it a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost of the defence, and it pays that cost for a failed dodge too, while spells and „Rzuć” always hit."
  // decision: D-774 "A throw always hits: the creature does not defend against it (D-1262)."
  const seed = seedWhere({ creature: [true] });
  const more = { creature: "wolf", seed, pieces: { mainHand: club(10) } };
  const sparked = fight([rule(does("spark"))], { ...more, mage: true });
  const thrown = fight([rule(THROW)], more);
  assert.deepEqual(dealt(sparked, 1), [12]);
  assert.deepEqual(dealt(thrown, 1), [20]);
  for (const result of [sparked, thrown]) {
    assert.deepEqual(reactions(result, 1), [null]);
    assert.deepEqual(strengths(result, 1, "creature"), [[30, 30, 30]]);
  }
  assert.equal(thrown.gear.mainHand, null);
  assert.equal(thrown.backpack.club, 0);
});

test("a bear strikes back at a strike at once, at most every other round", () => {
  // decision: D-1262 "A creature whose data give it a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost of the defence, and it pays that cost for a failed dodge too, while spells and „Rzuć” always hit."
  // decision: D-140 "In each turn the other side reacts at once, and the reaction takes no turn of its own."
  // decision: D-1240 "Its blows cost the creature no stamina, so an announced blow takes nothing to carry out."
  const result = fight([rule(CLUB)], {
    creature: "bear",
    pieces: { mainHand: club(5) },
  });
  assert.deepEqual(reactions(result, 3), [
    { kind: "counterattack", damage: 15, characterHealth: 85 },
    null,
    { kind: "counterattack", damage: 15, characterHealth: 56 },
  ]);
  assert.deepEqual(dealt(result, 3), [5, 5, 5]);
  assert.deepEqual(moves(result, 3), [7, 7, 24]);
  assert.deepEqual(
    first(result, 3, (round) => round.defends),
    [true, false, true],
  );
  assert.deepEqual(strengths(result, 2, "creature"), [
    [0, 0, 50],
    [50, 50, 100],
  ]);
});

test("a kick takes the stamina of a defence from a bear that can defend, and brings no blow back", () => {
  // decision: D-1262 "„Kopnij” provokes the defence and so takes the stamina of one defence, no counterattack answers it, and from a creature that cannot afford a defence it takes nothing."
  const result = fight([rule(does("kick"))], { creature: "bear" });
  assert.deepEqual(reactions(result, 3), [
    { kind: "drained" },
    null,
    { kind: "drained" },
  ]);
  assert.deepEqual(strengths(result, 2, "creature"), [
    [0, 0, 50],
    [50, 50, 100],
  ]);
  assert.deepEqual(moves(result, 2), [7, 7]);
  assert.equal(result.exchanges[1].creatureAction.characterHealth, 86);
});

// Catches a counterattack that answers an action named in the rules of a fight and not in the data.
test("a bear strikes back at the actions its data name, and at no other", () => {
  const { strikesBackAt } = CREATURES.bear.defence;
  const held = strikesBackAt.splice(0, strikesBackAt.length, "kick");
  try {
    const kicked = fight([rule(does("kick"))], { creature: "bear" });
    assert.deepEqual(reactions(kicked, 1), [
      { kind: "counterattack", damage: 15, characterHealth: 85 },
    ]);
    const struck = fight([rule(CLUB)], {
      creature: "bear",
      pieces: { mainHand: club(5) },
    });
    assert.deepEqual(reactions(struck, 1), [{ kind: "drained" }]);
  } finally {
    strikesBackAt.splice(0, strikesBackAt.length, ...held);
  }
});

test("a counterattack is a blow for the shield, the breastplate, „płomyk” and Otulina", () => {
  // decision: D-1262 "A counterattack is a blow of the creature for the shield, the breastplate, a waiting „płomyk” and the Otulina of „Druga skóra”, the character does not dodge it, and a creature that the character's blow beats does not give it."
  // decision: D-1021 "The counterattack of a creature (D-1262) is among the blows that the one sum of the shield and the breastplate lowers."
  // The counterattack takes 15 - 4 - 4 = 7 and the paw 7 - 4 = 3, by which the character dies.
  const result = fight([rule(CLUB)], {
    creature: "bear",
    health: 10,
    pieces: {
      mainHand: club(2, "flame", 4),
      secondHand: shield(2),
      torso: breastplate(2),
    },
    wrap: { kind: "lasting", blowsLeft: 5 },
  });
  assert.deepEqual(reactions(result, 1), [
    { kind: "counterattack", damage: 7, characterHealth: 3 },
  ]);
  assert.deepEqual(moves(result, 2), [3]);
  assert.equal(result.outcome, "characterDied");
  assert.equal(result.gearPieces.secondHand.wear, 2);
  assert.equal(result.gearPieces.torso.wear, 2);
  assert.deepEqual(result.wrap, { kind: "lasting", blowsLeft: 3 });
});

test("the armour a counterattack breaks is named in its round, and protects from no blow after it", () => {
  const torso = piece("breastplate", { reduction: 2, blows: 1 });
  const { result, brokenInTurns, gearAfterTurns } = fight([rule(CLUB)], {
    creature: "bear",
    pieces: { mainHand: club(5), torso },
    resolve: resolveTurns,
  });
  assert.equal(reactions(result, 1)[0].damage, 13);
  assert.deepEqual(moves(result, 1), [7]);
  assert.deepEqual(brokenInTurns.slice(0, 2), [["breastplate"], []]);
  assert.equal(gearAfterTurns[0].character.torso, null);
});

test("a character the counterattack beats ends the fight, and a beaten bear gives none", () => {
  const died = fight([rule(does("dodge")), rule(CLUB)], {
    creature: "bear",
    health: 15,
    pieces: { mainHand: club(5) },
  });
  assert.equal(died.outcome, "characterDied");
  assert.equal(died.exchanges.length, 1);
  assert.equal(died.exchanges[0].creatureAction, null);
  assert.equal(died.exchanges[0].characterAction.characterHealth, 15);
  assert.deepEqual(strengths(died, 1, "character"), [[60, 60, 60]]);
  const beaten = fight([rule(CLUB)], {
    creature: "bear",
    pieces: { mainHand: club(66) },
  });
  assert.deepEqual(reactions(beaten, 1), [null]);
  assert.equal(beaten.outcome, "creatureDefeated");
  assert.equal(beaten.characterHealth, 100);
});

test("a creature that loses its turn neither defends nor strikes, and gets its stamina back", () => {
  // decision: D-1260 "The resources come back at the end of a round, after both turns, also in a round in which the creature loses its turn."
  // decision: D-140 "A creature that loses its turn neither attacks nor defends in that round."
  const frozen = fight([rule(CLUB)], {
    creature: "bear",
    pieces: { mainHand: club(2, "frost", 2) },
  });
  assert.deepEqual(moves(frozen, 4), [7, "lost", "lost", 7]);
  assert.deepEqual(
    reactions(frozen, 4).map((reaction) => reaction?.kind ?? null),
    ["counterattack", null, null, "counterattack"],
  );
  assert.deepEqual(
    first(frozen, 4, (round) => round.defends),
    [true, false, false, true],
  );
  assert.deepEqual(strengths(frozen, 3, "creature"), [
    [0, 0, 50],
    [50, 50, 100],
    [100, 100, 100],
  ]);
});

test("the condition holds for the kind of the blow and for the defence at once, and in no lost turn", () => {
  // decision: D-1242 "„Obronę” can hold together with the kind of the blow, and the announcement holds to the end of the round."
  const both = {
    connective: "all",
    parts: [prepares("strongBlow"), prepares("guard")],
  };
  const wolf = (action, condition) =>
    fight([rule(action, condition)], { creature: "wolf" });
  assert.deepEqual(actions(wolf(does("kick"), both), 3), [null, "kick", null]);
  // The announcement still holds for the dodge, though the kick took the stamina of the defence.
  const drained = fight(
    [rule(does("kick")), rule(does("dodge"), prepares("guard"))],
    { creature: "bear" },
  );
  assert.deepEqual(
    defences(drained, 3).map((defence) => defence?.kind ?? null),
    ["dodge", null, "dodge"],
  );
  // A bear that has not the stamina, and one that loses its turns, prepare no defence.
  const read = (rules) => actions(fight(rules, { creature: "bear" }), 3);
  assert.deepEqual(
    read([rule(does("kick"), prepares("guard")), rule(strike("stick"))]),
    ["kick", "strike", "kick"],
  );
  const lost = ["blow", "strongBlow", "guard"].map((move) =>
    rule(does("kick"), prepares(move)),
  );
  assert.deepEqual(
    actions(
      fight([rule(does("gale")), ...lost], { creature: "bear", mage: true }),
      3,
    ),
    ["gale", null, null],
  );
});

test("a blow that missed wears neither the shield nor the breastplate and takes nothing of Otulina", () => {
  // decision: D-141 "A blow that missed counts against nothing, Otulina with „Druga skóra” among it."
  const result = fight([rule(does("dodge")), rule(CLUB)], {
    pieces: {
      mainHand: club(8),
      secondHand: shield(2),
      torso: breastplate(1),
    },
    wrap: { kind: "lasting", blowsLeft: 5 },
    seed: seedWhere({ character: [true, false] }),
  });
  assert.deepEqual(moves(result, 3), ["missed", 5, null]);
  assert.equal(result.gearPieces.secondHand.wear, 1);
  assert.equal(result.gearPieces.torso.wear, 1);
  assert.deepEqual(result.wrap, { kind: "lasting", blowsLeft: 4 });
});

test("a waiting „płomyk” waits on where a blow missed", () => {
  // decision: D-791 "„Płomyk” takes 4 damage off the creature's nearest blow and acts at the blow that carries it, so it spends the one power of the encounter at once, while the weakening waits for a blow of the creature that does not miss, goes with it and is lost at the end of the encounter."
  const result = fight([rule(does("dodge")), rule(CLUB)], {
    pieces: { mainHand: club(2, "flame", 4) },
    seed: seedWhere({ character: [true, false, false] }),
  });
  assert.equal(result.exchanges[0].characterAction.power, "flame");
  assert.deepEqual(moves(result, 3), ["missed", 4, 3]);
});

test("lost turns count from the next one, put the blow off and are not renewed while they last", () => {
  // decision: D-140 "In a turn it loses the creature announces nothing, and then it returns to the move that would have fallen in that turn, so that a lost turn puts the move off and does not skip it."
  // decision: D-140 "„Loses turns” is one effect, whatever brings it: it takes the creature's turns from the next one on, so that a move already announced is carried out, and it is not renewed while it lasts."
  // decision: D-582 "„Żar” is not carried out while the creature burns, and neither „Szron” nor „Zawierucha” is cast while the creature loses turns, whatever took them."
  const gale = fight([rule(does("gale"))], { mage: true });
  assert.deepEqual(actions(gale, 4), ["gale", null, null, "gale"]);
  assert.deepEqual(moves(gale, 4), [3, "lost", "lost", 8]);
  assert.deepEqual(announced(gale, 4), [0, null, null, 1]);

  const frost = fight([rule(does("frost")), rule(does("gale"))], {
    mage: true,
  });
  assert.deepEqual(actions(frost, 3), ["frost", null, "frost"]);
  assert.deepEqual(moves(frost, 5), [3, "lost", 8, "lost", 3]);
});

test("each rank of „Dłuższy szron” takes one turn more", () => {
  // decision: D-581 "Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order: „Mocniejszy żar” +1 damage of the burning a turn, prices 1, 1; „Dłuższy żar” +1 turn of the burning, prices 1, 2; „Dłuższy szron” one more lost turn, prices 1, 2."
  const lost = (longerFrost) =>
    moves(
      fight([rule(does("frost"))], {
        mage: true,
        natureEnergy: 25,
        skills: { frostSpell: { practice: 90, ranks: { longerFrost } } },
      }),
      5,
    );
  assert.deepEqual(lost(1), [3, "lost", "lost", 8, 3]);
  assert.deepEqual(lost(2), [3, "lost", "lost", "lost", 8]);
});

test("the frost of a weapon takes one turn and waits while the creature loses turns", () => {
  // decision: D-791 "„Żar” waits while the creature burns and „szron” while the creature loses turns, and a power that waits is not spent and acts at the first blow with the same weapon after the last turn of that effect."
  const result = fight([rule(does("gale")), rule(CLUB)], {
    mage: true,
    pieces: { mainHand: club(2, "frost", 1) },
    natureEnergy: 50,
  });
  assert.deepEqual(
    first(result, 4, (round) => round.characterAction.power),
    [undefined, undefined, undefined, "frost"],
  );
  assert.deepEqual(moves(result, 6), [3, "lost", "lost", 8, "lost", 3]);
});

test("the fire takes health before the blow from the turn of the cast, also in a lost turn", () => {
  // decision: D-140 "A burning takes health at the start of each of the creature's turns, before the creature acts, also in a turn the creature loses."
  const result = fight([rule(does("ember")), rule(does("gale"))], {
    mage: true,
    natureEnergy: 45,
  });
  assert.deepEqual(moves(result, 4), [3, 8, "lost", "lost"]);
  assert.deepEqual(burns(result, 5), [
    { damage: 3, creatureHealth: 21, ends: false },
    { damage: 3, creatureHealth: 18, ends: false },
    { damage: 3, creatureHealth: 15, ends: false },
    { damage: 3, creatureHealth: 12, ends: true },
    undefined,
  ]);
});

test("a creature the fire of a weapon beats strikes no blow, and nobody dodges it", () => {
  const result = fight([rule(CLUB), rule(does("dodge"))], {
    pieces: { mainHand: club(2, "ember", 40) },
  });
  assert.deepEqual(moves(result, 2), [null]);
  assert.deepEqual(burns(result, 1), [
    { damage: 22, creatureHealth: 0, ends: false },
  ]);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.characterHealth, 100);
  assert.deepEqual(strengths(result, 1, "character"), [[60, 60, 60]]);
});

test("the shield and the breastplate protect by one sum, and the breastplate leaves the last point", () => {
  // decision: D-144 "The protection of the shield and of the breastplate (D-1021) is one sum taken off a blow."
  // decision: D-1021 "The breastplate, „napierśnik”, is armour and no piece of clothing: it lowers the damage of every blow of a creature, its protection adding to that of a shield (D-144), and alone it never lowers to 0 a blow that would take at least 1 without it."
  // decision: D-791 "It is taken off before the protection of the shield and the breastplate (D-144), and by itself it never brings a blow to zero."
  const bite = (secondHand, torso, power) =>
    moves(
      fight([rule(CLUB)], {
        creature: "wolf",
        seed: seedWhere({ creature: [false] }),
        pieces: {
          mainHand: power ? club(2, "flame", 4) : club(2),
          ...(secondHand && { secondHand: shield(secondHand) }),
          ...(torso && { torso: breastplate(torso) }),
        },
      }),
      1,
    )[0];
  assert.equal(bite(1, 2), 1);
  assert.equal(bite(4, 0), 0);
  assert.equal(bite(4, 2), 0);
  assert.equal(bite(3, 10), 1);
  assert.equal(bite(0, 10), 1);
  assert.equal(bite(0, 2, "flame"), 1);
  assert.equal(bite(2, 0, "flame"), 0);
});

test("„Kontra” wounds at each successful dodge with no shield in the hand, and can end the fight", () => {
  // decision: D-144 "„Kontra” wounds at each successful dodge; its numbers are D-498's."
  const dodges = (rank, character, more) =>
    fight([rule(does("dodge"))], {
      skills: { dodging: { practice: 175, ranks: { counter: rank } } },
      seed: seedWhere({ character }),
      ...more,
    });
  const wounds = (result, rounds) =>
    defences(result, rounds).map(({ damage, creatureHealth }) => [
      damage,
      creatureHealth,
    ]);
  assert.deepEqual(wounds(dodges(1, [true, false, true]), 3), [
    [2, 22],
    [0, 22],
    [2, 20],
  ]);
  const shielded = { pieces: { secondHand: shield(1) } };
  assert.deepEqual(wounds(dodges(1, [true], shielded), 1), [[0, 24]]);
  const beaten = dodges(2, [true, true, true, true, true, true]);
  assert.equal(beaten.exchanges.length, 6);
  assert.equal(beaten.outcome, "creatureDefeated");
  assert.equal(beaten.characterHealth, 100);
  assert.deepEqual(beaten.practice, { dodging: 6 });
});

test("„Kruchy lód” adds to „Iskra” on a creature that loses turns for any reason", () => {
  // decision: D-581 "„Podsycenie” and „Kruchy lód” cost 3 each and give no number: with „Podsycenie”, each „Iskra” that hits a burning creature and does not beat it adds one turn to the burning, with no limit, and with „Kruchy lód”, an „Iskra” that hits a creature that loses turns, for any reason, deals it 3 more damage, added to the damage of „Iskra” with the bought „Mocniejsza iskra”."
  const skills = { frostSpell: { practice: 90, ranks: { brittleIce: 1 } } };
  const blown = fight([rule(does("gale")), rule(does("spark"))], {
    creature: "bear",
    mage: true,
    skills,
    natureEnergy: 60,
  });
  assert.deepEqual(dealt(blown, 4), [0, 15, 15, 12]);
});

test("„Kontra” opens at the first level, and „Podcięcie” has one rank for 3 points", () => {
  assert.equal(BRANCHES.counter.tier, 1);
  assert.deepEqual(BRANCHES.counter.costs, [2, 2]);
  assert.deepEqual(BRANCHES.legSweep.costs, [3]);
});

test("the strength the data give a creature is that of its strongest blow", () => {
  for (const [id, creature] of Object.entries(CREATURES)) {
    const strongest = Math.max(...creature.moves.map((move) => move.damage));
    assert.equal(creature.strikeDamage, strongest, id);
  }
});

test("the description of „Odskocz” gives the chance the fight draws with", () => {
  // decision: D-487 "The description of „Odskocz” alone gives its chance, which its row of the game's data computes from the number the fight draws with (D-1261)."
  const chance = new RegExp(`\\b${ACTIONS.dodge.dodgeChance} %`);
  assert.match(ACTIONS.dodge.description, chance);
});

test("the signs of the rules at an attack know the announcement of the first round, in a function too", () => {
  // decision: D-309 "The signs of the first turn read the first move the creature announces (D-1242)."
  const program = programFromRules(
    rule(does("kick"), prepares("strongBlow")),
    { condition: ALWAYS, action: { use: 1 } },
    rule(strike("stick")),
  );
  const answers = functionOf(1, "Odpowiedź", [
    numbered(1, prepares("blow"), does("dodge")),
    numbered(2, prepares("guard"), does("kick")),
  ]);
  const state = attackedRun(programFromRules(), { mapId: "forestPack" });
  const { run } = state;
  assert.equal(run.activeCombat.creatureId, "wolf", "precondition");
  const { announced: blow, defends } = attackContext(run);
  assert.deepEqual([blow, defends], ["blow", true]);
  const { judgement } = ruleSigns({
    ...state,
    functions: [answers],
    nextFunctionId: 2,
    run: {
      ...run,
      copy: { ...run.copy, program, functions: [answers] },
    },
  });
  assert.deepEqual(judgement.winner.action, does("kick"));
  assert.notEqual(judgement.winner.id, 1);
  assert.equal(judgement.rules[1].bar, "unmet");
});

test("a function acts in the character's turn and defends in the creature's, by the values of its use", () => {
  // decision: D-1263 "A program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, and in the creature's turn the first feasible rule with „Odskocz”, its condition read on the state after the character's turn."
  // Under the marks stand 100 stamina, which no strike leaves, and a stick, which the club bars.
  const enough = { kind: "staminaBelow", value: 100, opposite: true };
  const answers = withVariables(
    functionOf(1, "Odpowiedź", [
      numbered(
        1,
        { connective: "all", parts: [prepares("blow"), number(1, enough)] },
        does("dodge"),
      ),
      numbered(2, ALWAYS, thing(2, strike("stick"))),
    ]),
    numberVariable(1, "staminaBelow", 100),
    thingVariable(2, "stick"),
  );
  // The first strike takes 40 of the 100 stamina, so the fox's first turn finds 60.
  const firstRound = (stamina, weapon) => {
    const use = { use: 1, values: { 1: stamina, 2: weapon } };
    const [{ characterAction, creatureAction }] = fight(
      [rule(use), rule(does("kick"))],
      { pieces: { mainHand: club(1) }, functions: [answers] },
    ).exchanges;
    return [
      characterAction.action,
      characterAction.ruleId,
      creatureAction.defence?.ruleId ?? null,
    ];
  };
  const own = (inner) => innerRuleId({ user: 1, inner });
  assert.deepEqual(firstRound(60, "club"), [CLUB, own(2), own(1)]);
  assert.deepEqual(firstRound(61, "club"), [CLUB, own(2), null]);
  // A kick takes no stamina.
  assert.deepEqual(firstRound(61, "stick"), [does("kick"), 2, own(1)]);
});

test("the sign of a rule of a function that defends reads the value of its use after the first turn", () => {
  // decision: D-1263 "A program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, and in the creature's turn the first feasible rule with „Odskocz”, its condition read on the state after the character's turn."
  const answers = withVariables(
    functionOf(1, "Odpowiedź", [
      numbered(
        1,
        number(1, { kind: "opponentHealthBelow", value: 1 }),
        does("dodge"),
      ),
      numbered(2, ALWAYS, does("kick")),
    ]),
    numberVariable(1, "opponentHealthBelow", 1),
  );
  const state = attackedRun(programFromRules());
  assert.equal(state.run.activeCombat.creatureId, "fox", "precondition");
  const signs = (health) => {
    const program = programFromRules(rule({ use: 1, values: { 1: health } }));
    const copy = { ...state.run.copy, program, functions: [answers] };
    const { judgement, defence } = ruleSigns({
      ...state,
      functions: [answers],
      nextFunctionId: 2,
      run: { ...state.run, copy },
    });
    const own = innerRuleId({ user: 1, inner: 1 });
    return [judgement.rules[own].bar, defence?.id === own];
  };
  // The fox has 24 health and no defence, and the kick of the character's turn takes 3 of it.
  assert.deepEqual(signs(22), ["go", true]);
  assert.deepEqual(signs(21), ["unmet", false]);
});

test("the counts of a map run hold the starts of a rule that defends as of one that acts", () => {
  // decision: D-92 "One firing of a program rule is the start of its action, so an action lasting many game minutes counts once, and in combat each turn in which the program rule starts a combat action adds one firing to that rule's count"
  const attacked = attackedRun(
    programFromRules(
      rule(does("dodge")),
      rule(does("kick")),
      rule(does("kick")),
    ),
    { mapId: "forestPack", before: 180 },
  );
  const { state } = advanceMinutes(attacked, 5);
  const { exchanges, outcome } = state.run.lastCombat.result;
  assert.equal(outcome, "creatureDefeated", "precondition");
  // The wolf falls to the kick of the last round, so it has no turn there and the character no defence.
  assert.equal(exchanges.length, 11, "precondition");
  assert.deepEqual(state.ruleCounts, { 1: 10, 2: 11, 3: 0 });
});
