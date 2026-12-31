// „Rzuć — {broń}” (D-772, D-774): the throw that the branch „Rzut bronią” opens. It always hits, deals
// twice the damage of the piece thrown, and the piece is lost. Every number below is written out by
// hand: a club deals 12, a stone knife 8, a fang knife 10 and a spear 14, so they throw for 24, 16, 20
// and 28; the fox has 24 health, no defence and bites for 3 and 8; the bear has 66, strikes for 7, 7
// and 24 and strikes back for 15 at a strike, while its 100 stamina last, of which 50 come back a round.
import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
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
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { actionRefusal, judgeProgram } from "../../dist/browser/sim/program.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { suppressedAction } from "../../dist/browser/sim/understanding.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const ALWAYS = { kind: "always" };
const throwing = (item) => ({ kind: "throwWeapon", item });
const rules = (...actions) =>
  programFromRules(...actions.map((action) => ({ condition: ALWAYS, action })));
/** 550 practice give „Walka bronią jednoręczną” level 6 and the points of the branches. */
const skillsOf = (ranks) => ({
  oneHandedCombat: { practice: 550, ranks: { weaponThrow: 1, ...ranks } },
});

const DAMAGE = { club: 12, stoneKnife: 8, fangKnife: 10, spear: 14 };
const piece = (kind, fields) => ({
  kind,
  numbers: { damage: DAMAGE[kind], blows: 20 },
  wear: 0,
  ...fields,
});

/** A run of forest at its start: `hand` in the main hand and the pieces `pack` in the backpack. */
function fighting(
  program,
  { hand = null, pack = [], health = 500, ranks = {} } = {},
) {
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills: skillsOf(ranks) },
  );
  const { gear, gearPieces, backpack } = run.character;
  const held = Object.fromEntries(
    Object.keys(DAMAGE).map((kind) => [
      kind,
      pack.filter((each) => each.kind === kind).length,
    ]),
  );
  return {
    ...run,
    body: { ...run.body, health },
    character: {
      ...run.character,
      gear: { ...gear, mainHand: hand?.kind ?? null },
      gearPieces: { ...gearPieces, mainHand: hand },
      backpack: { ...backpack, ...held },
      backpackPieces: [...pack],
    },
  };
}

const fight = (creature, program, fields) =>
  resolveCombat(fighting(program, fields), creature, program);

/** The creature's health after each of the character's actions. */
const healths = (result) =>
  result.exchanges.flatMap((turn) =>
    turn.characterAction ? [turn.characterAction.creatureHealth] : [],
  );

test("a thrown stone knife takes twice its damage from the bear and is gone", () => {
  // decision: D-150 "„Rzuć — {broń}”, with every target, grows „Walka bronią jednoręczną”."
  // decision: D-774 "It deals twice the damage of the piece thrown, to which „Mocniejszy cios” adds nothing and from which the wear of the piece takes nothing."
  // decision: D-774 "The piece is lost, whatever comes of the encounter: it goes to no backpack, to no chest and onto no tile."
  const program = rules(throwing("stoneKnife"));
  const result = fight("bear", program, { hand: piece("stoneKnife") });

  const [first, second] = result.exchanges;
  assert.equal(first.characterAction.damage, 16);
  assert.equal(first.characterAction.creatureHealth, 50);
  assert.equal(first.characterAction.refill, false);
  assert.equal(first.characterAction.broke, false);
  assert.equal(second.characterAction, null);
  assert.equal(result.gear.mainHand, null);
  assert.equal(result.gearPieces.mainHand, null);
  assert.equal(result.backpack.stoneKnife, 0);
  assert.deepEqual(result.backpackPieces, []);
  assert.deepEqual(result.practice, { oneHandedCombat: 1 });
});

test("each made weapon of wood, stone and fang can be thrown and the stick cannot", () => {
  const lost = ["club", "stoneKnife", "fangKnife", "spear"].map((kind) => {
    const result = fight("bear", rules(throwing(kind)), { hand: piece(kind) });
    return 66 - result.creatureHealth;
  });

  assert.deepEqual(lost, [24, 16, 20, 28]);
  assert.deepEqual([...itemTargets("throwWeapon")].sort(), [
    "club",
    "fangKnife",
    "spear",
    "stoneKnife",
    "sword",
  ]);
  assert.throws(
    () => checkProgram(rules(throwing("stick")), null),
    /not a target of the action kind throwWeapon/,
  );
});

test("an empty hand takes the weapon that came first, and the next throw takes the next", () => {
  // decision: D-774 "The weapon flies from the main hand, and into an empty main hand it comes from the backpack in the same turn, the piece that came there first (D-457, D-474), while with another weapon in the hand the throw is not carried out, as „Uderz” is not."
  const nine = piece("stoneKnife", { numbers: { damage: 9, blows: 20 } });
  const program = rules(throwing("stoneKnife"));
  const result = fight("bear", program, { pack: [piece("stoneKnife"), nine] });

  const [first, second] = result.exchanges;
  assert.equal(first.characterAction.refill, true);
  assert.equal(second.characterAction.refill, true);
  assert.deepEqual(healths(result), [50, 32]);
  assert.equal(result.backpack.stoneKnife, 0);
  assert.deepEqual(result.backpackPieces, []);
});

test("the throw is refused as „Uderz” is, and outside a fight it is refused too", () => {
  const program = rules(throwing("stoneKnife"));
  const judged = (fields) =>
    judgeProgram(fighting(program, fields), program, {
      combat: { health: 500, opponentHealth: 70 },
    }).rules[1];

  assert.deepEqual(
    judged({ hand: piece("club"), pack: [piece("stoneKnife")] }),
    {
      bar: "blocked",
      reason: "w ręku: tłuk",
    },
  );
  assert.deepEqual(judged({}), {
    bar: "blocked",
    reason: "brakuje 1 × kamienny nóż",
  });
  assert.equal(
    actionRefusal(
      fighting(program, { hand: piece("stoneKnife") }),
      throwing("stoneKnife"),
    ),
    "tylko w walce",
  );
});

