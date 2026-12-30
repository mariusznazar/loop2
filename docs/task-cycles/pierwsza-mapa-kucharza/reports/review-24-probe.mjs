import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { advanceMinutes } from "../../../../dist/browser/sim/game.js";
import { passLoops } from "../../../../dist/browser/sim/loop.js";
import * as carried from "../../../../dist/browser/sim/carried-save.js";
import { DOCUMENTS } from "../../../../tests/sim/saved-game-documents.mjs";
import { DOCUMENT } from "../../../../tests/sim/saved-game-fixture.mjs";
const F = DOCUMENTS["a run with those fed on its map and a loop with them"];
const act = (a, s) => (r) => { r.current = { activity: { ...r.current.activity, action: a }, startMinute: r.minute, endMinute: r.minute + 1, stepTo: s }; };
const near = (r) => { const {q,r:y}=r.character.at; return r.tiles.map(t=>t.at).find(t=>Math.max(Math.abs(t.q-q),Math.abs(t.r-y),Math.abs(t.q+t.r-q-y))===1); };
const cases = {
  "walk, no fed": [DOCUMENT, (r) => act({ kind: "walkToWanderers" }, near(r))(r)],
  "feed, no fed": [DOCUMENT, act({ kind: "feed", item: "mushroomsWithBerries" }, null)],
  "count, no fed": [DOCUMENT, (r) => { r.fedStreak = r.minute; if ("longestFedStreak" in r) r.longestFedStreak = r.minute; }],
  "feed far, no portion": [F, act({ kind: "feed", item: "mushroomsWithBerries" }, null)],
  "walk, fed": [F, (r) => act({ kind: "walkToWanderers" }, near(r))(r)],
  "huge satiety": [F, (r) => { r.fed[0].satiety = 1e308; r.fed[1].satiety = Number.MAX_VALUE; }],
  "huge dish": [F, (r) => { r.fed[0].dish = { item: "berrySoup", minutesLeft: Number.MAX_SAFE_INTEGER }; }],
  "count at minute": [F, (r) => { r.fedStreak = r.minute; if ("longestFedStreak" in r) r.longestFedStreak = r.minute; }],
};
for (const [n, [d, ch]] of Object.entries(cases)) for (const [w, pick] of [["run", g => g.run], ["loop", g => g.loops[2].run]]) {
  const doc = structuredClone(d); 
  try {
    ch(pick(doc.game));
    const l = loadSavedGame(doc);
    if (!l.ok) { console.log(n, w, "refused", l.reason); continue; }
    let s = { ...l.state, paused: false };
    if (w === "run") s = advanceMinutes(s, 60).state;
    else { const t = s.savedAt ?? 1.76e12; s = passLoops(s, t, t + 60 * 60000).state; }
    const again = loadSavedGame(JSON.parse(JSON.stringify(savedGame(s))));
    const r = pick(s);
    console.log(n, w, "ok; again", again.ok, r && [r.minute, r.fedStreak, r.longestFedStreak, JSON.stringify(r.fed)]);
  } catch (e) { console.log(n, w, "THROW", e.stack.split("\n").slice(0,4).join("|")); }
}
console.log(Object.keys(carried));
