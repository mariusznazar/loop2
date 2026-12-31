// M1 probe: one clock reading after a long gap at 16x, a wolf that does no damage.
import { setPace } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { startClock } from "../../dist/browser/view/clock.js";
import { attackedRun } from "../../tests/sim/attack-fixture.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

for (const move of CREATURES.wolf.moves) if (move.damage) move.damage = 0;
MAPS.forestPack.solving = { streak: 1e9, defeatedAttacks: 1e9 };
MAPS.forestPack.ambientTemperature = 37;
BALANCE.body.healthLossStarving = 0;
BALANCE.body.healthLossChilled = 0;
const program = programFromRules({ condition: { kind: "always" }, action: { kind: "kick" } });
let base = attackedRun(program, { mapId: "forestPack" });
base = setPace(base, 16).state;
base = { ...base, run: { ...base.run, body: { ...base.run.body, health: 1e9 } } };
const real = performance.now.bind(performance);
for (const seconds of [60, 600, 1800]) {
  let elapsed = 0;
  Object.defineProperty(globalThis, "performance", { configurable: true, value: { now: () => elapsed } });
  const store = { state: structuredClone(base), fight: { kept: null }, get: () => store.state, apply: (r) => (store.state = r.state) };
  const clock = startClock(store);
  elapsed = seconds * 1000;
  const from = real();
  clock.flush();
  const took = real() - from;
  clock.dispose();
  const { run } = store.state;
  console.log(seconds, "s", took.toFixed(0), "ms", "minute", run.minute, "paused", store.state.paused, "ended", Boolean(run.death || run.completion));
}
