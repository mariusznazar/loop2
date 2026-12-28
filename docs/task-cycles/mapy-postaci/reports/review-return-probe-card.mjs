// The leak of the card's pick alone, against every test of the screen, then against a case that tells it apart.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const path = "copy/dist/browser/view/card-pick.js";
const test = "copy/tests/view/maps-who.test.mjs";
const whole = readFileSync(path, "utf8");
const cases = readFileSync(test, "utf8");
const from = "else if (openMap !== null)\n                setPagePick({ mapId: openMap, characterId });";
const leak = whole.replace(from, "else if (openMap !== null) { setPagePick({ mapId: openMap, characterId }); setTeamPick(characterId); }");
if (leak === whole) throw new Error("not applied");
const run = (...files) => {
  const out = spawnSync(process.execPath, ["--test", "--test-concurrency=2", "--test-reporter=tap", ...files], { encoding: "utf8" });
  console.log(out.status, out.stdout.split("\n").filter((l) => /^# (tests|pass|fail)/.test(l) || (/^\s*not ok/.test(l))).map((l) => l.slice(0, 110)).join(" | "));
};
// The end of the case, with a pick in the card that differs from the pick of the whole team.
const old = '    assert.deepEqual(cardPick(page.root), ["Kuba"]);\n    await close();\n    await pressWho(page.root, "Cała drużyna");\n    await open();\n    assert.deepEqual(cardPick(page.root), ["Ola"]);';
const sharper = cases.replace(old, () => old.replace("    await close();", '    await close();\n    await pressWho(page.root, "Ola");\n    await open();\n    await pressTile(page.root, "Kuba");\n    await close();'));
if (sharper === cases) throw new Error("case not applied");
try {
  writeFileSync(path, leak);
  run(test, ...["send-card", "send-lines", "maps-screen", "map-page", "maps-record", "maps-scroll", "page-screens-by-address"].map((n) => `copy/tests/view/${n}.test.mjs`));
  writeFileSync(test, sharper);
  run(test);
  writeFileSync(path, whole);
  run(test);
} finally { writeFileSync(path, whole); writeFileSync(test, cases); }
