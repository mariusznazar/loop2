import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { actionPrice, judgeProgram } from "../../dist/browser/sim/program.js";
import {
  checkProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/programs.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const mapId = "forest";
const map = MAPS[mapId];

const STICK_STRIKE = { kind: "strike", item: "stick" };
const CLUB_STRIKE = { kind: "strike", item: "club" };
const ALWAYS = { kind: "always" };

/** An encounter of a character with a program of one rule: the action given by its kind, or whole. */
function encounter(action, backpack = {}) {
  const program = programFromRules({
    condition: { kind: "always" },
    action: typeof action === "string" ? { kind: action } : action,
  });
  const run = newMapRun(map, 1, program, { mapId, characterId: 1 }).run;
  return {
    run: {
      ...run,
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, ...backpack },
      },
    },
    program,
  };
}

function runWithProgram(program, backpack = {}) {
  const run = newMapRun(map, 1, program, { mapId, characterId: 1 }).run;
  return {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...backpack },
    },
  };
}

test("four stick strikes defeat the wolf after three bites, leaving 79 health", () => {
  // decision: D-140 "Combat goes in turns, the sides exchanging one action each, and the side that attacked strikes first; the needs stand still during combat, and the whole combat costs a fixed number of game minutes"
  // decision: D-140 "A creature acts by pairs of condition and action kept in its data, of the same form as program rules, and an attack interrupts the action under way, which is lost"
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick and the club, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage the weapon's data give, 6 for the stick and 12 for the club, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike"
  // decision: D-144 "The wolf has 24 health and a strike of 7 damage, follows „Zdrowie poniżej 8 → Odskocz; Zawsze → Uderz”, and its dodge gives up its action with no protection"
  // decision: D-146 "The encounter ends immediately when either side reaches zero health: a creature at zero makes a beaten attack, and a character at zero dies of combat in the minute of the turns, before it can answer a lethal strike"
  // decision: D-151 "A side chooses its rule immediately before its action, with the creature using its ordered data pairs and the character using the ordered groups and repertoire of its program"
  const { run, program } = encounter(STICK_STRIKE, { stick: 1 });
  const runBefore = structuredClone(run);
  const programBefore = structuredClone(program);
  const mapBefore = structuredClone(map);
  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.creatureHealth, 0);
  assert.equal(result.characterHealth, 79);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.exchanges.length, 4);
  assert.equal(result.exchanges[3].creatureAction.kind, "dodge");
  assert.equal(result.ruleStarts[1], 4);
  // The empty main hand takes the one stick at the first strike, and the stick stays in the hand.
  assert.equal(result.gear.mainHand, "stick");
  assert.equal(result.backpack.stick, 0);
  assert.equal(run.body.health, 100);
  assert.equal(run.character.backpack.stick, 1);
  assert.deepEqual(run, runBefore);
  assert.deepEqual(program, programBefore);
  assert.deepEqual(map, mapBefore);
  assert.equal(CREATURES.wolf.health, 24);
});

test("eight kicks defeat the wolf after six bites, leaving 58 health", () => {
  // decision: D-140 "Combat goes in turns, the sides exchanging one action each, and the side that attacked strikes first; the needs stand still during combat, and the whole combat costs a fixed number of game minutes"
  // decision: D-140 "A creature acts by pairs of condition and action kept in its data, of the same form as program rules, and an attack interrupts the action under way, which is lost"
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick and the club, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage the weapon's data give, 6 for the stick and 12 for the club, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike"
  // decision: D-144 "The wolf has 24 health and a strike of 7 damage, follows „Zdrowie poniżej 8 → Odskocz; Zawsze → Uderz”, and its dodge gives up its action with no protection"
  // decision: D-146 "The encounter ends immediately when either side reaches zero health: a creature at zero makes a beaten attack, and a character at zero dies of combat in the minute of the turns, before it can answer a lethal strike"
  const { run, program } = encounter("kick");
  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.creatureHealth, 0);
  assert.equal(result.characterHealth, 58);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.exchanges.length, 8);
});

