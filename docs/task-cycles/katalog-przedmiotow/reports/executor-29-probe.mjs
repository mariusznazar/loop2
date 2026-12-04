// Own-work check of slice 29: every statement of the two guideline changes, run against the tree.
// 1. The table of coding-simulation-module.md lists every tracked module of src/browser/sim/ outside
//    data/ and saved-game.ts, each once, and nothing else.
// 2. The load admits and refuses the numbers and the wear of a piece of each kind as the sentences of
//    coding-saved-game.md give them; the bounds below are written out from those sentences.
// Run from the root of the worktree after a build: node .runs/executor-29/probe.mjs
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const built = (file) =>
  import(pathToFileURL(resolve("dist/browser/sim", file)).href);

const tracked = execFileSync("git", ["ls-files", "src/browser/sim"], {
  encoding: "utf8",
})
  .split("\n")
  .filter(
    (path) =>
      path.endsWith(".ts") &&
      !path.startsWith("src/browser/sim/data/") &&
      path !== "src/browser/sim/saved-game.ts",
  )
  .sort();
const rows = [
  ...readFileSync("guidelines/coding-simulation-module.md", "utf8").matchAll(
    /^\| `(src\/browser\/sim\/[^`]+\.ts)`\s+\| (exemplar|copy|do not copy)\s+\| (\S+)\s+\|$/gm,
  ),
];
const listed = rows.map((row) => row[1]).sort();
const missing = tracked.filter((path) => !listed.includes(path));
const extra = listed.filter((path) => !tracked.includes(path));
const twice = listed.filter((path, at) => listed.indexOf(path) !== at);
console.log(
  `table: tracked ${tracked.length}, rows ${rows.length}, missing ${JSON.stringify(missing)}, extra ${JSON.stringify(extra)}, twice ${JSON.stringify(twice)}`,
);
console.log(
  `table: exemplar rows ${rows.filter((row) => row[2] === "exemplar").length}`,
);

const { newGame, withSaveTime } = await built("game.js");
const { savedGame, loadSavedGame } = await built("saved-game.js");
const { keptPieceByPiece } = await built("pieces.js");
const { ITEMS } = await built("data/items.js");

const NAMES = {
  weapon: ["damage", "blows"],
  clothing: ["insulation", "minutes"],
  shield: ["reduction", "blows"],
};
const LIMIT = { weapon: "blows", clothing: "minutes", shield: "blows" };
const LEAST = { damage: 0, reduction: 0, blows: 1, minutes: 1, insulation: 0 };
const MOST = { insulation: 100 };
const BASE = { damage: 3, reduction: 3, blows: 5, minutes: 5, insulation: 7 };

function loads(kind, numbers, wear) {
  const document = JSON.parse(JSON.stringify(savedGame(withSaveTime(newGame(), 1000))));
  document.game.team.chest.pieces[kind] = 1;
  document.game.team.chestPieces = [{ kind, numbers, wear }];
  return loadSavedGame(document).ok;
}

let cases = 0;
const wrong = [];
function expect(label, got, wanted) {
  cases += 1;
  if (got !== wanted) wrong.push(`${label}: loads ${got}, expected ${wanted}`);
}

const untouched = savedGame(withSaveTime(newGame(), 1000));
expect("untouched document", loadSavedGame(untouched).ok, true);
const kinds = Object.keys(ITEMS).filter(keptPieceByPiece);
for (const kind of kinds) {
  const property = Object.keys(NAMES).find((name) => ITEMS[kind][name]);
  const names = NAMES[property];
  const numbers = Object.fromEntries(names.map((name) => [name, BASE[name]]));
  expect(`${kind} base`, loads(kind, numbers, 0), true);
  for (const name of names) {
    const withIt = (value) => ({ ...numbers, [name]: value });
    expect(`${kind} ${name} least`, loads(kind, withIt(LEAST[name]), 0), true);
    expect(
      `${kind} ${name} below least`,
      loads(kind, withIt(LEAST[name] - 1), 0),
      false,
    );
    expect(`${kind} ${name} fraction`, loads(kind, withIt(1.5), 0), false);
    if (name in MOST) {
      expect(`${kind} ${name} most`, loads(kind, withIt(MOST[name]), 0), true);
      expect(
        `${kind} ${name} above most`,
        loads(kind, withIt(MOST[name] + 1), 0),
        false,
      );
    } else {
      expect(
        `${kind} ${name} largest safe`,
        loads(kind, withIt(Number.MAX_SAFE_INTEGER), 0),
        true,
      );
    }
    const without = { ...numbers };
    delete without[name];
    expect(`${kind} ${name} missing`, loads(kind, without, 0), false);
  }
  const other = Object.keys(BASE).find((name) => !names.includes(name));
  expect(
    `${kind} a number of another kind added`,
    loads(kind, { ...numbers, [other]: BASE[other] }, 0),
    false,
  );
  const limit = numbers[LIMIT[property]];
  expect(`${kind} wear one below`, loads(kind, numbers, limit - 1), true);
  expect(`${kind} wear at limit`, loads(kind, numbers, limit), false);
  expect(`${kind} wear below 0`, loads(kind, numbers, -1), false);
  expect(`${kind} wear fraction`, loads(kind, numbers, 0.5), false);
}
console.log(`load: kinds ${kinds.length}, cases ${cases}, wrong ${wrong.length}`);
for (const line of wrong) console.log(line);
process.exitCode = missing.length + extra.length + twice.length + wrong.length ? 1 : 0;
