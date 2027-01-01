// The supplier of a fed attempt: whose carcasses it brings out. Usage: node <probe> <worktree root>
import { pathToFileURL } from "node:url";
const at = (p) => import(pathToFileURL(`${process.argv[2]}/${p}`).href);
const { stockSteps } = await at("balance/stock.mjs");
const { rawListOf, givenTo } = await at("balance/craftwork.mjs");
const { REFERENCE_PROGRAMS, program } = await at("tests/sim/reference-programs.mjs");
const { needsOf } = await at("balance/program-needs.mjs");
const src = (mapId, id, archetype) => ({ mapId, program: REFERENCE_PROGRAMS[id], branches: needsOf(id).branches, archetype, given: givenTo(mapId, archetype) });
const ask = (feed, count) => {
  const steps = stockSteps({ takes: a note of the author's backlog, practice: {}, candidates: [{ ...src("forestPack", "forestPackCook", "cook"), program: program({ take: a note of the author's backlog, groups: [] }), feed: { ...feed, target: [{ item: "wolfCarcass", count }] } }] });
  steps.next();
  const { args } = steps.next([[{ runs: 100, complete: false, chest: {}, chestPieces: [] }]]).value[0];
  return args.candidate.feed.program.tripPlan.bring.filter(({ item }) => item === "wolfCarcass");
};
console.log("cook, target 2:", JSON.stringify(ask(src("forestPack", "forestPackCook", "cook"), 2)));
console.log("cook, target 1:", JSON.stringify(ask(src("forestPack", "forestPackCook", "cook"), 1)));
console.log("mage, wolves:", JSON.stringify(ask(src("forestPack", "forestPackCook", "elementalMage"), 2)));
console.log("cook, no wolves:", JSON.stringify(ask(src("forestDeep", "forestDeepSoup", "cook"), 2)));