test("no feasible combat rule loses each action and the fifteenth bite kills", () => {
  // decision: D-144 "The wolf has 24 health and a strike of 7 damage, follows „Zdrowie poniżej 8 → Odskocz; Zawsze → Uderz”, and its dodge gives up its action with no protection"
  // decision: D-146 "The encounter ends immediately when either side reaches zero health: a creature at zero makes a beaten attack, and a character at zero dies of combat in the minute of the turns, before it can answer a lethal strike"
  // decision: D-146 "A character that finds no feasible rule whose action it can carry out in combat gives up its action of that turn; every resolved encounter starts the cooldown again, and combat wounds leave the streak as it stands"
  const program = programFromRules();
  const run = runWithProgram(program);
  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.outcome, "characterDied");
  assert.equal(result.characterHealth, 0);
  assert.equal(result.creatureHealth, 24);
  assert.equal(result.exchanges.length, 15);
  assert.ok(
    result.exchanges.every((exchange) => exchange.characterAction === null),
  );
  assert.deepEqual(result.ruleStarts, {});
});

test("a lethal opening strike ends the exchange before the character can act", () => {
  // decision: D-140 "Combat goes in turns, the sides exchanging one action each, and the side that attacked strikes first; the needs stand still during combat, and the whole combat costs a fixed number of game minutes"
  // decision: D-146 "The encounter ends immediately when either side reaches zero health: a creature at zero makes a beaten attack, and a character at zero dies of combat in the minute of the turns, before it can answer a lethal strike"
  const { run, program } = encounter("kick");
  const woundedRun = { ...run, body: { ...run.body, health: 7 } };
  const result = resolveCombat(woundedRun, "wolf", program);

  assert.equal(result.outcome, "characterDied");
  assert.equal(result.characterHealth, 0);
  assert.equal(result.exchanges.length, 1);
  assert.equal(result.exchanges[0].characterAction, null);
  assert.deepEqual(result.ruleStarts, {});
});

test("forty dodges use one refreshed reduction and leave the wolf at 15 health", () => {
  // decision: D-140 "Combat goes in turns, the sides exchanging one action each, and the side that attacked strikes first; the needs stand still during combat, and the whole combat costs a fixed number of game minutes"
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick and the club, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage the weapon's data give, 6 for the stick and 12 for the club, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike"
  // decision: D-144 "Another dodge refreshes that reduction"
  // decision: D-144 "The wolf has 24 health and a strike of 7 damage, follows „Zdrowie poniżej 8 → Odskocz; Zawsze → Uderz”, and its dodge gives up its action with no protection"
  // decision: D-146 "The current data limits an encounter to 40 combat turns, each an exchange with at most one action of each side; if both survive that limit the creature leaves and the attack remains unbeaten"
  const { run, program } = encounter("dodge");
  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.outcome, "creatureDeparted");
  assert.equal(result.creatureHealth, 24);
  assert.equal(result.characterHealth, 15);
  assert.equal(result.exchanges.length, 40);
  assert.equal(result.exchanges[0].creatureAction.damage, 7);
  assert.ok(
    result.exchanges
      .slice(1)
      .every((exchange) => exchange.creatureAction.damage === 2),
  );
});

test("a stick strike without a stick is skipped in favor of the next combat rule", () => {
  // decision: D-92 "One firing of a program rule is the start of its action, so an action lasting many game minutes counts once, and in combat each turn in which the program rule starts a combat action adds one firing to that rule's count"
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick and the club, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage the weapon's data give, 6 for the stick and 12 for the club, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike"
  const program = programFromRules(
    { condition: { kind: "always" }, action: STICK_STRIKE },
    { condition: { kind: "always" }, action: { kind: "kick" } },
  );
  const result = resolveCombat(runWithProgram(program), "wolf", program);

  assert.deepEqual(result.exchanges[0].characterAction, {
    ruleId: 2,
    action: { kind: "kick" },
    refill: false,
    damage: 3,
    creatureHealth: 21,
    characterHealth: 93,
    broke: false,
  });
  assert.deepEqual(result.ruleStarts, { 2: 8 });
});

