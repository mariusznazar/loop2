// „Kopnij w łapę” (D-771, D-772): the kick without damage that the branch „Kop w łapę” opens, after
// which each blow of the creature, from its next one to the end of the fight, loses a third of its
// strength, rounded down: 2 of the wolf's 7, 2 of the fox's 8, 4 of the bear's 12. It is taken off
// after the waiting reduction and after the shield, and it never brings a blow to 0 by itself. Every
// number below is written out by hand: the dodge takes 5 off the next blow, a club deals 12, a stick
// 6, the wolf, the fox and the bear start with 24, 36 and 70 health, and the wolf dodges below 8.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  createCharacter,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { actionRefusal, judgeProgram } from "../../dist/browser/sim/program.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { suppressedActionOn } from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const PAW = { kind: "kickPaw" };
const rules = (...actions) =>
  programFromRules(...actions.map((action) => ({ condition: ALWAYS, action })));
/** 105 practice give „Kopanie” level 4 and the points of the branch. */
const BOUGHT = { kicking: { practice: 105, ranks: { pawKick: 1 } } };

const shield = (reduction, wear = 0) => ({
  kind: "hideShield",
  numbers: { reduction, blows: 40 },
  wear,
});
const CLUB = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 };

/**
 * A run of forest at its start whose character holds `health`, `natureEnergy`, the piece `second` in
 * its second hand and in its main hand the club, or the stick with two more in the backpack.
 */
function fighting(
  program,
  { second = null, main = null, health = 100, natureEnergy = 0 } = {},
) {
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills: BOUGHT },
  );
  const { gear, gearPieces, backpack } = run.character;
  return {
    ...run,
    body: { ...run.body, health },
    natureEnergy,
    character: {
      ...run.character,
      gear: {
        ...gear,
        secondHand: second?.kind ?? null,
        mainHand: main,
      },
      gearPieces: {
        ...gearPieces,
        secondHand: second,
        mainHand: main === "club" ? CLUB : null,
      },
      backpack: { ...backpack, stick: main === "stick" ? 2 : 0 },
    },
  };
}

const fight = (creature, program, fields) =>
  resolveCombat(fighting(program, fields), creature, program);

const CREATURES_IN_ORDER = ["wolf", "fox", "bear"];
/** The damage of the creature's blow in turn `turn`, counted from 1, for each creature. */
const blows = (turn, program, fields) =>
  CREATURES_IN_ORDER.map(
    (creature) =>
      fight(creature, program, fields).exchanges[turn - 1].creatureAction
        .damage,
  );

test("one blow after the kick, with each cover and each creature", () => {
  // decision: D-771 "„Kopnij w łapę”, an action of combat with no target and no item that the bought branch „Kop w łapę” opens, deals no damage and lowers each blow of the creature, from its next one to the end of the encounter, by a third of the damage the creature's data give the blow, rounded down."
  // decision: D-771 "The third is taken off after the waiting reduction and after the shield (D-144), and it never brings a blow to zero by itself"
  // The creature attacks, so its first blow comes before the kick; the dodge of the second turn
  // weakens the blow of the third.
  const kick = rules(PAW);
  const dodging = rules(PAW, { kind: "dodge" });

  assert.deepEqual(blows(1, kick), [7, 8, 12], "the blow before the kick");
  assert.deepEqual(blows(2, kick), [5, 6, 8], "no cover");
  assert.deepEqual(blows(2, kick, { second: shield(2) }), [3, 4, 6]);
  assert.deepEqual(blows(2, kick, { second: shield(6) }), [1, 1, 2]);
  assert.deepEqual(blows(3, dodging), [1, 1, 3], "dodge");
  assert.deepEqual(blows(3, dodging, { second: shield(2) }), [0, 1, 1]);
});

test("the kick weakens every later blow to the end of the fight, and no blow uses it up", () => {
  // decision: D-140 "An effect on the creature may also have no number of turns and last to the end of the encounter, as the weakening of „Kopnij w łapę” does (D-771)."
  // decision: D-771 "It is no waiting reduction, so no blow uses it up and it takes the place of none, and it is carried out once in an encounter."
  // In turn 2 the dodge is taken and the kick stays beside it: turn 3 reads both, turn 4 the kick.
  const program = rules(PAW, { kind: "dodge" });
  const result = fight("bear", program, { health: 500 });

  assert.deepEqual(
    result.exchanges.map((turn) => turn.creatureAction.damage),
    [12, 8, ...Array(38).fill(3)],
  );
  const once = fight("bear", rules(PAW), { health: 500 });
  assert.deepEqual(
    once.exchanges.map((turn) => turn.creatureAction.damage),
    [12, ...Array(39).fill(8)],
  );
});

