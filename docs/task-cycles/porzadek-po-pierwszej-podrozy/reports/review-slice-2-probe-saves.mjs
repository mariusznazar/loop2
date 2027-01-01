// Run from a tree's tests/sim: prints one line per case, compared between base and head.
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { DOCUMENTS, JOURNEY_DOCUMENTS } from "./saved-game-documents.mjs";
import { WITH_JOURNEY } from "./saved-game-fixture.mjs";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { returnToJourneyEntry, returnToRunEntry } from "../../dist/browser/view/screen-address.js";
import { advanceJourney, endJourney, restartJourney, setJourneyPaused } from "../../dist/browser/sim/journey.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { journeyShown, journeyIn, besideJourney } from "../../dist/browser/sim/outing.js";

const lines = [];
const maps = (_, v) => (v instanceof Map ? [...v] : v);
const hash = (v) => createHash("sha1").update(JSON.stringify(v, maps) ?? "undefined").digest("hex").slice(0, 12);
const tried = (f) => { try { return f(); } catch (e) { return { threw: `${e.name}: ${e.message}` }; } };
const tally = { ok: 0, shape: 0, other: 0, threw: 0, reloadRefused: 0 };
function read(name, doc) {
  const loaded = tried(() => loadSavedGame(doc));
  if (loaded.threw) tally.threw += 1;
  else if (loaded.ok) tally.ok += 1;
  else tally[loaded.reason === "shape" ? "shape" : "other"] += 1;
  let after = null;
  if (loaded.ok) {
    after = [savedGame(loaded.state), tried(() => returnToJourneyEntry(loaded.state)), tried(() => returnToRunEntry(loaded.state))];
    if (!loadSavedGame(JSON.parse(JSON.stringify(after[0]))).ok) tally.reloadRefused += 1;
  }
  const carried = [52, 51, 40].map((version) => tried(() => {
    const c = carriedSave({ ...doc, version }, 1_770_000_000_000);
    return c.state ? [savedGame(c.state), c.state.understanding, c.report ?? c] : c;
  }));
  for (const c of carried) if (c.threw) tally.threw += 1;
  lines.push(`${name}\t${loaded.ok ?? loaded.threw}\t${loaded.reason ?? ""}\t${hash([loaded, after])}\t${hash(carried)}`);
}
const HOSTILE = [null, undefined, -1, 0, 1, 0.5, 2 ** 31, 2 ** 53 - 1, -(2 ** 53 - 1), 2 ** 53, 1e308, NaN, Infinity, "", "__proto__", "walkToCamp", [], {}, [0, 0], { q: 0, r: 0 }, true];
function places(value, path = []) {
  if (value === null || typeof value !== "object") return [path];
  return [path, ...Object.keys(value).flatMap((k) => places(value[k], [...path, k]))];
}
const docs = { ...JOURNEY_DOCUMENTS, WITH_JOURNEY };
for (const [name, doc] of Object.entries({ ...DOCUMENTS, ...docs })) read(name, doc);
for (const [name, doc] of Object.entries(docs)) {
  for (const path of places(doc.game.journey)) {
    if (!/^(world|character,at|farthest|ruleCounts|ruleFaults|paused|discovery|realMsCarry|seed)?(,|$)/.test(path.join(",")) ) continue;
    for (const [i, bad] of HOSTILE.entries()) {
      const copy = structuredClone(doc);
      let at = copy.game; const whole = ["journey", ...path];
      for (const k of whole.slice(0, -1)) at = at[k];
      at[whole.at(-1)] = bad;
      read(`${name}|${path.join(".")}|${i}`, copy);
    }
  }
  // The character far away with every kind of `farthest`, which reaches the changed check.
  for (const q of [0, 1, -3, 1e6, 2 ** 31, 2 ** 52, 2 ** 53 - 1, -(2 ** 53 - 1)])
    for (const r of [0, 2, -7, 2 ** 31, 2 ** 53 - 1, -(2 ** 53 - 1)])
      for (const d of [-1, 0, 1]) {
        const copy = structuredClone(doc);
        copy.game.journey.character.at = { q, r };
        copy.game.journey.farthest = (Math.abs(q) + Math.abs(r) + Math.abs(q + r)) / 2 + d;
        read(`${name}|far|${q},${r},${d}`, copy);
      }
}
// The play of a loaded journey, its acts and the resets.
for (const [name, doc] of Object.entries(docs)) {
  let { state } = loadSavedGame(doc);
  const view = journeyShown(state);
  lines.push(`${name}|shown\t${hash(view)}\t${hash(journeyIn(view))}\t${hash(besideJourney(state, view))}`);
  for (const s of [1, 2, 3, 99]) {
    let st = tried(() => restartJourney(state, 1_770_000_000_000 + s).state);
    if (!st?.journey) { lines.push(`${name}|restart${s}\t${hash(st)}`); st = state; }
    for (let i = 0; i < 60; i += 1) {
      st = tried(() => setJourneyPaused(st, false).state) ;
      const r = tried(() => advanceJourney(st, 50));
      lines.push(`${name}|play${s}.${i}\t${hash(r)}\t${r.state?.journey?.farthest}`);
      if (r.threw) break; st = r.state;
    }
    lines.push(`${name}|end${s}\t${hash(tried(() => endJourney(st)))}`);
  }
}
for (const [name, doc] of Object.entries({ ...DOCUMENTS, ...docs })) {
  const loaded = loadSavedGame(doc); if (!loaded.ok) continue;
  for (const solved of [[], ["forestDeep"], ["forest", "forestDeep"]])
    for (const maps of [true, false]) {
      const scope = { characters: false, chest: false, maps, discoveries: true, programs: false };
      const r = tried(() => resetByScope({ ...loaded.state, solvedMaps: solved }, scope, 1_770_000_000_000));
      lines.push(`${name}|reset|${solved}|${maps}\t${hash(r)}\t${r.threw ?? r.state?.understanding?.actions}`);
    }
}
writeFileSync(process.argv[2], lines.join("\n"));
console.log(lines.length, JSON.stringify(tally));
