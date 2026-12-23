import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const { HINTS } = await import(pathToFileURL(resolve(".runs/executor-36/base/dist/browser/sim/data/hints.js")).href);
for (const f of readdirSync(".runs/executor-36/acts-old")) {
  const p = ".runs/executor-36/acts-old/" + f, d = JSON.parse(readFileSync(p, "utf8"));
  d.game.hints = { shown: Object.keys(HINTS), restored: false };
  writeFileSync(p, JSON.stringify(d));
}
