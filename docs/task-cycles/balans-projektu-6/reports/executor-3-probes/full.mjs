// usage: node full.mjs <params json> <gear> <opener 0|1> [from] [to]
import { readFileSync } from "node:fs";
import { runOnce } from "../../balance/engine.mjs";
import { hut } from "./h2.mjs";
import { skillsFor } from "../../balance/character.mjs";
import { SETS } from "./gearsets.mjs";
const [, , params, gear, op, from = "1", to = "500"] = process.argv;
const p = JSON.parse(params);
const r = readFileSync(new URL("./starts.jsonl", import.meta.url), "utf8").trim().split("\n").map((l) => JSON.parse(l)).find((r) => r.mapId === "slopeHut" && r.withOpener === (op === "1") && r.programId === "slopeHutTwoDishes");
r.start.skills = skillsFor(hut(), r.practiceIn, ["keenEye", "quickMeal", "extraPortion", "neatConstruction"], "cook");
const c = {};
for (let seed = Number(from); seed <= Number(to); seed++) { const x = runOnce({ ...r.start, ...SETS[gear], chest: { ...r.start.chest, stick: p.sticks ?? 10 }, program: hut(p), seed }); const k = x.cause ?? x.outcome; c[k] = (c[k] ?? 0) + 1; }
console.log(gear, op === "1" ? "opener-char" : "own-char", from, to, params, JSON.stringify(c));
