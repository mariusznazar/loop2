// Crafted saved games at the version boundary of the slice head, against its build.
const root = "./wt/";
const { loadSavedGame } = await import(root + "dist/browser/sim/saved-game.js");
const { carriedSave } = await import(root + "dist/browser/sim/carried-save.js");
const { DOCUMENT_OF_29 } = await import(root + "tests/sim/carried-documents.mjs");
const NOW = 2_000_000_000_000;
for (const version of [23, 24, 29, 30, 31, "29", "30", 29.5, -1, null, NaN, Infinity, {}, [30]]) {
  const doc = { ...structuredClone(DOCUMENT_OF_29), version };
  const loaded = loadSavedGame(structuredClone(doc));
  const carried = carriedSave(doc, NOW);
  console.log(String(JSON.stringify(version)), "load:", loaded.ok ? "ok" : loaded.reason, "carry:", carried.kind, carried.report ? "rescued=" + carried.report.rescued : "");
}
// Every place of the version 29 document replaced by hostile values: nothing throws, and what is carried loads.
const BAD = [undefined, null, -1, 0.5, 2 ** 53, "", "__proto__", "toString", true, [], {}, [null], { toString: null }];
const paths = [];
const walk = (value, path) => {
  if (value === null || typeof value !== "object") return;
  for (const key of Object.keys(value)) {
    paths.push([...path, key]);
    walk(value[key], [...path, key]);
  }
};
walk(DOCUMENT_OF_29.game, []);
let runs = 0;
const faults = [];
for (const path of paths)
  for (const bad of BAD) {
    const doc = structuredClone(DOCUMENT_OF_29);
    let at = doc.game;
    for (const key of path.slice(0, -1)) at = at[key];
    at[path.at(-1)] = bad;
    runs += 1;
    try {
      const answer = carriedSave(doc, NOW);
      if (answer.kind === "carried" && !loadSavedGame({ version: 30, game: answer.state }).ok)
        faults.push(["refused", path.join(".")]);
      const strict = loadSavedGame(doc);
      if (strict.ok || strict.reason !== "version") faults.push(["strict", path.join(".")]);
    } catch (error) {
      faults.push([error.name, path.join(".")]);
    }
  }
console.log("places", paths.length, "runs", runs, "faults", faults.length, JSON.stringify(faults.slice(0, 10)));