test("ordinary actions cannot be carried out during combat", () => {
  // decision: D-140 "Combat verbs can be carried out only in combat, and only they can be carried out in it"
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  const result = resolveCombat(runWithProgram(program), "wolf", program);

  assert.equal(result.exchanges[0].characterAction, null);
  assert.deepEqual(result.ruleStarts, {});
});

test("character health conditions are checked after the creature's strike", () => {
  // decision: D-20 "The program chooses again at the next free game minute, and before the character's action in each combat turn"
  // decision: D-92 "One firing of a program rule is the start of its action, so an action lasting many game minutes counts once, and in combat each turn in which the program rule starts a combat action adds one firing to that rule's count"
  // decision: D-151 "The condition „Zdrowie poniżej” compares the acting side’s current health points, and „Przeciwnik ma poniżej” compares its opponent’s current health points, with strict less-than comparison; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  // decision: D-151 "A side chooses its rule immediately before its action, with the creature using its ordered data pairs and the character using the ordered groups and repertoire of its program"
  const program = programFromRules({
    condition: { kind: "healthBelow", value: 94 },
    action: { kind: "kick" },
  });
  const result = resolveCombat(runWithProgram(program), "wolf", program);

  assert.equal(result.exchanges[0].creatureAction.characterHealth, 93);
  assert.equal(result.exchanges[0].characterAction.action.kind, "kick");
  assert.equal(result.ruleStarts[1], 8);
});

test("combat checks group conditions in order against post-strike health", () => {
  // decision: D-92 "One firing of a program rule is the start of its action, so an action lasting many game minutes counts once, and in combat each turn in which the program rule starts a combat action adds one firing to that rule's count"
  // decision: D-151 "The condition „Zdrowie poniżej” compares the acting side’s current health points, and „Przeciwnik ma poniżej” compares its opponent’s current health points, with strict less-than comparison; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  // decision: D-151 "A side chooses its rule immediately before its action, with the creature using its ordered data pairs and the character using the ordered groups and repertoire of its program"
  const always = { kind: "always" };
  const kick = { kind: "kick" };
  const program = {
    groups: [
      {
        id: 1,
        name: "Wounded",
        condition: { kind: "healthBelow", value: 94 },
        rules: [{ id: 11, condition: always, action: kick }],
      },
      {
        id: 2,
        name: "Fallback",
        condition: always,
        rules: [{ id: 22, condition: always, action: kick }],
      },
    ],
    nextGroupId: 3,
    nextRuleId: 23,
  };
  const result = resolveCombat(runWithProgram(program), "wolf", program);

  assert.equal(result.exchanges[0].characterAction.ruleId, 11);
  assert.equal(result.ruleStarts[11], 8);
  assert.equal(result.ruleStarts[22], undefined);
});

// invariant: program-rule-pick
// A false group must be skipped, while a true
// earlier group wins. The first bite leaves 100 - 7 = 93 health.
// Sources: D-23, D-144.
test("combat skips a false first group and selects it when its condition holds", () => {
  // decision: D-151 "The condition „Zdrowie poniżej” compares the acting side’s current health points, and „Przeciwnik ma poniżej” compares its opponent’s current health points, with strict less-than comparison; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  // decision: D-151 "A side chooses its rule immediately before its action, with the creature using its ordered data pairs and the character using the ordered groups and repertoire of its program"
  for (const [threshold, expectedAction, expectedWolfHealth] of [
    [50, "kick", 21],
    [94, "dodge", 24],
  ]) {
    const program = {
      groups: [
        {
          id: 1,
          name: "Wounded",
          condition: { kind: "healthBelow", value: threshold },
          rules: [
            { id: 1, condition: { kind: "always" }, action: { kind: "dodge" } },
          ],
        },
        {
          id: 2,
          name: "Fallback",
          condition: { kind: "always" },
          rules: [
            { id: 2, condition: { kind: "always" }, action: { kind: "kick" } },
          ],
        },
      ],
      nextGroupId: 3,
      nextRuleId: 3,
    };
    const result = resolveCombat(runWithProgram(program), "wolf", program);
    const first = result.exchanges[0];
    assert.equal(first.creatureAction.characterHealth, 93);
    assert.equal(first.characterAction.action.kind, expectedAction);
    assert.equal(first.characterAction.creatureHealth, expectedWolfHealth);
  }
});

