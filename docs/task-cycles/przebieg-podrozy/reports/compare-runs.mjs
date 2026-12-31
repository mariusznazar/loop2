// Plays the same map runs with two builds of the game and compares the whole state each run ends in, value
// by value. Both builds are loaded in one process and play each run in turn.
//
//   node compare-runs.mjs --base <checkout> --change <checkout> [--seeds 1-500] [--workers 6]
//                         [--programs id,id] [--out file.json]
//
// Each checkout holds its `dist/` built (`node scripts/build.mjs`). A run is played through the functions
// the page plays a manual run by: `send`, `restart` with the seed asked for, and `advanceMinutes` to the end
// or to the cap; the state compared is the whole game state, the map run, the chest, the character, the
// counts and the marks of the rules in it, and beside it every event of the run in its order, the turns of
// each fight with their health and powers among them: a power that acts in the middle of a run can leave no
// trace in the state at its end. The character is of the program's archetype and has the gear,
// the branches, each at its highest rank, and the enchantments of `REFERENCE_PROGRAM_NEEDS`, the branches that open an
// action of its rules, and the list „Zabierz” in the chest. Every program plays its own map; one whose rules
// use a skill that Martwa strefa or Pustkowie — głusza suppresses, or that holds an enchanted thing, plays
// those two as well.
//
// No reference program lets the power of its weapon act on Martwa strefa: a sword beats a wolf at its first
// blow, and the club of `forestLairFlameClub` strikes no wolf there. So three programs of this file, one
// for each power of a weapon, strike with an enchanted club and wear an enchanted tunic, on both maps that
// suppress skills and on `forestHunt`, which suppresses none.
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isDeepStrictEqual, parseArgs } from "node:util";

const { values: options } = parseArgs({
  options: {
    base: { type: "string" },
    change: { type: "string" },
    seeds: { type: "string", default: "1-500" },
    workers: { type: "string", default: "6" },
    programs: { type: "string" },
    out: { type: "string" },
    part: { type: "string" },
  },
});
const SUPPRESSING = ["deadZone", "wastelandHush"];
const STRIKERS = Object.fromEntries(
  ["flame", "ember", "frost"].map((power) => [`clubOf-${power}`, power]),
);
const [firstSeed, lastSeed] = options.seeds.split("-").map(Number);

async function load(root) {
  const from = (path) => import(pathToFileURL(resolve(root, path)).href);
  const sim = (name) => from(`dist/browser/sim/${name}.js`);
  const modules = await Promise.all([
    sim("game"),
    sim("run-end"),
    sim("pieces"),
    sim("piece-keeping"),
    sim("character"),
    sim("action-kinds"),
    sim("data/maps"),
    sim("data/items"),
    sim("data/gear"),
    sim("data/skills"),
    sim("data/enchanting"),
    sim("data/balance"),
    from("balance/engine.mjs"),
    from("tests/sim/reference-programs.mjs"),
  ]);
  const game = Object.assign({}, ...modules);
  const { programFromRules } = await from("tests/sim/program-fixture.mjs");
  return withStrikers(game, programFromRules);
}

/** The game with the programs of `STRIKERS` beside its reference programs, with what they wear. */
function withStrikers(game, programFromRules) {
  const always = { kind: "always" };
  const programs = {};
  const needs = {};
  for (const [id, power] of Object.entries(STRIKERS)) {
    programs[id] = programFromRules(
      {
        condition: { kind: "satietyBelow", value: 70 },
        action: { kind: "eat", item: "berry" },
      },
      { condition: always, action: { kind: "strike", item: "club" } },
      { condition: always, action: { kind: "kick" } },
      { condition: always, action: { kind: "gather", resource: "berry" } },
      { condition: always, action: { kind: "wander" } },
    );
    needs[id] = {
      gear: ["club", "leatherTunic"],
      enchanted: { club: power, leatherTunic: "warmth" },
    };
  }
  return {
    ...game,
    REFERENCE_PROGRAMS: { ...game.REFERENCE_PROGRAMS, ...programs },
    REFERENCE_PROGRAM_NEEDS: { ...game.REFERENCE_PROGRAM_NEEDS, ...needs },
  };
}

const rulesOf = (program) => program.groups.flatMap((group) => group.rules);

