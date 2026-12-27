// Hostile inputs at the boundary: throws for none, and the strict load takes the result.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const base = pathToFileURL(resolve(process.argv[2])).href + "/dist/browser/";
const sim = (f) => import(base + "sim/" + f);
const { carriedPrograms } = await sim("carried-programs.js");
const { CONDITIONS, CONNECTIVES } = await sim("data/conditions.js");
const { ACTIONS } = await sim("data/actions.js");
const { ITEMS } = await sim("data/items.js");
const { GEAR_PLACES } = await sim("data/gear.js");
const { newGame, withSaveTime } = await sim("game.js");
const { loadSavedGame, savedGame } = await sim("saved-game.js");
const { conditionParts } = await import(base + "view/rule-sentence.js");
const today = { actions: ACTIONS, conditions: CONDITIONS, connectives: CONNECTIVES, gearPlaces: GEAR_PLACES, items: ITEMS, skills: {}, branches: {}, maps: {}, creatures: {}, archetypes: {} };
const none = Object.fromEntries(Object.keys(today).map((k) => [k, {}]));
const former = { ...none, conditions: {
  atLeast: { became: "itemBelow", opposite: true },
  toOneWay: { became: "always", opposite: true },
  loopA: { became: "loopB", opposite: true }, loopB: { became: "loopA" },
  toRemoved: { became: "gone", opposite: true }, gone: { removed: "Dawny" } },
  actions: { oldEat: { became: "eat", opposite: true } } };
const source = { today, former };
const program = (condition, action = { kind: "explore" }) => ({ tripPlan: { take: [], bring: [] },
  groups: [{ id: 1, name: "", condition: { kind: "always" }, rules: [{ id: 1, condition, action }] }], nextGroupId: 2, nextRuleId: 2 });
const carry = (c, a) => {
  const out = carriedPrograms([{ id: 1, name: "P", program: program(c, a), contentRevision: 0 }], 2, source);
  const doc = savedGame(withSaveTime(newGame(), 1_760_000_000_000));
  doc.game.programs = out.programs; doc.game.nextProgramId = out.nextProgramId;
  assert.equal(loadSavedGame(structuredClone(doc)).ok, true);
  return out;
};
const getter = { kind: "atLeast", item: "stick", value: 8 };
Object.defineProperty(getter, "opposite", { enumerable: true, get() { throw new Error("read"); } });
const odd = [undefined, null, true, false, 0, 1, "", "true", {}, [], [true], NaN, { toString() { throw new Error("x"); } }, Symbol("s"), 10n];
let n = 0;
for (const kind of [...Object.keys(CONDITIONS), ...Object.keys(former.conditions), "__proto__", "constructor", "toString"])
  for (const opposite of odd)
    for (const value of [undefined, 8, "8", 1e300, -0.05, Infinity]) {
      const c = { kind, item: "stick", resource: "stick", place: "head", value };
      if (opposite !== undefined) c.opposite = opposite;
      carry(c); n++;
    }
const show = (label, c, a) => { const o = carry(c, a); console.log(label, "->", JSON.stringify(o.programs[0].program.groups[0]?.rules[0] ?? null), "lost", o.lost.length); };
show("getter", getter);
show("inherited", Object.assign(Object.create({ opposite: true }), { kind: "healthBelow", value: 30 }));
show("proto key", JSON.parse('{"kind":"healthBelow","value":30,"__proto__":{"opposite":true}}'));
show("atLeast", { kind: "atLeast", item: "stick", value: 8 });
show("atLeast true", { kind: "atLeast", item: "stick", value: 8, opposite: true });
show("atLeast false", { kind: "atLeast", item: "stick", value: 8, opposite: false });
show("atLeast bad value", { kind: "atLeast", item: "stick", value: "8" });
show("one way", { kind: "toOneWay" });
show("circle", { kind: "loopA" });
show("removed", { kind: "toRemoved", value: 3 });
show("nested", { connective: "all", parts: [{ kind: "atLeast", item: "stick", value: 8 }, { connective: "any", parts: [{ kind: "always" }, { kind: "atLeast", item: "stick", value: 2 }] }] });
show("action", { kind: "always" }, { kind: "oldEat", item: "berry" });
// The reader's name against the program's own line, every numbered kind in each direction, its number unreadable.
let same = 0;
for (const [kind, def] of Object.entries(CONDITIONS)) {
  if (def.defaultValue === undefined) continue;
  for (const opposite of def.directions ? [undefined, true] : [undefined]) {
    const c = { kind, value: 5, ...(def.target === "item" ? { item: "stick" } : def.target === "resource" ? { resource: "stick" } : {}), ...(opposite ? { opposite } : {}) };
    const line = conditionParts(c).map((p) => p.text).join("");
    const named = carry({ ...c, value: "5" }).programs[0].program.groups[0].rules[0].condition.gone;
    const expected = line.replace(def.unit ? ` 5 ${def.unit}` : " 5", "");
    assert.equal(named, expected); same++;
  }
}
console.log("hostile", n, "names equal", same);
