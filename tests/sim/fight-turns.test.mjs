// A turn of a fight: the creature announces a move of its sequence, the character acts, and the
// creature carries the move out (D-140, D-1240, D-1241). Every expected number is written out by hand:
// the wolf has 36 health and bites for 6, leaps for 16 and guards; the bear has 90 and strikes for 9, 9
// and 30; the fox has 48, bites for 9 and guards. A stick deals 6, a kick 3, „Iskra” 6 for 10 nature
// energy, „Żar” burns 3 for 4 turns; „Żar” costs 15, „Szron” 25, „Zawierucha” 30.
import assert from "node:assert/strict";
import { test } from "node:test";
import { attackContext, resolveCombat } from "../../dist/browser/sim/combat.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { attackedRun } from "./attack-fixture.mjs";
import { functionOf, rule as numbered } from "./function-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const prepares = (move) => ({ kind: "opponentPrepares", move });
const rule = (action, condition = ALWAYS) => ({ condition, action });
const does = (kind) => ({ kind });
const strike = (item) => ({ kind: "strike", item });
const CLUB = strike("club");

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

/** A fight by `rules`, the character wearing `pieces` by their slots, with sticks in its backpack. */
function fight(
  rules,
  {
    creature = "wolf",
    pieces = {},
    skills = {},
    health = 100,
    natureEnergy = 100,
    wrap = null,
  } = {},
) {
  const program = programFromRules(...rules);
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy: true },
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
  return resolveCombat(
    { ...run, character, body, natureEnergy, wrap },
    creature,
    program,
  );
}

const first = (result, turns, read) =>
  result.exchanges.slice(0, turns).map(read);
const announced = (result, turns) =>
  first(result, turns, (turn) => turn.announced);
/** What the creature did: the damage of a blow, „missed”, or the kind of any other part. */
const moves = (result, turns) =>
  first(result, turns, ({ creatureAction }) => {
    if (creatureAction?.kind !== "strike") return creatureAction?.kind ?? null;
    return creatureAction.missed ? "missed" : creatureAction.damage;
  });
const actions = (result, turns) =>
  first(result, turns, (turn) => turn.characterAction?.action.kind ?? null);
const dealt = (result, turns) =>
  first(result, turns, (turn) => turn.characterAction?.damage ?? null);
const marked = (result, turns, mark) =>
  first(result, turns, (turn) => turn.characterAction?.[mark] === true);
const burns = (result, turns) =>
  first(result, turns, (turn) => turn.creatureEffects?.burn);

test("each creature repeats its own sequence from its first move", () => {
  // decision: D-1240 "A creature repeats one fixed sequence of moves kept in the game's data, from its first move in every fight, with no draw and no condition."
  // decision: D-1240 "The wolf has 36 health and its moves are a bite of 6, an ordinary blow, a leap of 16, a strong blow, and circling, a guard."
  const idle = (creature) => fight([], { creature });
  assert.deepEqual(announced(idle("wolf"), 5), [0, 1, 2, 0, 1]);
  assert.deepEqual(moves(idle("wolf"), 5), [6, 16, "guard", 6, 16]);
  assert.deepEqual(moves(idle("bear"), 5), [9, 9, 30, 9, 9]);
  assert.deepEqual(moves(idle("fox"), 4), [9, "guard", 9, "guard"]);
  assert.equal(idle("wolf").characterFirst, true);
});

test("a weak creature keeps to its sequence, and one beaten by the action makes no move", () => {
  // decision: D-140 "A creature that the character's action beats carries out no move."
  // Sticks: 30, 24, a bounce, 18, 12, a bounce, 6 and 0 in the turn of the third leap.
  const result = fight([rule(strike("stick"))]);
  assert.deepEqual(moves(result, 9), [6, 16, "guard", 6, 16, "guard", 6, null]);
  assert.equal(result.exchanges.at(-1).announced, 1);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.characterHealth, 50);
});

test("„Podmuch” ends the fight before the announced move", () => {
  const result = fight([rule(does("gust"))]);
  assert.deepEqual(moves(result, 2), [null]);
  assert.equal(result.outcome, "characterFled");
  assert.equal(result.characterHealth, 100);
});

