// „Opraw — {tusza}” on a map: the cook alone takes a carcass out of the backpack and puts its meat in
// (D-1311, D-1313, D-479). It asks for no fire and no tool, and an attack breaks it off with the carcass
// kept. The meeting of the cook brings it (D-1017). Every number below is written out from the decisions
// and the task: 20 minutes, 3 pieces of meat from a wolf, 5 from a bear.
import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { madeBy } from "../../dist/browser/sim/action-products.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import {
  checkProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { newSkills, practiced } from "../../dist/browser/sim/skills.js";
import { actionOutsideReason } from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const forest = MAPS.forest;
const REAL_MS = 1_760_000_000_000;
const ALWAYS = { kind: "always" };
const dress = (item) => ({ kind: "dress", item });
const DRESS_WOLF = dress("wolfCarcass");
const rule = (action) => ({ condition: ALWAYS, action });
const program = (...actions) => programFromRules(...actions.map(rule));

/** A map run of Las of a cook at minute 0 whose backpack holds `pieces` and nothing else. */
function cookRun(pieces, seed = 1) {
  const { run } = newMapRun(
    forest,
    seed,
    program(),
    { mapId: "forest", characterId: 1 },
    {
      skills: newSkills(ARCHETYPES.cook.predispositions),
      hasNatureEnergy: false,
    },
  );
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    character: { ...run.character, backpack: { ...empty, ...pieces } },
  };
}

/** `run` after it picks „Opraw” of `item` and carries it to its end, one minute at a time. */
function dressed(run, item) {
  let current = pickActivity(run, program(dress(item))).run;
  assert.deepEqual(
    current.current.activity.action,
    dress(item),
    "precondition",
  );
  const { endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, forest, program()).run;
  return current;
}

test("„Opraw” is a food action of 20 minutes between „Ugotuj w garnku” and „Nakarm”, whose targets are the two carcasses", () => {
  // decision: D-290 "„Idź — podopieczni” stands right after „Idź — piec” in Ruch, „Opraw” and „Nakarm” in this order right after „Ugotuj w garnku” in Żywność, and the condition „Sytość podopiecznych” right after „Sytość” in Ciało."
  const { label, group, minutes, icon, plate } = ACTIONS.dress;
  assert.deepEqual(
    { label, group, minutes, icon, plate },
    {
      label: "Opraw",
      group: "food",
      minutes: 20,
      icon: "cleaver",
      plate: "fire",
    },
  );
  const food = Object.keys(ACTIONS).filter(
    (kind) => ACTIONS[kind].group === "food",
  );
  assert.deepEqual(food.slice(food.indexOf("cookPot")), [
    "cookPot",
    "dress",
    "feed",
  ]);
  assert.deepEqual(itemTargets("dress"), ["wolfCarcass", "bearCarcass"]);
});

test("„Opraw” is priced by one carcass and makes 3 pieces of meat of a wolf, 5 of a bear", () => {
  assert.deepEqual(actionPrice("dress", {}, "bearCarcass"), {
    pieces: [{ item: "bearCarcass", count: 1 }],
    natureEnergy: 0,
  });
  assert.deepEqual(madeBy(DRESS_WOLF), { item: "meat", count: 3 });
  assert.deepEqual(madeBy(dress("bearCarcass")), { item: "meat", count: 5 });
});

test("the program check takes „Opraw” of a carcass alone", () => {
  const checked = checkProgram(program(DRESS_WOLF), null);
  assert.deepEqual(checked.groups[0].rules[0].action, DRESS_WOLF);
  assert.throws(
    () => checkProgram(program(dress("meat")), null),
    ProgramCheckError,
  );
});

test("„Opraw” needs the carcass and neither a fire nor a tool", () => {
  // decision: D-1313 "The dressing, „Opraw — {tusza}”, which the cook alone carries out (D-479), needs its carcass and neither a knife nor another tool nor a fire, on a map and at the camp."
  const run = cookRun({ wolfCarcass: 1 });
  assert.deepEqual(run.campfires, [], "precondition: no campfire");
  assert.equal(actionRefusal(run, DRESS_WOLF), null);
  assert.equal(
    actionRefusal(cookRun({}), DRESS_WOLF),
    "brakuje 1 × tusza wilka",
  );
});

test("„Opraw” takes the carcass and gives the meat only as its 20th minute ends", () => {
  // decision: D-1311 "There is one „mięso” and one „suszone mięso”, the same from a wolf and from a bear, and the carcass of a bear gives more pieces of meat than that of a wolf."
  let run = pickActivity(cookRun({ wolfCarcass: 1 }), program(DRESS_WOLF)).run;
  while (run.minute < 19) run = stepMinute(run, forest, program()).run;
  assert.equal(run.character.backpack.wolfCarcass, 1);
  assert.equal(run.character.backpack.meat, 0);
  run = stepMinute(run, forest, program()).run;
  assert.equal(run.character.backpack.wolfCarcass, 0);
  assert.equal(run.character.backpack.meat, 3);

  const bear = dressed(cookRun({ bearCarcass: 1 }), "bearCarcass");
  assert.equal(bear.character.backpack.bearCarcass, 0);
  assert.equal(bear.character.backpack.meat, 5);
});

