const at = process.argv[2];
const { carriedPrograms } = await import(at);
let deep = { kind: "always" };
for (let i = 0; i < 100000; i += 1) deep = { connective: "all", parts: [deep] };
const program = { tripPlan: { take: [], bring: [] }, nextGroupId: 2, nextRuleId: 1,
  groups: [{ id: 1, name: "g", condition: deep, rules: [] }] };
try { console.log("lost", carriedPrograms([{ id: 1, name: "a", program }], 2).lost); }
catch (e) { console.log("threw", e.name); }
