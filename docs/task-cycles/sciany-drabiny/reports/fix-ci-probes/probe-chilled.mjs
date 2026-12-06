import { runOnce } from "../../balance/engine.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { forestBest } from "../../tests/sim/reference-programs.mjs";
const out = [];
for (const seed of [2, 3, 4, 5, 9]) {
  const base = runOnce({ mapId: "forest", program: forestBest, seed });
  const restore = applyOverlay({ MAPS: { forest: { ambientTemperature: -20 } } });
  let ch;
  try { ch = runOnce({ mapId: "forest", program: forestBest, seed }); } finally { restore(); }
  const again = runOnce({ mapId: "forest", program: forestBest, seed });
  out.push(`${seed} base ${base.outcome} ${base.minute} | chilled ${ch.outcome} ${ch.cause ?? "-"} ${ch.minute} | again equal ${JSON.stringify(again) === JSON.stringify(base)}`);
}
console.log(out.join("\n"));
