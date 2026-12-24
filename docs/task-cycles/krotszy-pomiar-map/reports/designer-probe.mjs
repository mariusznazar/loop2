// Which fields of maps other than the played ones do chunks read? One-off probe.
import { createRequire } from "node:module";
import { readdirSync, readFileSync, mkdirSync, writeFileSync, cpSync, statSync } from "node:fs";
import path from "node:path";
const require = createRequire("<main checkout>/package.json");
const { transformSync } = require("esbuild");
const out = path.resolve(".runs/designer/w");
for (const name of readdirSync("src/browser/sim", { recursive: true })) {
  if (!name.endsWith(".ts")) continue;
  const to = path.join(out, "dist/browser/sim", name.replace(/\.ts$/, ".js"));
  mkdirSync(path.dirname(to), { recursive: true });
  writeFileSync(to, transformSync(readFileSync(path.join("src/browser/sim", name), "utf8"), { loader: "ts", target: "es2022" }).code);
}
cpSync("balance", path.join(out, "balance"), { recursive: true });
mkdirSync(path.join(out, "tests/sim"), { recursive: true });
cpSync("tests/sim/reference-programs.mjs", path.join(out, "tests/sim/reference-programs.mjs"));
const at = (f) => import("file:///" + path.join(out, f).replaceAll("\\", "/"));
const { MAPS } = await at("dist/browser/sim/data/maps.js");
const { REFERENCE_PROGRAMS } = await at("tests/sim/reference-programs.mjs");
const progression = await at("balance/progression.mjs");
const { STOCK_CHUNKS } = await at("balance/stock.mjs");
const real = { ...MAPS };
let played = null;
const seen = new Map();
const note = (kind, field) => seen.set(`${kind}: ${field}`, (seen.get(`${kind}: ${field}`) ?? 0) + 1);
let kind = "";
function watched(id, value, where) {
  if (value === null || typeof value !== "object") return value;
  return new Proxy(value, { get(target, key, self) {
    const got = Reflect.get(target, key);
    if (typeof key === "symbol" || typeof got === "function" || key === "length") return got;
    const here = `${where}.${Array.isArray(target) ? "[]" : key}`;
    if (got === null || typeof got !== "object") note(kind, here);
    return watched(id, got, here);
  } });
}
for (const id of Object.keys(real))
  Object.defineProperty(MAPS, id, { enumerable: true, configurable: true, get: () => played === null || played.includes(id) ? real[id] : watched(id, real[id], "other") });
const guard = (name, maps, work) => { kind = name; played = maps; try { return work(); } finally { played = null; } };
for (const name of Object.keys(STOCK_CHUNKS)) {
  const plain = STOCK_CHUNKS[name];
  STOCK_CHUNKS[name] = (args) => guard(name, [args.candidate.mapId, ...(name === "fedAttempts" ? [args.candidate.feed.mapId] : [])], () => plain(args));
}
const { runSeeds } = await at("balance/engine.mjs");
const starts = new Map(); let calls = 0, same = 0;
const result = await progression.measureProgression({
  mapIds: ["slopeRidge", "forestLair", "forestRavine"], ladder: ["forestEdge", "forest", "forestDeep", "forestPack", "slope", "slopeRidge", "forestLair", "forestRavine"], programIds: ["forestBest", "forestDeepBest", "forestSettledWrap", "forestBandages", "slopeStoneKeeper", "slopeToporekKeeper", "slopeBandages", "slopeRidgeTunic", "slopeRidgeWarmTunic", "forestLairClub", "ravineClub"], seeds: [1, 2, 3, 4],
  runProgram: async (m) => {
    const start = progression.seedRunsOf(m, m.stock);
    const key = JSON.stringify(start); calls += 1;
    if (m.withOpener && starts.has(key)) same += 1;
    starts.set(key, true);
    return progression.programRow(m, m.stock, guard("runSeeds", [m.mapId], () => runSeeds({ ...start, seeds: m.seeds })));
  } });
console.log(result.maps.map((m) => `${m.mapId} ${m.bestShare}`).join(", "));
for (const [field, count] of [...seen].sort()) console.log(field, count);
console.log("calls", calls, "opener calls whose start was already counted", same);
