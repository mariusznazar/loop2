// The comparisons of D-959 on „Zbocze — stary piec” (slice 30), made from compare.mjs, prepare.mjs, settings.mjs and
// suites.mjs of the cycle of the ore, in one file. From the worktree's root, with the game built:
//   node <this file> prepare <directory of saved results>    writes character.json, the character `progression` builds
//   node <this file> <suite> [--seeds 1-1000] [--settings "<parts>"] [--threads 2] [--only <part of a case name>]
//        [--base <module>#<export>] [--gear item,item] [--print]
// A suite is a list of cases (SUITES), a setting a patch of the game's data laid in memory (settingOf), a base another
// program than the reference one. Every result is kept in results.jsonl beside this file under all it depends on: the
// program, the numbers of the data, the gear, the ranks and the seeds; it is not played twice. `--print` plays nothing.
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";

const here = (file) => fileURLToPath(new URL(file, import.meta.url));
const at = (file) => import(pathToFileURL(`${process.cwd()}/${file}`));
const CAP_MINUTES = 4000;
const CHUNK = 25;
const MAP = "slopeFurnace";
const PROGRAM = "slopeFurnaceSword";
const REFERENCE = `tests/sim/reference-programs.mjs#${PROGRAM}`;

/** Letters of a setting such as `d0.7 k0.45`; a letter not named keeps the number of the build. */
const LETTERS = {
  d: (rows, n) => (rows.ore.density = n), D: (rows, n) => (rows.ore.stock = n),
  k: (rows, n) => (rows.stick.density = n), K: (rows, n) => (rows.stick.stock = n),
  b: (rows, n) => (rows.berry.density = n), B: (rows, n) => (rows.berry.stock = n),
  c: (rows, n) => (rows.wolf.chancePerMinute = n / 1000), t: (rows, n) => (rows.map.ambientTemperature = n),
};
async function settingOf(name) {
  if (name === "asCommitted") return {};
  const { MAPS } = await at("dist/browser/sim/data/maps.js");
  const { ambientTemperature, resources, attackers } = structuredClone(MAPS[MAP]);
  const map = { ambientTemperature, resources, attackers };
  const rows = { map, wolf: attackers[0], ...Object.fromEntries(resources.map((row) => [row.id, row])) };
  for (const part of name.split(" ")) {
    const [, letter, number] = /^([a-zA-Z])([\d.]+)$/.exec(part) ?? [];
    if (!(letter in LETTERS)) throw new Error(`setting: ${part}`);
    LETTERS[letter](rows, Number(number));
  }
  return { MAPS: { [MAP]: map } };
}

