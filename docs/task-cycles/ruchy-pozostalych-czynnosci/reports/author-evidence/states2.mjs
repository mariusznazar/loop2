// node states.mjs > states2.json : a saved document for each action and character, mid-action, with the clock running
import { writeFileSync } from "node:fs";
const base = new URL("../../dist/browser/sim/", import.meta.url);
const { newGame, createCharacter, send, withSaveTime, setProgram } = await import(new URL("game.js", base));
const { savedGame, loadSavedGame } = await import(new URL("saved-game.js", base));
const { programFromRules } = await import(new URL("../../../tests/sim/program-fixture.mjs", base)).catch(() => import("../../tests/sim/program-fixture.mjs"));
const { newKnowingGame, withEdgeSolved } = await import("../../tests/sim/understanding-fixture.mjs");
const EX = { explore: {}, wander: {}, walkTo: { resource: "berry" }, walkToCampfire: {}, drop: { item: "stick" }, craftCampfire: {}, lightCampfire: {}, flintCampfire: {}, feedCampfire: { item: "stick" }, lightItem: { item: "stick" }, flintItem: { item: "stick" }, eat: { item: "berry" }, tend: { item: "bandage" }, equip: { item: "club" }, craft: { item: "bandage" }, repair: { item: "club" }, sharpen: { item: "stoneHatchet" }, patch: { item: "fiberTunic" }, wrap: {}, sense: { resource: "stick" }, renew: { item: "club" } };
const FIRE = ["feedCampfire"], COLD = ["lightCampfire", "flintCampfire"];
export const cases = [...Object.entries(EX), ["tend", { item: "poultice" }]];
const out = [];
const hexes = (at) => [[1,0],[0,1],[-1,0],[0,-1],[1,-1],[-1,1]].map(([q,r]) => ({ q: at.q+q, r: at.r+r }));
const load = (s) => { const saved = savedGame(withSaveTime(s, Date.now())); const l = loadSavedGame(JSON.parse(JSON.stringify(saved))); return { saved, ok: l.ok !== false }; };
for (const archetype of ["mage", "craftsman"]) for (const [kind, more] of [...cases, ["way:wander", {}], ["way:walkTo", { resource: "moss" }], ["way:walkToCampfire", {}], ["way:explore", {}]]) {
  const real = kind.replace("way:", "");
  const action = { kind: real, ...more };
  let g = withEdgeSolved(newKnowingGame());
  g = { ...g, understanding: { ...g.understanding, archetypes: ["mage", "craftsman"].map((x, i) => i ? x : g.understanding.archetypes[0]) } };
  const program = setProgram(g, programFromRules({ condition: { kind: "always" }, action })).state;
  const s = send(createCharacter(program, "Ala", archetype === "mage" ? undefined : "craftsman").state, { mapId: "forest", characterId: 1 }, 5).state;
  const { run } = s, at = run.character.at;
  const campfires = [...FIRE, ...COLD, "walkToCampfire"].includes(real) ? [{ at: real === "walkToCampfire" ? hexes(at)[0] : at, minutesLeft: COLD.includes(real) ? 0 : 60 }] : run.campfires;
  const way = kind !== real;
  let good = null;
  for (const stepTo of !way && ["wander", "walkTo", "walkToCampfire"].includes(real) ? hexes(at) : [null]) {
    const current = way ? { activity: { kind: "rule", ruleId: 1, action: { kind: "gather", resource: "stick" } }, startMinute: 0, endMinute: 1, stepTo: null } : { activity: { kind: "rule", ruleId: 1, action }, startMinute: 0, endMinute: 60, stepTo };
    const r = load({ ...s, paused: true, discovery: null, run: { ...run, tiles: way ? run.tiles.map((x) => ({ ...x, revealed: true })) : run.tiles, campfires, current } });
    if (r.ok) { good = r.saved; break; }
  }
  console.log(archetype, kind, good ? "ok" : "REFUSED");
  if (good) out.push({ archetype, kind, item: kind === "tend" ? more.item : "", saved: good });
}
writeFileSync(".runs/author/states2.json", JSON.stringify(out));