/** The branches of the program, each at its highest rank, those that open an action of its rules included. */
function ranksOf(game, id, program) {
  const used = new Set(rulesOf(program).map(({ action }) => action.kind));
  const opening = Object.entries(game.BRANCHES)
    .filter(([, { effect }]) => effect.kind === "action")
    .filter(([, { effect }]) => used.has(effect.action))
    .map(([branch]) => branch);
  const named = game.REFERENCE_PROGRAM_NEEDS[id]?.branches ?? [];
  return Object.fromEntries(
    [...new Set([...named, ...opening])].map((branch) => [
      branch,
      game.BRANCHES[branch].costs.length,
    ]),
  );
}

function gearOf(game, id) {
  const { gear = [], enchanted = {} } = game.REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const held = {};
  const pieces = {};
  for (const item of gear) {
    const slot = Object.keys(game.GEAR_SLOTS).find(
      (each) => !held[each] && game.fitsSlot(item, each),
    );
    if (!slot) throw new Error(`${id}: no slot for ${item}`);
    held[slot] = item;
    if (!game.keptPieceByPiece(item)) continue;
    pieces[slot] = game.pieceOfKind(item);
    const kind = enchanted[item];
    if (kind)
      pieces[slot].enchantment = { kind, value: game.ENCHANTMENTS[kind].value };
  }
  return { gear: held, gearPieces: pieces };
}

/** The state of a character of the program ready to be sent to the map. */
function readyState(game, id, mapId) {
  const program = game.REFERENCE_PROGRAMS[id];
  const archetype =
    game.REFERENCE_PROGRAM_ARCHETYPES[id] ?? game.archetypeOf(mapId);
  const chest = {};
  for (const { item, count } of program.tripPlan.take)
    chest[item] = (chest[item] ?? 0) + count;
  return game.makeState({
    program,
    archetype,
    skills: game.buildSkills({ ranks: ranksOf(game, id, program) }, archetype),
    ...gearOf(game, id),
    chest,
    solvedMaps: game.prerequisitesOf(mapId),
  });
}

/** The whole game state after the run of `seed` and the events of the run; a run that did not start on that seed is an error. */
function played(game, ready, mapId, seed) {
  const sent = game.send(ready, { mapId, characterId: 1 }, 1000).state;
  if (!sent.run) throw new Error(`${mapId}: not sent`);
  let { state } = game.restart({
    ...sent,
    team: ready.team,
    run: { ...sent.run, seed },
  });
  if (state.run.seed !== seed) throw new Error("the run has another seed");
  const events = [];
  while (
    !game.mapRunEnded(state.run) &&
    state.run.minute < game.BALANCE.judgingCapMinutes
  ) {
    const passed = game.advanceMinutes({ ...state, paused: false }, 100);
    ({ state } = passed);
    events.push(...passed.events);
  }
  return { state, events };
}

/**
 * What the change's build played, less the one difference allowed: the counter of „Idź — obóz” in the
 * record of the run, which must stand at 0, and the action in the full Understanding the harness fills
 * from the data of each build.
 */
function withoutCampWalk({ state, events }) {
  const { walkToCamp, ...minutesByAction } = state.run.minutesByAction;
  if (walkToCamp !== 0) throw new Error(`walkToCamp counts ${walkToCamp}`);
  const { understanding } = state;
  const actions = understanding.actions.filter((kind) => kind !== "walkToCamp");
  return {
    state: {
      ...state,
      understanding: { ...understanding, actions },
      run: { ...state.run, minutesByAction },
    },
    events,
  };
}

/** Whether the rules use, or the gear needs, a skill one of the two maps suppresses. */
function readsSuppression(game, id) {
  if (Object.keys(game.REFERENCE_PROGRAM_NEEDS[id]?.enchanted ?? {}).length > 0)
    return true;
  const suppressed = new Set(
    SUPPRESSING.flatMap((mapId) => game.MAPS[mapId].suppresses),
  );
  const kinds = new Set();
  for (const [skill, { grownBy }] of Object.entries(game.SKILLS))
    if (suppressed.has(skill))
      for (const pair of grownBy) kinds.add(pair.action);
  return rulesOf(game.REFERENCE_PROGRAMS[id]).some(({ action }) =>
    kinds.has(action.kind),
  );
}

