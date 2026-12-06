// Own-work probe of Slice 6: the height raised by the item of „Plecy” at the load of a saved game
// state (the trust boundary), at a loop start, at „Restart” and at an item put on inside a map run.
// Run from the repository's root after `npm run build`: node .runs/task-cycles/sciany-drabiny/reports/executor-6-probe-load.mjs
import assert from "node:assert/strict";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  restart,
  send,
  setPaused,
  withSaveTime,
} from "../../../../dist/browser/sim/game.js";
import { startLoop } from "../../../../dist/browser/sim/loop.js";
import { editProgram, emptyProgram } from "../../../../dist/browser/sim/programs.js";
import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";
import {
  fullUnderstanding,
  withEdgeSolved,
} from "../../../../tests/sim/understanding-fixture.mjs";

const NOW = 1760000000000;
const SENT = { mapId: "forest", characterId: 1 };
let seen = 0;

function game({ back = null, chest = {}, chestPieces = [], program }) {
  let state = createCharacter(withEdgeSolved(newGame()), "Tester").state;
  state = {
    ...state,
    understanding: fullUnderstanding(),
    team: {
      ...state.team,
      chest: { pieces: chest },
      chestPieces,
      characters: state.team.characters.map((character) => ({
        ...character,
        gear: { ...character.gear, back },
      })),
    },
  };
  return editProgram(state, 1, program).state;
}

const taking = (item, count) => ({
  ...emptyProgram(),
  tripPlan: { take: [{ item, count }], bring: [] },
});
const document = (state) => savedGame(withSaveTime(state, NOW));
const loads = (state) => loadSavedGame(document(state));
const accepted = (state, label) => {
  const loaded = loads(state);
  assert.equal(loaded.ok, true, `${label}: ${loaded.reason}`);
  seen += 1;
};
const refused = (state, label) => {
  assert.deepEqual(loads(state), { ok: false, reason: "shape" }, label);
  seen += 1;
};
const withRun = (state, change) => ({ ...state, run: change(state.run) });
const entered = (state, item, count) =>
  withRun(state, (run) => ({ ...run, enteredWith: [{ item, count }] }));

// Counted pieces: the entered-with check.
const worn = send(
  game({ back: "hideCarrier", chest: { berry: 40 }, program: taking("berry", 40) }),
  SENT,
  NOW,
).state;
assert.equal(worn.run.character.backpack.berry, 20);
accepted(worn, "20 entered with the item worn");
refused(entered(worn, "berry", 21), "21 entered with the item worn");
const bare = send(
  game({ chest: { berry: 40 }, program: taking("berry", 40) }),
  SENT,
  NOW,
).state;
assert.equal(bare.run.character.backpack.berry, 15);
accepted(bare, "15 entered bare");
refused(entered(bare, "berry", 16), "16 entered bare");

// Pieces kept piece by piece: the check of the backpack's pieces.
const club = () => ({ kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 });
const clubs = (count) => Array.from({ length: count }, club);
const clubbed = send(
  game({
    back: "hideCarrier",
    chest: { club: 25 },
    chestPieces: clubs(25),
    program: taking("club", 25),
  }),
  SENT,
  NOW,
).state;
assert.equal(clubbed.run.character.backpackPieces.length, 20);
accepted(clubbed, "20 pieces with the item worn");
const over = (state, count) =>
  withRun(state, (run) => ({
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, club: count },
      backpackPieces: clubs(count),
    },
  }));
refused(over(clubbed, 21), "21 pieces with the item worn");
refused(over(bare, 16), "16 pieces bare");
accepted(over(bare, 15), "15 pieces bare");

// The slot: only the item of „Plecy” on it, and the item on no other slot.
const team = (state, gear) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) => ({
      ...character,
      gear: { ...character.gear, ...gear },
    })),
  },
});
refused(team(bare, { back: "bandage" }), "a bandage on the back");
refused(team(bare, { pocket1: "hideCarrier" }), "the carrier in a pocket");

// A loop starts its map run up to the height, and „Restart” too.
const looped = startLoop(
  {
    ...game({ back: "hideCarrier", chest: { berry: 40 }, program: taking("berry", 40) }),
    solvedMaps: ["forestEdge", "forest"],
  },
  SENT,
  NOW,
).state;
assert.equal(looped.loops[1].run.character.backpack.berry, 20, "loop start");
accepted(looped, "a loop with 20 berries");
const again = restart(worn).state;
assert.equal(again.run.character.backpack.berry, 20, "restart");
accepted(again, "a restart with 20 berries");

// The item put on inside a map run that entered without it: the run then fills up to 20, loads back,
// and a state the game's own functions made is not refused (D-386).
const rules = programFromRules(
  { condition: { kind: "emptyPlace", place: "back" }, action: { kind: "equip", item: "hideCarrier" } },
  { condition: { kind: "always" }, action: { kind: "gather", resource: "stick" } },
  { condition: { kind: "always" }, action: { kind: "gather", resource: "berry" } },
  { condition: { kind: "always" }, action: { kind: "gather", resource: "fiber" } },
  { condition: { kind: "always" }, action: { kind: "walkTo", resource: "stick" } },
  { condition: { kind: "always" }, action: { kind: "explore" } },
);
let inside = send(
  game({
    chest: { hideCarrier: 1, berry: 14 },
    program: {
      ...rules,
      tripPlan: {
        take: [
          { item: "hideCarrier", count: 1 },
          { item: "berry", count: 14 },
        ],
        bring: [],
      },
    },
  }),
  SENT,
  NOW,
).state;
assert.equal(inside.run.character.gear.back, null);
// Sticks lie on every tile, so the character gathers where it stands.
inside = withRun(inside, (run) => ({
  ...run,
  tiles: run.tiles.map((tile) => ({ ...tile, revealed: true, stock: { stick: 50 } })),
}));
let most = 0;
for (let minute = 0; minute < 600 && !inside.run.death && !inside.run.completion; minute += 1) {
  inside = advanceMinutes(setPaused(inside, false).state, 1).state;
  const count = Object.values(inside.run.character.backpack).reduce((a, b) => a + b, 0);
  most = Math.max(most, count);
  if (count === 20) break;
}
assert.equal(inside.run.character.gear.back, "hideCarrier");
assert.equal(most, 20, "gathered up to the raised height");
if (!inside.run.death && !inside.run.completion) accepted(inside, "filled inside the run");

console.log(`probe ok, ${seen} load verdicts as expected, backpack reached ${most}`);
