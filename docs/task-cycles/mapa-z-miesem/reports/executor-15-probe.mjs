// Own-work check: a game saved at 50 (without and with a journey) carried by the reader.
import assert from "node:assert/strict";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT_OF_50 } from "../../tests/sim/carried-document-50.mjs";
import { JOURNEY } from "../../tests/sim/saved-game-fixture.mjs";

for (const withJourney of [false, true]) {
  const document = structuredClone(DOCUMENT_OF_50);
  if (withJourney) document.game.journey = structuredClone(JOURNEY);
  assert.deepEqual(loadSavedGame(document), { ok: false, reason: "version" });
  const { kind, state, report } = carriedSave(document, 1_760_000_100_000);
  assert.equal(kind, "carried");
  const before = document.game.programs;
  const after = savedGame(state).game.programs.slice(0, before.length);
  const verbs = (list) => list.find(({ name }) => name === "Trzy czasowniki");
  assert.deepEqual(verbs(after).program, verbs(before).program);
  console.log(
    JSON.stringify({
      withJourney,
      samePrograms: JSON.stringify(after) === JSON.stringify(before),
      lost: report.lost,
      unread: report.unread,
      journeyReturned: report.journeyReturned,
      stewInChest: state.team.chest.pieces.stew ?? 0,
      reloads: loadSavedGame(savedGame(state)).ok,
    }),
  );
}

import { isDeepStrictEqual } from "node:util";
const { state, report } = carriedSave(DOCUMENT_OF_50, 1_760_000_100_000);
const out = savedGame(state).game;
const walk = (a, b, path) => {
  if (isDeepStrictEqual(a, b)) return;
  if (a && b && typeof a === "object" && typeof b === "object")
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) walk(a[k], b[k], `${path}.${k}`);
  else console.log(path, JSON.stringify(a), "->", JSON.stringify(b));
};
for (const key of ["programs", "functions", "solvedMaps"]) walk(DOCUMENT_OF_50.game[key], out[key], key);
walk(DOCUMENT_OF_50.game.understanding, out.understanding, "understanding");
console.log(Object.keys(report), out.team.chest.pieces);
