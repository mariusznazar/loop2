// Run from a tree's tests/sim: journeys that walk, their states, events, texts and saves.
import { createHash } from "node:crypto";
import { withSaveTime } from "../../dist/browser/sim/game.js";
import { advanceJourney, setJourneyPaused, startJourney } from "../../dist/browser/sim/journey.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { journeyLines } from "../../dist/browser/view/end-window-lines.js";
import { journeyPlace } from "../../dist/browser/view/team-lines.js";
import { returnToJourneyEntry } from "../../dist/browser/view/screen-address.js";
import { always, atCamp, tripProgram } from "./journey-fixture.mjs";
const maps = (_, v) => (v instanceof Map ? [...v] : v);
const hash = (v) => createHash("sha1").update(JSON.stringify(v, maps)).digest("hex").slice(0, 12);
for (let seed = 1; seed <= 40; seed += 1) {
  const r0 = startJourney(atCamp(tripProgram({}, always({ kind: "wander" }))), { characterId: 1 }, 1_770_000_000_000 + seed * 7919);
  let state = r0.state ?? r0; let all = [];
  if (!state.journey) { console.log("no journey", JSON.stringify(r0).slice(0, 200)); break; }
  for (let i = 0; i < 400 && !state.journey.death; i += 1) {
    state = setJourneyPaused(state, false).state;
    const r = advanceJourney(state, 7); state = r.state;
    all.push(r.events, journeyLines(state.journey), journeyPlace(state.journey), returnToJourneyEntry(state), hash(journeyShown(state)));
  }
  const doc = JSON.parse(JSON.stringify(savedGame(withSaveTime(state, 1_770_001_000_000))));
  console.log(seed, hash(all), hash(doc), loadSavedGame(doc).ok, state.journey.farthest, state.journey.minute, journeyLines(state.journey).join(" / "));
}