// invariant: program-rule-pick
// A false rule passes to the next rule within the
// same group. The wolf still has 24 health before the character's first action.
// Sources: D-23, D-144.
test("combat skips a false first rule and selects it when its condition holds", () => {
  // decision: D-151 "The condition „Zdrowie poniżej” compares the acting side’s current health points, and „Przeciwnik ma poniżej” compares its opponent’s current health points, with strict less-than comparison; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  // decision: D-151 "A side chooses its rule immediately before its action, with the creature using its ordered data pairs and the character using the ordered groups and repertoire of its program"
  for (const [threshold, expectedAction, expectedWolfHealth] of [
    [10, "kick", 21],
    [25, "dodge", 24],
  ]) {
    const program = programFromRules(
      {
        condition: { kind: "opponentHealthBelow", value: threshold },
        action: { kind: "dodge" },
      },
      { condition: { kind: "always" }, action: { kind: "kick" } },
    );
    const result = resolveCombat(runWithProgram(program), "wolf", program);
    assert.equal(
      result.exchanges[0].characterAction.action.kind,
      expectedAction,
    );
    assert.equal(
      result.exchanges[0].characterAction.creatureHealth,
      expectedWolfHealth,
    );
  }
});

/**
 * A map run at its start whose character holds `gear` over its empty gear, carries `backpack` pieces
 * and has the `skills` given over its own.
 */
function armed(program, { gear = {}, backpack = {}, skills = {} } = {}) {
  const run = runWithProgram(program, backpack);
  return {
    ...run,
    character: {
      ...run.character,
      gear: { ...run.character.gear, ...gear },
      skills: { ...run.character.skills, ...skills },
    },
  };
}

/** The skills of a character that bought `ranks` ranks of „Mocniejszy cios”. */
const strongerStrike = (ranks) => ({
  oneHandedCombat: { practice: 0, ranks: { strongerStrike: ranks } },
});

/** The first rule of `program` as the combat pick judges it at the wolf's full health. */
function judgedInCombat(run, program) {
  return judgeProgram(run, program, {
    combat: { health: 100, opponentHealth: 24 },
  }).rules[1];
}

test("a club strike deals 12, so two strikes defeat the wolf after two bites, leaving 86 health", () => {
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick and the club, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage the weapon's data give, 6 for the stick and 12 for the club, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike"
  // decision: D-144 "The wolf has 24 health and a strike of 7 damage, follows „Zdrowie poniżej 8 → Odskocz; Zawsze → Uderz”, and its dodge gives up its action with no protection"
  const program = programFromRules({ condition: ALWAYS, action: CLUB_STRIKE });
  const run = armed(program, { gear: { mainHand: "club" } });
  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.characterHealth, 86);
  assert.deepEqual(
    result.exchanges.map((exchange) => exchange.characterAction.damage),
    [12, 12],
  );
  assert.deepEqual(
    result.exchanges.map((exchange) => exchange.characterAction.creatureHealth),
    [12, 0],
  );
  assert.equal(result.gear.mainHand, "club");
});

test("each bought rank of „Mocniejszy cios” adds 2 damage to a strike with any weapon", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick and the club, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage the weapon's data give, 6 for the stick and 12 for the club, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike"
  for (const [weapon, ranks, damage] of [
    ["club", 1, 14],
    ["club", 2, 16],
    ["stick", 1, 8],
    ["stick", 4, 14],
  ]) {
    const program = programFromRules({
      condition: ALWAYS,
      action: { kind: "strike", item: weapon },
    });
    const run = armed(program, {
      gear: { mainHand: weapon },
      skills: strongerStrike(ranks),
    });
    const first = resolveCombat(run, "wolf", program).exchanges[0]
      .characterAction;

    assert.equal(first.damage, damage, `${weapon} with ${ranks} ranks`);
    assert.equal(first.creatureHealth, 24 - damage);
  }
});

