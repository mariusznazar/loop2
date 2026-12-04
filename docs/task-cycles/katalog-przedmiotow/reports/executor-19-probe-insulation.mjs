// Probe of the executor of slice 19: a row of clothing whose interval of insulation reaches above 100
// gives pieces that the load of a saved game refuses (D-386). No row of the data holds clothing yet.
// Run from the worktree's root after `npm run build`:
//   node .runs/task-cycles/katalog-przedmiotow/reports/executor-19-probe-insulation.mjs
import { ITEMS } from "../../../../dist/browser/sim/data/items.js";
import {
  createCharacter,
  newGame,
  withSaveTime,
} from "../../../../dist/browser/sim/game.js";
import { drawPiece } from "../../../../dist/browser/sim/pieces.js";
import { streamState } from "../../../../dist/browser/sim/random.js";
import {
  loadSavedGame,
  savedGame,
} from "../../../../dist/browser/sim/saved-game.js";

ITEMS.wolfHide = {
  ...ITEMS.wolfHide,
  keeping: "piece-by-piece",
  clothing: { insulation: 99, minutes: 200 },
  drawn: {
    insulation: { width: 4, bonus: 1 },
    minutes: { width: 0, bonus: 0 },
  },
};
const game = createCharacter(newGame(), "Ala").state;
let highest = 0;
let refused = 0;
for (let seed = 1; seed <= 200; seed += 1) {
  const { piece } = drawPiece("wolfHide", null, streamState(seed, "piece"));
  highest = Math.max(highest, piece.numbers.insulation);
  const holding = {
    ...game,
    team: {
      ...game.team,
      chest: { pieces: { wolfHide: 1 } },
      chestPieces: [piece],
    },
  };
  const document = savedGame(withSaveTime(holding, 1760000000000));
  if (!loadSavedGame(JSON.parse(JSON.stringify(document))).ok) refused += 1;
}
console.log(`highest insulation drawn ${highest}, loads refused ${refused} of 200`);
