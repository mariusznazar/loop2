// Composes the game states of the walk of slice 10 from the built simulation and prints the saved
// document as JSON. Argument: base | run | bare | attack. Run from the root of the worktree.
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const load = (path) => import(pathToFileURL(join(root, path)).href);
const sim = (name) => load(`dist/browser/sim/${name}`);
const { createCharacter, send, setProgram, advanceMinutes, withSaveTime } =
  await sim("game.js");
const { savedGame, loadSavedGame } = await sim("saved-game.js");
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

const equip = rule({ kind: "equip", item: "stoneHatchet" });
const sticks = rule({ kind: "gather", resource: "stick" });
const berries = rule({ kind: "gather", resource: "berry" });
const pressure = rule({ kind: "pressure", item: "bandage" });
const program =
  kind === "attack"
    ? programFromRules(equip, pressure)
    : programFromRules(equip, sticks, berries);

let state = setProgram(newKnowingGame(), program).state;
state = createCharacter(state, "Agent").state;
state = {
  ...state,
  solvedMaps: kind === "attack" ? ["forestEdge", "forest"] : ["forestEdge"],
};

const base = state.team.characters[0];
const gear = { ...base.gear, mainHand: "stick", legs: "fiberLeggings" };
const gearPieces = {
  ...base.gearPieces,
  legs: {
    kind: "fiberLeggings",
    numbers: { insulation: 12, minutes: 600 },
    wear: 100,
  },
};
if (kind === "attack") {
  Object.assign(gear, {
    pocket1: "stoneHatchet",
    pocket2: "poultice",
    pocket3: "poultice",
  });
  gearPieces.pocket1 = toporek(4, 30, 6);
} else if (kind !== "bare") {
  Object.assign(gear, {
    pocket1: "stoneHatchet",
    pocket2: "bandage",
    pocket3: "stoneHatchet",
  });
  gearPieces.pocket1 = toporek(4, 30, 28);
  gearPieces.pocket3 = toporek(5, 33, 0);
}
state = {
  ...state,
  team: {
    ...state.team,
    characters: [{ ...base, gear, gearPieces }],
    chest: { pieces: { ...state.team.chest.pieces, stick: 3, stoneHatchet: 1 } },
    chestPieces: [toporek(3, 31, 0)],
  },
};

if (kind === "attack") {
  // „Ucisk” is a branch a character buys.
  const { buyBranch, paidPractice } = await sim("skills.js");
  const [character] = state.team.characters;
  const skills = paidPractice(character.skills, { tending: 110 });
  state = { ...state, team: { ...state.team, characters: [{ ...character, skills }] } };
  state = buyBranch(state, character.id, "pressure").state;
}

if (kind !== "base") {
  const mapId = kind === "attack" ? "forestDeep" : "forest";
  state = send(state, { mapId, characterId: base.id }, Date.now()).state;
  const stocked = (run) => ({
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at)
        ? { ...tile, revealed: true, stock: { stick: 60, berry: 20 } }
        : tile,
    ),
  });
  state = { ...state, run: stocked(state.run) };
}

if (kind === "attack") {
  state = {
    ...state,
    run: {
      ...state.run,
      character: {
        ...state.run.character,
        backpack: { ...state.run.character.backpack, bandage: 2 },
      },
    },
  };
  // Pass game minutes until an attack stands under way, keeping the character fed, warm and hurt.
  let minutes = 0;
  const fresh = state.run.body;
  while (!state.run.activeCombat && minutes < 3000) {
    state = {
      ...state,
      run: { ...state.run, body: { ...fresh, health: 60 } },
    };
    state = advanceMinutes(state, 1).state;
    minutes += 1;
    if (!state.run || state.run.death || state.run.completion) break;
  }
  if (!state.run?.activeCombat) throw new Error(`no attack in ${minutes}`);
  process.stderr.write(
    `attack at minute ${state.run.minute}, health ${state.run.body.health}\n`,
  );
}

const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok) throw new Error(`the state does not load: ${loaded.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