test("a program that reads the announcement dodges the leap and topples the guard", () => {
  const result = fight([
    rule(does("dodge"), prepares("strongBlow")),
    rule(does("kick"), prepares("guard")),
    rule(strike("stick")),
  ]);
  const turns = 9;
  assert.deepEqual(announced(result, turns), [0, 1, 2, null, 0, 1, 2, null, 0]);
  assert.deepEqual(actions(result, turns), [
    "strike",
    "dodge",
    "kick",
    "strike",
    "strike",
    "dodge",
    "kick",
    "strike",
    "strike",
  ]);
  assert.deepEqual(moves(result, turns), [
    6,
    "missed",
    "guard",
    "lost",
    6,
    "missed",
    "guard",
    "lost",
    null,
  ]);
  assert.equal(result.characterHealth, 88);
});

test("„Odskocz” lowers no ordinary blow and gives practice only for a strong blow that missed", () => {
  // decision: D-193 "Eating has its effect when the food is eaten, even at full satiety; a dodge has its effect when a strong blow (D-1240) missed by it, counted in the turn of that blow."
  // 40 turns: the leap falls in turns 2, 5, … 38, thirteen times, and the bite fourteen times.
  const result = fight([rule(does("dodge"))]);
  assert.deepEqual(moves(result, 4), [6, "missed", "guard", 6]);
  assert.equal(result.exchanges.length, 40);
  assert.equal(result.characterHealth, 100 - 14 * 6);
  assert.deepEqual(result.practice, { dodging: 13 });
});

test("a blow that missed wears neither the shield nor the breastplate and takes nothing of Otulina", () => {
  // decision: D-141 "A blow that missed counts against nothing, Otulina with „Druga skóra” among it."
  const result = fight([rule(does("dodge"))], {
    pieces: { secondHand: shield(2), torso: breastplate(2) },
    wrap: { kind: "lasting", blowsLeft: 20 },
  });
  assert.equal(result.exchanges.length, 40, "precondition: fourteen bites");
  assert.equal(result.gearPieces.secondHand.wear, 14);
  assert.equal(result.gearPieces.torso.wear, 14);
  assert.deepEqual(result.wrap, { kind: "lasting", blowsLeft: 6 });
});

test("a waiting „płomyk” waits on where a blow missed", () => {
  // decision: D-791 "„Płomyk” takes 4 damage off the creature's nearest blow and acts at the blow that carries it, so it spends the one power of the encounter at once, while the weakening waits for a blow of the creature that does not miss, goes with it and is lost at the end of the encounter."
  const result = fight(
    [
      rule(does("dodge"), prepares("strongBlow")),
      rule(does("frost"), prepares("blow")),
      rule(CLUB),
    ],
    { pieces: { mainHand: club(2, "flame", 4) }, natureEnergy: 25 },
  );
  assert.equal(result.exchanges[1].characterAction.power, "flame");
  assert.deepEqual(moves(result, 5), [6, "lost", "missed", "guard", 2]);
});

test("a blow, a throw and „Iskra” bounce off a guard", () => {
  // decision: D-1241 "„Uderz”, „Rzuć” and „Iskra” miss a creature in its guard: they wound nothing, give no practice and start no power of an enchanted weapon."
  // decision: D-1241 "„Uderz” then uses up no blow of its weapon, a thrown weapon is lost as always and „Iskra” takes its nature energy; with „Rozbłysk” bought „Iskra” hits a creature in its guard too."
  // The fox guards in every second of the 40 turns; nothing else in the program can be done.
  const atGuard = (action, more) =>
    fight([rule(action, prepares("guard"))], {
      creature: "fox",
      health: 1000,
      pieces: { mainHand: club(5, "ember", 5) },
      ...more,
    });
  const struck = atGuard(CLUB);
  const thrown = atGuard({ kind: "throwWeapon", item: "club" });
  const sparked = atGuard(does("spark"));
  for (const [name, result] of Object.entries({ struck, thrown, sparked })) {
    assert.deepEqual(marked(result, 2, "bounced"), [false, true], name);
    assert.deepEqual(dealt(result, 2), [null, 0], name);
    assert.equal(result.creatureHealth, 48, name);
    assert.deepEqual(result.practice, {}, name);
    assert.equal("power" in result.exchanges[1].characterAction, false, name);
  }
  assert.equal(struck.gearPieces.mainHand.wear, 0);
  assert.equal(thrown.gear.mainHand, null);
  assert.equal(thrown.backpack.club, 0);
  assert.equal(sparked.natureEnergy, 0);
});

