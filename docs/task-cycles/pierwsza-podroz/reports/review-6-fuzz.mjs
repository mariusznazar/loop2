// Random acts on a journey; every state the game gives must load back equal (D-386).
import assert from "node:assert/strict";
import { setProgram, withSaveTime } from "./wt/dist/browser/sim/game.js";
import * as J from "./wt/dist/browser/sim/journey.js";
import * as P from "./wt/dist/browser/sim/programs.js";
import { resetByScope } from "./wt/dist/browser/sim/reset-scope.js";
import { inJourney } from "./wt/dist/browser/sim/outing.js";
import { loadSavedGame, savedGame } from "./wt/dist/browser/sim/saved-game.js";
import {
  T,
  atCamp,
  practised,
  rule,
  tripProgram,
} from "./wt/tests/sim/journey-fixture.mjs";
import { CONTRADICTORY } from "./wt/tests/sim/fault-marks-fixture.mjs";

let seed = Number(process.argv[2] ?? 1);
const rnd = (n) => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return Math.floor((seed / 2 ** 32) * n);
};
const pick = (list) => list[rnd(list.length)];

const CONDITIONS = [
  { kind: "always" },
  { kind: "always" },
  CONTRADICTORY,
  { kind: "itemBelow", item: "berry", value: 3 },
  { kind: "itemBelow", item: "stick", value: 40, opposite: true },
];
const ACTIONS = [
  { kind: "explore" },
  { kind: "wander" },
  { kind: "gather", resource: "stick" },
  { kind: "gather", resource: "berry" },
  { kind: "walkToCamp" },
  { kind: "craftCampfire" },
  { kind: "lightCampfire" },
];
const program = () =>
  tripProgram(
    { bring: [{ item: "berry", count: 5 }] },
    ...Array.from({ length: 1 + rnd(6) }, () =>
      rule(pick(CONDITIONS), pick(ACTIONS)),
    ),
  );

const tally = { loads: 0, marked: 0, counting: 0, ended: 0, thrown: {} };
const done = {};

function check(state, trail) {
  const { journey } = state;
  if (journey?.death && !journey.deathSettlement) return;
  const saved = JSON.parse(
    JSON.stringify(savedGame(withSaveTime(state, T))),
  );
  const loaded = loadSavedGame(saved);
  if (!loaded.ok) {
    console.log("REFUSED", loaded.reason, trail.slice(-8));
    console.log(JSON.stringify(saved.game.journey).slice(0, 3000));
    process.exit(1);
  }
  tally.loads += 1;
  assert.equal(loaded.state.journeyPace, state.journeyPace);
  if (!journey) return;
  assert.deepEqual(loaded.state.journey.ruleFaults, journey.ruleFaults);
  assert.equal(loaded.state.journey.farthest, journey.farthest);
  const marks = Object.values(journey.ruleFaults.rules);
  if (marks.length) tally.marked += 1;
  if (marks.some((mark) => mark.waitedMs < 15000)) tally.counting += 1;
  if (journey.death || journey.completion) tally.ended += 1;
}

const ACTS = {
  start: (s) => J.startJourney(s, { characterId: 1 }, T + rnd(1e9)),
  advance: (s) => J.advanceJourney(J.setJourneyPaused(s, false).state, 1),
  span: (s) => J.advanceJourney(s, 1 + rnd(200)),
  real: (s) => J.passJourneyTime(J.setJourneyPaused(s, false).state, rnd(9000)),
  pace: (s) => J.setJourneyPace(s, pick([1, 2])),
  settle: (s) => J.settleJourneyDeath(s, T),
  restart: (s) => J.restartJourney(s, T + rnd(1e9)),
  end: (s) => J.endJourney(s),
  edit: (s) => inJourney(s, (shown) => setProgram(shown, program())),
  drop: (s) =>
    inJourney(s, (shown) => {
      const held = shown.run.copy.program;
      const [group] = held.groups;
      const at = rnd(group.rules.length);
      const rules = group.rules.filter((_, index) => index !== at);
      return setProgram(shown, { ...held, groups: [{ ...group, rules }] });
    }),
  swap: (s) =>
    inJourney(s, (shown) => {
      const held = shown.run.copy.program;
      const [group] = held.groups;
      const rules = [...group.rules].reverse();
      return setProgram(shown, { ...held, groups: [{ ...group, rules }] });
    }),
  discard: (s) => inJourney(s, (shown) => P.discardCopyChanges(shown)),
  saveCopy: (s) => inJourney(s, (shown) => P.saveCopyIntoProgram(shown)),
  saveNew: (s) => inJourney(s, (shown) => P.saveCopyAsNewProgram(shown, "X")),
  switch: (s) =>
    inJourney(s, (shown) => P.switchProgram(shown, pick(s.programs).id)),
  create: (s) => P.createProgram(s, "map", `P${rnd(1e6)}`),
  remove: (s) => P.deleteProgram(s, pick(s.programs).id),
  reset: (s) =>
    resetByScope(
      s,
      {
        programs: rnd(2) === 0,
        chest: rnd(2) === 0,
        characters: false,
        discoveries: false,
        maps: false,
      },
      T,
    ),
};
const WEIGHTED = [
  ...Object.keys(ACTS),
  ..."advance ".repeat(30).trim().split(" "),
  ..."span ".repeat(6).trim().split(" "),
  ..."edit drop swap edit drop".split(" "),
];

const started = Date.now();
for (let game = 0; Date.now() - started < 90_000; game += 1) {
  let state = atCamp(program(), { stick: rnd(60), berry: rnd(9) });
  if (rnd(2)) state = practised(state);
  const trail = [];
  state = J.startJourney(state, { characterId: 1 }, T + rnd(1e9)).state;
  check(state, trail);
  for (let step = 0; step < 150; step += 1) {
    const name = state.journey ? pick(WEIGHTED) : "start";
    let next;
    try {
      next = ACTS[name](state).state;
    } catch (error) {
      tally.thrown[name] = error.message.slice(0, 90);
      continue;
    }
    if (next !== state) done[name] = (done[name] ?? 0) + 1;
    state = next;
    trail.push(name);
    check(state, trail);
  }
}
console.log(tally, done);
