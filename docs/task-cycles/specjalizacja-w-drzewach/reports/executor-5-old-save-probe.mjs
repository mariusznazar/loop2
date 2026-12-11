// Probe of the report: a saved game with two ranks of „Zwinny odskok” against this slice's data. Run from
// the worktree's root after `npm run build`:
//   node .runs/task-cycles/specjalizacja-w-drzewach/reports/executor-5-old-save-probe.mjs
import {
  createCharacter,
  newGame,
  withSaveTime,
} from "../../../../dist/browser/sim/game.js";
import {
  loadSavedGame,
  savedGame,
} from "../../../../dist/browser/sim/saved-game.js";

const verdict = (document) => {
  const loaded = loadSavedGame(document);
  return `ok ${loaded.ok} ${loaded.reason ?? ""}`;
};
const base = () =>
  savedGame(
    withSaveTime(createCharacter(newGame(), "Agent").state, Date.now()),
  );
console.log(`version ${base().version}, untouched: ${verdict(base())}`);
for (const rank of [1, 2]) {
  const document = base();
  // A save is read with a bought rank only in a tree the Understanding holds.
  document.game.understanding.trees.push("dodging");
  document.game.team.characters[0].skills.dodging = {
    practice: 65,
    ranks: { agileDodge: rank },
  };
  console.log(`agileDodge ${rank}: ${verdict(document)}`);
}