test("with „Rozbłysk” „Iskra” hits a creature in its guard, and the other two still miss", () => {
  // decision: D-1241 "„Uderz” then uses up no blow of its weapon, a thrown weapon is lost as always and „Iskra” takes its nature energy; with „Rozbłysk” bought „Iskra” hits a creature in its guard too."
  const skills = { sparkSpell: { practice: 220, ranks: { firstBlow: 1 } } };
  const atGuard = (action) =>
    fight([rule(action, prepares("guard"))], {
      creature: "fox",
      skills,
      pieces: { mainHand: club(5) },
    });
  const sparked = atGuard(does("spark"));
  assert.deepEqual(dealt(sparked, 2), [null, 6]);
  assert.deepEqual(marked(sparked, 2, "bounced"), [false, false]);
  assert.deepEqual(marked(atGuard(CLUB), 2, "bounced"), [false, true]);
  // The creature attacked, and still moves after the character with „Rozbłysk” acted.
  assert.deepEqual(moves(sparked, 1), [9]);
});

test("a kick wounds at every move and topples a creature in its guard alone", () => {
  // decision: D-1241 "„Kopnij” wounds a creature in its guard as at any other move and topples it, so that it loses the next turn (D-140); at another move „Kopnij” only wounds."
  const result = fight([rule(does("kick"))], { creature: "fox" });
  assert.deepEqual(dealt(result, 4), [3, 3, 3, 3]);
  assert.deepEqual(marked(result, 4, "toppled"), [false, true, false, false]);
  assert.deepEqual(marked(result, 4, "bounced"), [false, false, false, false]);
  assert.deepEqual(moves(result, 5), [9, "guard", "lost", 9, "guard"]);
});

test("with „Podcięcie” a toppled creature loses two turns, and a beaten one is not toppled", () => {
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Podcięcie” has one rank for 3 points, with which a creature that „Kopnij” topples (D-1241) loses two turns instead of one;"
  // The kick of 5 beats the fox in its tenth turn, a guard: a bite, a guard and two lost turns go round.
  const skills = {
    kicking: { practice: 105, ranks: { legSweep: 1, heavierKick: 2 } },
  };
  const result = fight([rule(does("kick"))], { creature: "fox", skills });
  assert.deepEqual(moves(result, 5), [9, "guard", "lost", "lost", 9]);
  assert.deepEqual(announced(result, 5), [0, 1, null, null, 0]);
  assert.equal(result.exchanges.length, 10);
  assert.equal(result.exchanges[9].announced, 1);
  assert.equal(result.exchanges[9].characterAction.toppled, false);
  assert.equal(result.exchanges[9].creatureAction, null);
});

test("lost turns count from the next one, put the move off and are not renewed while they last", () => {
  // decision: D-140 "„Loses turns” is one effect, whatever brings it: it takes the creature's turns from the next one on, so that a move already announced is carried out, and it is not renewed while it lasts."
  // decision: D-582 "„Żar” is not carried out while the creature burns, and neither „Szron” nor „Zawierucha” is cast while the creature loses turns, whatever took them."
  const gale = fight([rule(does("gale"))]);
  assert.deepEqual(actions(gale, 4), ["gale", null, null, "gale"]);
  assert.deepEqual(moves(gale, 4), [6, "lost", "lost", 16]);
  assert.deepEqual(announced(gale, 4), [0, null, null, 1]);

  const frost = fight([rule(does("frost")), rule(does("gale"))]);
  assert.deepEqual(actions(frost, 3), ["frost", null, "frost"]);
  assert.deepEqual(moves(frost, 5), [6, "lost", 16, "lost", "guard"]);

  const toppled = fight(
    [rule(does("kick"), prepares("guard")), rule(does("frost"))],
    { creature: "fox" },
  );
  assert.deepEqual(actions(toppled, 5), ["frost", null, "kick", null, "frost"]);
});

