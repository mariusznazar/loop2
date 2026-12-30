// Probe: does the loop of feed.test.mjs "a loop on a map with those fed reveals nothing" hold anyone fed?
// Run from the worktree root after `npm run build`:
//   node docs/task-cycles/pierwsza-mapa-kucharza/reports/review-9-probe-loop.mjs
import assert from "node:assert/strict";
import * as game from "../../../../dist/browser/sim/game.js";
import { startLoop, passLoops } from "../../../../dist/browser/sim/loop.js";
import { withLaidMap } from "../../../../tests/sim/laid-map.mjs";
import { completedByAll } from "../../../../tests/sim/understanding-fixture.mjs";

const T = 1760000000000;
const AWAY = { at: { col: 3, row: 3 }, people: ["oldMan", "girl"] };

for (const laid of ["forest", "forestEdge"]) {
  withLaidMap(laid, { fed: AWAY }, () => {
    const fresh = completedByAll({
      ...game.createCharacter(game.newGame(), "Ala").state,
      solvedMaps: ["forestEdge"],
    });
    const looping = game.withSaveTime(
      startLoop(fresh, { mapId: "forestEdge", characterId: 1 }, T).state,
      T,
    );
    const passed = passLoops(looping, T, T + 2 * 60_000).state;
    const run = passed.loops[1].run;
    let unchanged = true;
    try {
      assert.deepEqual(passed.understanding, fresh.understanding);
    } catch {
      unchanged = false;
    }
    console.log(
      `fed laid on ${laid}: loop map ${run.mapId}, minute ${run.minute}, fed ${JSON.stringify(run.fed)}, understanding unchanged ${unchanged}`,
    );
  });
}
