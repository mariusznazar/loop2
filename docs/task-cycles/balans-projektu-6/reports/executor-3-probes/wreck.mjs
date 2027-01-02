// New hut program on the wreck, from M3's printed starts with the program's new gear and sticks.
import { readFileSync } from "node:fs";
import { runOnce } from "../../balance/engine.mjs";
import { slopeHutTwoDishes as program } from "../../tests/sim/reference-programs.mjs";
import { SETS } from "./gearsets.mjs";
const rows = readFileSync(new URL("./starts.jsonl", import.meta.url), "utf8").trim().split("\n").map((l) => JSON.parse(l)).filter((r) => r.mapId === "wastelandWreck" && r.programId === "slopeHutTwoDishes");
for (const r of rows) { const c = {}; console.log(JSON.stringify(r.start.chest));
  for (let seed = 1; seed <= 500; seed++) { const x = runOnce({ ...r.start, ...SETS.warm, chest: { ...r.start.chest, stick: 12 }, program, seed }); const k = x.cause ?? x.outcome; c[k] = (c[k] ?? 0) + 1; }
  console.log(r.withOpener, JSON.stringify(c)); }
console.log(rows.length);
