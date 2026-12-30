import { carriedSave } from "../../../../dist/browser/sim/carried-save.js";
import { ACTIONS } from "../../../../dist/browser/sim/data/actions.js";
import { CONDITIONS } from "../../../../dist/browser/sim/data/conditions.js";
import { ITEMS } from "../../../../dist/browser/sim/data/items.js";
import { DOCUMENT } from "../../../../tests/sim/saved-game-fixture.mjs";
const always = { kind: "always" }, exp = { kind: "explore" }, camp0 = { kind: "eat", item: "berry" };
const carry = (rules, kind, initial) => {
  const d = structuredClone(DOCUMENT); d.game.run = null;
  d.game.functions = [{ id: 2, name: "F", kind, rules, nextRuleId: 90000, variables: [{ id: 1, name: "rzecz", kind: "thing", initial }], nextVariableId: 11 }];
  d.game.nextFunctionId = 50; d.game.programs = [];
  return carriedSave(d, 1_900_000_000_000).state.functions?.[0]?.rules;
};
const items = Object.keys(ITEMS);
const marked = (p) => p && !("gone" in p) && p.thingVariable === 1;
let bad = 0, n = 0, able = 0;
for (const pk of ["map", "camp"])
  for (const [field, kinds] of [["action", Object.keys(ACTIONS)], ["condition", Object.keys(CONDITIONS)]])
    for (const kind of kinds) {
      const part = (item) => ({ kind, item, resource: item, value: 2, thingVariable: 1 });
      const ruleOf = (p, i) => field === "action" ? { id: i + 1, condition: always, action: p } : { id: i + 1, condition: p, action: pk === "map" ? exp : camp0 };
      const own = carry(items.map((it, i) => ruleOf(part(it), i)), pk, "tallow");
      // Asked before the fix: does any item let the marked part stand?
      const any = own.some((r) => marked(r[field]));
      const ok = marked(carry([ruleOf(part("noSuchThing"), 0)], pk, "tallow")[0][field]);
      const good = own.filter((r) => marked(r[field])).length;
      n++; if (any) able++;
      if (any !== ok) { bad++; console.log("DIFFERS", pk, field, kind, any, ok); }
      if (any) console.log(pk, field, kind, good);
    }
console.log({ n, able, bad });
