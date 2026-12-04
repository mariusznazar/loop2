// Composes the game states of the walk of the fix of the review of the whole change (Minor 14) from
// the built simulation and prints the saved document as JSON; what each state holds goes to standard
// error. Argument:
//   camp  - a club in hand, a toporek in pocket 1, pocket 2 empty, a toporek and a club in the chest;
//   run   - a manual map run on Las with a club in hand, a bandage and two toporki at the belt;
//   loop  - an earning loop on Skraj lasu, its map run 60 minutes on, saved now;
//   away  - the same loop, saved 12 real hours back, so the load catches it up.
// Run from the root of the worktree after `npm run build`, with this file in a directory under .runs/
// or here.
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const load = (path) => import(pathToFileURL(join(root, path)).href);
const sim = (name) => load(`dist/browser/sim/${name}`);
const { createCharacter, send, setProgram, withSaveTime } = await sim("game.js");
const { savedGame, loadSavedGame } = await sim("saved-game.js");
const { advanceLoopRun, startLoop } = await sim("loop.js");
const { pieceOfKind } = await sim("pieces.js");
const { sameHex } = await sim("hex.js");
const { programFromRules } = await load("tests/sim/program-fixture.mjs");
const { newKnowingGame } = await load("tests/sim/understanding-fixture.mjs");

const kind = process.argv[2];
const ALWAYS = { kind: "always" };
const rule = (action) => ({ condition: ALWAYS, action });
const toporek = (shortening, uses, wear) => ({
  kind: "stoneHatchet",
  numbers: { shortening, uses },
  wear,
});
const club = { ...pieceOfKind("club"), wear: 3 };

let state = setProgram(
  newKnowingGame(),
  programFromRules(
    rule({ kind: "gather", resource: "stick" }),
    rule({ kind: "gather", resource: "berry" }),
  ),
).state;
state = createCharacter(state, "Agent").state;
state = { ...state, solvedMaps: ["forestEdge"] };

const base = state.team.characters[0];
const gear = { ...base.gear, mainHand: "club", pocket1: "stoneHatchet" };
const gearPieces = {
  ...base.gearPieces,
  mainHand: club,
  pocket1: toporek(4, 30, 6),
};
if (kind !== "camp") {
  gear.pocket3 = "stoneHatchet";
  gearPieces.pocket3 = toporek(5, 33, 0);
}
if (kind === "run") gear.pocket2 = "bandage";
state = {
  ...state,
  team: {
    ...state.team,
    characters: [{ ...base, gear, gearPieces }],
    chest: {
      pieces: { ...state.team.chest.pieces, stoneHatchet: 1, club: 1 },
    },
    chestPieces: [toporek(3, 31, 0), pieceOfKind("club")],
  },
};

let savedAt = Date.now();
if (kind === "run") {
  state = send(state, { mapId: "forest", characterId: base.id }, savedAt).state;
  state = {
    ...state,
    run: {
      ...state.run,
      tiles: state.run.tiles.map((tile) =>
        sameHex(tile.at, state.run.character.at)
          ? { ...tile, revealed: true, stock: { stick: 60, berry: 20 } }
          : tile,
      ),
    },
  };
}
if (kind === "loop" || kind === "away") {
  state = startLoop(
    state,
    { mapId: "forestEdge", characterId: base.id },
    savedAt,
  ).state;
  const loop = state.loops[base.id];
  state = {
    ...state,
    loops: {
      ...state.loops,
      [base.id]: {
        ...loop,
        run: {
          ...loop.run,
          tiles: loop.run.tiles.map((tile) =>
            sameHex(tile.at, loop.run.character.at)
              ? { ...tile, revealed: true, stock: { stick: 12, berry: 8 } }
              : tile,
          ),
        },
      },
    },
  };
  state = advanceLoopRun(state, base.id, 60).state;
  const run = state.loops[base.id].run;
  const worn = (pieces) =>
    ["pocket1", "pocket3"]
      .map((slot) => `${slot} ${pieces[slot]?.wear ?? "none"}`)
      .join(", ");
  process.stderr.write(
    `loop run minute ${run.minute}; wear in its map run: ${worn(run.character.gearPieces)}; ` +
      `wear the game state keeps at the character: ${worn(state.team.characters[0].gearPieces)}\n`,
  );
  if (kind === "away") savedAt -= 12 * 60 * 60 * 1000;
}

const saved = savedGame(withSaveTime(state, savedAt));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok) throw new Error(`the state does not load: ${loaded.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