test("each rank of „Dłuższy szron” takes one turn more", () => {
  // decision: D-581 "Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order: „Mocniejszy żar” +1 damage of the burning a turn, prices 1, 1; „Dłuższy żar” +1 turn of the burning, prices 1, 2; „Dłuższy szron” one more lost turn, prices 1, 2."
  const lost = (longerFrost) =>
    moves(
      fight([rule(does("frost"))], {
        natureEnergy: 25,
        skills: { frostSpell: { practice: 90, ranks: { longerFrost } } },
      }),
      5,
    );
  assert.deepEqual(lost(1), [6, "lost", "lost", 16, "guard"]);
  assert.deepEqual(lost(2), [6, "lost", "lost", "lost", 16]);
});

test("the frost of a weapon takes one turn and waits while the creature loses turns", () => {
  // decision: D-791 "„Żar” waits while the creature burns and „szron” while the creature loses turns, and a power that waits is not spent and acts at the first blow with the same weapon after the last turn of that effect."
  const result = fight([rule(does("gale")), rule(CLUB)], {
    pieces: { mainHand: club(2, "frost", 1) },
    natureEnergy: 30,
  });
  assert.deepEqual(
    first(result, 4, (turn) => turn.characterAction.power),
    [undefined, undefined, undefined, "frost"],
  );
  assert.deepEqual(moves(result, 6), [6, "lost", "lost", 16, "lost", "guard"]);
});

test("„Żar”, „Szron” and „Zawierucha” act through a guard", () => {
  // decision: D-1241 "„Żar”, „Szron” and „Zawierucha” act through a guard."
  const atGuard = (kind) =>
    fight([rule(does(kind), prepares("guard"))], {
      creature: "fox",
      natureEnergy: 30,
    });
  assert.deepEqual(burns(atGuard("ember"), 2), [
    undefined,
    { damage: 3, creatureHealth: 45, ends: false },
  ]);
  assert.deepEqual(moves(atGuard("frost"), 4), [9, "guard", "lost", 9]);
  assert.deepEqual(moves(atGuard("gale"), 5), [9, "guard", "lost", "lost", 9]);
});

test("the fire takes health before the move from the turn of the cast, also in a lost turn", () => {
  // decision: D-140 "A burning takes health at the start of each of the creature's turns, before the creature acts, also in a turn the creature loses."
  const result = fight([rule(does("ember")), rule(does("gale"))], {
    natureEnergy: 45,
  });
  assert.deepEqual(moves(result, 4), [6, 16, "lost", "lost"]);
  assert.deepEqual(burns(result, 5), [
    { damage: 3, creatureHealth: 33, ends: false },
    { damage: 3, creatureHealth: 30, ends: false },
    { damage: 3, creatureHealth: 27, ends: false },
    { damage: 3, creatureHealth: 24, ends: true },
    undefined,
  ]);
});

test("a creature the fire of a weapon beats makes no move", () => {
  const result = fight([rule(CLUB)], {
    pieces: { mainHand: club(2, "ember", 40) },
  });
  assert.deepEqual(moves(result, 2), [null]);
  assert.deepEqual(burns(result, 1), [
    { damage: 34, creatureHealth: 0, ends: false },
  ]);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.characterHealth, 100);
});

test("a throw deals twice the damage of its piece", () => {
  // decision: D-774 "It deals twice the damage of the piece thrown,"
  const result = fight([rule({ kind: "throwWeapon", item: "club" })], {
    pieces: { mainHand: club(10) },
  });
  assert.deepEqual(dealt(result, 1), [20]);
  assert.equal(result.gear.mainHand, null);
});

test("the shield and the breastplate protect by one sum, and the breastplate leaves the last point", () => {
  // decision: D-144 "The protection of the shield and of the breastplate (D-1021) is one sum taken off a blow."
  // decision: D-1021 "The breastplate, „napierśnik”, is armour and no piece of clothing: it lowers the damage of every blow of a creature, its protection adding to that of a shield (D-144), and alone it never lowers to 0 a blow that would take at least 1 without it."
  // decision: D-791 "It is taken off before the protection of the shield and the breastplate (D-144), and by itself it never brings a blow to zero."
  const bite = (secondHand, torso, power) =>
    moves(
      fight([rule(CLUB)], {
        pieces: {
          mainHand: power ? club(2, "flame", 4) : club(2),
          ...(secondHand && { secondHand: shield(secondHand) }),
          ...(torso && { torso: breastplate(torso) }),
        },
      }),
      1,
    )[0];
  assert.equal(bite(2, 2), 2);
  assert.equal(bite(6, 0), 0);
  assert.equal(bite(6, 2), 0);
  assert.equal(bite(3, 10), 1);
  assert.equal(bite(0, 10), 1);
  assert.equal(bite(0, 2, "flame"), 1);
  assert.equal(bite(2, 0, "flame"), 0);
});

