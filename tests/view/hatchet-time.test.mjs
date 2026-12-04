// The time the program editor shows for a gathering during a map run with a toporek in a pocket: the row
// of „Zbierz — Patyk” and the action chosen in its panel read the gathering less the toporek's minutes, as
// the simulation computes them. The expected words are written out here by hand: a gathering of 10
// minutes, a toporek of 4 minutes, so 6 minutes read; the bare verb and the other targets read as today.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { actionTime } from "../../dist/browser/view/program-editor.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const T0 = 1_760_000_000_000;
const HATCHET = "stoneHatchet";
const [stick, berry] = MAPS.forest.resources.map((resource) => resource.id);

/** A map run of the new character, which holds the Understanding of everything the data lists. */
function runningGame() {
  return send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    SENT,
    T0,
  ).state;
}

/** The game with a toporek of `shortening` minutes in the first pocket of the map run's character. */
function withHatchet(state, shortening) {
  const { character } = state.run;
  const piece = { kind: HATCHET, numbers: { shortening, uses: 30 }, wear: 0 };
  return {
    ...state,
    run: {
      ...state.run,
      character: {
        ...character,
        gear: { ...character.gear, pocket1: HATCHET },
        gearPieces: { ...character.gearPieces, pocket1: piece },
      },
    },
  };
}

test("the row and the panel of „Zbierz — Patyk” read 6 min with a toporek of 4 minutes in a pocket, and 10 min with none", () => {
  // decision: D-387 "„Zbierz — Patyk” with a hatchet in a pocket of the belt lasts shorter by the minutes of that hatchet (D-23)"
  const state = runningGame();
  assert.equal(actionTime(state, "gather", stick), "10 min", "with no toporek");
  assert.equal(
    actionTime(withHatchet(state, 4), "gather", stick),
    "6 min",
    "with a toporek of 4 minutes",
  );
});

test("the time of the gathering stays at the floor of one game minute with a toporek of 12 minutes", () => {
  // decision: D-374 "An action shortened by bought branches or by a tool lasts at least one game minute."
  assert.equal(
    actionTime(withHatchet(runningGame(), 12), "gather", stick),
    "1 min",
  );
});

test("„Zbierz — Jagoda”, the bare „Zbierz” and „Obchód — Patyk” read as today with a toporek in a pocket", () => {
  // decision: D-387 "„Zbierz — Patyk” with a hatchet in a pocket of the belt lasts shorter by the minutes of that hatchet (D-23), while its chance, the pieces it brings and the effects of „Wprawne oko” and „Pełna garść” stay as they are, as do „Obchód — Patyk” and the gathering of other resources."
  const state = withHatchet(runningGame(), 4);
  assert.equal(
    actionTime(state, "gather", berry),
    "10 min",
    "another resource",
  );
  assert.equal(actionTime(state, "gather"), "10 min", "the bare verb");
  assert.equal(actionTime(state, "patrol", stick), "40 min", "a patrol");
});

test("outside a map run the time of „Zbierz — Patyk” reads 10 min as today", () => {
  assert.equal(actionTime(newKnowingGame(), "gather", stick), "10 min");
});