test("„Mocniejszy cios” does nothing for a throw", () => {
  const program = rules(throwing("stoneKnife"));
  const result = fight("bear", program, {
    hand: piece("stoneKnife"),
    ranks: { strongerStrike: 4 },
  });

  assert.equal(result.exchanges[0].characterAction.damage, 16);
});

test("a piece with one blow left throws for its full damage", () => {
  const worn = piece("club", { wear: 19 });
  const result = fight("bear", rules(throwing("club")), { hand: worn });

  assert.equal(result.exchanges[0].characterAction.damage, 24);
  assert.equal(result.gearPieces.mainHand, null);
  assert.deepEqual(result.backpackPieces, []);
});

test("throwing first and then striking with a club loses what the table says", () => {
  const lost = (kind, count) =>
    ["fox", "bear"].map((creature) => {
      const program = rules(throwing(kind), { kind: "strike", item: "club" });
      const thrown = Array.from({ length: count }, () => piece(kind));
      // The club to strike with is held back where the thrown weapons are knives.
      const pack = kind === "club" ? thrown : [...thrown, piece("club")];
      const result = fight(creature, program, { pack });
      assert.equal(result.outcome, "creatureDefeated", creature);
      return 500 - result.characterHealth;
    });

  // Three clubs beat the bear before its third blow; after knives the club strikes meet its blows back.
  assert.deepEqual(lost("club", 3), [0, 14]);
  assert.deepEqual(lost("stoneKnife", 3), [3, 60]);
  assert.deepEqual(lost("stoneKnife", 1), [3, 82]);
});

test("the record of a fight with a throw is saved and loaded as it was", () => {
  const program = rules(throwing("stoneKnife"));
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
    result: resolveCombat(
      fighting(program, { pack: [piece("stoneKnife")] }),
      "wolf",
      program,
    ),
  };
  const state = { ...sent, run: { ...sent.run, lastCombat } };

  const document = savedGame(withSaveTime(state, 1000));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(document)));

  assert.deepEqual(loaded.state?.run.lastCombat, lastCombat);
});

test("a throw that carried the power of the weapon is loaded, and refused where it beat the creature", () => {
  // decision: D-791 "The power of a weapon acts at the first blow of „Uderz” or throw of „Rzuć” with it at which nothing makes the power wait, after the damage of the blow and while the creature lives"
  // Catches a reader of saved games that knows the power of a strike alone and refuses the game's own save.
  const program = rules(throwing("stoneKnife"));
  const game = setProgram(
    createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala")
      .state,
    program,
  ).state;
  const sent = send(game, { mapId: "forestDeep", characterId: 1 }, 1000).state;
  // The throw deals 24: less than the health of the bear and all that the fox has.
  const thrown = piece("stoneKnife", {
    numbers: { damage: 12, blows: 20 },
    enchantment: { kind: "ember", value: 5 },
  });
  const recordOf = (creatureId) => ({
    creatureId,
    attackMinute: 0,
    resolveMinute: 0,
    result: resolveCombat(
      fighting(program, { pack: [thrown] }),
      creatureId,
      program,
    ),
  });
  const load = (lastCombat) =>
    loadSavedGame(
      JSON.parse(
        JSON.stringify(
          savedGame(
            withSaveTime({ ...sent, run: { ...sent.run, lastCombat } }, 1000),
          ),
        ),
      ),
    );

  const survived = recordOf("bear");
  assert.equal(
    survived.result.exchanges[0].characterAction.power,
    "ember",
    "precondition",
  );
  assert.deepEqual(load(survived).state?.run.lastCombat, survived);
  const beaten = recordOf("fox");
  assert.equal(beaten.result.outcome, "creatureDefeated", "precondition");
  assert.ok(load(beaten).ok, "precondition");
  beaten.result.exchanges[0].characterAction.power = "ember";
  assert.equal(load(beaten).ok, false);
});

test("the branch „Rzut bronią” is tier 4 of the one-handed tree for 3 points and opens the throw", () => {
  // decision: D-496 "Each of the six branches of D-772 stands in the tier of level 4 of its skill"
  // decision: D-772 "Each branch below is no number, has one rank at the price of 3 points and gives what follows its name"
  const branch = BRANCHES.weaponThrow;
  assert.equal(branch.skill, "oneHandedCombat");
  assert.equal(branch.tier, 4);
  assert.deepEqual(branch.costs, [3]);
  assert.deepEqual(branch.effect, { kind: "action", action: "throwWeapon" });
  assert.deepEqual(SKILLS.oneHandedCombat.thresholds.slice(-2), [550, 870]);
  assert.deepEqual(ACTIONS.throwWeapon.revealedBy, {
    kind: "treeDiscovered",
    skill: "oneHandedCombat",
  });
  assert.deepEqual(actionPrice("throwWeapon", {}, "stoneKnife"), {
    pieces: [{ item: "stoneKnife", count: 1 }],
    natureEnergy: 0,
  });
  // No map of the data suppresses the one-handed tree, so the test lays one of its own.
  MAPS.noWeapons = { ...MAPS.forest, suppresses: ["oneHandedCombat"] };
  try {
    assert.equal(
      suppressedAction("throwWeapon", suppressedOn("noWeapons")),
      true,
    );
  } finally {
    delete MAPS.noWeapons;
  }
});
