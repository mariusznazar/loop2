// Probe of executor 21's finding: the words the view writes for a piece of clothing and of the shield.
// Run from the root of the worktree after `npm run build`:
//   node .runs/task-cycles/katalog-przedmiotow/reports/executor-21-probe-piece-words.mjs
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const at = (...parts) => import(pathToFileURL(join(process.cwd(), ...parts)).href);
const { drawPiece } = await at("dist", "browser", "sim", "pieces.js");
const { pieceWords } = await at("dist", "browser", "view", "gear-lines.js");

for (const kind of ["fiberCap", "hideShield"])
  console.log(pieceWords(drawPiece(kind, null, 11).piece));