const both = (name, each) => [
  { ...each, name: `${name}: does not sharpen` },
  { ...each, name: `${name}: sharpens`, sharpen: true },
];
const STURDY = { sturdyTools: 3 };
const SPLIT = { splitting: 1 };
// Equal places: a new pickaxe takes 2 stones and a rope, the stick comes from the map or the 8 brought.
const PLACES = [
  { places: 3, stones: 2, ropes: 1 },
  { places: 4, stones: 2, ropes: 2 },
  { places: 5, stones: 3, ropes: 2 },
  { places: 6, stones: 4, ropes: 2 },
];
const against = (name, more = {}) => PLACES.flatMap(({ places, stones, ropes }) => [
  { ...more, name: `${name}, ${places} places: sharpens`, stones: places, sharpen: true },
  { ...more, name: `${name}, ${places} places: new pickaxes`, stones, ropes, make: true },
]);
// A case with no `stones` takes those of the program itself, and the berries fill the places left in every case.
export const SUITES = {
  base: [{ name: "the program", sharpen: true }],
  stones: [1, 2, 3, 4, 5, 6, 7].map((stones) => ({ name: `${stones} stones`, stones, sharpen: true })),
  key: [
    ...both("no branch", {}),
    ...both("richVein and sturdyTools full", { ranks: { richVein: 1, ...STURDY } }),
    ...against("no branch").slice(2, 8),
    ...against("splitting (finish)", { ranks: SPLIT, split: "finish" }).slice(2, 8),
  ],
  // The narrowest comparisons, played for every setting.
  tune: [
    { name: "s3", stones: 3, sharpen: true }, { name: "s4", stones: 4, sharpen: true }, { name: "s5", stones: 5, sharpen: true },
    { name: "np3", stones: 2, ropes: 1, make: true }, { name: "np6", stones: 4, ropes: 2, make: true },
    { name: "sp3", stones: 3, sharpen: true, ranks: SPLIT, split: "finish" }, { name: "sp4", stones: 4, sharpen: true, ranks: SPLIT, split: "finish" },
    { name: "npf3", stones: 2, ropes: 1, make: true, ranks: SPLIT, split: "finish" },
    { name: "npa6", stones: 4, ropes: 2, make: true, ranks: SPLIT, split: "always" },
    ...["tile", "only"].map((split) => ({ name: `np${split[0]}6`, stones: 4, ropes: 2, make: true, ranks: SPLIT, split })),
    ...["tile"].map((split) => ({ name: `np${split[0]}3`, stones: 2, ropes: 1, make: true, ranks: SPLIT, split })),
    { name: "spt4", stones: 4, sharpen: true, ranks: SPLIT, split: "tile" },
    { name: "npa9", stones: 6, ropes: 3, make: true, ranks: SPLIT, split: "always" },
    { name: "rvst-", ranks: { richVein: 1, ...STURDY } }, { name: "rvst+", sharpen: true, ranks: { richVein: 1, ...STURDY } },
    { name: "rv-", ranks: { richVein: 1 } },
  ],
  sharpening: [
    ...both("maker of level 1", { makerLevel: 1 }),
    ...both("no branch", {}),
    ...both("sureBlow full", { ranks: { sureBlow: 3 } }),
    ...both("quickBlow full", { ranks: { quickBlow: 2 } }),
    ...both("lightHand full", { ranks: { lightHand: 2 } }),
    ...both("splitting, not used", { ranks: SPLIT }),
    ...both("splitting, for the last two", { ranks: SPLIT, split: "finish" }),
    ...both("splitting, always", { ranks: SPLIT, split: "always" }),
    ...both("richVein", { ranks: { richVein: 1 } }),
    ...both("richVein and sturdyTools full", { ranks: { richVein: 1, ...STURDY } }),
  ],
  newPickaxes: [
    ...against("no branch"),
    ...["finish", "tile", "always", "only"].flatMap((split) => against(`splitting (${split})`, { ranks: SPLIT, split })),
  ],
};

/** The program of a case: the base with its list and the rules the case changes. */
async function programOfCase(each, base) {
  const [file, name] = base.split("#");
  const R = await at("tests/sim/reference-programs.mjs");
  const program = structuredClone((await at(file))[name]);
  const { itemBelow, itemAtLeast, all, any, emptyPlace, craft, hereBelow } = R;
  const taken = Object.fromEntries(program.tripPlan.take.map(({ item, count }) => [item, count]));
  taken.stone = each.stones ?? taken.stone;
  taken.rope += each.ropes ?? 0;
  program.tripPlan.take = Object.entries(taken).map(([item, count]) => ({ item, count }));
  const { count: ores } = (await at("dist/browser/sim/data/items.js")).ITEMS.sword.recipe.uses.find(({ item }) => item === "ore");
  const digs = program.groups.filter(({ rules }) => rules.some(({ action }) => action.kind === "chip"));
  if (digs.length === 0) throw new Error("the program chips no ore");
  for (const group of program.groups) {
    if (!each.sharpen) group.rules = group.rules.filter(({ action }) => action.kind !== "sharpen");
    if (!digs.includes(group)) continue;
    if (each.make) {
      const place = group.rules.findIndex(({ action }) => action.kind === "equip" && action.item === "pickaxe");
      // One rope stays for the sword.
      group.rules.splice(place + 1, 0, { condition: all(emptyPlace("mainHand"), itemAtLeast("rope", 2)), action: craft("pickaxe") });
    }
    if (each.split) {
      const last = itemAtLeast("ore", ores - 2);
      // `tile` splits the last two ores of a tile too, after chipping the odd one; `only` splits and never chips.
      const when = { finish: last, tile: any(last, hereBelow("ore", 3)), always: itemBelow("ore", ores), only: itemBelow("ore", ores) };
      const place = group.rules.findIndex(({ action }) => action.kind === "chip");
      group.rules.splice(place, each.split === "only" ? 1 : 0, { condition: when[each.split], action: { kind: "split", resource: "ore" } });
    }
  }
  let id = 1;
  for (const group of program.groups) for (const rule of group.rules) rule.id = id++;
  program.nextRuleId = id;
  return program;
}

