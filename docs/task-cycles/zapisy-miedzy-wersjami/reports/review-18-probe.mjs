// From the worktree root, after a build: node .runs/task-cycles/zapisy-miedzy-wersjami/reports/review-18-probe.mjs
import { carriedSave } from "../../../../dist/browser/sim/carried-save.js";
import { DOCUMENT, HEADQUARTERS } from "../../../../tests/sim/saved-game-fixture.mjs";
const NOW = 1_760_000_100_000;
// Finding 1: version 24 held no `understanding.archetypes` (added by 0b7b33d4 with version 25).
const v24 = structuredClone(HEADQUARTERS);
v24.version = 24;
delete v24.game.understanding.archetypes;
console.log("1 lost:", JSON.stringify(carriedSave(v24, NOW).report.lost));
// Finding 2: the end of the run cannot be read.
const end = structuredClone(DOCUMENT);
end.game.loops = {};
delete end.game.run.death;
const { state, report } = carriedSave(end, NOW);
console.log("2 Ala holds:", JSON.stringify(state.team.characters[0].gear));
console.log("2 lost:", JSON.stringify(report.lost));
