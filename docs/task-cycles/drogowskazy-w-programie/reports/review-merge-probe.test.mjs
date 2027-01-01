import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceJourney, setJourneyPaused } from "../../dist/browser/sim/journey.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { withSaveTime } from "../../dist/browser/sim/game.js";
import { newJourneyWorld } from "../../dist/browser/sim/journey-world.js";
import { journeyTile, tilesToCamp } from "../../dist/browser/sim/journey-tiles.js";
import { atCamp, always, rule, setOff, tripProgram, withJourney, T } from "./journey-fixture.mjs";
import { WITH_JOURNEY, HOSTILE_VALUES } from "./saved-game-fixture.mjs";
import { JOURNEY_DOCUMENTS } from "./saved-game-documents.mjs";
import { DOCUMENT_OF_55 } from "./carried-document-55.mjs";

const AWAY = { kind: "wander", away: true };
const HOME = { kind: "walkToCamp" };
const KICK = { kind: "kick" };
const EXPLORE = { kind: "explore" };
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });
const min1 = (s) => advanceJourney(setJourneyPaused(s, false).state, 1);
const clean = (j) => JSON.parse(JSON.stringify({ ...j, paused: 0, realMsCarry: 0, discovery: 0, world: 0 }));
// A body that lives long, so that far tiles and many fights are reached.
const strong = (s) => s.journey.death || s.journey.completion ? s : withJourney(s, { body: { ...s.journey.body, health: 100, satiety: 100, temperature: 37 } });

for (const condition of ["distance", "farthest", "land"])
test(`journeys with fights, the kick by ${condition}: each minute loads, runs on alike, and the fight obeys the condition`, () => {
  const n = { fights: 0, far: 0, kicks: 0, homes: 0, deaths: 0, outAgain: 0, minutesInFight: 0, attackSoon: 0, noKick: 0 };
  const cond = { distance: { kind: "campDistanceBelow", value: 8, opposite: true },
    farthest: { kind: "farthestBelow", value: 12, opposite: true },
    land: { kind: "inLand", land: "wasteland" } }[condition];
  for (let seed = 1; seed <= 12; seed++) {
    const N = 18 + (seed % 20);
    let s = setOff(atCamp(tripProgram({},
      rule(cond, KICK),
      rule({ kind: "farthestBelow", value: N, opposite: true }, HOME),
      rule(all({ kind: "attackPossibleWithin", value: 3 }, any({ kind: "inLand", land: "forest" }, { kind: "campDistanceBelow", value: 9, opposite: true }), { kind: "farthestBelow", value: 200 }), EXPLORE),
      always(AWAY))));
    s = withJourney(s, { seed, world: newJourneyWorld(seed), attackRandom: seed * 7919, wanderRandom: seed * 31, character: { ...s.journey.character, skills: { ...s.journey.character.skills, dodging: { practice: 0, ranks: { vigilance: 1 } } } } });
    let prev = 0;
    for (let m = 0; m < 500 && !s.journey.death && !s.journey.completion; m++) {
      const r = min1(strong(s));
      s = r.state;
      const j = s.journey;
      const d = tilesToCamp(j.character.at);
      if (r.events.some((e) => e.kind === "attacked")) {
        n.fights++; if (d > 0) n.far++;
        assert.equal(j.activeCombat.tilesToCamp, d);
      }
      if (j.activeCombat) n.minutesInFight++;
      if (r.events.some((e) => e.kind === "combatEnded")) {
        const kicked = j.lastCombat.result.exchanges.some((x) => x.characterAction?.action.kind === "kick");
        const at = j.lastCombat.tilesToCamp;
        const expected = { distance: at >= 8, farthest: j.farthest >= 12, land: journeyTile(seed, j.character.at).land === "wasteland" }[condition];
        assert.equal(kicked, expected, `seed ${seed} at ${at}`);
        kicked ? n.kicks++ : n.noKick++;
      }
      if (j.current?.activity.action?.kind === "explore") n.attackSoon++;
      if (j.farthest >= N && d > prev) n.outAgain += d > j.farthest - 1 ? 0 : 1;
      prev = d;
      if (j.death) break; // unsettled death is never saved
      const back = loadSavedGame(JSON.parse(JSON.stringify(savedGame(withSaveTime(s, T)))));
      assert.ok(back.ok, `seed ${seed} minute ${m} ${JSON.stringify(back)}`);
      if (!j.completion && (j.activeCombat || m % 7 === 0))
        assert.deepEqual(clean(min1(back.state).state.journey), clean(min1(s).state.journey));
    }
    if (s.journey.completion) n.homes++;
    if (s.journey.death) n.deaths++;
  }
  console.log(condition, JSON.stringify(n));
});

test("version 55 documents, and crafted new words in them and in 56", () => {
  const NOW = T + 1e9;
  const plain = carriedSave(structuredClone(DOCUMENT_OF_55), NOW);
  assert.equal(plain.kind, "carried");
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_55)), { ok: false, reason: "version" });
  const evil = [...HOSTILE_VALUES, undefined, "toString", "__proto__", "constructor", ["forest"], { forest: 1 }, true, "forest", -0, 1e308, 2 ** 53, NaN, Infinity, "x".repeat(1e5)];
  const tally = {};
  for (const [label, doc] of [["55", DOCUMENT_OF_55], ["56", WITH_JOURNEY], ["56fight", JOURNEY_DOCUMENTS["a journey in a fight"]], ["55fight", { ...JOURNEY_DOCUMENTS["a journey in a fight"], version: 55 }]])
    for (const spot of ["program", "copy"])
      for (const value of evil)
        for (const shape of ["land", "away", "distance", "farthest", "fight", "awayOnExplore", "landOnDistance", "oppositeLand"]) {
          const d = structuredClone(doc);
          const j = d.game.journey;
          const program = spot === "program" ? d.game.programs.map((p) => p.program).find((p) => p.groups?.[0]?.rules?.[0]?.action) : j.copy.program;
          const r = program.groups[0].rules[0];
          if (shape === "fight") {
            j.lastCombat = j.lastCombat ? { ...j.lastCombat, tilesToCamp: value } : j.lastCombat;
            j.farthest = value;
          } else {
            r.condition = { land: { kind: "inLand", land: value }, distance: { kind: "campDistanceBelow", value }, farthest: { kind: "farthestBelow", value, opposite: true },
              landOnDistance: { kind: "campDistanceBelow", value: 3, land: value }, oppositeLand: { kind: "inLand", land: "forest", opposite: value } }[shape] ?? r.condition;
            r.action = { away: { kind: "wander", away: value }, awayOnExplore: { kind: "explore", away: value } }[shape] ?? r.action;
          }
          const loaded = loadSavedGame(d); // must not throw
          const carried = carriedSave(d, NOW);
          tally[`${label} ${shape} load ${loaded.ok ? "ok" : loaded.reason}`] = (tally[`${label} ${shape} load ${loaded.ok ? "ok" : loaded.reason}`] ?? 0) + 1;
          tally[`${label} ${shape} carry ${carried.kind}`] = (tally[`${label} ${shape} carry ${carried.kind}`] ?? 0) + 1;
          if (carried.kind === "carried") {
            const again = loadSavedGame(JSON.parse(JSON.stringify(savedGame(carried.state))));
            assert.ok(again.ok, `${label} ${shape} ${typeof value}`);
          }
          if (loaded.ok && loaded.state.journey && !loaded.state.journey.death && !loaded.state.journey.completion)
            advanceJourney(setJourneyPaused(loaded.state, false).state, 5);
        }
  console.log(tally);
});
