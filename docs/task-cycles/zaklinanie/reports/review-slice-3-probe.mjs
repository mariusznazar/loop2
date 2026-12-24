import { DOCUMENT } from "./head/tests/sim/saved-game-fixture.mjs";
import * as SG from "./head/dist/browser/sim/saved-game.js";
import { powerAtBlow } from "./head/dist/browser/sim/enchanting.js";
console.log(Object.keys(SG).join(" "));
const load = SG.loadSavedGame ?? SG.loadGame ?? SG[process.argv[2]];
const base = JSON.stringify(DOCUMENT);
const act = (d, i = 0) => d.game.run.lastCombat.result.exchanges[i].characterAction;
const show = (n, f, json = true) => {
  let d = JSON.parse(base); f(d); if (json) d = JSON.parse(JSON.stringify(d));
  let r; try { r = load(d); r = JSON.stringify(r).slice(0, 60); } catch (e) { r = "THROW " + e.message; }
  console.log(n, "->", r);
};
console.log(JSON.stringify(act(DOCUMENT)), JSON.stringify(act(DOCUMENT, 1)));
show("base", () => {});
for (const v of ["ember", "frost", "flame", "", "toString", "__proto__", "constructor", 0, false, true, null, [], ["flame"], {}]) show("power " + JSON.stringify(v), (d) => { act(d).power = v; });
show("power absent", (d) => { delete act(d).power; });
show("health 0, no power", (d) => { delete act(d).power; act(d).creatureHealth = 0; });
show("health 0 with power", (d) => { act(d).creatureHealth = 0; });
show("health -0 with power", (d) => { act(d).creatureHealth = -0; }, false);
show("exchange 1 with power", (d) => { act(d, 1).power = "flame"; });
show("inherited power", (d) => { const a = act(d); delete a.power; Object.setPrototypeOf(a, { power: "flame" }); }, false);
show("own undefined", (d) => { act(d).power = undefined; }, false);
show("getter", (d) => { Object.defineProperty(act(d), "power", { enumerable: true, get() { throw new Error("x"); } }); }, false);
show("foreign key", (d) => { act(d).powers = "flame"; });
show("action a number", (d) => { d.game.run.lastCombat.result.exchanges[0].characterAction = 5; });
const f = { powerActed: false, creatureHealth: 5, lasting: {} };
console.log(JSON.stringify(powerAtBlow(f, null)), JSON.stringify(powerAtBlow(f, { enchantment: { kind: "warmth", value: 60 } })));
