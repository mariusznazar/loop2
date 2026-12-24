// Usage: node <this file> <dist/browser/sim as a file URL> <tests/sim as a file URL>
const [sim, tests] = process.argv.slice(2);
const { completedUnderstanding, TODAY_REVEALING } = await import(sim + "/completed-understanding.js");
const { carriedSave } = await import(sim + "/carried-save.js");
const { loadSavedGame, savedGame } = await import(sim + "/saved-game.js");
const docs = await import(tests + "/carried-documents.mjs");
const { ITEMS } = await import(sim + "/data/items.js");
const those = (test) => Object.keys(ITEMS).filter((i) => test(ITEMS[i])).join();
console.log("enchantable:", those((i) => "enchantable" in i));
console.log("clothing:", those((i) => "clothing" in i));
console.log("weapon by piece:", those((i) => i.weapon && i.keeping !== "counted"));
const none = { trees: [], actions: [], conditions: [], items: [], creatures: [], archetypes: [] };
const src = { ...TODAY_REVEALING, actions: { ...TODAY_REVEALING.actions,
  xWeapon: { revealedBy: { kind: "craftedAny", property: "enchantable" } },
  xCloth: { revealedBy: { kind: "craftedAny", property: "clothing" } } } };
for (const a of [["renew"], ["tend"], ["flintItem"], ["flintCampfire"], ["xWeapon"], ["constructor", "__proto__", "toString", "nope"]])
  console.log(a.join(), "->", completedUnderstanding({ ...none, actions: a }, none, src).actions.join());
console.log("all items held ->", completedUnderstanding({ ...none, items: Object.keys(ITEMS) }, none, src).actions.join() || "no action");
const hostile = [null, 7, "renew", ["renew", "renew"], ["__proto__", "constructor", "renew", 5, {}, null], Array(3), { 0: "renew", length: 1 }, [ ["renew"] ]];
let runs = 0, bad = 0, carried = 0;
for (const [name, doc] of Object.entries(docs)) {
  if (!doc?.game) continue;
  for (const [i, value] of hostile.entries()) for (const list of ["actions", "items"]) {
    const d = structuredClone(doc);
    d.game.understanding[list] = value;
    runs++;
    const r = carriedSave(d, 1_760_000_100_000);
    if (r.kind !== "carried") continue;
    carried++;
    const held = r.state.understanding[list];
    if (!loadSavedGame(savedGame(r.state)).ok || new Set(held).size !== held.length) { bad++; console.log("BAD", name, i, list); }
  }
}
console.log("crafted documents:", runs, "carried:", carried, "bad:", bad);