test("„Kontra” wounds only at a strong blow that is avoided, with no shield in the hand", () => {
  // decision: D-144 "„Kontra” wounds only where the dodge avoided a strong blow; its numbers are D-498's."
  const dodges = (rank, more) =>
    fight([rule(does("dodge"))], {
      skills: { dodging: { practice: 175, ranks: { counter: rank } } },
      ...more,
    });
  assert.deepEqual(dealt(dodges(1), 5), [0, 2, 0, 0, 2]);
  assert.deepEqual(
    dealt(dodges(1, { pieces: { secondHand: shield(1) } }), 3),
    [0, 0, 0],
  );
  // At two ranks the ninth leap, in turn 26, never comes: „Kontra” beat the wolf before it.
  const beaten = dodges(2);
  assert.equal(beaten.exchanges.length, 26);
  assert.equal(beaten.exchanges[25].creatureAction, null);
  assert.deepEqual(beaten.practice, { dodging: 8 });
});

test("„Kruchy lód” adds to „Iskra” on a creature that loses turns for any reason", () => {
  // decision: D-581 "„Podsycenie” and „Kruchy lód” cost 3 each and give no number: with „Podsycenie”, each „Iskra” that hits a burning creature and does not beat it adds one turn to the burning, with no limit, and with „Kruchy lód”, an „Iskra” that hits a creature that loses turns, for any reason, deals it 3 more damage, added to the damage of „Iskra” with the bought „Mocniejsza iskra”."
  const skills = { frostSpell: { practice: 90, ranks: { brittleIce: 1 } } };
  const kicked = fight(
    [rule(does("kick"), prepares("guard")), rule(does("spark"))],
    { creature: "fox", skills },
  );
  assert.deepEqual(dealt(kicked, 4), [6, 3, 9, 6]);
  const blown = fight([rule(does("gale")), rule(does("spark"))], {
    skills,
    natureEnergy: 60,
  });
  assert.deepEqual(dealt(blown, 4), [0, 9, 9, 6]);
});

test("„Kontra” opens at the first level, and „Podcięcie” has one rank for 3 points", () => {
  assert.equal(BRANCHES.counter.tier, 1);
  assert.deepEqual(BRANCHES.counter.costs, [2, 2]);
  assert.deepEqual(BRANCHES.legSweep.costs, [3]);
});

test("the strength the data give a creature is that of its strongest move", () => {
  for (const [id, creature] of Object.entries(CREATURES)) {
    const strongest = Math.max(
      ...creature.moves.map((move) => move.damage ?? 0),
    );
    assert.equal(creature.strikeDamage, strongest, id);
  }
});

test("the signs of the rules at an attack know the first announced move, in a function too", () => {
  const program = programFromRules(
    rule(does("kick"), prepares("strongBlow")),
    { condition: ALWAYS, action: { use: 1 } },
    rule(does("kick")),
  );
  const answers = functionOf(1, "Odpowiedź", [
    numbered(1, prepares("guard"), does("kick")),
    numbered(2, prepares("blow"), does("dodge")),
  ]);
  const state = attackedRun(programFromRules());
  const { run } = state;
  assert.equal(run.activeCombat.creatureId, "wolf", "precondition");
  assert.equal(attackContext(run).announced, "blow");
  const { judgement } = ruleSigns({
    ...state,
    functions: [answers],
    nextFunctionId: 2,
    run: {
      ...run,
      copy: { ...run.copy, program, functions: [answers] },
    },
  });
  assert.deepEqual(judgement.winner.action, does("dodge"));
  assert.equal(judgement.rules[1].bar, "unmet");
});
