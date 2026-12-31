// Probe of the reviewer of Slice 11: crafted `dressingRandom` at the load of the saved game, and the
// value of a game carried from version 47. Run after a build: node <this file> <root of the tree>.
import { pathToFileURL } from "node:url";
const root = process.argv[2];
const from = (path) => import(pathToFileURL(`${root}/${path}`).href);
const { DOCUMENT, HEADQUARTERS } = await from("tests/sim/saved-game-fixture.mjs");
const { DOCUMENT_OF_47 } = await from("tests/sim/carried-document-47.mjs");
const { loadSavedGame } = await from("dist/browser/sim/saved-game.js");
const { carriedSave } = await from("dist/browser/sim/carried-save.js");
const { streamState } = await from("dist/browser/sim/random.js");
const places = {
  "manual run": [DOCUMENT, (g) => g.run],
  "loop run": [DOCUMENT, (g) => Object.values(g.loops).find((l) => l.run)?.run],
  "loop run of HEADQUARTERS": [HEADQUARTERS, (g) => Object.values(g.loops).find((l) => l.run)?.run],
  "camp entry": [DOCUMENT, (g) => g.camp.characters[1]],
};
const wrong = [-1, 0.5, 2 ** 32, 2 ** 53, 1e400, NaN, "1", null, true, [], {}, [5], undefined];
let bad = 0;
const say = (ok, text) => { if (!ok) { bad += 1; console.log("WRONG", text); } };
for (const [name, [source, pick]] of Object.entries(places)) {
  const load = (edit) => { const d = structuredClone(source); edit(pick(d.game)); return loadSavedGame(d); };
  for (const v of wrong) {
    const r = load((h) => { h.dressingRandom = v; });
    say(!r.ok && r.reason === "shape", `${name} ${String(v)} -> ${JSON.stringify(r).slice(0, 80)}`);
  }
  const missing = load((h) => { delete h.dressingRandom; });
  say(!missing.ok && missing.reason === "shape", `${name} missing`);
  const inherited = load((h) => { delete h.dressingRandom; Object.setPrototypeOf(h, { dressingRandom: 1 }); });
  say(!inherited.ok, `${name} inherited`);
  for (const v of [0, 2 ** 32 - 1]) {
    const r = load((h) => { h.dressingRandom = v; });
    say(r.ok && pick(r.state).dressingRandom === v, `${name} good ${v}`);
  }
}
const carried = carriedSave(structuredClone(DOCUMENT_OF_47), 1_800_000_000_000);
const game = carried?.state ?? carried?.game ?? carried;
const entries = Object.values(game.camp.characters);
say(entries.length > 0, "no carried entries");
for (const e of entries) say(e.dressingRandom === streamState(e.seed, "dressing"), "carried entry");
console.log("carried entries", entries.length, "wrong results", bad);
process.exit(bad ? 1 : 0);
