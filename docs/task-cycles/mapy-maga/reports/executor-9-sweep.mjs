// Probe: every minute of many map runs on the new maps, manual and of an earning loop, saved and loaded.
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
  setProgram,
  settleCompletion,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";
import { loadSavedGame } from "./traced/browser/sim/saved-game.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { fullUnderstanding } from "../../tests/sim/understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const always = (action) => ({ condition: { kind: "always" }, action });
const fewer = (item, value, action) => ({
  condition: { kind: "itemBelow", item, value },
  action,
});
const LIVING = programFromRules(
  always({ kind: "wrap" }),
  always({ kind: "renew", item: "club" }),
  always({ kind: "sense", resource: "berry" }),
  always({ kind: "lightCampfire" }),
  always({ kind: "gale" }),
  always({ kind: "gust" }),
  always({ kind: "spark" }),
  always({ kind: "strike", item: "stick" }),
  always({ kind: "kick" }),
  { condition: { kind: "satietyBelow", value: 60 }, action: { kind: "eat" } },
  always({ kind: "feedCampfire" }),
  fewer("berry", 5, { kind: "gather", resource: "berry" }),
  fewer("berry", 1, { kind: "walkTo", resource: "berry" }),
  fewer("stick", 8, { kind: "gather", resource: "stick" }),
  fewer("stick", 1, { kind: "walkTo", resource: "stick" }),
  fewer("stick", 50, { kind: "craftCampfire" }),
  always({ kind: "explore" }),
  always({ kind: "walkToCampfire" }),
  always({ kind: "wander" }),
);
const EXPLORING = programFromRules(
  always({ kind: "explore" }),
  always({ kind: "wander" }),
);
const SKILLS = {
  oneHandedCombat: { practice: 300, ranks: { strongerStrike: 4 } },
  kicking: { practice: 30, ranks: { heavierKick: 2 } },
  sparkSpell: { practice: 70, ranks: { firstBlow: 1 } },
  gustSpell: { practice: 30, ranks: { galeOpening: 1 } },
  flameSpell: { practice: 14, ranks: { cleanFlame: 1 } },
  wrapSpell: { practice: 35, ranks: { secondSkin: 1 } },
};
const SOLVED = ["forestEdge", "forest", "forestPack", "forestRavine"];

function ready(program, understanding, solved, skilled) {
  let s = { ...newGame(), understanding, solvedMaps: [...new Set(solved)] };
  s = setProgram(s, program).state;
  s = createCharacter(s, "Ala").state;
  if (!skilled) return s;
  const [c] = s.team.characters;
  const skills = { ...c.skills, ...SKILLS };
  return { ...s, team: { ...s.team, characters: [{ ...c, skills }] } };
}

let loads = 0;
const refused = [];
const places = {};
const kinds = {};
function check(s, label) {
  const waiting =
    s.run && !s.run.death && !s.run.completion ? setPaused(s, true).state : s;
  const doc = JSON.parse(
    JSON.stringify(savedGame(withSaveTime(waiting, REAL_MS + 60000))),
  );
  loads += 1;
  const res = loadSavedGame(doc);
  if (!res.ok) {
    refused.push(label);
    places[globalThis.refusedAt] ??= [];
    places[globalThis.refusedAt].push(label);
  }
}

const MAPS_SWEPT = ["wasteland", "deadZone", "forest", "forestRavine"];
for (const mapId of MAPS_SWEPT) {
  kinds[mapId] = { death: 0, completion: 0, loopEnds: 0, walkEnd: 0 };
  for (const [programName, program] of [
    ["living", LIVING],
    ["exploring", EXPLORING],
  ])
    for (const knowing of [true, false])
      for (let seed = 0; seed < 6; seed += 1) {
        const label = `${mapId} ${programName} ${knowing} ${seed}`;
        const understanding = knowing ? fullUnderstanding() : newUnderstanding();
        const solved = seed % 2 ? [...SOLVED, mapId] : SOLVED;
        let s = send(
          ready(program, understanding, solved, knowing),
          { mapId, characterId: 1 },
          REAL_MS + seed * 1000,
        ).state;
        if (!s.run) throw new Error("not sent " + label);
        for (let m = 0; m < 900; m += 1) {
          s = advanceMinutes(setPaused(s, false).state, 1).state;
          if (!s.run.death) check(s, `${label} minute ${s.run.minute}`);
          if (s.run.death || s.run.completion) break;
        }
        if (s.run.death) {
          kinds[mapId].death += 1;
          s = settleDeath(s, REAL_MS + 50000).state;
          check(s, `${label} settled death`);
        }
        if (s.run.completion) {
          kinds[mapId].completion += 1;
          if (s.run.current?.stepTo && s.run.current.endMinute === s.run.minute)
            kinds[mapId].walkEnd += 1;
          s = settleCompletion(s, REAL_MS + 50000).state;
          check(s, `${label} settled completion`);
        }
        if (seed > 2) continue;
        let l = startLoop(
          ready(program, understanding, [...SOLVED, mapId], knowing),
          { mapId, characterId: 1 },
          REAL_MS + seed * 1000,
        ).state;
        for (let m = 0; m < 1500 && l.loops[1]; m += 1) {
          l = advanceLoopRun(l, 1, 1).state;
          if (l.loops[1].run.death || l.loops[1].run.completion) {
            kinds[mapId].loopEnds += 1;
            l = endLoopRun(l, 1, REAL_MS + m).state;
          }
          check(l, `${label} loop minute ${m}`);
        }
      }
}
console.log("loads", loads, "refused", refused.length);
console.log(JSON.stringify(kinds));
for (const [place, labels] of Object.entries(places))
  console.log(labels.length, place, labels.slice(0, 3).join(" ; "));
