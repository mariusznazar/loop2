import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { minuteKind } from "../../dist/browser/sim/run-record.js";
import { deadZoneClubAndBandages } from "./reference-programs.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

// The program of Martwa strefa that fights with a club and dresses with bandages, in map runs of the
// game's own functions: sent with `send` from a game whose Understanding holds everything and stepped
// with `advanceMinutes`, a game minute at a time. The seed of a case is the last seed of the game it
// sends from. The chest holds two clubs and no other piece, so the club in the hand is one the chest
// gave; a bandage that is tended was made from the moss the map lays.

const CAP_MINUTES = 4000;
const LAST_SEED = 500;
const REAL_MS = 1760000000000;
const CHEST_CLUB = {
  kind: "club",
  numbers: { damage: 12, blows: 20 },
  wear: 0,
};

/** A game of one new character going with the program, Martwa strefa open and two clubs in the chest. */
function ready() {
  let state = {
    ...newKnowingGame(),
    solvedMaps: [MAPS.deadZone.opensAfter],
  };
  state = setProgram(state, deadZoneClubAndBandages).state;
  state = createCharacter(state, "Ala").state;
  return {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: { club: 2 } },
      chestPieces: [CHEST_CLUB, CHEST_CLUB],
    },
  };
}

/** Whether the game minute that starts at the map run `run` is spent gathering moss. */
function gathersMoss(run) {
  return (
    ["gather", "patrol"].includes(minuteKind(run)) &&
    run.current.activity.action.resource === "moss"
  );
}

/** The map run of the seed at its end or at the cap, and whether a game minute of it went to moss. */
function mapRunOf(seed) {
  let state = send(
    { ...ready(), lastSeed: seed },
    { mapId: "deadZone", characterId: 1 },
    REAL_MS,
  ).state;
  let gatheredMoss = false;
  while (!mapRunEnded(state.run) && state.run.minute < CAP_MINUTES) {
    gatheredMoss ||= gathersMoss(state.run);
    state = advanceMinutes(state, 1).state;
  }
  return { run: state.run, gatheredMoss };
}

/** The first map run of the seeds 1 to 500 that the predicate accepts, or null where none does. */
function firstRunWhere(predicate) {
  for (let seed = 1; seed <= LAST_SEED; seed += 1) {
    const played = mapRunOf(seed);
    if (predicate(played)) return played;
  }
  return null;
}

test("on Martwa strefa, with two stones in the chest, the program makes a bandage from the moss of the map and dresses with it on some seed of 1 to 500", () => {
  const dressed = firstRunWhere(
    ({ run, gatheredMoss }) => run.minutesByAction.tend > 0 && gatheredMoss,
  );
  assert.ok(
    dressed,
    "some seed dressed with a bandage made from the map's moss",
  );
});

test("on Martwa strefa, with two clubs in the chest, the program takes a club from the chest and strikes with it on some seed of 1 to 500", () => {
  const struck = firstRunWhere(({ run }) => {
    const { mainHand } = run.character.gearPieces;
    return mainHand?.kind === "club" && mainHand.wear > 0;
  });
  assert.ok(struck, "some seed struck with a club from the chest");
});