test("a strike grows „Walka bronią jednoręczną” with every target, one practice for each strike dealt", () => {
  // decision: D-150 "„Uderz — {rzecz}”, with every target, grows „Walka bronią jednoręczną”, „Kopnij” grows „Kopanie”"
  for (const [weapon, strikes] of [
    ["stick", 4],
    ["club", 2],
  ]) {
    const program = programFromRules({
      condition: ALWAYS,
      action: { kind: "strike", item: weapon },
    });
    const run = armed(program, { gear: { mainHand: weapon } });
    const result = resolveCombat(run, "wolf", program);

    assert.deepEqual(result.practice, { oneHandedCombat: strikes }, weapon);
  }
});

test("a strike with another weapon in the main hand is not carried out, and its reason names the weapon in the hand", () => {
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick and the club, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage the weapon's data give, 6 for the stick and 12 for the club, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike"
  // decision: D-380 "„Uderz — {rzecz}” is short of a thing where the weapon it names lies neither in the main hand nor in the backpack (D-457), „brakuje 1 × {rzecz}”, and with another weapon in the main hand it reads „w ręku: {rzecz}”, {rzecz} being the weapon in the hand."
  // decision: D-144 "In combat the character can use „Załóż — {rzecz}” (D-458) as well, which takes one of its turns, and a program swaps the weapon in the main hand by it, the strike swapping none."
  const pieces = { stick: 1, club: 1 };
  for (const [named, inHand, reason] of [
    [STICK_STRIKE, "club", "w ręku: tłuk"],
    [CLUB_STRIKE, "stick", "w ręku: patyk"],
  ]) {
    const program = programFromRules(
      { condition: ALWAYS, action: named },
      { condition: ALWAYS, action: { kind: "kick" } },
    );
    const run = armed(program, {
      gear: { mainHand: inHand },
      backpack: pieces,
    });
    const result = resolveCombat(run, "wolf", program);

    assert.deepEqual(judgedInCombat(run, program), { bar: "blocked", reason });
    assert.deepEqual(result.exchanges[0].characterAction, {
      ruleId: 2,
      action: { kind: "kick" },
      refill: false,
      damage: 3,
      creatureHealth: 21,
      characterHealth: 93,
      broke: false,
    });
    assert.deepEqual(result.ruleStarts, { 2: 8 });
    // The strike swaps no weapon: the hand and the backpack stay as they were.
    assert.equal(result.gear.mainHand, inHand);
    assert.equal(result.backpack.stick, 1);
    assert.equal(result.backpack.club, 1);
  }
});

test("a strike names the lack of its weapon only where it lies neither in the main hand nor in the backpack, and takes it from no other slot", () => {
  // decision: D-380 "„Uderz — {rzecz}” is short of a thing where the weapon it names lies neither in the main hand nor in the backpack (D-457), „brakuje 1 × {rzecz}”, and with another weapon in the main hand it reads „w ręku: {rzecz}”, {rzecz} being the weapon in the hand."
  // decision: D-456 "„Uderz — {rzecz}” takes its weapon from the main hand and from no other slot."
  for (const [named, gear, backpack, reason] of [
    [CLUB_STRIKE, {}, { stick: 1 }, "brakuje 1 × tłuk"],
    [STICK_STRIKE, {}, { club: 1 }, "brakuje 1 × patyk"],
    [CLUB_STRIKE, { pocket1: "club" }, {}, "brakuje 1 × tłuk"],
    // The state of the hand comes before the lack, though the weapon named lies nowhere.
    [STICK_STRIKE, { mainHand: "club" }, {}, "w ręku: tłuk"],
  ]) {
    const program = programFromRules({ condition: ALWAYS, action: named });
    const run = armed(program, { gear, backpack });
    const result = resolveCombat(run, "wolf", program);

    assert.deepEqual(
      judgedInCombat(run, program),
      { bar: "blocked", reason },
      reason,
    );
    assert.ok(result.exchanges.every((exchange) => !exchange.characterAction));
    assert.deepEqual(result.gear, run.character.gear);
    assert.deepEqual(result.backpack, run.character.backpack);
  }
});

