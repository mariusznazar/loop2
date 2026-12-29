// A saved game made during each action that takes the character onto a neighbouring tile („Wędruj” and
// „Idź” to a resource, to a campfire and to the furnace) loads and saves back as it stands (D-213,
// D-386). The states are made by the game's functions; only what a walk needs is written into the
// map run after its start: every tile revealed, and the character two tiles away from the furnace and a
// campfire, where nothing lies.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  send,
  setPaused,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { hexDistance } from "../../dist/browser/sim/hex.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { craftsmanGame } from "./furnace-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";

const REAL_MS = 1760000000000;

/** The state in which the character is on its first step of `action`, on the way to what it names. */
function moving(action) {
  const program = programFromRules({ condition: { kind: "always" }, action });
  const game = craftsmanGame({
    program,
    solvedMaps: ["forestEdge", "slope", "slopeGully"],
    practice: {},
    gear: [],
  });
  const sent = send(game, { mapId: "slopeFurnace", characterId: 1 }, REAL_MS);
  const { run } = sent.state;
  // Two tiles from the start of the map, where its furnace stands.
  const start = run.character.at;
  const { at } = run.tiles.find((tile) => hexDistance(tile.at, start) === 2);
  const state = {
    ...sent.state,
    run: {
      ...run,
      // The next pick, after this minute, reads what is written in here.
      current: {
        activity: { kind: "wait" },
        startMinute: 0,
        endMinute: 1,
        stepTo: null,
      },
      character: { ...run.character, at: { ...at } },
      tiles: run.tiles.map((tile) => ({
        ...tile,
        revealed: true,
        stock: hexDistance(tile.at, at) === 0 ? {} : tile.stock,
      })),
      campfires: [
        {
          at: { ...start },
          minutesLeft: 0,
          emberMinutesLeft: 0,
          embersUsed: false,
        },
      ],
    },
  };
  return advanceMinutes(state, 1).state;
}

test("a game saved during each move loads and saves back as it stands", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  for (const action of [
    { kind: "wander" },
    { kind: "walkTo", resource: "stick" },
    { kind: "walkToCampfire" },
    { kind: "walkToFurnace" },
  ]) {
    const state = moving(action);
    const { current } = state.run;
    assert.equal(current.activity.kind, "rule", `${action.kind} started`);
    assert.deepEqual(current.activity.action, action, "precondition");
    assert.notEqual(current.stepTo, null, `${action.kind} steps onto a tile`);
    const paused = setPaused(state, true).state;
    const document = JSON.parse(
      JSON.stringify(savedGame(withSaveTime(paused, REAL_MS + 60000))),
    );
    const loaded = loadSavedGame(structuredClone(document));
    assert.equal(loaded.ok, true, `${action.kind} loads`);
    assert.deepEqual(savedGame(loaded.state), document);
  }
});
