import { runOnce } from "../../balance/engine.mjs";
import { forestBest } from "../../tests/sim/reference-programs.mjs";
const out = [];
for (let seed = 1; seed <= 20; seed++) {
  const r = runOnce({ mapId: "forest", program: forestBest, seed });
  out.push(`${seed} ${r.outcome} ${r.cause ?? "-"} ${r.minute}`);
}
console.log(out.join("\n"));
