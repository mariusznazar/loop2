// Ala (1) on a journey one minute before the step over a border of two lands, reached by the game's own
// minutes; Ola (2) in a manual map run with a campfire of the camp burning from the chest. argv: root of a built tree.
import { pathToFileURL } from "node:url";
const root = process.argv[2];
const load = (p) => import(pathToFileURL(`${root}/${p}`).href);
const f = await load("tests/sim/journey-fixture.mjs");
const { send, withSaveTime } = await load("dist/browser/sim/game.js");
const { advanceJourney, setJourneyPaused } = await load("dist/browser/sim/journey.js");
const { journeyStanding } = await load("dist/browser/sim/journey-tiles.js");
const { savedGame, loadSavedGame } = await load("dist/browser/sim/saved-game.js");
const { HINTS } = await load("dist/browser/sim/data/hints.js");
const now = Date.now();
const camp = f.atCamp(f.tripProgram({}, f.always({ kind: "wander" })), { stick: 30 });
let found = null;
for (let n = 0; n < 200 && !found; n++) {
  let s = f.setOff(camp, now - 3600000 + n);
  for (let m = 0; m < 200; m++) {
    const next = advanceJourney(s, 1).state;
    if (next.journey.death || next.journey.completion) break;
    if (next.journey.discovery) { s = setJourneyPaused(next, false).state; continue; }
    if (journeyStanding(next.journey).land !== journeyStanding(s.journey).land) { found = s; console.error(n, m, journeyStanding(s.journey).land, journeyStanding(next.journey).land, next.journey.paused); break; }
    s = next;
  }
}
let s = setJourneyPaused(found, true).state;
s = send(s, { mapId: "forestEdge", characterId: 2 }, now).state;
s = { ...s, camp: { ...s.camp, campfireMinutes: 50 } };
s = { ...s, hints: { shown: Object.keys(HINTS), restored: false } };
const doc = savedGame(withSaveTime(s, now));
console.error(Object.keys(loadSavedGame(JSON.parse(JSON.stringify(doc)))), JSON.stringify(s.camp ?? null).slice(0, 300));
process.stdout.write(JSON.stringify(doc));
