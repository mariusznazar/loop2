import { advanceJourney, setJourneyPaused } from "../../dist/browser/sim/journey.js";
import { newJourneyWorld } from "../../dist/browser/sim/journey-world.js";
import { LANDS } from "../../dist/browser/sim/data/lands.js";
import { tilesToCamp } from "../../dist/browser/sim/journey-tiles.js";
import { mixSeed } from "../../dist/browser/sim/random.js";
import { atCamp, always, rule, setOff, tripProgram, withJourney } from "./journey-fixture.mjs";
const kept = Object.values(LANDS).map((l) => [l, l.attackers]);
for (const extra of [[], [always({ kind: "kick" })]])
for (const N of [10, 12]) for (const attacks of [true, false]) {
  for (const [l, a] of kept) l.attackers = attacks ? a : [];
  const n = { home: 0, attacked: 0, diedCombat: 0, diedOther: 0, unended: 0, maxWrong: 0, minutes: 0 };
  for (let seed = 1; seed <= 200; seed++) {
    let s = setOff(atCamp(tripProgram({}, ...extra, rule({ kind: "farthestBelow", value: N, opposite: true }, { kind: "walkToCamp" }), always({ kind: "wander", away: true }))));
    s = withJourney(s, { seed, world: newJourneyWorld(seed), attackRandom: mixSeed(seed, 5) >>> 0, wanderRandom: mixSeed(seed, 9) >>> 0, combatRandom: mixSeed(seed, 11) >>> 0 });
    let hit = false;
    for (let m = 0; m < 600 && !s.journey.death && !s.journey.completion; m++) {
      const r = advanceJourney(setJourneyPaused(s, false).state, 1); s = r.state;
      hit ||= r.events.some((e) => e.kind === "attacked");
    }
    const j = s.journey;
    if (hit) n.attacked++;
    if (j.completion) { n.home++; n.minutes += j.minute; if (j.farthest !== N) n.maxWrong++; }
    else if (j.death) j.death.cause === "combat" ? n.diedCombat++ : n.diedOther++; else n.unended++;
  }
  console.log(extra.length ? "kick" : "two rules", N, attacks ? "attacks" : "quiet", JSON.stringify(n));
}
