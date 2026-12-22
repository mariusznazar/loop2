import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { makeState, startOf } from "../../balance/engine.mjs";
import { programFromRules } from "./program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

// A character without nature energy, the craftsman, in each kind of map run: the manual run of
// `send`, the earning loop of `startLoop`, the judging of `judgeOnSeeds` and the balance
// instrument's `startOf`. The expected values are written out by hand from the decisions: the rule
// of „Energia natury poniżej” never starts on the craftsman, whatever number it asks for (D-175), a
// rule with a spell of the mage is passed over (D-120, D-126), and a rule of the survival actions
// the craftsman has starts (D-119, D-120). The mage has nature energy and starts at the cap of 100
// (D-176), so the same condition holds for it and is its control.
//
// The number of a rule is stored past the editor's range of 0 to 100 (D-376), as a saved program may
// hold it (D-213): the test puts the program into the state without the program check, which would
// refuse 101 before the run starts.

const T0 = 1_760_000_000_000;
const MAP = "forest";
const CHARACTER_ID = 1;

const ALWAYS = { kind: "always" };
const WANDER = { kind: "wander" };
const EXPLORE = { kind: "explore" };
const SENSE_MOSS = { kind: "sense", resource: "moss" };
const natureEnergyBelow = (value) => ({ kind: "natureEnergyBelow", value });
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });
const rule = (condition, action) => ({ condition, action });

// The program of the list's first entry, which a new game's team carries, stored as given.
function storing(state, program) {
  return {
    ...state,
    programs: state.programs.map((entry, index) =>
      index === 0 ? { ...entry, program } : entry,
    ),
  };
}

// A knowing game with one character of `archetype` and the program stored; the forest is open.
function gameWith(archetype, program) {
  let state = createCharacter(newKnowingGame(), "Postać", archetype).state;
  state = storing(state, program);
  return withEdgeSolved(state);
}

// The activity of the first pick of a map run: a rule with its id, or the wait of no rule.
function firstActivity(run) {
  return run.current.activity;
}

test("a craftsman's map run never holds „Energia natury poniżej”, whatever number it asks for", () => {
  // decision: D-175 "A character without nature energy has no spells and pays nothing for them, and in its map run the condition „Energia natury poniżej” never holds, whatever number it asks for, while the condition stays in its repertoire."
  for (const value of [30, 100, 101, 1000]) {
    const sentWith = (condition) =>
      send(
        gameWith("craftsman", programFromRules(rule(condition, WANDER))),
        { mapId: MAP, characterId: CHARACTER_ID },
        T0,
      ).state.run;

    const alone = sentWith(natureEnergyBelow(value));
    assert.equal(alone.hasNatureEnergy, false);
    assert.equal(firstActivity(alone).kind, "wait", `alone, ${value}`);

    const inAll = sentWith(all(natureEnergyBelow(value), ALWAYS));
    assert.equal(firstActivity(inAll).kind, "wait", `all, ${value}`);

    const inAny = sentWith(any(natureEnergyBelow(value), ALWAYS));
    assert.equal(firstActivity(inAny).kind, "rule", `any, ${value}`);
  }
});

test("the mage, which has nature energy, holds „Energia natury poniżej 101” at its full start", () => {
  // The control of the case above: the mage starts at the cap of 100, so 101 holds for it.
  // decision: D-176 "A mage starts every map run, a new one and one started by „Restart”, with its nature energy at the cap."
  const run = send(
    gameWith(
      "elementalMage",
      programFromRules(rule(natureEnergyBelow(101), WANDER)),
    ),
    { mapId: MAP, characterId: CHARACTER_ID },
    T0,
  ).state.run;
  assert.equal(run.hasNatureEnergy, true);
  assert.equal(firstActivity(run).kind, "rule");
});

test("a craftsman's map run passes over a rule of the mage's spell and starts its survival rule", () => {
  // Acceptance criterion of the task: with the full Understanding, a craftsman's rules of its
  // survival actions start and its rules with the mage's spells are passed over.
  // decision: D-126 "A program rule of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over whole, as one whose condition lies outside it."
  const program = programFromRules(
    rule(ALWAYS, SENSE_MOSS),
    rule(ALWAYS, EXPLORE),
    rule(ALWAYS, WANDER),
  );
  const sent = (archetype) =>
    send(
      gameWith(archetype, program),
      { mapId: MAP, characterId: CHARACTER_ID },
      T0,
    ).state.run;

  const craftsman = firstActivity(sent("craftsman"));
  assert.equal(craftsman.kind, "rule");
  assert.equal(craftsman.ruleId, 2, "the spell is passed over");

  assert.equal(firstActivity(sent("elementalMage")).ruleId, 1);
});

test("an earning loop of a craftsman never starts a rule of „Energia natury poniżej”", () => {
  let state = createCharacter(newKnowingGame(), "Postać", "craftsman").state;
  state = storing(
    state,
    programFromRules(rule(natureEnergyBelow(101), WANDER)),
  );
  state = completedByAll({ ...state, solvedMaps: ["forestEdge", MAP] });
  const loop = startLoop(state, { mapId: MAP, characterId: CHARACTER_ID }, T0)
    .state.loops[CHARACTER_ID];
  assert.equal(loop.run.hasNatureEnergy, false);
  assert.equal(firstActivity(loop.run).kind, "wait");
});

test("the balance instrument's start of a craftsman passes over the rule of „Energia natury poniżej 101”", () => {
  const state = storing(
    makeState({ archetype: "craftsman" }),
    programFromRules(rule(natureEnergyBelow(101), WANDER)),
  );
  const [character] = state.team.characters;
  const started = startOf(state, MAP, 1, character.skills);
  assert.equal(started.run.hasNatureEnergy, false);
  assert.equal(firstActivity(started.run).kind, "wait");
});

test("createCharacter takes the archetype it is given and refuses one the Understanding does not know", () => {
  const [created] = createCharacter(newKnowingGame(), "Postać", "craftsman")
    .state.team.characters;
  assert.equal(created.archetypeId, "craftsman");

  const [defaulted] = createCharacter(newKnowingGame(), "Postać").state.team
    .characters;
  assert.equal(defaulted.archetypeId, "elementalMage");

  assert.throws(() => createCharacter(newGame(), "Postać", "craftsman"));
  assert.throws(() => createCharacter(newKnowingGame(), "Postać", "dragon"));
});
