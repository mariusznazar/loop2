// The reference program of „Zbocze — kuźnia pod granią”: a craftsman brings twelve pieces of ore from home,
// warms at the furnace, takes the hides of the wolves that attack him there and makes a sword and a
// breastplate (D-997).
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { advanceMinutes, send } from "../../dist/browser/sim/game.js";
import { craftsmanGame } from "./furnace-fixture.mjs";
import {
  REFERENCE_PROGRAM_NEEDS,
  slopeForgeArms,
} from "./reference-programs.mjs";

const SENT = { mapId: "slopeForge", characterId: 1 };
const FIRST_REAL_MS = 1_760_000_000_000;
/** A streak that a loss of health breaks starts again, so a map run may end long after minute 240. */
const MINUTES = 3000;
/** The seeds, each the send of one real time, named here: the program solves the map on each. */
const SEEDS = [3, 6, 9];
/** Practice near that which the maps before this one give a craftsman (D-438), in what the programs lean on. */
const PRACTICE = {
  exploration: 40,
  smallItemGathering: 691,
  eating: 282,
  oneHandedCombat: 111,
};

const { gear, branches } = REFERENCE_PROGRAM_NEEDS.slopeForgeArms;

/** A craftsman who holds the ranks his practice reaches of the branches the program names. */
const ready = () =>
  craftsmanGame({
    program: slopeForgeArms,
    solvedMaps: ["forestEdge", "slope", "slopeGully", "slopeFurnace"],
    practice: PRACTICE,
    gear,
    bought: branches,
  });

test("the reference program of Zbocze — kuźnia pod granią solves its map with a sword and a breastplate of the ore it brings and the hides of the wolves there", () => {
  const state = ready();
  const [{ skills }] = state.team.characters;
  for (const branch of branches)
    assert.ok(
      skills[BRANCHES[branch].skill].ranks[branch] > 0,
      `precondition: ${branch}`,
    );
  for (const item of ["sword", "breastplate", "wolfHide"])
    assert.ok(MAPS.slopeForge.keepsOut.includes(item), "precondition");
  for (const seed of SEEDS) {
    const sent = send(state, SENT, FIRST_REAL_MS + seed).state;
    assert.equal(sent.run.character.backpack.ore, 12, "precondition: the ore");
    const { run } = advanceMinutes(sent, MINUTES).state;
    assert.notEqual(run.completion, null, `seed ${seed} is solved`);
    const { sword, breastplate } = run.character.backpack;
    assert.deepEqual(
      { sword, breastplate },
      { sword: 1, breastplate: 1 },
      `seed ${seed}`,
    );
    for (const action of ["walkToFurnace", "lightFurnace"])
      assert.ok(run.minutesByAction[action] > 0, `seed ${seed}: ${action}`);
  }
});