test("a finished „Opraw” adds one practice to „Oprawianie”, whatever the pieces of meat", () => {
  // decision: D-479 "Each finished dressing grows „Oprawianie” (D-1312), a skill among the predispositions of the cook alone, whatever the number of pieces."
  const run = dressed(cookRun({ bearCarcass: 1 }), "bearCarcass");
  assert.equal(run.practice.dressing, 1);
  assert.deepEqual(practiced({}, "dress", "wolfCarcass"), { dressing: 1 });
});

test("an attack breaks „Opraw” off with the carcass kept, and the next one takes 20 minutes again", () => {
  // decision: D-1313 "The carcass goes when the dressing ends, together with the coming of the meat, so an attack that breaks the dressing off costs no carcass, and the next dressing takes its whole time again."
  const game = setProgram(
    createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala")
      .state,
    program({ kind: "kick" }),
  ).state;
  const sent = send(
    game,
    { mapId: "forestDeep", characterId: 1 },
    REAL_MS,
  ).state;
  const before = pickActivity(
    {
      ...sent.run,
      minute: 180,
      // The seed of the generator of attacks that draws an attack in minute 181.
      attackRandom: 35,
      character: {
        ...sent.run.character,
        backpack: { ...sent.run.character.backpack, wolfCarcass: 1 },
      },
    },
    program(DRESS_WOLF),
  ).run;
  assert.deepEqual(before.current.activity.action, DRESS_WOLF, "precondition");
  const { state, events } = advanceMinutes({ ...sent, run: before }, 1);
  assert.equal(events[0].kind, "attacked", "precondition");
  assert.equal(state.run.current, null);
  assert.equal(state.run.character.backpack.wolfCarcass, 1);
  assert.equal(state.run.character.backpack.meat, 0);
  const again = pickActivity(
    { ...state.run, activeCombat: null },
    program(DRESS_WOLF),
  ).run.current;
  assert.equal(again.endMinute - again.startMinute, 20);
});

test("a character that is no cook is told „robi to kucharz”, and the cook is not", () => {
  // decision: D-1313 "The dressing, „Opraw — {tusza}”, which the cook alone carries out (D-479), needs its carcass and neither a knife nor another tool nor a fire, on a map and at the camp."
  const reasonFor = (archetype) => {
    let state = withEdgeSolved({
      ...newGame(),
      understanding: fullUnderstanding(),
    });
    state = setProgram(state, program(DRESS_WOLF)).state;
    state = createCharacter(state, "Ala", archetype).state;
    const sent = send(state, { mapId: "forest", characterId: 1 }, REAL_MS);
    return actionOutsideReason(sent.state, DRESS_WOLF);
  };
  assert.equal(reasonFor("elementalMage"), "robi to kucharz");
  assert.equal(reasonFor("craftsman"), "robi to kucharz");
  assert.equal(reasonFor("cook"), null);
});

test("the meeting of the cook brings „Opraw” and its tree", () => {
  // decision: D-1017 "The meeting brings the dressing of carcasses as well, „Opraw” (D-1313), and with it its tree „Oprawianie” (D-1312, D-195)."
  const full = fullUnderstanding();
  const understanding = {
    ...full,
    archetypes: ["elementalMage"],
    trees: full.trees.filter((id) => id !== "dressing"),
    actions: full.actions.filter((kind) => kind !== "dress"),
  };
  const solved = {
    ...newGame(),
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
  };
  const state = {
    ...setProgram(
      createCharacter(solved, "Ala").state,
      program({ kind: "explore" }),
    ).state,
    understanding,
  };
  const sent = send(
    state,
    { mapId: "forestDeep", characterId: 1 },
    REAL_MS,
  ).state;
  const before = advanceMinutes(sent, 19).state.understanding;
  assert.equal(before.actions.includes("dress"), false, "precondition");
  const met = advanceMinutes(sent, 20).state;
  assert.deepEqual(met.discovery.archetypes, ["cook"], "precondition");
  assert.ok(met.understanding.actions.includes("dress"));
  assert.ok(met.understanding.trees.includes("dressing"));
});

test("a cook with one carcass on „Wynieś” who dresses at once takes the carcass of the next wolf too", () => {
  const rules = {
    ...program(DRESS_WOLF, { kind: "kick" }),
    tripPlan: { take: [], bring: [{ item: "wolfCarcass", count: 1 }] },
  };
  const wolfFalls = (run) =>
    stepMinute(
      {
        ...run,
        // Each wolf meets a healed cook: the fight is not what the case is about.
        body: { ...run.body, health: 100 },
        current: null,
        activeCombat: {
          creatureId: "wolf",
          attackMinute: run.minute,
          resolveMinute: run.minute + 1,
        },
      },
      forest,
      rules,
    ).run;

  let run = wolfFalls(cookRun({}));
  assert.equal(run.character.backpack.wolfCarcass, 1, "precondition");
  run = dressed(run, "wolfCarcass");
  assert.equal(run.character.backpack.meat, 3);
  run = wolfFalls(run);
  assert.equal(run.character.backpack.wolfCarcass, 1);
});
