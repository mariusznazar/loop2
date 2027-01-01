// Put in <worktree>/.runs/executor-15/ after `node scripts/build.mjs`, then: node executor-15-probe-shares.mjs <from> <to>
// The shares of the cook on three maps, each run started as the instrument starts it from a full stock.
import * as R from "../../tests/sim/reference-programs.mjs";
import { runOnce, seedRange } from "../../balance/engine.mjs";
import { skillsFor, wornFromStock, namedList, gearOnMap, rawNamedList } from "../../balance/character.mjs";
// The chest holds the raw list in full, or what `chest` gives; the things are made as the instrument makes them.
function starts({ mapId, program, needs = {}, practice, chest }) {
  const { branches = [], gear = [], enchanted = {} } = needs;
  const raw = rawNamedList(program.tripPlan.take, gear, mapId, enchanted, "cook");
  const stock = { chest: chest ?? Object.fromEntries(raw.map((e) => [e.item, e.count])), chestPieces: [] };
  return { mapId, archetype: "cook", program, skills: skillsFor(program, practice, branches, "cook"),
    ...wornFromStock(stock, { list: namedList(program.tripPlan.take, gear, mapId, "cook"), gear: gearOnMap(gear, mapId, "cook"), enchanted, mapId, archetype: "cook" }, {}) };
}
const med = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)] : 0; };
function sweep(o) {
  const st = starts(o);
  const out = seedRange(o.from ?? 1, o.to ?? 100).map((seed) => runOnce({ ...st, seed }));
  const won = out.filter((r) => r.outcome === "solved");
  const causes = {};
  for (const r of out) if (r.outcome !== "solved") causes[r.cause ?? r.outcome] = (causes[r.cause ?? r.outcome] ?? 0) + 1;
  const practice = {};
  for (const id of Object.keys(st.skills)) { const v = med(won.map((r) => r.practice[id] ?? 0)); if (v) practice[id] = v; }
  return { n: out.length, won: won.length, minutes: med(won.map((r) => r.minute)), causes, practice, out, st };
}
const say = (label, r) => console.log(`${label} | ${r.won}/${r.n} | ${r.minutes} min | ${JSON.stringify(r.causes)}`);
const add = (a, b) => { const s = { ...a }; for (const [k, v] of Object.entries(b)) s[k] = (s[k] ?? 0) + v; return s; };
const P = {"forestCrossroads":{"exploration":4,"smallItemGathering":64,"campfireCrafting":18,"eating":24,"oneHandedCombat":30,"kicking":31,"dodging":44,"cooking":2},"after":{"exploration":7,"smallItemGathering":150,"campfireCrafting":36,"eating":42,"oneHandedCombat":30,"kicking":31,"dodging":44,"cooking":19}};
import { needsOf } from "../../balance/program-needs.mjs";
const [from, to] = process.argv.slice(2).map(Number);
const hut = P.after;
for (const [m, id, practice] of [["forestCrossroads", "forestCrossroadsSoups", P.forestCrossroads], ["slopeHut", "slopeHutTwoDishes", hut], ["slopeHut", "forestCrossroadsSoups", hut], ["wastelandWreck", "wastelandWreckPemmican", hut]]) { const r = sweep({ mapId: m, practice, needs: needsOf(id), program: R[id], from, to }); console.log(JSON.stringify({ m, id, from, to, won: r.won, causes: r.causes, minutes: r.out.filter((x) => x.outcome === "solved").map((x) => x.minute) })); }