test("the kick deals no damage, practises „Kopanie” and wears no weapon", () => {
  // decision: D-150 "„Kopnij w łapę” grows „Kopanie”, and „Rzuć — {broń}”, with every target, grows „Walka bronią jednoręczną”."
  const result = fight("bear", rules(PAW), { main: "club" });

  const [first] = result.exchanges;
  assert.deepEqual(first.characterAction.action, PAW);
  assert.equal(first.characterAction.damage, 0);
  assert.equal(result.creatureHealth, 70);
  assert.deepEqual(result.practice, { kicking: 1 });
  assert.equal(result.gearPieces.mainHand.wear, 0);
});

test("a whole fight with the club and the stick loses what the table says", () => {
  const lost = (main) =>
    CREATURES_IN_ORDER.map((creature) => {
      const program = rules(PAW, { kind: "strike", item: main });
      const result = fight(creature, program, { main, health: 500 });
      assert.equal(result.outcome, "creatureDefeated", creature);
      return 500 - result.characterHealth;
    });

  assert.deepEqual(lost("stick"), [22, 44, 108]);
  assert.deepEqual(lost("club"), [17, 26, 60]);
});

test("a second kick in one fight is refused with „trwa walka” and the program takes the next rule", () => {
  // decision: D-309 "A rule with „Kopnij w łapę” that was carried out in the encounter has the reason „trwa walka” in the same way for the rest of that encounter (D-771)."
  // decision: D-771 "It is no waiting reduction, so no blow uses it up and it takes the place of none, and it is carried out once in an encounter."
  const program = rules(PAW, { kind: "kick" });
  const result = fight("bear", program);

  assert.deepEqual(
    result.exchanges
      .slice(0, 3)
      .map((turn) => turn.characterAction.action.kind),
    ["kickPaw", "kick", "kick"],
  );
  assert.equal(result.exchanges[2].creatureAction.damage, 8, "no second cut");
  const judged = judgeProgram(
    {
      ...fighting(program),
      lasting: { blowCut: ACTIONS.kickPaw.combat.leaves },
    },
    program,
    { combat: { health: 100, opponentHealth: 70 } },
  );
  assert.deepEqual(judged.rules[1], { bar: "blocked", reason: "trwa walka" });
});

test("the kick beside „Żar” and beside „Szron” costs a club 60 health against the bear", () => {
  for (const [kind, natureEnergy] of [
    ["ember", 15],
    ["frost", 25],
  ]) {
    const program = rules(PAW, { kind }, { kind: "strike", item: "club" });
    const result = fight("bear", program, {
      main: "club",
      natureEnergy,
      health: 500,
    });

    assert.equal(result.outcome, "creatureDefeated", kind);
    assert.equal(500 - result.characterHealth, 60, kind);
  }
});

test("a shield is worn by a blow the kick cuts as by any other", () => {
  // Three turns: the wolf's blow reaches the shield of 6 with 1 each time.
  const program = rules(PAW, { kind: "strike", item: "club" });
  const result = fight("wolf", program, { main: "club", second: shield(6) });

  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.exchanges.length, 3);
  assert.equal(result.gearPieces.secondHand.wear, 3);
});

test("outside a fight the kick is refused, and the program takes it, naming nothing", () => {
  const program = rules(PAW);

  assert.equal(actionRefusal(fighting(program), PAW), "tylko w walce");
  const named = rules({ ...PAW, item: "club" });
  assert.deepEqual(checkProgram(named, null), program);
});

test("the record of a fight with the kick is saved and loaded as it was", () => {
  const program = rules(PAW);
  const game = setProgram(
    createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala")
      .state,
    program,
  ).state;
  const sent = send(game, { mapId: "forestDeep", characterId: 1 }, 1000).state;
  const lastCombat = {
    creatureId: "wolf",
    attackMinute: 0,
    resolveMinute: 0,
    result: resolveCombat(fighting(program), "wolf", program),
  };
  const state = { ...sent, run: { ...sent.run, lastCombat } };

  const document = savedGame(withSaveTime(state, 1000));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(document)));

  assert.deepEqual(loaded.state?.run.lastCombat, lastCombat);
});

test("the branch „Kop w łapę” is tier 4 of „Kopanie” for 3 points, opens the kick and is closed with its tree on a map that suppresses it", () => {
  // decision: D-496 "Each of the seven branches of D-772 stands in the tier of level 4 of its skill"
  // decision: D-772 "Each branch below is no number, has one rank at the price of 3 points and gives what follows its name"
  const branch = BRANCHES.pawKick;
  assert.equal(branch.skill, "kicking");
  assert.equal(branch.tier, 4);
  assert.deepEqual(branch.costs, [3]);
  assert.deepEqual(branch.effect, { kind: "action", action: "kickPaw" });
  assert.deepEqual(SKILLS.kicking.thresholds.slice(-2), [170, 260]);
  assert.deepEqual(ACTIONS.kickPaw.revealedBy, {
    kind: "treeDiscovered",
    skill: "kicking",
  });
  // No map of the data suppresses „Kopanie”, so the test lays one of its own.
  MAPS.noKicking = { ...MAPS.forest, suppresses: ["kicking"] };
  try {
    assert.equal(suppressedActionOn("kickPaw", "noKicking"), true);
  } finally {
    delete MAPS.noKicking;
  }
});
