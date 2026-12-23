import { carriedPrograms } from "../../dist/browser/sim/carried-programs.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";

const ALWAYS = { kind: "always" };
const good = () => ({
  tripPlan: { take: [], bring: [] },
  groups: [{ id: 1, name: "P", condition: ALWAYS, rules: [] }],
  nextGroupId: 2,
  nextRuleId: 1,
});
const withRule = (action, condition = ALWAYS) => {
  const p = good();
  p.groups[0].rules.push({ id: 1, condition, action });
  p.nextRuleId = 2;
  return p;
};

// two nameless lost programs, and a lost name that a kept program then takes
const r = carriedPrograms(
  [
    { id: 1, program: null },
    { id: 2, program: null },
    { id: 3, program: good() },
  ],
  4,
);
console.log("nameless:", r.lost, r.programs.map((p) => p.name));

// gone parts a crafted empty kind gives
for (const action of [{ kind: "" }, { kind: "", item: "stick" }]) {
  const c = carriedPrograms([{ id: 1, name: "a", program: withRule(action) }], 2);
  console.log(JSON.stringify(action), c.lost, c.programs[0].program.groups[0].rules[0]?.action);
}

// identifiers equal to their own names
console.log(
  "id==name:",
  Object.entries(ITEMS).filter(([id, def]) => id === def.name).map(([id]) => id),
);

// hostile cost: many kept programs, then many nameless broken entries
for (const [kept, bad] of [[1000, 20000], [3000, 60000]]) {
  const list = [];
  for (let i = 0; i < kept; i += 1) list.push({ id: i + 1, name: `n${i}`, program: good() });
  for (let i = 0; i < bad; i += 1) list.push(0);
  const t = Date.now();
  carriedPrograms(list, 1);
  console.log("cost", kept, bad, "bytes", JSON.stringify(list).length, "ms", Date.now() - t);
}
