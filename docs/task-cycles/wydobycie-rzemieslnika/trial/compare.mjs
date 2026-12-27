// The comparisons of „Zbocze — żleb” (slice 27) and of the working „Zbocze — odkrywka” (slice 28, the suites whose
// name begins with `pit`, of working-pit.mjs). From the worktree's root, with the game built and character.json, or
// character-pit.json, made by prepare.mjs:
//   node <this file> <suite> [--seeds 1-1000] [--settings <name>] [--threads 2] [--only <part of a case name>] [--program]
// With `--map slopeGully2` the suites of „Zbocze — żleb” are played on its rung (slice 29), with character-rung.json.
// `--character character-rung.json` plays any map with the character of that file.
// With `--program` it plays nothing and prints the program of each case.
// A suite is a list of cases of suites.mjs, a setting a patch of the game's data of settings.mjs. Every result is kept
// in results.jsonl beside this file under the setting's patch, the case and the seeds, and is not played twice.
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { fetchStones, PIT, PIT_SUITES, pitOverlay } from "./working-pit.mjs";

const here = (file) => fileURLToPath(new URL(file, import.meta.url));
const at = (file) => import(pathToFileURL(`${process.cwd()}/${file}`));
const CAP_MINUTES = 4000;
const CHUNK = 25;
const GULLY = "slopeGully";
const RUNG = "slopeGully2";
const CHARACTERS = { [GULLY]: "character.json", [RUNG]: "character-rung.json", [PIT]: "character-pit.json" };

/** The program of a case: the reference program of the map with its list and the rules the case changes. */
async function programOfCase(each, mapId) {
  const R = await at("tests/sim/reference-programs.mjs");
  const { count: ores } = (await at("dist/browser/sim/data/maps.js")).MAPS[mapId].solving.extractedHere;
  // The program gathers as many ores as the map of the setting asks for.
  const program = JSON.parse(JSON.stringify(R.slopeGullyOre), (_, value) =>
    value?.kind === "itemBelow" && value.item === "ore" ? { ...value, value: ores } : value);
  const taken = {
    flint: 1, whetstone: each.whetstones ?? 0, stone: each.stones ?? 0, rope: each.ropes ?? 0,
    stick: each.sticks ?? 8, berry: each.berries ?? 4, driedBerry: each.dried ?? 0,
  };
  program.tripPlan.take = Object.entries(taken).filter(([, count]) => count > 0).map(([item, count]) => ({ item, count }));
  const group = (name) => program.groups.find((one) => one.name === name);
  const { itemBelow, itemAtLeast, all, always, emptyPlace, equip, craft, sharpen } = R;
  const order = [ [itemAtLeast("pickaxe", 1), equip("pickaxe")]];
  if (each.make) order.push([emptyPlace("mainHand"), craft("pickaxe")]);
  const whet = [itemAtLeast("ore", 2), itemBelow("ore", ores), itemBelow("whetstone", 1)];
  if (each.craftWhet === "early") order.push([all(...whet), craft("whetstone")]);
  if (each.craftWhet === "late") order.push([all(...whet, itemBelow("stone", 1)), craft("whetstone")]);
  if (each.sharpen) order.push([always, sharpen("pickaxe")]);
  group("Zamówienie").rules = order.map(([condition, action]) => ({ condition, action }));
  if (each.fetch) fetchStones(R, group, each.fetch, ores, each.make && !each.sharpen);
  if (each.split) {
    const when = each.split === "finish" ? all(itemAtLeast("ore", ores - 2), itemBelow("ore", ores)) : itemBelow("ore", ores);
    group("Materiał").rules.unshift({ condition: when, action: { kind: "split", resource: "ore" } });
  }
  let id = 1;
  for (const one of program.groups) for (const rule of one.rules) rule.id = id++;
  program.nextRuleId = id;
  return program;
}

/** Plays the seeds of one case; the pickaxe worn at the entrance is drawn for the seed from the maker the case names. */
async function play({ each, seeds, mapId, character }) {
  const { runOnce } = await at("balance/engine.mjs");
  const { skillsFor } = await at("balance/character.mjs");
  const { needsOf } = await at("balance/program-needs.mjs");
  const { drawPiece } = await at("dist/browser/sim/pieces.js");
  const { streamState } = await at("dist/browser/sim/random.js");
  const { SKILLS, BRANCHES } = await at("dist/browser/sim/data/skills.js");
  const { slopeGullyOre } = await at("tests/sim/reference-programs.mjs");
  const { practiceIn } = JSON.parse(readFileSync(here(character), "utf8"));
  const program = await programOfCase(each, mapId);
  const skills = skillsFor(slopeGullyOre, practiceIn, needsOf("slopeGullyOre").branches, "craftsman");
  if (!skills.toolCrafting.ranks.sharpening) skills.toolCrafting.ranks.sharpening = 1;
  for (const [branch, rank] of Object.entries(each.ranks ?? {})) skills[BRANCHES[branch].skill].ranks[branch] = rank;
  const level = each.makerLevel ?? 4;
  const maker = structuredClone(skills);
  maker.toolCrafting.practice = level === 1 ? 0 : SKILLS.toolCrafting.thresholds[level - 2];
  const chest = Object.fromEntries(program.tripPlan.take.map(({ item, count }) => [item, count]));
  return seeds.map((seed) => {
    const { piece } = drawPiece("pickaxe", maker, streamState(seed + 5_000_000, "piece"));
    const run = runOnce({
      mapId, archetype: "craftsman", program, seed, skills, capMinutes: CAP_MINUTES,
      gear: { mainHand: "pickaxe", back: "hideCarrier" },
      gearPieces: { mainHand: piece },
      chest,
    });
    return [seed, run.outcome, run.minute, run.cause, run.backpack.ore];
  });
}

