import { sweep, seedRange } from "../../balance/engine.mjs";
import { skillsFor } from "../../balance/character.mjs";
import { trace } from "../../balance/trace.mjs";
import { PRACTICE, line, detail } from "./lib.mjs";
import { forge } from "./forge.mjs";
const NAMES = { a: ["longStep","keenEye","quickMeal","strongerStrike","slowFlint","quickFlint"], b: ["longStep","keenEye","fullHand","quickMeal","strongerStrike"], c:["practicedStep","keenEye","fullHand","quickMeal","strongerStrike"] };
const setup = (program, { names = "a", shield = true } = {}) => { const chest = {}; for (const { item, count } of program.tripPlan.take) chest[item] = count;
  return { mapId: "slopeForge", program, chest, gear: { mainHand: "club", back: "hideCarrier", torso: "leatherTunic", head: "fiberCap", legs: "fiberLeggings", ...(shield ? { secondHand: "hideShield" } : {}) }, skills: skillsFor(program, PRACTICE, NAMES[names] ?? names, "craftsman") }; };
const T = (st, be, rope = 1) => [ ["flint",1],["ore",12],["rope",rope],["stick",st],["berry",be] ];
const V = eval(process.argv[2]);
const n = +(process.argv[3] ?? 100);
for (const [name, P, o] of V) { const s = setup(forge(P), o); const r = sweep({ ...s, seeds: seedRange(1, n) }); console.log(line(name, r)); if (process.argv[4]) { for (const x of r.runs.slice(0, 12)) console.log(detail(x), "bp", x.backpack.breastplate); console.log(trace({ ...s, seed: +process.argv[4] }).lines.slice(0, 160).join("\n")); } }
console.log(JSON.stringify(Object.fromEntries(Object.entries(setup(forge(),{names:"b"}).skills).map(([k,v])=>[k,v.ranks]))));