function plays(game) {
  const named = options.programs?.split(",");
  return Object.keys(game.REFERENCE_PROGRAMS)
    .filter((id) => !named || named.includes(id))
    .flatMap((id) => {
      const own = game.REFERENCE_PROGRAM_MAPS[id] ?? "forestHunt";
      const more = readsSuppression(game, id) ? SUPPRESSING : [];
      return [...new Set([own, ...more])].map((mapId) => ({ id, mapId }));
    });
}

/** The paths at which two values differ, up to `most`, for the report of a difference. */
function differences(a, b, path = "", found = [], most = 5) {
  if (found.length >= most || isDeepStrictEqual(a, b)) return found;
  if (a && b && typeof a === "object" && typeof b === "object") {
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)]))
      differences(a[key], b[key], `${path}.${key}`, found, most);
    return found;
  }
  found.push(`${path}: ${JSON.stringify(a)} | ${JSON.stringify(b)}`);
  return found;
}

async function comparePart(at, parts) {
  const base = await load(options.base);
  const change = await load(options.change);
  const rows = [];
  for (const [index, { id, mapId }] of plays(base).entries()) {
    const seeds = [];
    for (let seed = firstSeed; seed <= lastSeed; seed += 1)
      if ((index + seed) % parts === at) seeds.push(seed);
    const states = [readyState(base, id, mapId), readyState(change, id, mapId)];
    const row = { id, mapId, runs: 0, differ: 0, minutes: 0, events: 0 };
    row.ends = { solved: 0, death: 0, cap: 0 };
    for (const seed of seeds) {
      const before = played(base, states[0], mapId, seed);
      const after = withoutCampWalk(played(change, states[1], mapId, seed));
      row.runs += 1;
      row.minutes += before.state.run.minute;
      row.events += before.events.length;
      const { completion, death } = before.state.run;
      row.ends[completion ? "solved" : death ? "death" : "cap"] += 1;
      if (isDeepStrictEqual(before, after)) continue;
      row.differ += 1;
      row.first ??= { seed, at: differences(before, after) };
    }
    rows.push(row);
  }
  process.stdout.write(JSON.stringify(rows));
}

function part(at, parts) {
  return new Promise((done, fail) => {
    const child = spawn(
      process.execPath,
      [
        fileURLToPath(import.meta.url),
        ...process.argv.slice(2),
        "--part",
        `${at}/${parts}`,
      ],
      { stdio: ["ignore", "pipe", "inherit"] },
    );
    let text = "";
    child.stdout.setEncoding("utf8").on("data", (more) => (text += more));
    child.on("close", (code) =>
      code === 0
        ? done(JSON.parse(text))
        : fail(new Error(`part ${at}: ${code}`)),
    );
  });
}

if (options.part) {
  const [at, parts] = options.part.split("/").map(Number);
  await comparePart(at, parts);
} else {
  const parts = Number(options.workers);
  const all = await Promise.all(
    Array.from({ length: parts }, (_, at) => part(at, parts)),
  );
  const rows = all[0].map((row, index) =>
    all.slice(1).reduce((sum, rowsOfPart) => {
      const more = rowsOfPart[index];
      for (const key of ["runs", "differ", "minutes", "events"])
        sum[key] += more[key];
      for (const end of Object.keys(sum.ends)) sum.ends[end] += more.ends[end];
      sum.first ??= more.first;
      return sum;
    }, row),
  );
  const total = (key) => rows.reduce((sum, row) => sum + row[key], 0);
  const summary = {
    seeds: options.seeds,
    programs: new Set(rows.map(({ id }) => id)).size,
    maps: new Set(rows.map(({ mapId }) => mapId)).size,
    pairs: rows.length,
    runs: total("runs"),
    minutes: total("minutes"),
    events: total("events"),
    differ: total("differ"),
  };
  if (options.out)
    writeFileSync(
      options.out,
      `${JSON.stringify({ summary, rows }, null, 1)}\n`,
    );
  console.log(JSON.stringify(summary));
  for (const row of rows.filter(({ differ }) => differ > 0).slice(0, 8))
    console.log(JSON.stringify(row));
  process.exitCode = summary.differ === 0 ? 0 : 1;
}