if (!isMainThread) {
  const { applyOverlay } = await at("balance/overlay.mjs");
  applyOverlay(workerData.patch);
  parentPort.on("message", async (job) => parentPort.postMessage({ job, runs: await play(job) }));
  parentPort.postMessage({ ready: true });
} else {
  const [suite, ...flags] = process.argv.slice(2);
  const flag = (name, otherwise) => (flags.includes(name) ? flags[flags.indexOf(name) + 1] : otherwise);
  const { settingOf } = await import("./settings.mjs");
  const SUITES = { ...(await import("./suites.mjs")).SUITES, ...PIT_SUITES };
  const mapId = suite.startsWith("pit") ? PIT : flag("--map", GULLY);
  const character = flag("--character", CHARACTERS[mapId]);
  const setting = flag("--settings", "asCommitted");
  const [from, to] = flag("--seeds", "1-1000").split("-").map(Number);
  const only = flag("--only", "");
  const cases = SUITES[suite].filter(({ name }) => name.includes(only));
  const { MAPS } = await at("dist/browser/sim/data/maps.js");
  const { ITEMS } = await at("dist/browser/sim/data/items.js");
  const { applyOverlay } = await at("balance/overlay.mjs");
  const patch = mapId === PIT ? await pitOverlay(setting) : settingOf(setting, mapId);
  applyOverlay(patch);
  if (flags.includes("--program")) {
    for (const each of cases) console.log(JSON.stringify(await programOfCase(each, mapId)));
    process.exit();
  }
  // What a result depends on: the numbers of the map and of the things, not the name of the setting.
  const numbers = JSON.stringify([MAPS[mapId], ITEMS.ore.extraction, ITEMS.pickaxe, ITEMS.whetstone]);
  const store = here("results.jsonl");
  const known = new Map(existsSync(store)
    ? readFileSync(store, "utf8").trim().split("\n").map((line) => JSON.parse(line)).map((one) => [one.key, one])
    : []);
  const keyOf = ({ name, ...each }) => JSON.stringify([numbers, each, from, to, ...(character === CHARACTERS[mapId] ? [] : [character])]);
  const jobs = [];
  const gathered = new Map();
  for (const each of cases) {
    if (known.has(keyOf(each))) continue;
    gathered.set(each.name, []);
    for (let first = from; first <= to; first += CHUNK) {
      const seeds = Array.from({ length: Math.min(CHUNK, to - first + 1) }, (_, k) => first + k);
      jobs.push({ each, seeds, mapId, character });
    }
  }
  const show = (one, name) => {
    const deaths = Object.entries(one.deaths).map(([cause, n]) => `${cause} ${n}`).join(", ");
    console.log(`${setting} | ${name} | ${from}-${to} | ${one.share}% | median ${one.median} | ${deaths} | cap ${one.capped}`);
  };
  const finish = (each, runs) => {
    const solved = runs.filter((run) => run[1] === "solved").map((run) => run[2]).sort((a, b) => a - b);
    const deaths = {};
    for (const run of runs) if (run[1] === "death") deaths[run[3]] = (deaths[run[3]] ?? 0) + 1;
    const one = {
      key: keyOf(each), setting, name: each.name, seeds: `${from}-${to}`, share: Math.round((solved.length / runs.length) * 1000) / 10,
      median: solved[Math.floor(solved.length / 2)] ?? null, deaths, capped: runs.filter((run) => run[1] === "cap").length,
      ore: Math.round((runs.reduce((sum, run) => sum + run[4], 0) / runs.length) * 100) / 100,
    };
    known.set(one.key, one);
    appendFileSync(store, `${JSON.stringify(one)}\n`);
  };
  const needed = (each) => Math.ceil((to - from + 1) / CHUNK);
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
        const { each } = job;
        const all = gathered.get(each.name);
        all.push(runs);
        if (all.length === needed(each)) finish(each, all.flat());
      }
      next();
    });
  })));
  for (const each of cases) show(known.get(keyOf(each)), each.name);
}
