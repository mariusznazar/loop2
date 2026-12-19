// Writes every word the sentence of a closed-list condition can hold, one per line, to words.txt.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { writeFileSync } from "node:fs";
const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const { conditionSentence } = await imp("dist/browser/view/rule-sentence.js");
const { ITEMS } = await imp("dist/browser/sim/data/items.js");
const { RESOURCES } = await imp("dist/browser/sim/data/resources.js");
const { GEAR_PLACES } = await imp("dist/browser/sim/data/gear.js");
const kinds = ["always", "temperatureBelow", "satietyBelow", "natureEnergyBelow", "campfireLeftBelow", "healthBelow", "opponentHealthBelow", "awayFromCampfire"];
const conditions = kinds.map((kind) => ({ kind, value: 36.5 }));
for (const resource of Object.keys(RESOURCES)) conditions.push({ kind: "hereBelow", resource, value: 8 });
for (const item of Object.keys(ITEMS)) { conditions.push({ kind: "itemBelow", item, value: 8 }); conditions.push({ kind: "itemAtLeast", item, value: 8 }); }
for (const place of Object.keys(GEAR_PLACES)) conditions.push({ kind: "emptyPlace", place });
const words = new Set();
for (const c of conditions) { try { for (const w of conditionSentence(c).split(/\s+/)) words.add(w); } catch (e) { words.add(`ERR:${c.kind}`); } }
writeFileSync(".runs/correction-1/words.txt", [...words].join("\n"), "utf8");
console.log(words.size);