test("a strike at an empty main hand takes the weapon it names from the backpack into the hand and strikes in the same turn, leaving the other weapon", () => {
  // decision: D-457 "That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own."
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick and the club, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage the weapon's data give, 6 for the stick and 12 for the club, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike"
  for (const [named, damage, wolf, taken, left] of [
    [CLUB_STRIKE, 12, 12, "club", "stick"],
    [STICK_STRIKE, 6, 18, "stick", "club"],
  ]) {
    const program = programFromRules({ condition: ALWAYS, action: named });
    const run = armed(program, { backpack: { stick: 1, club: 1 } });
    const result = resolveCombat(run, "wolf", program);

    assert.deepEqual(result.exchanges[0].characterAction, {
      ruleId: 1,
      action: named,
      refill: true,
      damage,
      creatureHealth: wolf,
      characterHealth: 93,
      broke: false,
    });
    assert.equal(result.exchanges[1].characterAction.refill, false);
    assert.equal(result.gear.mainHand, taken);
    assert.equal(result.backpack[taken], 0);
    assert.equal(result.backpack[left], 1);
  }
});

test("a weapon laid on the data is a target of the strike and deals the damage its own row gives", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick and the club, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage the weapon's data give, 6 for the stick and 12 for the club, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike"
  assert.ok(!Object.hasOwn(ITEMS, "mace"), "precondition: no mace in the data");
  ITEMS.mace = {
    name: "maczuga",
    plural: { few: "maczugi", many: "maczug" },
    icon: "wood-club",
    iconTitle: "Wood club icon",
    revealedBy: { kind: "gathered", item: "stone" },
    fits: "mainHand",
    weapon: { damage: 20 },
  };
  try {
    const mace = { kind: "strike", item: "mace" };
    assert.deepEqual(itemTargets("strike"), ["stick", "club", "mace"]);
    const program = programFromRules({ condition: ALWAYS, action: mace });
    assert.deepEqual(
      checkProgram(program, null).groups[0].rules[0].action,
      mace,
    );
    const run = armed(program, {
      backpack: { mace: 1 },
      skills: strongerStrike(1),
    });
    const first = resolveCombat(run, "wolf", program).exchanges[0]
      .characterAction;

    assert.equal(first.damage, 22);
    assert.equal(first.creatureHealth, 2);
    assert.equal(first.refill, true);
  } finally {
    delete ITEMS.mace;
  }
});

test("the program check accepts the strike with a weapon of the data and refuses it with any other target or none", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  assert.deepEqual(itemTargets("strike"), ["stick", "club"]);
  for (const item of ["stick", "club"]) {
    const accepted = checkProgram(
      programFromRules({
        condition: ALWAYS,
        action: { kind: "strike", item },
      }),
      null,
    );
    assert.deepEqual(accepted.groups[0].rules[0].action, {
      kind: "strike",
      item,
    });
  }
  for (const action of [
    { kind: "strike" },
    { kind: "strike", item: "rope" },
    { kind: "strike", item: "stone" },
    { kind: "strike", item: "bandage" },
    { kind: "strike", item: "berry" },
    { kind: "strike", item: "sword" },
    { kind: "strike", item: 7 },
    // The kind that stood for the stick alone is off the closed list.
    { kind: "strikeWithStick" },
  ]) {
    assert.throws(
      () => checkProgram(programFromRules({ condition: ALWAYS, action }), null),
      ProgramCheckError,
      JSON.stringify(action),
    );
  }
});

test("a strike has no price: it uses up no piece and no nature energy, whatever its target", () => {
  for (const item of ["stick", "club"])
    assert.deepEqual(actionPrice("strike", {}, item), {
      pieces: [],
      natureEnergy: 0,
    });
});
