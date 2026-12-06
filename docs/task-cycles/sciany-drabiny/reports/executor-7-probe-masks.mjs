// Own-work probe of Slice 7: which crafted documents of the saved-game test load once one check of the
// load is switched off. A case that still does not load is refused by another check, so it does not hold
// the check it names. Run from the repository's root after `npm run build`:
//   node .runs/task-cycles/sciany-drabiny/reports/executor-7-probe-masks.mjs
// It copies the built game and the test into `.runs/executor-7/masks/` and removes that directory.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = process.cwd();
const WORK = resolve(ROOT, ".runs/executor-7/masks");

const MUTATIONS = {
  "counted backpack of a map run": [
    "if (backpackCount(carriedCounts) > height)",
    "if (false)",
  ],
  "backpack of a combat result": [
    "if (backpackCount(left) > capacity)",
    "if (false)",
  ],
  "what a map run entered with": [
    "pieces > backpackCap(run.character)",
    "false",
  ],
  "the place of a worn item": ["if (!fitsSlot(item, slot))", "if (false)"],
};

const OF_THIS_SLICE = /Plecy|height|carrying capacity|16 sticks/;

const test = readFileSync(
  resolve(ROOT, "tests/sim/saved-game.test.mjs"),
  "utf8",
).replaceAll("\r\n", "\n");
const assertion =
  '  for (const [name, change] of Object.entries(CRAFTED))\n    assertRefused(name, changed(change), "shape");\n';
assert.equal(test.split(assertion).length, 2, "the assertion of the crafted test");
const collecting = test.replace(
  assertion,
  '  console.log("LOADED " + JSON.stringify(Object.entries(CRAFTED).filter(([, change]) => loadSavedGame(changed(change)).ok).map(([name]) => name)));\n',
);

for (const [mutation, [from, to]] of Object.entries(MUTATIONS)) {
  rmSync(WORK, { recursive: true, force: true });
  mkdirSync(resolve(WORK, "tests/sim"), { recursive: true });
  cpSync(resolve(ROOT, "dist/browser"), resolve(WORK, "dist/browser"), {
    recursive: true,
  });
  for (const fixture of ["program-fixture.mjs", "understanding-fixture.mjs"])
    cpSync(
      resolve(ROOT, "tests/sim", fixture),
      resolve(WORK, "tests/sim", fixture),
    );
  const built = resolve(WORK, "dist/browser/sim/saved-game.js");
  const source = readFileSync(built, "utf8");
  assert.equal(source.split(from).length, 2, `one place of: ${mutation}`);
  writeFileSync(built, source.replace(from, to));
  writeFileSync(resolve(WORK, "tests/sim/probe.mjs"), collecting);
  const ran = spawnSync(
    process.execPath,
    [
      "--test",
      "--test-name-pattern=^a crafted document of the current version",
      resolve(WORK, "tests/sim/probe.mjs"),
    ],
    { encoding: "utf8" },
  );
  const line = ran.stdout.split("\n").find((text) => text.includes("LOADED "));
  assert.ok(line, `no list for ${mutation}: ${ran.stdout}\n${ran.stderr}`);
  const loaded = JSON.parse(line.slice(line.indexOf("[")));
  const ours = loaded.filter((name) => OF_THIS_SLICE.test(name));
  console.log(
    `\n## without the check of ${mutation}: ${loaded.length} cases load, ${ours.length} of the slot or the height`,
  );
  for (const name of ours) console.log(`  ${name}`);
}
rmSync(WORK, { recursive: true, force: true });
