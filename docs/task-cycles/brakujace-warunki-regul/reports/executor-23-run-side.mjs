// Runs every command of commands.json with the balance instrument of the tree at argv[2].
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2]);
const commands = JSON.parse(
  readFileSync(new URL("commands.json", import.meta.url), "utf8"),
);
mkdirSync(path.join(root, ".runs/executor-23/out"), { recursive: true });
writeFileSync(
  path.join(root, ".runs/executor-23/craftsman-slope.json"),
  `{ "MAPS": { "slope": { "measuredBy": "craftsman" } } }\n`,
);
let failed = 0;
const started = Date.now();
for (const { id, args } of commands) {
  const run = spawnSync(process.execPath, ["balance/cli.mjs", ...args], {
    cwd: root,
    stdio: "inherit",
  });
  if (run.status !== 0) failed += 1;
  console.log(
    `${id}: exit ${run.status}, ${Math.round((Date.now() - started) / 1000)} s`,
  );
}
console.log(`done: ${commands.length} commands, ${failed} failed`);
process.exit(failed ? 1 : 0);
