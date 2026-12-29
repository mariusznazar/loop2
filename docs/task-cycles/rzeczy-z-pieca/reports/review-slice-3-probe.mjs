// Review probe, slice 3. Run from the worktree root: node <this file> (after a build).
import { pathToFileURL } from "node:url";
const load = (p) => import(pathToFileURL(`${process.cwd()}/dist/browser/${p}`));
const { newGame, withSaveTime, createCharacter } = await load("sim/game.js");
const { savedGame, loadSavedGame } = await load("sim/saved-game.js");
const { reforgeRefusal } = await load("sim/furnace.js");
const { pieceWords } = await load("view/gear-lines.js");
const { MAPS } = await load("sim/data/maps.js");

const good = () => ({ kind: "breastplate", numbers: { reduction: 2, insulation: 10, blows: 40 }, wear: 0 });
const game = withSaveTime(createCharacter(newGame(1), "Test").state, 1);
const doc = (piece) =>
  savedGame({ ...game, team: { ...game.team, chest: { pieces: { breastplate: 1 } }, chestPieces: [piece] } });
const cases = {
  good: good(),
  insulation101: { ...good(), numbers: { ...good().numbers, insulation: 101 } },
  reductionNegative: { ...good(), numbers: { ...good().numbers, reduction: -1 } },
  blows0: { ...good(), numbers: { ...good().numbers, blows: 0 } },
  missingInsulation: { ...good(), numbers: { reduction: 2, blows: 40 } },
  extraDamage: { ...good(), numbers: { ...good().numbers, damage: 1 } },
  wearAtLimit: { ...good(), wear: 40 },
  warmth: { ...good(), enchantment: { kind: "warmth", value: 5 } },
};
for (const [name, piece] of Object.entries(cases)) {
  const r = loadSavedGame(JSON.parse(JSON.stringify(doc(piece))));
  console.log(name, r.ok ? "loaded" : `refused ${r.reason}`);
}
for (const [slot, ok] of [ ["torso", true], ["mainHand", false], ["secondHand", false] ]) {
  const d = JSON.parse(JSON.stringify(savedGame(game)));
  const c = Object.values(d.game.team.characters)[0];
  c.gear[slot] = "breastplate";
  c.gearPieces[slot] = good();
  const r = loadSavedGame(d);
  console.log("slot", slot, "expected", ok, r.ok ? "loaded" : `refused ${r.reason}`);
}
console.log("words", pieceWords(good()));
const at = { q: 0, r: 0 };
const pick = { kind: "ironPickaxe", numbers: { uses: 50 }, wear: 10 };
const c = Object.values(game.team.characters)[0];
console.log(
  "refusal",
  reforgeRefusal(
    { mapId: Object.keys(MAPS)[0], furnace: { at, minutesLeft: 60, emberMinutesLeft: 0 },
      character: { ...c, at, skills: {}, backpack: { ironPickaxe: 1 }, backpackPieces: [pick] } },
    "ironPickaxe",
  ),
);