const characterOf = () => JSON.parse(readFileSync(here("character.json"), "utf8"));

/** Plays the seeds of one case; the pickaxe worn at the entrance is drawn for the seed from the maker the case names. */
async function play({ each, program, seeds, gear }) {
  const { runOnce } = await at("balance/engine.mjs");
  const { skillsFor } = await at("balance/character.mjs");
  const { needsOf } = await at("balance/program-needs.mjs");
  const { drawPiece } = await at("dist/browser/sim/pieces.js");
  const { streamState } = await at("dist/browser/sim/random.js");
  const { SKILLS, BRANCHES } = await at("dist/browser/sim/data/skills.js");
  const reference = (await at("tests/sim/reference-programs.mjs"))[PROGRAM];
  const { practiceIn } = characterOf();
  const skills = skillsFor(reference, practiceIn, needsOf(PROGRAM).branches, "craftsman");
  if (!skills.toolCrafting.ranks.sharpening) skills.toolCrafting.ranks.sharpening = 1;
  for (const [branch, rank] of Object.entries(each.ranks ?? {})) skills[BRANCHES[branch].skill].ranks[branch] = rank;
  const level = each.makerLevel ?? 4;
  const maker = structuredClone(skills);
  maker.toolCrafting.practice = level === 1 ? 0 : SKILLS.toolCrafting.thresholds[level - 2];
  const chest = Object.fromEntries(program.tripPlan.take.map(({ item, count }) => [item, count]));
  return seeds.map((seed) => {
    const { piece } = drawPiece("pickaxe", maker, streamState(seed + 5_000_000, "piece"));
    const run = runOnce({
      mapId: MAP, archetype: "craftsman", program, seed, skills, capMinutes: CAP_MINUTES, gear, gearPieces: { mainHand: piece }, chest,
    });
    return [seed, run.outcome, run.minute, run.cause, run.backpack.ore, run.backpack.sword];
  });
}

/** Builds the character of `progression` on the map: its practice and the gear its stock gave. */
async function prepare(saved) {
  const { measureProgression } = await at("balance/progression.mjs");
  const { withThreads } = await at("balance/threads.mjs");
  const { takeFingerprint } = await at("balance/fingerprint.mjs");
  const { savedRecords } = await at("balance/lines.mjs");
  const { keyOf } = await takeFingerprint();
  const result = await withThreads({ threads: 4, overlays: [] }, (measure) =>
    measureProgression({
      mapIds: [MAP], tuningSeeds: [1, 2, 3, 4, 5], atOnce: 4,
      quick: { count: measure.count, keyOf, lastBest: JSON.parse(readFileSync(`${saved}/last-best.json`, "utf8")), read: savedRecords(saved) },
    }),
  );
  const { needsOf } = await at("balance/program-needs.mjs");
  const { slotsOf } = await at("balance/character.mjs");
  const [map] = result.maps;
  const gear = Object.fromEntries(needsOf(PROGRAM).gear.map((item) => [slotsOf(item)[0], item]));
  writeFileSync(here("character.json"), JSON.stringify({ practiceIn: map.practiceIn, gear, map, rows: result.rows }, null, 1));
  console.log(JSON.stringify(map.practiceIn), JSON.stringify(gear));
}

