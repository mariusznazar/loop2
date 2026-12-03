// Builds a traced copy of the built sim whose refusals record where they happened.
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";

rmSync(".runs/executor-9/traced", { recursive: true, force: true });
cpSync("dist/browser", ".runs/executor-9/traced/browser", { recursive: true });
const path = ".runs/executor-9/traced/browser/sim/saved-game.js";
const source = readFileSync(path, "utf8");
const traced = source.replace(
  "function refuse() {",
  'function refuse() {\n    globalThis.refusedAt = new Error().stack.split("\\n").slice(2, 4).map((line) => line.trim().replace(/\\(.*saved-game\\.js/, "(")).join(" < ");',
);
if (traced === source) throw new Error("no refuse found");
writeFileSync(path, traced);
