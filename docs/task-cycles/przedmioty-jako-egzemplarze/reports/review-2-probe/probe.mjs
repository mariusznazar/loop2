// Review probe of slice 2: crafted documents at the load and hand-built holders in combat.
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, send, withSaveTime } from "../../dist/browser/sim/game.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";

const KICKING = programFromRules({ condition: { kind: "always" }, action: { kind: "kick" } });
const club = (damage, blows, wear) => ({ kind: "club", numbers: { damage, blows }, wear });

function base() {
  const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const sent = send(
    { ...state, programs: [{ ...state.programs[0], program: KICKING }] },
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  return JSON.parse(JSON.stringify(savedGame(withSaveTime({ ...sent, paused: true }, 1760000060000))));
}

function load(name, change) {
  const document = base();
  change(document.game);
  let result;
  try {
    result = loadSavedGame(document);
  } catch (error) {
    result = { threw: String(error && error.name) };
  }
  console.log(`${name}: ${JSON.stringify(result.ok === true ? { ok: true } : result)}`);
}

load("control: unchanged", () => {});
load("team gear stick, gear piece club in main hand", (game) => {
  game.team.characters[0].gear.mainHand = "stick";
  game.team.characters[0].gearPieces.mainHand = club(12, 20, 0);
});
load("team gear empty main hand, gear piece club in main hand", (game) => {
  game.team.characters[0].gear.mainHand = null;
  game.team.characters[0].gearPieces.mainHand = club(12, 20, 0);
});
load("team gear club in main hand, no gear piece", (game) => {
  game.team.characters[0].gear.mainHand = "club";
  game.team.characters[0].gearPieces.mainHand = null;
});
load("run gear stick, gear piece club in main hand", (game) => {
  game.run.character.gear.mainHand = "stick";
  game.run.character.gearPieces.mainHand = club(12, 20, 0);
});
load("run gear club, no gear piece", (game) => {
  game.run.character.gear.mainHand = "club";
  game.run.character.gearPieces.mainHand = null;
});
load("chest pieces 100000 entries", (game) => {
  game.team.chestPieces = Array.from({ length: 100000 }, () => club(12, 20, 0));
});
load("piece kind __proto__", (game) => {
  game.team.chestPieces = [{ ...club(12, 20, 0), kind: "__proto__" }];
});
load("piece with a symbol key", (game) => {
  const piece = club(12, 20, 0);
  piece[Symbol("x")] = 1;
  game.team.chestPieces = [piece];
});
load("piece with an accessor wear", (game) => {
  const piece = club(12, 20, 0);
  Object.defineProperty(piece, "wear", { get: () => 0, enumerable: true, configurable: true });
  game.team.chestPieces = [piece];
});
load("piece numbers of a null prototype", (game) => {
  const numbers = Object.assign(Object.create(null), { damage: 12, blows: 20 });
  game.team.chestPieces = [{ kind: "club", numbers, wear: 0 }];
});
load("chest pieces with an extra key on the list", (game) => {
  const pieces = [club(12, 20, 0)];
  pieces.extra = 1;
  game.team.chestPieces = pieces;
});
load("chest pieces as a list of a frozen piece", (game) => {
  game.team.chestPieces = [Object.freeze(club(12, 20, 0))];
});
load("pieceRandom as text", (game) => (game.run.pieceRandom = "1"));
load("pieceRandom 2^32-1", (game) => (game.run.pieceRandom = 2 ** 32 - 1));

// A holder built by hand with counts alone: the run character without the pieces' fields.
const { run } = newMapRun(MAPS.forest, 1, KICKING, { mapId: "forest", characterId: 1 });
const { backpackPieces, gearPieces, ...countsAlone } = run.character;
void backpackPieces;
void gearPieces;
try {
  const result = resolveCombat(
    {
      ...run,
      current: null,
      activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 1 },
      character: { ...countsAlone, backpack: { ...countsAlone.backpack, stick: 2 } },
    },
    "wolf",
    KICKING,
  );
  console.log(`hand-built holder with counts alone in combat: ok, exchanges ${result.exchanges.length}`);
} catch (error) {
  console.log(`hand-built holder with counts alone in combat: threw ${error && error.name}: ${error && error.message}`);
}