if (!isMainThread) {
  const { applyOverlay } = await at("balance/overlay.mjs");
  applyOverlay(workerData.patch);
  parentPort.on("message", async (job) => parentPort.postMessage({ job, runs: await play(job) }));
  parentPort.postMessage({ ready: true });
} else if (process.argv[2] === "prepare") {
  await prepare(process.argv[3]);
} else {
  const [suite, ...flags] = process.argv.slice(2);
  const flag = (name, otherwise) => (flags.includes(name) ? flags[flags.indexOf(name) + 1] : otherwise);
  const setting = flag("--settings", "asCommitted");
  const base = flag("--base", REFERENCE);
  const [from, to] = flag("--seeds", "1-1000").split("-").map(Number);
  const { MAPS } = await at("dist/browser/sim/data/maps.js");
  const { ITEMS } = await at("dist/browser/sim/data/items.js");
  const { FURNACE } = await at("dist/browser/sim/data/furnace.js");
  const { applyOverlay } = await at("balance/overlay.mjs");
  const patch = await settingOf(setting);
  applyOverlay(patch);
  const cases = [];
  for (const each of SUITES[suite].filter(({ name }) => name.includes(flag("--only", ""))))
    cases.push({ each, program: await programOfCase(each, base) });
  if (flags.includes("--print")) {
    for (const { program } of cases) console.log(JSON.stringify(program));
    process.exit();
  }
  const { practiceIn } = characterOf();
  const { slotsOf } = await at("balance/character.mjs");
  const { needsOf } = await at("balance/program-needs.mjs");
  const worn = flags.includes("--gear") ? flag("--gear").split(",") : needsOf(PROGRAM).gear;
  const gear = Object.fromEntries(worn.map((item) => [slotsOf(item)[0], item]));
  const numbers = [MAPS[MAP], ITEMS.ore.extraction, ITEMS.pickaxe, ITEMS.sword, FURNACE, practiceIn, gear];
  const { createHash } = await import("node:crypto");
  const store = here("results.jsonl");
  const known = new Map(existsSync(store)
    ? readFileSync(store, "utf8").trim().split("\n").map((line) => JSON.parse(line)).map((one) => [one.key, one]) : []);
  const keyOf = ({ each: { ranks = {}, makerLevel = 4 }, program }) =>
    createHash("sha256").update(JSON.stringify([numbers, program, ranks, makerLevel, from, to])).digest("hex");
  const jobs = [];
  const gathered = new Map();
  for (const one of cases) {
    const key = keyOf(one);
    if (known.has(key) || gathered.has(key)) continue;
    gathered.set(key, []);
    for (let first = from; first <= to; first += CHUNK)
      jobs.push({ ...one, gear, key, seeds: Array.from({ length: Math.min(CHUNK, to - first + 1) }, (_, k) => first + k) });
  }
  const chunks = Math.ceil((to - from + 1) / CHUNK);
  const finish = ({ key, each }, runs) => {
    const solved = runs.filter((run) => run[1] === "solved").map((run) => run[2]).sort((a, b) => a - b);
    const deaths = {};
    for (const run of runs) if (run[1] === "death") deaths[run[3]] = (deaths[run[3]] ?? 0) + 1;
    const one = {
      key, setting, base, name: each.name, seeds: `${from}-${to}`, share: Math.round((solved.length / runs.length) * 1000) / 10,
      median: solved[Math.floor(solved.length / 2)] ?? null, deaths, capped: runs.filter((run) => run[1] === "cap").length,
      swords: Math.round((runs.filter((run) => run[5] > 0).length / runs.length) * 1000) / 10,
    };
    known.set(key, one);
    appendFileSync(store, `${JSON.stringify(one)}\n`);
  };
  await Promise.all(Array.from({ length: Math.min(Number(flag("--threads", 2)), jobs.length) }, () => new Promise((done, fail) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { patch } });
    const next = () => {
      const job = jobs.shift();
      if (job === undefined) return worker.terminate().then(done);
      worker.postMessage(job);
    };
    worker.on("error", fail);
    worker.on("message", ({ ready, job, runs }) => {
      if (!ready) {
        const all = gathered.get(job.key);
        all.push(runs);
        if (all.length === chunks) finish(job, all.flat());
      }
      next();
    });
  })));
  for (const one of cases) {
    const of = known.get(keyOf(one));
    const deaths = Object.entries(of.deaths).map(([cause, n]) => `${cause} ${n}`).join(", ");
    console.log(`${setting} | ${base.split("#")[1]} | ${one.each.name} | ${from}-${to} | ${of.share}% | median ${of.median} | swords ${of.swords}% | ${deaths} | cap ${of.capped}`);
  }
}
