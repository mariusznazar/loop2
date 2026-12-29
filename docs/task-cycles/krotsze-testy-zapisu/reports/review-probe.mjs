// Breakages of the reader in version 33 alone, run on carried-fields-33 of one state of the code.
//   node review-probe.mjs <directory with package.json, dist/ and tests/sim/> [names]
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const [dir, only] = process.argv.slice(2);
const FILE = join(dir, "dist/browser/sim/carried-save.js");
const START = "const base = newGame(nowMs);";
const BREAKAGES = {
  // A death that waits for its settlement reads the team's clock of the resurrection; missing, it throws.
  "death-reads-missing-uses": `if (version === 33 && game.run?.death && !game.run.deathSettlement && game.team?.resurrectionUsesSpent === undefined) throw new Error("breakage");`,
  // The same for a field of the character that died.
  "death-reads-missing-generation": `if (version === 33 && game.run?.death && game.team?.characters?.some((c) => c.id === game.run.character?.id && c.generation === undefined)) throw new Error("breakage");`,
  // Exactly one character without a generation throws, two of them do not.
  "one-of-two-missing": `if (version === 33 && game.team?.characters?.slice(1).filter((c) => c.generation === undefined).length === 1) throw new Error("breakage");`,
};
const text = readFileSync(FILE, "utf8");
if (text.split(START).length !== 2) throw new Error("the place of the edit is not found once");
for (const [name, code] of Object.entries(BREAKAGES)) {
  if (only && !only.split(",").includes(name)) continue;
  writeFileSync(FILE, text.replace(START, () => `${START} ${code}`));
  const from = Date.now();
  let run;
  try {
    run = spawnSync(process.execPath, ["--test", "tests/sim/carried-fields-33.test.mjs"], { cwd: dir, encoding: "utf8" });
  } finally {
    writeFileSync(FILE, text);
  }
  const why = /(?:Error|error): .*/.exec(run.stdout)?.[0] ?? "";
  console.log(name, run.status ? "DETECTED" : "NOT DETECTED", `exit ${run.status}`, `${Math.round((Date.now() - from) / 1000)} s`, why);
}
