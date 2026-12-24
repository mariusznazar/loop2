import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT as D } from "../../tests/sim/saved-game-fixture.mjs";
const run = (name, f) => {
  const d = structuredClone(D);
  f(d);
  let r;
  try { r = loadSavedGame(d); } catch (e) { r = { ok: "THROW " + e.message }; }
  console.log(name, "->", r.ok, r.ok === true ? "" : r.reason);
};
run("unchanged", () => {});
const fire = (d) => (d.game.team.characters[1].skills.fireStriking = { practice: 2, ranks: { quickFlint: 1 } });
run("crafted: rank in unknown tree", fire);
run("same, tree known (control)", (d) => { fire(d); d.game.understanding.trees.push("fireStriking"); });
const set = (id, key, value) => (d) => {
  let hit = 0;
  for (const e of d.game.programs) for (const g of e.program.groups) for (const r of g.rules)
    if (r.id === id && ["dismantleCampfire","kickPaw","throwWeapon","summon","greatRenewal"].includes(r.action.kind)) { r[key] = value; hit++; }
  if (hit !== 1) console.log("probe hit", hit);
};
run("throw berry", set(9, "action", { kind: "throwWeapon", item: "berry" }));
run("throw __proto__", set(9, "action", { kind: "throwWeapon", item: "__proto__" }));
run("throw no item", set(9, "action", { kind: "throwWeapon" }));
run("summon club", set(10, "action", { kind: "summon", resource: "club" }));
run("summon constructor", set(10, "action", { kind: "summon", resource: "constructor" }));
run("summon item key", set(10, "action", { kind: "summon", item: "berry" }));
run("kick extra key", set(8, "action", { kind: "kickPaw", item: "club" }));
run("cond text value", set(7, "condition", { kind: "attackPossibleWithin", value: "40" }));
run("cond -1", set(7, "condition", { kind: "attackPossibleWithin", value: -1 }));
const turns = (d) => d.game.run.lastCombat.result.exchanges;
run("turn throw berry", (d) => (turns(d).at(-1).characterAction.action.item = "berry"));
run("turn kick extra key", (d) => (turns(d).at(-2).characterAction.action.item = "club"));
const last = D.game.run.lastCombat.result;
console.log("head: result.characterHealth", last.characterHealth, "last turn", last.exchanges.at(-1).characterAction.characterHealth, "practice", JSON.stringify(last.practice), "mainHand", last.gear.mainHand);
const base = (await import("./base-fixture.mjs")).DOCUMENT.game.run.lastCombat.result;
console.log("base:", base.characterHealth, base.exchanges.at(-1).characterAction.characterHealth, base.outcome, JSON.stringify(base.practice));
