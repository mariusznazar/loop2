// The reader of older saves closes an earning loop that waits (D-546): it has no map run, so it pays its
// practice and gives back no gear and no backpack, and the gear of its character stays with that character.
// decision: D-546 "An earning loop that waits for the things of its list „Zabierz” (D-179) has no map run: its closing pays the practice waiting in it and gives back no gear and no backpack."
// invariant: saved-game-reader
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { HEADQUARTERS, HOSTILE_VALUES } from "./saved-game-fixture.mjs";

const NOW = 1_760_000_100_000;

const WAITING = { mapId: "forest", seed: 77, sinceMs: 1_760_000_000_000 };

/** `HEADQUARTERS` under another version, Ala's loop waiting with `waiting`, changed by `change`. */
function waitingDocument(waiting = WAITING, change = () => {}) {
  const document = structuredClone(HEADQUARTERS);
  document.version = 37;
  const [ala] = document.game.team.characters;
  ala.skills.exploration.practice = 3;
  const loop = document.game.loops[1];
  loop.run = null;
  loop.waiting = waiting;
  loop.practice = { exploration: 4 };
  change(document.game);
  return document;
}

function carried(document) {
  const answer = carriedSave(document, NOW);
  assert.equal(answer.kind, "carried");
  return answer;
}

const namesLoops = (report) =>
  report.lost.some(({ kind, name }) => kind === "part" && name === "Pętle");

test("a waiting loop keeps the gear of its character and pays its practice once", () => {
  const { state, report } = carried(waitingDocument());
  const [ala] = state.team.characters;
  // The slots the player changed (pocket1, mainHand) are the ones a closing could empty.
  assert.equal(ala.gear.mainHand, "club");
  assert.equal(ala.gear.pocket1, "bandage");
  assert.deepEqual(ala.gearPieces.mainHand, {
    kind: "club",
    numbers: { damage: 12, blows: 20 },
    wear: 5,
  });
  assert.equal(ala.skills.exploration.practice, 7);
  assert.deepEqual(
    Object.values(state.team.chest.pieces).filter((amount) => amount !== 0),
    [],
  );
  assert.deepEqual(state.team.chestPieces, []);
  assert.deepEqual(report.lost, []);
});

test("a waiting loop with a missing or damaged wait is named as unread and still paid", () => {
  const damaged = {
    missing: undefined,
    null: null,
    number: 5,
    empty: {},
    "a map that is no text": { ...WAITING, mapId: 7 },
    "a seed beyond 32 bits": { ...WAITING, seed: 2 ** 32 },
    "a negative seed": { ...WAITING, seed: -1 },
    "no moment": { mapId: "forest", seed: 77 },
    "a negative moment": { ...WAITING, sinceMs: -1 },
    "a moment that is no number": { ...WAITING, sinceMs: "0" },
  };
  for (const [name, waiting] of Object.entries(damaged)) {
    const { state, report } = carried(
      waitingDocument(WAITING, (game) => {
        if (waiting === undefined) delete game.loops[1].waiting;
        else game.loops[1].waiting = waiting;
      }),
    );
    const [ala] = state.team.characters;
    assert.equal(namesLoops(report), true, name);
    assert.equal(ala.skills.exploration.practice, 7, name);
    assert.equal(ala.gear.mainHand, "club", name);
  }
});

test("a waiting loop with the largest seed is not named as unread", () => {
  const { report } = carried(waitingDocument({ ...WAITING, seed: 0xffffffff }));
  assert.equal(namesLoops(report), false);
});

test("no value of the two keys of a loop makes the reader throw", () => {
  for (const value of HOSTILE_VALUES) {
    for (const change of [
      (loop) => (loop.run = value),
      (loop) => (loop.waiting = value),
      (loop) => (loop.waiting = { ...WAITING, mapId: value }),
      (loop) => (loop.waiting = { ...WAITING, seed: value }),
      (loop) => (loop.waiting = { ...WAITING, sinceMs: value }),
    ])
      assert.doesNotThrow(() =>
        carried(waitingDocument(WAITING, (game) => change(game.loops[1]))),
      );
  }
});

test("a manual map run of the character of a waiting loop gives its gear back to the character", () => {
  // Only a damaged document holds both; a waiting loop takes no slot, so nothing competes for one.
  const { state } = carried(
    waitingDocument(WAITING, (game) => {
      const [ala] = game.team.characters;
      // A slot marked as changed would send the run's piece to the chest by its own rule.
      ala.changedSlots = [];
      game.run = {
        mapId: "forest",
        character: {
          id: 1,
          gear: ala.gear,
          gearPieces: ala.gearPieces,
          wear: ala.wear,
          backpack: {},
          backpackPieces: [],
        },
        death: null,
        completion: null,
        deathSettlement: null,
        completionSettlement: null,
        practice: {},
      };
    }),
  );
  const [ala] = state.team.characters;
  assert.equal(ala.gear.mainHand, "club");
  assert.equal(ala.gear.pocket1, "bandage");
  assert.equal(state.team.chest.pieces.club ?? 0, 0);
  assert.deepEqual(state.team.chestPieces, []);
});
