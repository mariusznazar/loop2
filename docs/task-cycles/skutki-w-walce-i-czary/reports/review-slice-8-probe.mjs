// Run from the worktree root after `npm run build`: a version 27 document through the whole carrying.
import { pathToFileURL } from "node:url";
const u = (p) => pathToFileURL(process.cwd() + "/" + p).href;
const { carriedSave } = await import(u("dist/browser/sim/carried-save.js"));
const { savedGame, loadSavedGame } = await import(u("dist/browser/sim/saved-game.js"));
const { DOCUMENT_OF_27 } = await import(u("tests/sim/carried-documents.mjs"));
const SET = ["strike","kick","dodge","spark","gust","gale","equip"], COND = ["healthBelow","opponentHealthBelow","emptyPlace"];
const cases = { none: [], bear: ["bear"], fox: ["fox"], twice: ["bear","bear","wolf"], dragon: ["dragon"], proto: ["__proto__","constructor"], junk: [null, 7, {}], notList: "bear" };
for (const [name, creatures] of Object.entries(cases)) {
  const d = structuredClone(DOCUMENT_OF_27), g = d.game.understanding;
  g.creatures = creatures;
  g.trees = g.trees.filter((t) => !["oneHandedCombat","kicking","dodging","sparkSpell","gustSpell","emberSpell","frostSpell"].includes(t)); g.actions = g.actions.filter((a) => ![...SET,"ember","frost"].includes(a));
  g.conditions = g.conditions.filter((c) => !COND.includes(c));
  const r = carriedSave(d, 1_760_000_100_000);
  if (r.kind !== "carried") { console.log(name, r.kind, r.reason ?? ""); continue; }
  const k = r.state.understanding;
  console.log(name, "creatures", k.creatures, "set", SET.filter((a) => k.actions.includes(a)).join("+"), SET.filter((a) => k.actions.includes(a)).length, "cond", COND.filter((c) => k.conditions.includes(c)).length, "ember/frost", k.actions.includes("ember"), k.actions.includes("frost"), "unique", Object.values(k).every((l) => new Set(l).size === l.length), "band", r.state.discovery, "loads", loadSavedGame(savedGame(r.state)).ok, "skills", r.state.team.characters.map((c) => c.skills.emberSpell?.practice));
}
