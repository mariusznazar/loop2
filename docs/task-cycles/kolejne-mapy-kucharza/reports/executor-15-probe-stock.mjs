// Put in <worktree>/.runs/executor-15/ with practice.json = {"after": {...}} (the practice in the report), after a build.
import { stockFor } from "../../balance/stock.mjs"; import { rawNamedList } from "../../balance/character.mjs"; import { givenTo } from "../../balance/craftwork.mjs"; import { needsOf } from "../../balance/program-needs.mjs"; import { REFERENCE_PROGRAMS as P } from "../../tests/sim/reference-programs.mjs"; import { readFileSync } from "node:fs";
const practice = JSON.parse(readFileSync(new URL("practice.json", import.meta.url))).after;
const bare = { branches: [], given: [], gear: [], standing: [] };
const edge = { mapId: "forestEdge", archetype: "elementalMage", practice: {}, program: P.forestBest, ...bare };
const cook = (mapId, id) => ({ mapId, archetype: "cook", practice, program: P[id], branches: needsOf(id).branches, given: givenTo(mapId, "cook"), gear: [], standing: [] });
const pack = { ...cook("forestPack", "forestPackCook"), feed: { ...edge, target: [{ item: "stick", count: 10 }, { item: "berry", count: 4 }] } };
for (const [mapId, id] of [["slopeHut", "slopeHutTwoDishes"], ["wastelandWreck", "wastelandWreckPemmican"], ["forestCrossroads", "forestCrossroadsSoups"]]) {
  const n = needsOf(id); const take = rawNamedList(P[id].tripPlan.take, n.gear, mapId, n.enchanted ?? {}, "cook");
  const s = stockFor({ take, practice, candidates: [edge, pack] });
  console.log(id, JSON.stringify(take), s.runs, s.complete, s.mapId, JSON.stringify(s.chest));
}
