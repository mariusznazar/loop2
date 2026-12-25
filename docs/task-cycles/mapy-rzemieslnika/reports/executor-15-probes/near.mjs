// A craftsman with the reference program of each rung, played by the simulation to two minutes before the map is solved.
import { createCharacter, send, passRealTime } from "../../dist/browser/sim/game.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { SKILLS, BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { withSaveTime } from "../../dist/browser/sim/game.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { neededBranches } from "../../balance/character.mjs";
import { drawPiece, keptPieceByPiece } from "../../dist/browser/sim/pieces.js";
import * as P from "../../tests/sim/reference-programs.mjs";
export const RUNGS = { forestGlade2: "forestGladeNineRopes", slopeScree2: "slopeScreeFiveHatchets", slopePass2: "slopePassClothes", forestWolfTrail2: "forestWolfTrailSixKnives" };
export function near(map) {
  const program = P[RUNGS[map]];
  let base = createCharacter(newKnowingGame(), "Bartnik", "craftsman").state;
  const own = new Set([...neededBranches(program), ...(P.REFERENCE_PROGRAM_NEEDS[RUNGS[map]].branches)]);
  const skills = Object.fromEntries(Object.entries(SKILLS).filter(([id]) => Object.hasOwn(base.team.characters[0].skills, id)).map(([id, { thresholds }]) => [id, { practice: thresholds.at(-1), ranks: Object.fromEntries(Object.entries(BRANCHES).filter(([b, d]) => d.skill === id && own.has(b)).map(([b, d]) => [b, own.has(b) ? d.costs.length : 0])) }]));
  base = { ...base, hints: { shown: Object.keys(HINTS), restored: false }, solvedMaps: Object.keys(MAPS).filter((id) => id !== map) };
  base = { ...base, team: { ...base.team, characters: base.team.characters.map((c) => ({ ...c, skills })), chest: { ...base.team.chest, pieces: { flint: 2, stick: 30, berry: 30 } }, chestPieces: ["flint", "flint", ...Array(30).fill("stick")].filter(keptPieceByPiece).map((i) => drawPiece(i, null, 1).piece) } };
  base = editProgram(base, 1, program).state;
  for (let seed = 1; seed < 120; seed++) {
    let s = send(base, { mapId: map, characterId: 1, programId: 1 }, seed * 7919).state, back = [];
    while (!s.run.death && !s.run.completion && s.run.minute < 1500) { back.push(s); if (back.length > 3) back.shift(); s = passRealTime(s, 1000).state; if (s.discovery) break; }
    if (process.env.DBG && seed < 8) console.log(map, seed, s.run.minute, JSON.stringify(s.run.death), JSON.stringify(s.discovery), s.run.longestStreak, JSON.stringify(s.run.enteredWith), JSON.stringify(s.run.madeHereCounts));
    if (s.run.completion) return { state: back[0], solvedAt: s.run.minute, seed };
  }
  throw new Error(`no solved run of ${map}`);
}
if (process.argv[2] === "try") for (const m of Object.keys(RUNGS)) { const r = near(m); let ok; try { ok = loadSavedGame(JSON.parse(JSON.stringify(savedGame(withSaveTime(r.state, Date.now()))))).ok ? "loads" : "refused"; } catch (e) { ok = String(e).slice(0, 200); } console.log(m, r.seed, r.solvedAt, ok); }
