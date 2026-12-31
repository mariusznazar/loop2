// No reference program has a fault on its own map with its own trip plan and an empty backpack
// (D-305), and the same check finds the fault of one that lost what saves it.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  fitsSlot,
  gearSlots,
  newGear,
} from "../../dist/browser/sim/character.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { ruleFaults } from "../../dist/browser/sim/rule-faults.js";
import { skillsWithout } from "../../dist/browser/sim/skills.js";
import {
  outsideReason,
  reachOf,
} from "../../dist/browser/sim/understanding.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
} from "./reference-programs.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const rulesOf = (program) => program.groups.flatMap((group) => group.rules);

/** One rank of each branch that opens an action the program uses and of each it names, and no other. */
function skillsFor(program, named) {
  const used = new Set(rulesOf(program).map((one) => one.action.kind));
  const skills = {};
  for (const [id, branch] of Object.entries(BRANCHES)) {
    const opens =
      branch.effect.kind === "action" && used.has(branch.effect.action);
    if (!opens && !named.includes(id)) continue;
    skills[branch.skill] ??= { practice: 0, ranks: {} };
    skills[branch.skill].ranks[id] = 1;
  }
  return skills;
}

/** The gear holding each item of `worn` in the first free slot it fits. */
function gearOf(worn) {
  const gear = newGear();
  for (const item of worn) {
    const free = gearSlots().find(
      (slot) => gear[slot] === null && fitsSlot(item, slot),
    );
    gear[free] = item;
  }
  return gear;
}

/** What the reference program `id` is judged with, and the rules of it that show a reason of their own. */
function judged(id, program = REFERENCE_PROGRAMS[id]) {
  const { branches = [], gear = [] } = REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const mapId = REFERENCE_PROGRAM_MAPS[id];
  const own = skillsFor(program, branches);
  const skills = skillsWithout(own, suppressedOn(mapId));
  const game = newKnowingGame();
  const runner = { id: 0, archetypeId: REFERENCE_PROGRAM_ARCHETYPES[id] };
  const reach = reachOf({
    ...game,
    team: { ...game.team, characters: [runner] },
    run: { mapId, character: { id: 0, skills: own } },
  });
  const backpack = Object.fromEntries(
    Object.keys(ITEMS).map((item) => [item, 0]),
  );
  const faults = ruleFaults({
    program,
    reach,
    skills,
    mapId,
    backpack,
    gear: gearOf(gear),
  });
  const outside = rulesOf(program).filter(
    (one) => outsideReason(reach, one, skills) !== null,
  );
  return { faults, outside };
}

test("no reference program has a fault on its map with its own trip plan", async (t) => {
  for (const id of Object.keys(REFERENCE_PROGRAMS))
    await t.test(id, () => {
      const { faults, outside } = judged(id);
      assert.deepEqual(outside, [], "precondition: every rule is judged");
      assert.deepEqual(faults, {});
    });
});

test("a program that lives on the sticks of the chest has the fault without them", () => {
  const program = structuredClone(REFERENCE_PROGRAMS.forestWorkingS4B2M4F4);
  const craftFire = rulesOf(program).find(
    (one) => one.action.kind === "craftCampfire",
  );
  const stocks = rulesOf(program).find(
    (one) => one.condition.item === "stick" && one.condition.value === 4,
  );
  stocks.condition.value = 3;
  program.tripPlan.take = [];
  assert.deepEqual(judged("forestWorkingS4B2M4F4", program).faults, {
    [craftFire.id]: {
      kind: "threshold",
      item: "stick",
      needed: 6,
      neededBy: "action",
      gatherer: stocks.id,
      below: 3,
    },
  });
});
