// Runs the tests of the switch on the built copy, whole and with the pick of the card leaking.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const base = ".runs/review-return/copy/";
const path = base + "dist/browser/view/card-pick.js";
const whole = readFileSync(path, "utf8");
const from = "else if (openMap !== null)\n                setPagePick({ mapId: openMap, characterId });";
const leak = whole.replace(from, "else if (openMap !== null) { setPagePick({ mapId: openMap, characterId }); setTeamPick(characterId); }");
if (leak === whole) throw new Error("not applied");
for (const text of [whole, leak]) {
  writeFileSync(path, text);
  const run = spawnSync(process.execPath, ["--test", "--test-concurrency=2", "--test-reporter=tap", base + "tests/view/maps-who.test.mjs"], { encoding: "utf8" });
  console.log(run.status, run.stdout.split("\n").filter((l) => /^# (pass|fail)|^not ok|expected|actual|maps-who.test.mjs:/.test(l)).join(" | ").slice(0, 700));
}
