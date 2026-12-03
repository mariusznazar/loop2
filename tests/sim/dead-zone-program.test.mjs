import assert from "node:assert/strict";
import { test } from "node:test";
import { runOnce } from "../../balance/engine.mjs";
import { deadZoneClubAndBandages } from "./reference-programs.mjs";

// The program of Martwa strefa that fights with a club and dresses with bandages, run through the
// instrument's `runOnce`, which steps each map run with the game's own `stepMinute` (D-427). The
// chest holds two stones and no other piece: Martwa strefa lays no stone, so a club in the hand was
// made on the map, and a bandage that is tended was made from the moss the map lays.

const CAP_MINUTES = 4000;
const LAST_SEED = 500;
const CHEST = { stone: 2 };

/** The first map run of the seeds 1 to 500 that the predicate accepts, or null where none does. */
function firstRunWhere(predicate) {
  for (let seed = 1; seed <= LAST_SEED; seed += 1) {
    const result = runOnce({
      mapId: "deadZone",
      program: deadZoneClubAndBandages,
      chest: CHEST,
      seed,
      capMinutes: CAP_MINUTES,
    });
    if (predicate(result)) return result;
  }
  return null;
}

test("on Martwa strefa, with two stones in the chest, the program makes a bandage from the moss of the map and dresses with it on some seed of 1 to 500", () => {
  const dressed = firstRunWhere(
    (result) => result.minutesBy.tend > 0 && result.gatherMinutes.moss > 0,
  );
  assert.ok(
    dressed,
    "some seed dressed with a bandage made from the map's moss",
  );
});

test("on Martwa strefa, with two stones in the chest, the program makes a club and strikes with it on some seed of 1 to 500", () => {
  const struck = firstRunWhere(
    ({ gearPieces }) =>
      gearPieces.mainHand?.kind === "club" && gearPieces.mainHand.wear > 0,
  );
  assert.ok(struck, "some seed struck with a club it made");
});
