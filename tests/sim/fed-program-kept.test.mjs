// A program written with the walk to those fed and the condition on their satiety plays Las —
// rozstaje as it did before the change of their words. The expected values were read from the game
// as it stood before that change, and a number of the map or of the cook that is changed on purpose
// changes them.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newBackpack } from "../../dist/browser/sim/character.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { newSkills } from "../../dist/browser/sim/skills.js";
import { forestCrossroadsSoups } from "./reference-programs.mjs";

/** The map run of `seed` to its end: a cook with the two lanterns and ten sticks the program takes. */
function played(seed) {
  const map = MAPS.forestCrossroads;
  let { run } = newMapRun(
    map,
    seed,
    forestCrossroadsSoups,
    { mapId: "forestCrossroads", characterId: 1 },
    {
      skills: newSkills(ARCHETYPES.cook.predispositions),
      backpack: { ...newBackpack(), lantern: 2, stick: 10 },
      backpackPieces: [pieceOfKind("lantern"), pieceOfKind("lantern")],
      hasNatureEnergy: ARCHETYPES.cook.hasNatureEnergy,
    },
  );
  let walked = false;
  while (!mapRunEnded(run) && run.minute < 4000) {
    run = stepMinute(run, map, forestCrossroadsSoups).run;
    walked ||= run.current?.activity.action?.kind === "walkToWanderers";
  }
  return {
    walked,
    outcome: run.completion ? "solved" : run.death ? "death" : "open",
    minute: run.minute,
    satiety: run.fed.map(({ satiety }) => satiety),
  };
}

for (const [seed, minute, satiety] of [
  [1, 3164, [61.5, 63]],
  [2, 2350, [61.5, 63]],
  [3, 2644, [76.8, 78.3]],
  [4, 1841, [61.5, 63]],
])
  test(`a program that feeds the wanderers ends seed ${seed} as before`, () => {
    assert.deepEqual(played(seed), {
      walked: true,
      outcome: "solved",
      minute,
      satiety,
    });
  });
