import assert from "node:assert";
import { isDeepStrictEqual as eq } from "node:util";
import * as oldLoad from "./base/dist/browser/sim/saved-game.js";
import * as oldCarry from "./base/dist/browser/sim/carried-save.js";
import * as newLoad from "../../dist/browser/sim/saved-game.js";
import * as newCarry from "../../dist/browser/sim/carried-save.js";
import * as F from "./base/tests/sim/saved-game-fixture.mjs";
import * as D from "./base/tests/sim/saved-game-documents.mjs";
import { DOCUMENT_OF_50 } from "../../tests/sim/carried-document-50.mjs";

console.log("document50 == base DOCUMENT", eq(DOCUMENT_OF_50, F.DOCUMENT));
const NOW = 1_760_000_100_000;
const docs = { DOCUMENT: F.DOCUMENT, HEADQUARTERS: F.HEADQUARTERS, WITH_JOURNEY: F.WITH_JOURNEY };
for (const [k, v] of Object.entries(D.DOCUMENTS)) docs["D:" + k] = v;
for (const [k, v] of Object.entries(D.JOURNEY_DOCUMENTS)) docs["J:" + k] = v;
function diff(a, b, path, out) {
  if (eq(a, b)) return out;
  if (a && b && typeof a === "object" && typeof b === "object")
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], path + "." + k, out);
  else out.push(`${path}: ${JSON.stringify(a)} -> ${JSON.stringify(b)}`);
  return out;
}
const summary = new Map();
for (const [name, doc] of Object.entries(docs)) {
  const raw = JSON.parse(JSON.stringify(doc));
  const base = oldLoad.loadSavedGame(raw);
  const now = newLoad.loadSavedGame(raw);
  const a = oldCarry.carriedSave(raw, NOW);
  const b = newCarry.carriedSave(raw, NOW);
  assert.equal(b.kind, "carried", name);
  for (const line of [...diff(a.state, b.state, "state", []), ...diff(a.report, b.report, "report", [])])
    summary.set(line, (summary.get(line) ?? 0) + 1);
  const saved = newLoad.savedGame(b.state);
  console.log(name, raw.version, "oldLoad", base.ok, "newLoad", now.ok ? "ok" : now.reason,
    "reload", newLoad.loadSavedGame(saved).ok, "lost", JSON.stringify(b.report.lost),
    "journeyReturned", b.report.journeyReturned, "outingEnded", b.report.outingEnded,
    "programs same", eq(JSON.parse(JSON.stringify(saved.game.programs)), raw.game.programs));
}
console.log("--- differences base reader vs new reader");
for (const [k, n] of summary) console.log(n, k);
const kinds = JSON.stringify(docs);
console.log("has walkToWanderers", kinds.includes("walkToWanderers"), "fedSatietyBelow", kinds.includes("fedSatietyBelow"));
