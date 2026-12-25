import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { send } from "../../dist/browser/sim/game.js";
import {
  buildSkills,
  makeState,
  runOnce,
  seedRange,
  sweep,
} from "../../balance/engine.mjs";
import { LOOP_START_MS } from "../../balance/loop.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import {
  MAX_STOCK_RUNS,
  PROGRESSION_SEEDS,
  SOLVABLE_SEEDS,
  measureProgression,
  neededBranches,
  renderProgression,
  skillsFor,
  stockFor,
  stocksFor,
} from "../../balance/progression.mjs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  forestBest,
  forestDeepSettledPatrol,
  forestLoopWithStock,
  forestSettledPatrol,
} from "../sim/reference-programs.mjs";

// The progression measurement of the balance instrument: the state each map is measured from, built
// through the game's own functions from what the maps before it gave, and the table of its result.
// Each measurement runs on a few seeds and a few programs, where the real one takes minutes.

const SEEDS = seedRange(1, 8);
const FEW = ["forestBest", "forestLoopWithStock", "emptyProgram"];

/** The median of the numbers as a person counts it, a middle pair taken as its rounded mean. */
function medianOf(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = sorted.length / 2;
  return Number.isInteger(middle)
    ? Math.round((sorted[middle - 1] + sorted[middle]) / 2)
    : sorted[Math.floor(middle)];
}

/** The cells of each line of a Markdown table, the separator line left out. */
function cellsOf(table) {
  return table
    .split("\n")
    .filter((line) => line.startsWith("|") && !/^\|\s*-/.test(line))
    .map((line) =>
      line
        .slice(1, -1)
        .split(" | ")
        .map((cell) => cell.trim()),
    );
}

test("the measurement's seeds are 1 to 500, and a map counts as solvable from one of them", () => {
  assert.equal(PROGRESSION_SEEDS.length, 500);
  assert.equal(PROGRESSION_SEEDS[0], 1);
  assert.equal(PROGRESSION_SEEDS.at(-1), 500);
  assert.equal(SOLVABLE_SEEDS, 1);
});

// Catches a reference program added with no map beside it, or with a map the game's data lack, which no
// measurement could place among the maps.
// decision: D-427 "Beside each program the file names the map it is written for, a map of the game maps' data"
test("every reference program names the map it is written for, a map of the game's data, and the list names no other program", () => {
  const unplaced = Object.keys(REFERENCE_PROGRAMS).filter(
    (id) => !Object.hasOwn(MAPS, REFERENCE_PROGRAM_MAPS[id] ?? ""),
  );
  assert.deepEqual(unplaced, []);
  assert.deepEqual(
    Object.keys(REFERENCE_PROGRAM_MAPS).filter(
      (id) => !Object.hasOwn(REFERENCE_PROGRAMS, id),
    ),
    [],
  );
});

test("a program needs the branch that opens an action it uses, and no other", () => {
  assert.deepEqual(neededBranches(forestSettledPatrol), ["patrol"]);
  assert.deepEqual(neededBranches(forestBest), []);
});

test("the ranks of the branches a program needs are bought as far as the practice reaches, and no rank of any other branch", () => {
  // Three levels of gathering are 160 practice and the branch costs three points.
  const reached = skillsFor(forestSettledPatrol, { smallItemGathering: 160 });
  assert.equal(reached.smallItemGathering.ranks.patrol, 1);
  assert.equal(reached.smallItemGathering.practice, 160);
  const short = skillsFor(forestSettledPatrol, { smallItemGathering: 159 });
  assert.equal(short.smallItemGathering.ranks.patrol ?? 0, 0);
  const other = skillsFor(forestBest, { smallItemGathering: 160 });
  for (const skill of Object.values(other))
    assert.deepEqual(
      skill.ranks,
      {},
      "a program that needs no branch buys none",
    );
  assert.equal(other.smallItemGathering.practice, 160);
});

// Catches a map run of the instrument that packs its take list up to the character's carrying capacity
// alone, while the item worn on „Plecy” raises the backpack's height, as the game packs it.
// invariant: instrument-game-agreement
test("a map run of the instrument with „nosidło ze skóry” worn takes in up to the raised height of the backpack, as the game's send does", () => {
  const program = {
    ...forestBest,
    tripPlan: { ...forestBest.tripPlan, take: [{ item: "berry", count: 25 }] },
  };
  for (const [gear, pieces] of [
    [{ back: "hideCarrier" }, 20],
    [{}, 15],
  ]) {
    const state = makeState({ program, gear, chest: { berry: 30 } });
    const sent = send(
      state,
      { mapId: "forestEdge", characterId: state.team.characters[0].id },
      LOOP_START_MS,
    ).state;
    assert.equal(sent.run.character.backpack.berry, pieces, "the game's send");
    const { taken } = runOnce({
      mapId: "forestEdge",
      program,
      seed: 1,
      gear,
      chest: { berry: 30 },
      capMinutes: 1,
    });
    assert.equal(taken.berry, pieces, "the instrument");
  }
});

test("the stock of a take list is brought out by manual runs of a solved map, counted, and stays inside the chest", () => {
  const take = [
    { item: "stick", count: 8 },
    { item: "berry", count: 7 },
  ];
  const candidates = [{ mapId: "forestEdge", program: forestBest }];
  const stock = stockFor({ take, candidates, practice: {} });
  assert.equal(stock.complete, true);
  assert.ok(stock.runs >= 1, "a chest of a new account holds none of it");
  assert.ok(stock.runs < MAX_STOCK_RUNS);
  assert.equal(stock.mapId, "forestEdge");
  assert.ok(stock.chest.stick >= 8 && stock.chest.berry >= 7);
  const pieces = Object.values(stock.chest).reduce((sum, n) => sum + n, 0);
  assert.ok(pieces <= BALANCE.chestCapacity);
  assert.deepEqual(stockFor({ take, candidates, practice: {} }), stock);
});

// Catches the lists of one line of manual runs ending where another list ends, or taking the chest of
// the last run in place of the run at which their own attempt ends.
test("the stocks of several lists brought out together by the runs of the same maps are each the stock of its list brought out alone", () => {
  const candidates = [
    { mapId: "forestEdge", program: forestBest },
    { mapId: "forest", program: forestBest },
  ];
  const takes = [
    [{ item: "stick", count: 2 }],
    [
      { item: "stick", count: 8 },
      { item: "berry", count: 7 },
    ],
    [{ item: "moss", count: 5 }],
    [{ item: "moss", count: 200 }],
  ];
  const options = { candidates, practice: {}, maxRuns: 6 };
  const together = stocksFor({ ...options, takes });
  const alone = takes.map((take) => stockFor({ ...options, take }));
  assert.ok(
    new Set(alone.map((stock) => stock.runs)).size > 1,
    "precondition: the lists end at different runs",
  );
  assert.deepEqual(together, alone);
});

test("an empty take list needs no run, and one the chest cannot hold or the maps do not give is not complete", () => {
  const practice = {};
  const candidates = [{ mapId: "forestEdge", program: forestBest }];
  assert.deepEqual(stockFor({ take: [], candidates, practice }), {
    runs: 0,
    complete: true,
    chest: {},
    chestPieces: [],
    mapId: null,
  });
  const tooMany = stockFor({
    take: [{ item: "stick", count: 61 }],
    candidates,
    practice,
  });
  assert.equal(tooMany.complete, false);
  assert.equal(tooMany.runs, 0);
  // Skraj lasu has no moss, so no run of it brings any out.
  const absent = stockFor({
    take: [{ item: "moss", count: 5 }],
    candidates,
    practice,
    maxRuns: 4,
  });
  assert.equal(absent.complete, false);
  assert.equal(absent.runs, 4);
  const none = stockFor({
    take: [{ item: "stick", count: 8 }],
    candidates: [],
    practice,
  });
  assert.equal(none.complete, false);
  assert.equal(none.runs, 0);
});

test("a map is measured with the median practice of the first solvings of the maps before it, each by that map's best program", async () => {
  const { maps } = await measureProgression({
    mapIds: ["forest"],
    seeds: SEEDS,
    programIds: ["forestBest", "emptyProgram"],
  });
  assert.equal(maps.length, 1);
  const [forest] = maps;
  assert.equal(forest.mapId, "forest");
  // forestBest solves Skraj lasu and an empty program does not, so the first solving is forestBest's.
  const { results } = sweep({
    mapId: "forestEdge",
    program: forestBest,
    seeds: SEEDS,
    skills: buildSkills(),
    chest: {},
  });
  const solved = results.filter((result) => result.outcome === "solved");
  assert.ok(solved.length > 0, "precondition: some seed is solved");
  const expected = {};
  for (const id of Object.keys(SKILLS)) {
    const median = medianOf(solved.map((result) => result.practice[id] ?? 0));
    if (median > 0) expected[id] = median;
  }
  assert.deepEqual(forest.practiceIn, expected);
});

test("the practice of a later map is the sum of the first solvings of the maps before it", async () => {
  const { maps } = await measureProgression({
    mapIds: ["forest", "forestDeep"],
    seeds: SEEDS,
    programIds: ["forestBest", "forestDeepBest"],
  });
  const [forest, deep] = maps;
  assert.deepEqual(Object.keys(forest.practiceIn).length > 0, true);
  const ids = new Set([
    ...Object.keys(forest.practiceIn),
    ...Object.keys(forest.practicePaid),
    ...Object.keys(deep.practiceIn),
  ]);
  for (const id of ids)
    assert.equal(
      deep.practiceIn[id] ?? 0,
      (forest.practiceIn[id] ?? 0) + (forest.practicePaid[id] ?? 0),
      id,
    );
});

test("a map counts by its best program, and a row is its program measured from its own ranks and stock", async () => {
  const { rows, maps } = await measureProgression({
    mapIds: ["forestEdge", "forest"],
    seeds: SEEDS,
    programIds: FEW,
  });
  const edge = maps.find((map) => map.mapId === "forestEdge");
  assert.equal(edge.bestProgramId, "forestBest");
  assert.equal(edge.bestLabel, "P4");
  assert.equal(edge.solvable, true);
  assert.equal(edge.manualRuns, 0);
  const edgeRow = rows.find(
    (row) =>
      row.mapId === "forestEdge" && row.programId === "forestLoopWithStock",
  );
  // No map is solved before Skraj lasu, so a program that takes from the chest goes in with none of it.
  assert.equal(edgeRow.stock.complete, false);
  assert.equal(edgeRow.stock.runs, 0);

  const forest = maps.find((map) => map.mapId === "forest");
  const row = rows.find(
    (each) =>
      each.mapId === "forest" && each.programId === "forestLoopWithStock",
  );
  assert.equal(row.programLabel, "P6");
  assert.equal(row.mapName, "Las");
  assert.equal(row.runs, SEEDS.length);
  assert.equal(row.stock.complete, true);
  assert.ok(row.stock.runs >= 1);
  const { summary } = sweep({
    mapId: "forest",
    program: forestLoopWithStock,
    seeds: SEEDS,
    skills: skillsFor(forestLoopWithStock, forest.practiceIn),
    chest: row.stock.chest,
  });
  assert.equal(row.solvedShare, summary.solvedShare);
  assert.equal(row.solveMedian, summary.solveMinute?.median ?? null);
  assert.deepEqual(row.deaths, summary.deaths);
  assert.equal(row.capped, summary.capped);
  const best = rows
    .filter((each) => each.mapId === "forest")
    .reduce((top, each) => (each.solvedShare > top.solvedShare ? each : top));
  assert.equal(forest.bestShare, best.solvedShare);
});

test("a map no program solves is not solvable, whatever it is measured with", async () => {
  const { maps } = await measureProgression({
    mapIds: ["forestEdge"],
    seeds: SEEDS,
    programIds: ["emptyProgram"],
  });
  assert.equal(maps[0].bestShare, 0);
  assert.equal(maps[0].solvable, false);
});

test("a map is also measured with the character of the map that opens it, and is harder where its best share is the smaller", async () => {
  const { maps } = await measureProgression({
    mapIds: ["forest", "forestEdge"],
    seeds: SEEDS,
    programIds: FEW,
  });
  const forest = maps.find((map) => map.mapId === "forest");
  const edge = maps.find((map) => map.mapId === "forestEdge");
  assert.equal(forest.opener, "forestEdge");
  assert.equal(forest.openerBestShare, edge.bestShare);
  // No map opens Skraj lasu, so its character is a new one: no practice and no stock.
  const shares = FEW.map(
    (programId) =>
      sweep({
        mapId: "forest",
        program: REFERENCE_PROGRAMS[programId],
        seeds: SEEDS,
        skills: buildSkills(),
        chest: {},
      }).summary.solvedShare,
  );
  assert.equal(forest.withOpenerShare, Math.max(...shares));
  assert.equal(forest.harder, forest.withOpenerShare < edge.bestShare);
  assert.equal(edge.opener, null);
  assert.equal(edge.withOpenerShare, null);
  assert.equal(edge.harder, null);
});

// Catches the comparison measured without the practice the opener was measured with, and without the
// stock that the maps before the opener give. The practice enters a measured run only through the
// ranks of a branch that opens an action, and no opener of the game's maps holds the practice that buys
// one, so the character starts here with a made-up practice of gathering, 160: its three levels give
// the three points of the branch the patrol program needs. Catches too the comparison measured with the
// map's own practice, which holds what the first solving of the opener paid: Las buys that branch either
// way, so the made-up maps further down show it, where 40 of gathering leave Mid, which opens the wall,
// short of the branch and the practice of the wall buys it.
// decision: D-448 "A map is harder than the map that opens it: measured with one character on both maps — the one the balance instrument's mode `progression` builds for the map that opens it, from what the maps before that one gave —"
test("a map whose opener stands after other maps is compared with the practice and the stock the opener was measured with, where that practice buys a rank", async () => {
  const programIds = ["forestBest", "forestDeepSettledPatrol"];
  const { rows, maps } = await measureProgression({
    mapIds: ["forest", "forestDeep"],
    seeds: SEEDS,
    programIds,
    practice: { smallItemGathering: 160 },
  });
  const forest = maps.find((map) => map.mapId === "forest");
  const deep = maps.find((map) => map.mapId === "forestDeep");
  assert.equal(deep.opener, "forest");
  assert.ok(
    skillsFor(forestDeepSettledPatrol, forest.practiceIn).smallItemGathering
      .ranks.patrol >= 1,
    "precondition: the practice Las was measured with buys a rank of the branch the patrol program needs",
  );
  // The opener's character: the practice Las was measured with and, for each program, the stock its
  // row of Las brought out by manual runs of Skraj lasu, the map before Las.
  const shareWith = (programId, practice, chest) =>
    sweep({
      mapId: "forestDeep",
      program: REFERENCE_PROGRAMS[programId],
      seeds: SEEDS,
      skills: skillsFor(REFERENCE_PROGRAMS[programId], practice),
      chest,
    }).summary.solvedShare;
  const openerStock = (programId) =>
    rows.find((row) => row.mapId === "forest" && row.programId === programId)
      .stock.chest;
  const noStock = () => ({});
  const bestShare = (practice, stockOf) =>
    Math.max(
      ...programIds.map((programId) =>
        shareWith(programId, practice, stockOf(programId)),
      ),
    );
  const expected = bestShare(forest.practiceIn, openerStock);
  assert.ok(
    expected > bestShare({}, openerStock),
    "precondition: the practice of the opener changes the best share",
  );
  assert.ok(
    expected > bestShare(forest.practiceIn, noStock),
    "precondition: the stock of the maps before the opener changes the best share",
  );
  assert.equal(deep.withOpenerShare, expected);
  assert.equal(deep.openerBestShare, forest.bestShare);

  await withTrialMaps(async () => {
    const trial = await measureProgression({
      mapIds: ["trialMid", "trialWall"],
      ladder: TRIAL_LADDER,
      seeds: SEEDS,
      programIds: TRIAL_PROGRAMS,
      practice: { smallItemGathering: 40 },
    });
    const [mid, wall] = trial.maps;
    const wallShare = (practice) =>
      Math.max(
        ...TRIAL_PROGRAMS.map(
          (programId) =>
            trialShare(
              "trialWall",
              REFERENCE_PROGRAMS[programId],
              practice,
              trial.rows.find(
                (row) =>
                  row.mapId === "trialMid" && row.programId === programId,
              ).stock.chest,
            ).solvedShare,
        ),
      );
    assert.equal(wall.opener, "trialMid", "precondition");
    assert.notEqual(
      wallShare(mid.practiceIn),
      wallShare(wall.practiceIn),
      "precondition: the opener's practice and the map's own give different best shares",
    );
    assert.equal(wall.withOpenerShare, wallShare(mid.practiceIn));
  });
});

// decision: D-438 "In one measurement of the balance instrument in its mode `progression`, a map can be solved where its best reference program, played with the character built from what the maps before it gave, solves at least one of the seeds 1 to 500"
test("a map whose best program solves one seed of eight, a share far below a fifth, is solvable", async () => {
  const { rows, maps } = await measureProgression({
    mapIds: ["forest"],
    seeds: seedRange(9, 16),
    programIds: ["forestNaive"],
  });
  assert.equal(
    rows[0].solved,
    1,
    "precondition: one seed of the eight is solved",
  );
  assert.equal(maps[0].bestShare, 12.5);
  assert.equal(maps[0].solvable, true);
});

// Catches a map that passes though its best program has a rule its built character cannot use, a map
// that fails though the character bought the branch, a check that reads the practice given to the
// measurement in place of the practice of the character built for the map, and the line under the two
// tables that leaves out the maps checked, the maps failed or the names of the failed maps. The patrol
// program is the best of Las — głębiej and Las — wataha here, as the other two programs solve nothing
// there, and the branch its patrol needs costs three points, which 160 practice of gathering buys: the
// 100 given buy none alone, and do with what Skraj lasu and Las pay by forestBest.
// decision: D-488 "In one measurement of the balance instrument in its mode `progression`, a map fails where its best reference program has in its content a rule whose action a branch opens that the character built for the map did not buy"
// decision: D-488 "Under the two tables of the measurement the mode always prints one line with the result of this check"
test("a map fails where its best program has a rule whose action a branch opens that the character built for it did not buy, and the line under the two tables says so", async () => {
  const patrolRank = (practice) =>
    skillsFor(forestDeepSettledPatrol, practice).smallItemGathering.ranks
      .patrol ?? 0;
  const measured = async (practice, mapIds) => {
    const result = await measureProgression({
      mapIds,
      seeds: SEEDS,
      programIds: ["forestDeepSettledPatrol", "forestBest", "emptyProgram"],
      practice,
    });
    for (const map of result.maps)
      assert.equal(
        map.bestProgramId,
        "forestDeepSettledPatrol",
        "precondition",
      );
    const line = renderProgression(result).trimEnd().split("\n").at(-1);
    return { maps: result.maps, line };
  };
  const without = await measured({}, ["forestDeep", "forestPack"]);
  for (const map of without.maps) {
    assert.equal(patrolRank(map.practiceIn), 0, "precondition: not bought");
    assert.equal(map.usesEveryRule, false, map.mapName);
  }
  assert.match(
    without.line,
    /2 maps checked, 2 failed: Las — głębiej, Las — wataha\.$/,
  );
  const given = { smallItemGathering: 100 };
  const bought = await measured(given, ["forestDeep"]);
  const [deep] = bought.maps;
  assert.equal(
    patrolRank(given),
    0,
    "precondition: the practice given buys none",
  );
  assert.equal(
    patrolRank(deep.practiceIn),
    1,
    "precondition: the built one does",
  );
  assert.equal(deep.usesEveryRule, true);
  assert.match(bought.line, /1 map checked, none failed\.$/);
});

// Catches tuning seeds that reach the maps before a tuned map, so that its character is built from
// fewer seeds than the measurement's, and a tuned map, its measurement with the opener's character or
// its opener measured on other seeds than them. On the seeds 9 to 11 Skraj lasu, which opens Las, and
// Las with its character give other shares than on the measurement's seeds 1 to 8.
test("with tuning seeds a map and its opener are measured on them, with the character the maps before it give on the measurement's seeds", async () => {
  const tuningSeeds = seedRange(9, 11);
  const options = { mapIds: ["forest"], seeds: SEEDS, programIds: FEW };
  const plain = await measureProgression(options);
  const tuned = await measureProgression({ ...options, tuningSeeds });
  const [forest] = tuned.maps;
  assert.deepEqual(forest.practiceIn, plain.maps[0].practiceIn);
  assert.notDeepEqual(
    (await measureProgression({ ...options, seeds: tuningSeeds })).maps[0]
      .practiceIn,
    forest.practiceIn,
    "precondition: the maps before measured on the tuning seeds give another character",
  );
  const shareOn = (mapId, programId, practice, chest, seeds = tuningSeeds) =>
    sweep({
      mapId,
      program: REFERENCE_PROGRAMS[programId],
      seeds,
      skills: skillsFor(REFERENCE_PROGRAMS[programId], practice),
      chest,
    }).summary.solvedShare;
  for (const row of tuned.rows) {
    assert.equal(row.runs, tuningSeeds.length);
    assert.equal(
      row.solvedShare,
      shareOn("forest", row.programId, forest.practiceIn, row.stock.chest),
      row.programLabel,
    );
  }
  // Skraj lasu, which opens Las, has no map before it, so its character holds no practice and no
  // stock, and the programs that count on it are those written for it.
  const openerBest = (mapId, programIds, seeds) =>
    Math.max(
      ...programIds.map((programId) =>
        shareOn(mapId, programId, {}, {}, seeds),
      ),
    );
  const onEdge = ["forestBest", "emptyProgram"];
  assert.notEqual(
    openerBest("forestEdge", onEdge, tuningSeeds),
    openerBest("forestEdge", onEdge, SEEDS),
    "precondition: the opener's share differs on the tuning seeds",
  );
  assert.notEqual(
    openerBest("forest", FEW, tuningSeeds),
    openerBest("forest", FEW, SEEDS),
    "precondition: the share of Las with the opener's character differs on the tuning seeds",
  );
  assert.equal(
    forest.openerBestShare,
    openerBest("forestEdge", onEdge, tuningSeeds),
  );
  assert.equal(forest.withOpenerShare, openerBest("forest", FEW, tuningSeeds));
  assert.deepEqual(tuned.seeds, tuningSeeds);
  const text = renderProgression(tuned);
  assert.ok(text.includes("| Solved (seeds 9-11) |"), text);
  assert.ok(
    text.includes("of the same archetype, measured on seeds 1-8,"),
    text,
  );
});

test("the same measurement gives the same result twice", async () => {
  const options = { mapIds: ["forest"], seeds: SEEDS, programIds: FEW };
  assert.deepEqual(
    await measureProgression(options),
    await measureProgression(options),
  );
});

test("a map the game's data lacks and a program that is no reference program are refused before any measurement", async () => {
  await assert.rejects(
    () => measureProgression({ mapIds: ["noSuchMap"], seeds: SEEDS }),
    /noSuchMap/,
  );
  await assert.rejects(
    () =>
      measureProgression({
        mapIds: ["forest"],
        seeds: SEEDS,
        programIds: ["noSuchProgram"],
      }),
    /noSuchProgram/,
  );
});

test("an order of the maps that names a map the data lacks, leaves out a map to be measured or does not place its opener before it is refused before any measurement", async () => {
  // No map run can be made from these seeds, so a measurement that began would end in another error.
  const given = { mapIds: ["forest"], seeds: null, programIds: ["forestBest"] };
  const refused = [
    [["forestEdge", "noSuchMap", "forest"], /no map noSuchMap/],
    [["forestEdge"], /order of the maps does not name forest\b/],
    [["forest", "forestEdge"], /does not place forestEdge.* before forest\b/],
  ];
  for (const [ladder, pattern] of refused)
    await assert.rejects(
      () => measureProgression({ ...given, ladder }),
      pattern,
      ladder.join(),
    );
});

// decision: D-428 "The table holds no condition, action or rule of any program."
test("the table has one line per map and program with the figures of the map check but the earning loop's, and names no condition, action, rule, skill, branch or item", async () => {
  const result = await measureProgression({
    mapIds: ["forestEdge", "forest"],
    seeds: SEEDS,
    programIds: FEW,
  });
  const text = renderProgression(result);
  const [firstTable] = text.split("\n\n");
  const [header, ...lines] = cellsOf(firstTable);
  assert.equal(header.length, 6);
  const columns = [
    "Map",
    "Program",
    "Solved (seeds 1-8)",
    "Median game minutes of solved runs",
    "Deaths by cause",
    "Runs at the cap",
  ];
  assert.deepEqual(header, columns);
  assert.equal(lines.length, 6);
  assert.deepEqual(
    lines.map((cells) => cells.slice(0, 2)),
    [
      ["Skraj lasu", "P4"],
      ["Skraj lasu", "P6"],
      ["Skraj lasu", "P16"],
      ["Las", "P4"],
      ["Las", "P6"],
      ["Las", "P16"],
    ],
  );
  for (const cells of lines) assert.equal(cells.length, 6);
  for (const id of Object.keys(REFERENCE_PROGRAMS))
    assert.ok(!text.includes(id), `the text holds the identifier ${id}`);
  const words = [];
  for (const id of FEW) {
    for (const group of REFERENCE_PROGRAMS[id].groups) {
      words.push(group.name, CONDITIONS[group.condition.kind].label);
      for (const { condition, action } of group.rules)
        words.push(
          CONDITIONS[condition.kind].label,
          ACTIONS[action.kind].label,
        );
    }
  }
  for (const table of [ITEMS, RESOURCES, SKILLS, BRANCHES])
    for (const entry of Object.values(table)) words.push(entry.name);
  // "Program" is the table's own column, so a group named so is looked for below the header line.
  const body = text.slice(text.indexOf("\n"));
  for (const word of words.filter((each) => each.length >= 4))
    assert.ok(!body.includes(word), `the text holds "${word}"`);
});

test("one sentence under the table says with what each map was measured, the number of manual runs of the best program's stock among it", async () => {
  const result = await measureProgression({
    mapIds: ["forestEdge", "forest"],
    seeds: SEEDS,
    programIds: FEW,
  });
  const text = renderProgression(result);
  const [table, sentence, ...rest] = text.trimEnd().split("\n\n");
  assert.ok(table.startsWith("|"));
  assert.equal(
    rest.length,
    2,
    "the second table follows the sentence, and the line of the check of the rules the table",
  );
  assert.ok(rest[0].startsWith("| Map | Best share"), rest[0]);
  assert.equal(sentence.split("\n").length, 1, "one line");
  const forest = result.maps.find((map) => map.mapId === "forest");
  const runs = forest.manualRuns;
  assert.ok(runs >= 1, "precondition: Las needs a manual run");
  assert.ok(sentence.includes(`Las: ${runs} manual run`), sentence);
  assert.ok(sentence.includes("Skraj lasu: no manual run"), sentence);
  assert.equal(sentence.match(/\./g).length, 1, "one sentence");
});

test("the second table has a row per map with its best share, whether it can be solved, its opener and the shares with the opener's character, and names no identifier", async () => {
  const result = await measureProgression({
    mapIds: ["forestEdge", "forest"],
    seeds: SEEDS,
    programIds: FEW,
  });
  const text = renderProgression(result);
  const [, , openers] = text.trimEnd().split("\n\n");
  const [header, ...lines] = cellsOf(openers);
  assert.deepEqual(header, [
    "Map",
    "Best share (seeds 1-8)",
    "Can be solved",
    "Opener",
    "Opener's best share",
    "Best share with the opener's character",
    "Harder than the opener",
  ]);
  const edge = result.maps.find((map) => map.mapId === "forestEdge");
  const forest = result.maps.find((map) => map.mapId === "forest");
  assert.deepEqual(lines, [
    [
      "Skraj lasu",
      `${edge.bestShare} %`,
      edge.solvable ? "yes" : "no",
      "—",
      "—",
      "—",
      "—",
    ],
    [
      "Las",
      `${forest.bestShare} %`,
      forest.solvable ? "yes" : "no",
      "Skraj lasu",
      `${edge.bestShare} %`,
      `${forest.withOpenerShare} %`,
      forest.harder ? "yes" : "no",
    ],
  ]);
  for (const id of FEW)
    assert.ok(!text.includes(id), `the text holds the identifier ${id}`);
});

// The maps before a map, and the comparison of a wall (D-468), on made-up maps laid by an overlay,
// apart from the game's maps, and measured in the order TRIAL_LADDER. Start and Mid are warm maps of
// sticks and berries which bring nothing out (a carry-out of 0), so no stock comes from them; Mid, opened
// by Start, opens the wall. Side, opened by Start, is the same warm map, which brings its sticks and
// berries out, and so is Beyond, opened by Side: neither opens the wall or a map that opens it. Dead,
// opened by Mid, is too cold for any program, with nothing to gather. The wall, opened by Mid, is a cold
// map with wolves. Later, the same warm map opened by Start, stands after the wall. The thing program is
// the patrol program that takes sticks and berries, which patrols only with the rank of the branch
// „Obchód”; the character starts with a made-up practice of gathering, 160, whose three levels give the
// three points of that rank. forestLoopWithStock takes sticks, and the empty program solves nothing.
const TRIAL_MAP = {
  region: "Las",
  width: 4,
  height: 4,
  entrance: { col: 1, row: 1 },
  ambientTemperature: 25,
  stepMinutes: 5,
  resources: [
    { id: "stick", density: 1, stock: 12, renewMinutes: 30 },
    { id: "berry", density: 1, stock: 8, renewMinutes: 40 },
  ],
  solving: { streak: 480 },
  solvingText: "480 minut bez utraty zdrowia",
  goalText: "Osiem godzin.",
  completionText: "Rozwiązana",
};
const TRIAL_MAPS = {
  trialStart: { ...TRIAL_MAP, name: "Start", carryOut: 0 },
  trialMid: {
    ...TRIAL_MAP,
    name: "Mid",
    carryOut: 0,
    opensAfter: "trialStart",
  },
  trialWall: {
    ...TRIAL_MAP,
    name: "Wall",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: 7,
    resources: [
      { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.01, cooldownMinutes: 180 }],
    solving: { streak: 540, defeatedAttacks: 2 },
    opensAfter: "trialMid",
  },
  trialSide: { ...TRIAL_MAP, name: "Side", opensAfter: "trialStart" },
  trialDead: {
    ...TRIAL_MAP,
    name: "Dead",
    ambientTemperature: -40,
    resources: [],
    opensAfter: "trialMid",
  },
  trialBeyond: { ...TRIAL_MAP, name: "Beyond", opensAfter: "trialSide" },
  trialLater: { ...TRIAL_MAP, name: "Later", opensAfter: "trialStart" },
};
const TRIAL_LADDER = [
  "trialStart",
  "trialSide",
  "trialBeyond",
  "trialMid",
  "trialDead",
  "trialWall",
  "trialLater",
];
const TRIAL_PROGRAMS = [
  "forestLoopWithStock",
  "emptyProgram",
  "forestDeepSettledPatrol",
];
const THING_PROGRAM = "forestDeepSettledPatrol";
const TRIAL_PRACTICE = { smallItemGathering: 160 };

/** Runs `work` with the made-up maps laid on the game's data, and restores the data once it has ended. */
async function withTrialMaps(work) {
  const restore = applyOverlay({ MAPS: TRIAL_MAPS });
  try {
    return await work();
  } finally {
    restore();
  }
}

/** The promise of the measurement of the made-up wall with the thing program named, made once and read by the cases. */
let trialWallResult;
function trialWall() {
  trialWallResult ??= withTrialMaps(() =>
    measureProgression({
      mapIds: ["trialWall"],
      ladder: TRIAL_LADDER,
      seeds: SEEDS,
      programIds: TRIAL_PROGRAMS,
      practice: TRIAL_PRACTICE,
      thingProgramId: THING_PROGRAM,
    }),
  );
  return trialWallResult;
}

/** The promise of the measurement of every made-up map, made once and read by the cases. */
let trialLadderResult;
function trialLadder() {
  trialLadderResult ??= withTrialMaps(() =>
    measureProgression({
      mapIds: TRIAL_LADDER,
      ladder: TRIAL_LADDER,
      seeds: SEEDS,
      programIds: TRIAL_PROGRAMS,
      practice: TRIAL_PRACTICE,
    }),
  );
  return trialLadderResult;
}

/** The share of `mapId` solved by `program` with the ranks it buys from `practice` and the `chest` given. */
function trialShare(mapId, program, practice, chest) {
  return sweep({
    mapId,
    program,
    seeds: SEEDS,
    skills: skillsFor(program, practice),
    chest,
  }).summary;
}

// Catches a map measured with the practice or the stock of the maps that open it one after another
// alone, a map after it counted as before it, and the practice of a map before it left out.
// decision: D-438 "The maps before a map are those that stand before it in the order of the rows of the game maps' data, whether they open it or not."
// decision: D-477 "The candidate maps of a measured map are the maps that stand before it in the order of the rows of the game maps' data"
test("a map is measured with the practice and the stock of every map before it in the order of the maps, those that do not open it among them", async () => {
  const { rows, maps } = await trialLadder();
  const of = (mapId) => maps.find((map) => map.mapId === mapId);
  const wall = of("trialWall");
  const before = TRIAL_LADDER.slice(0, TRIAL_LADDER.indexOf("trialWall"));
  for (const mapId of ["trialSide", "trialBeyond"])
    assert.ok(
      Object.keys(of(mapId).practicePaid).length > 0,
      `precondition: the first solving of ${mapId} pays practice`,
    );
  for (const id of Object.keys(SKILLS))
    assert.equal(
      wall.practiceIn[id] ?? 0,
      before.reduce(
        (sum, mapId) => sum + (of(mapId).practicePaid[id] ?? 0),
        TRIAL_PRACTICE[id] ?? 0,
      ),
      id,
    );
  const row = rows.find(
    (each) =>
      each.mapId === "trialWall" && each.programId === "forestLoopWithStock",
  );
  assert.ok(
    ["trialSide", "trialBeyond"].includes(row.stock.mapId),
    `the stock came from ${row.stock.mapId}`,
  );
  assert.ok(row.stock.chest.stick > 0, "sticks came out of that map");
  await withTrialMaps(() => {
    const summary = trialShare(
      "trialWall",
      forestLoopWithStock,
      wall.practiceIn,
      row.stock.chest,
    );
    assert.equal(row.solvedShare, summary.solvedShare);
    assert.deepEqual(row.deaths, summary.deaths);
  });
});

// Catches the comparison with the opener made with the character of the maps that open the opener alone,
// while a map that does not open it stands before it.
// decision: D-448 "The maps before that one are those that stand before it in the order of the rows of the game maps' data, whether they open it or not."
test("a map is compared with the character built for its opener from every map before the opener, those that do not open it among them", async () => {
  const { rows, maps } = await trialLadder();
  const opener = maps.find((map) => map.mapId === "trialMid");
  const wall = maps.find((map) => map.mapId === "trialWall");
  assert.equal(wall.opener, "trialMid", "precondition");
  const openerStock = (programId) =>
    rows.find((row) => row.mapId === "trialMid" && row.programId === programId)
      .stock;
  assert.ok(
    ["trialSide", "trialBeyond"].includes(
      openerStock("forestLoopWithStock").mapId,
    ),
    "precondition: the opener's stock comes from a map that does not open it",
  );
  await withTrialMaps(() => {
    const bestShare = (chestOf) =>
      Math.max(
        ...TRIAL_PROGRAMS.map(
          (programId) =>
            trialShare(
              "trialWall",
              REFERENCE_PROGRAMS[programId],
              opener.practiceIn,
              chestOf(programId),
            ).solvedShare,
        ),
      );
    const expected = bestShare((programId) => openerStock(programId).chest);
    assert.notEqual(
      expected,
      bestShare(() => ({})),
      "precondition: the stock of the opener changes the best share",
    );
    assert.equal(wall.withOpenerShare, expected);
  });
});

// Catches a comparison of a wall that takes the maps that open it and the maps they open, a map after the
// wall among its candidates, a map no program solves among them, and candidates other than those of the
// wall's check.
// decision: D-468 "In the comparison of a wall by the balance instrument, both rows — the best reference program without the thing the wall asks for and the program with it — are measured with the character that the check built for the wall, on the seeds of the check, and take the stock of their program by the same function as the check, from the same candidates, the maps before the wall in the order of the rows of the game maps' data that can be solved (D-438) and that D-982 takes as candidates for the wall's character, each with its best program."
test("the comparison of a wall takes the candidates of its check: the maps before it in the order of the maps that can be solved, and no map after it", async () => {
  const { maps } = await trialLadder();
  const solvable = (mapId) => maps.find((map) => map.mapId === mapId).solvable;
  assert.equal(solvable("trialDead"), false, "precondition");
  assert.equal(solvable("trialLater"), true, "precondition");
  const { comparisons } = await trialWall();
  assert.equal(comparisons.length, 1);
  assert.equal(comparisons[0].mapId, "trialWall");
  assert.equal(comparisons[0].mapName, "Wall");
  assert.deepEqual(comparisons[0].candidates, [
    "trialStart",
    "trialSide",
    "trialBeyond",
    "trialMid",
  ]);
  assert.deepEqual(comparisons[0].candidateNames, [
    "Start",
    "Side",
    "Beyond",
    "Mid",
  ]);
});

// Catches the row without the thing or the row with it measured with another character, on other seeds
// or with another stock than the wall's check gives their program, and a chest given from above.
// decision: D-468 "In the comparison of a wall by the balance instrument, both rows — the best reference program without the thing the wall asks for and the program with it — are measured with the character that the check built for the wall, on the seeds of the check, and take the stock of their program by the same function as the check"
test("both rows of a wall's comparison are measured with the wall's character, on its seeds and with the stock of its check", async () => {
  const { rows, maps, comparisons } = await trialWall();
  const [wall] = maps;
  assert.equal(comparisons.length, 1);
  const [without, withThing] = comparisons[0].rows;
  // The thing program is the wall's best, so the best program other than it is one of the other two:
  // forestLoopWithStock, which stands before the empty program in the list measured.
  assert.equal(wall.bestProgramId, THING_PROGRAM, "precondition");
  assert.equal(without.programId, "forestLoopWithStock");
  assert.equal(without.programLabel, "P6");
  assert.equal(withThing.programId, THING_PROGRAM);
  assert.equal(withThing.programLabel, "P13");
  await withTrialMaps(() => {
    assert.notEqual(
      trialShare(
        "trialWall",
        forestDeepSettledPatrol,
        {},
        withThing.stock.chest,
      ).solvedShare,
      trialShare(
        "trialWall",
        forestDeepSettledPatrol,
        wall.practiceIn,
        withThing.stock.chest,
      ).solvedShare,
      "precondition: the practice of the wall's character changes the share of the thing program",
    );
    for (const [row, program] of [
      [without, forestLoopWithStock],
      [withThing, forestDeepSettledPatrol],
    ]) {
      assert.equal(row.mapId, "trialWall");
      assert.deepEqual(
        row.stock,
        rows.find((own) => own.programId === row.programId).stock,
        row.programId,
      );
      assert.ok(
        program.tripPlan.take.some(({ item }) => row.stock.chest[item] > 0),
        `${row.programId} brought some of its take list out of a candidate`,
      );
      assert.equal(row.runs, SEEDS.length);
      const summary = trialShare(
        "trialWall",
        program,
        wall.practiceIn,
        row.stock.chest,
      );
      assert.equal(row.solvedShare, summary.solvedShare, row.programId);
      assert.equal(row.solveMedian, summary.solveMinute?.median ?? null);
      assert.deepEqual(row.deaths, summary.deaths);
    }
  });
});

test("a measurement without a thing program gives no comparison", async () => {
  const { comparisons } = await measureProgression({
    mapIds: ["forestEdge"],
    seeds: SEEDS,
    programIds: ["forestBest"],
  });
  assert.deepEqual(comparisons, []);
});

// decision: D-428 "It names each program by a label, `P1`, `P2` and so on, the program's place in the whole list of reference programs that the command `programs` prints, and never by the program's identifier"
test("with a thing program the text adds under its two tables a table of two rows per wall, the best other program and then the thing program, by their labels alone, and one sentence under it", async () => {
  const result = await trialWall();
  const text = renderProgression(result);
  const parts = text.trimEnd().split("\n\n");
  assert.equal(
    parts.length,
    6,
    "three tables, two sentences and the line of the check of the rules",
  );
  const [header, ...lines] = cellsOf(parts[4]);
  assert.deepEqual(header, [
    "Map",
    "Program",
    "Solved (seeds 1-8)",
    "Median game minutes of solved runs",
    "Deaths by cause",
    "Runs at the cap",
  ]);
  const [without, withThing] = result.comparisons[0].rows;
  for (const cells of lines) assert.equal(cells.length, 6);
  assert.deepEqual(
    lines.map((cells) => cells.slice(0, 3)),
    [
      ["Wall", "P6", `${without.solvedShare} %`],
      ["Wall", "P13", `${withThing.solvedShare} %`],
    ],
  );
  const sentence = parts[5];
  assert.equal(sentence.split("\n").length, 1, "one line");
  assert.equal(sentence.match(/\./g).length, 1, "one sentence");
  assert.ok(sentence.includes("P13"), sentence);
  assert.ok(sentence.includes("Side"), sentence);
  for (const id of [...TRIAL_PROGRAMS, ...Object.keys(TRIAL_MAPS)])
    assert.ok(!text.includes(id), `the text holds the identifier ${id}`);
});

// The programs named as holding the thing, on the made-up wall: the patrol program, the best on every
// made-up map, and forestBest hold the thing beside forestLoopWithStock, the thing program here, whose
// stock the candidates of the wall bring out, so the empty program alone is left for the row without it.
// Each holder would take that row from the empty program: the patrol program by its share, and
// forestBest, which solves no more of the wall than the empty program, by standing before it.
const HELD_PROGRAMS = [
  "forestLoopWithStock",
  "forestBest",
  "emptyProgram",
  "forestDeepSettledPatrol",
];
const HOLDERS = ["forestDeepSettledPatrol", "forestBest"];
/** The order the wall is measured in here: Side, the one candidate that brings a stock out, has a holder as its best program. */
const HELD_LADDER = ["trialStart", "trialSide", "trialMid", "trialWall"];

/** The promise of the measurement of the made-up wall with forestLoopWithStock as the thing program and the holders given. */
function heldWall(holderProgramIds) {
  return withTrialMaps(() =>
    measureProgression({
      mapIds: ["trialWall"],
      ladder: HELD_LADDER,
      seeds: SEEDS,
      programIds: HELD_PROGRAMS,
      practice: TRIAL_PRACTICE,
      thingProgramId: "forestLoopWithStock",
      holderProgramIds,
    }),
  );
}

// Catches a holder standing in the row without the thing, a holder taken out of the wall's check or of
// the measurement of a candidate, and only the first of the holders left out of that row.
// decision: D-468 "The row without the thing is the best of the reference programs measured other than the program with the thing and the programs the caller names as holding the thing too, which stay among the programs of the check and of the measurement of every candidate."
test("a program named as holding the thing is left out of the row without it and stays in the wall's check and in the measurement of its candidates", async () => {
  const unnamed = await heldWall();
  const named = await heldWall(HOLDERS);
  assert.equal(
    unnamed.comparisons[0].rows[0].programId,
    "forestDeepSettledPatrol",
    "precondition: with no holder named, a holder is the row without the thing",
  );
  const [without, withThing] = named.comparisons[0].rows;
  assert.equal(without.programId, "emptyProgram");
  assert.equal(withThing.programId, "forestLoopWithStock");
  assert.deepEqual(
    named.rows.map((row) => row.programId),
    HELD_PROGRAMS,
  );
  assert.equal(named.maps[0].bestProgramId, "forestDeepSettledPatrol");
  assert.deepEqual(named.rows, unnamed.rows);
  assert.deepEqual(named.maps, unnamed.maps);
  assert.deepEqual(
    named.comparisons[0].candidates,
    unnamed.comparisons[0].candidates,
  );
  assert.equal(
    withThing.stock.mapId,
    "trialSide",
    "precondition: the thing program's stock comes from a candidate whose best program is a holder",
  );
  assert.deepEqual(withThing, unnamed.comparisons[0].rows[1]);
});

// decision: D-428 "It names each program by a label, `P1`, `P2` and so on, the program's place in the whole list of reference programs that the command `programs` prints, and never by the program's identifier"
test("with programs named as holding the thing, the one sentence under the comparison names them too, by their labels alone", async () => {
  const text = renderProgression(await heldWall(HOLDERS));
  const sentence = text.trimEnd().split("\n\n").at(-1);
  // The two rows are the empty program, P16, and the thing program, P6; P13 and P4 are the holders.
  assert.match(sentence, /\bP13\b/);
  assert.match(sentence, /\bP4\b/);
  assert.equal(sentence.split("\n").length, 1, "one line");
  assert.equal(sentence.match(/\./g).length, 1, "one sentence");
  for (const id of HELD_PROGRAMS)
    assert.ok(!text.includes(id), `the text holds the identifier ${id}`);
});

test("programs named as holding the thing are refused before any measurement without a thing program, where one is no reference program, is not measured or is the thing program, and where none is left for the row without the thing", async () => {
  // No map run can be made from these seeds, so a measurement that began would end in another error.
  const given = {
    mapIds: ["forest"],
    seeds: null,
    programIds: ["forestBest", "emptyProgram", "forestNaive"],
  };
  const thingProgramId = "forestBest";
  const refused = [
    [{ holderProgramIds: ["emptyProgram"] }, /without a thing program/],
    [
      { thingProgramId, holderProgramIds: ["emptyProgram", "noSuchProgram"] },
      /no reference program noSuchProgram/,
    ],
    [
      { thingProgramId, holderProgramIds: ["emptyProgram", "forestDeepBest"] },
      /forestDeepBest is not among/,
    ],
    [
      { thingProgramId, holderProgramIds: ["emptyProgram", "forestBest"] },
      /forestBest is the thing program/,
    ],
    [
      { thingProgramId, holderProgramIds: ["emptyProgram", "forestNaive"] },
      /no program besides .*forestBest/,
    ],
  ];
  for (const [extra, pattern] of refused)
    await assert.rejects(
      () => measureProgression({ ...given, ...extra }),
      pattern,
      JSON.stringify(extra),
    );
});

test("a thing program that is no reference program, is not among the programs measured, or is the only one of them is refused before any measurement", async () => {
  const given = { mapIds: ["forest"], seeds: SEEDS };
  await assert.rejects(
    () =>
      measureProgression({
        ...given,
        programIds: ["forestBest"],
        thingProgramId: "noSuchProgram",
      }),
    /noSuchProgram/,
  );
  await assert.rejects(
    () =>
      measureProgression({
        ...given,
        programIds: ["forestBest", "emptyProgram"],
        thingProgramId: "forestDeepBest",
      }),
    /forestDeepBest/,
  );
  await assert.rejects(
    () =>
      measureProgression({
        ...given,
        programIds: ["forestBest"],
        thingProgramId: "forestBest",
      }),
    /forestBest/,
  );
});

// The map a reference program is written for, on made-up maps laid by an overlay apart from the game's
// maps: First, Second, which First opens, and Third, which Second opens, three warm maps of sticks and
// berries, in that order of the data. Each made-up map stands after every map of the game in the order
// of the data, so a program written for a map of the game counts on all three. In LATER, the best
// program of the first maps and the patrol program are written for Third, and forestLoopWithStock for
// Second, so the empty program alone counts on First. Both made-up maps measured are taken as walls,
// with the patrol program as the thing program.
const COUNTING_MAPS = {
  countFirst: { ...TRIAL_MAP, name: "First" },
  countSecond: { ...TRIAL_MAP, name: "Second", opensAfter: "countFirst" },
  countThird: { ...TRIAL_MAP, name: "Third", opensAfter: "countSecond" },
};
const COUNTING_LADDER = Object.keys(COUNTING_MAPS);
const COUNTING_PROGRAMS = [
  "forestBest",
  "emptyProgram",
  "forestLoopWithStock",
  "forestDeepSettledPatrol",
];
const LATER = {
  forestBest: "countThird",
  forestLoopWithStock: "countSecond",
  forestDeepSettledPatrol: "countThird",
};

/**
 * Runs `work` with the made-up maps laid and the programs of `written` written for the maps it names,
 * and restores both once it has ended.
 */
async function withWrittenFor(written, work) {
  const restore = applyOverlay({ MAPS: COUNTING_MAPS });
  const kept = { ...REFERENCE_PROGRAM_MAPS };
  Object.assign(REFERENCE_PROGRAM_MAPS, written);
  try {
    return await work();
  } finally {
    for (const id of Object.keys(written)) delete REFERENCE_PROGRAM_MAPS[id];
    Object.assign(REFERENCE_PROGRAM_MAPS, kept);
    restore();
  }
}

/** The promises of the measurement of First and Second with the programs of `written` written for the maps it names, each made once. */
const countingResults = new Map();
function countingMeasurement(written) {
  const key = JSON.stringify(written);
  if (!countingResults.has(key))
    countingResults.set(
      key,
      withWrittenFor(written, () =>
        measureProgression({
          mapIds: ["countFirst", "countSecond"],
          ladder: COUNTING_LADDER,
          seeds: SEEDS,
          programIds: COUNTING_PROGRAMS,
          thingProgramId: "forestDeepSettledPatrol",
        }),
      ),
    );
  return countingResults.get(key);
}

/** The row of `programId` on `mapId` in `result`. */
function rowOf(result, mapId, programId) {
  return result.rows.find(
    (row) => row.mapId === mapId && row.programId === programId,
  );
}

// Catches a map's best program chosen among every program measured, one written for a later map among
// them, and the programs written for a map of the game left out of the maps after it.
// decision: D-438 "A map's best reference program is the one that solves the largest share of the map runs measured among the reference programs written for that map or for a map that stands before it in the order of the rows of the game maps' data"
test("a map's best program is the best of those written for it or for a map before it in the order of the data, and a program written for a later map does not count on it, however much it solves there", async () => {
  const result = await countingMeasurement(LATER);
  const first = result.maps.find((map) => map.mapId === "countFirst");
  assert.ok(
    rowOf(result, "countFirst", "forestBest").solved > 0,
    "precondition: the program written for Third solves seeds of First",
  );
  assert.equal(first.bestProgramId, "emptyProgram");
  assert.equal(first.bestShare, 0);
  assert.equal(first.solvable, false);
  const second = result.maps.find((map) => map.mapId === "countSecond");
  assert.ok(
    rowOf(result, "countSecond", "forestLoopWithStock").solved > 0,
    "precondition: the program written for Second solves seeds of it",
  );
  assert.equal(second.bestProgramId, "forestLoopWithStock");
  const control = await countingMeasurement({});
  assert.equal(
    control.maps.find((map) => map.mapId === "countFirst").solvable,
    true,
    "programs written for maps of the game count on every made-up map",
  );
});

// Catches the opener's best share read from a program written for a map after the opener.
// decision: D-448 "The best reference program of a map and that of the map that opens it are each the best of the programs written for that map or for a map before it"
test("a map is compared with the best share of its opener among the programs that count on the opener", async () => {
  const result = await countingMeasurement(LATER);
  const second = result.maps.find((map) => map.mapId === "countSecond");
  assert.equal(second.opener, "countFirst", "precondition");
  assert.ok(
    rowOf(result, "countFirst", "forestBest").solvedShare > 0,
    "precondition: a program written for a later map solves part of the opener",
  );
  assert.equal(second.openerBestShare, 0);
  assert.equal(second.harder, false);
});

// Catches the row without the thing taken from a program written for a map after the wall, and the
// thing program left out where it is written for a later map.
// decision: D-468 "Of those programs, the row without the thing takes only the ones written for the wall or for a map before it, as D-438 gives for a map's best reference program, while the program with the thing is measured on the wall whatever map it is written for."
test("the row without the thing takes only the programs written for the wall or a map before it, and the thing program stands whatever map it is written for", async () => {
  const result = await countingMeasurement(LATER);
  const comparison = result.comparisons.find(
    (each) => each.mapId === "countFirst",
  );
  for (const programId of ["forestBest", "forestLoopWithStock"])
    assert.ok(
      rowOf(result, "countFirst", programId).solved > 0,
      `precondition: ${programId}, written for a later map, solves seeds of First`,
    );
  const [without, withThing] = comparison.rows;
  assert.equal(without.programId, "emptyProgram");
  assert.equal(withThing.programId, "forestDeepSettledPatrol");
});

// Catches a candidate map run by a program written for a map after it, which would bring a stock out of
// a map that no program written for it or before it solves.
// decision: D-477 "The candidate maps of a measured map are the maps that stand before it in the order of the rows of the game maps' data and that can be solved (D-438), save those D-982 leaves out."
// decision: D-477 "The best reference program of a candidate, and that of its supplier, is the one D-438 gives for its map."
test("a map no program written for it or before it solves is no candidate, though a program written for a later map solves it", async () => {
  const control = await countingMeasurement({});
  assert.equal(
    rowOf(control, "countSecond", "forestLoopWithStock").stock.mapId,
    "countFirst",
    "precondition: where every program counts on First, its runs bring the stock out",
  );
  const result = await countingMeasurement(LATER);
  const stock = rowOf(result, "countSecond", "forestLoopWithStock").stock;
  assert.equal(stock.mapId, null);
  assert.equal(stock.complete, false);
  assert.deepEqual(
    result.comparisons.find((each) => each.mapId === "countSecond").candidates,
    [],
  );
});

test("a map measured on which no program measured counts, a wall on which no program besides the thing program and its holders counts, and a program written for no map of the data are refused before any measurement", async () => {
  // No map run can be made from these seeds, so a measurement that began would end in another error.
  const given = { ladder: COUNTING_LADDER, seeds: null };
  const refused = [
    [
      LATER,
      { mapIds: ["countSecond"], programIds: ["forestBest"] },
      /no program measured counts on countFirst/,
    ],
    [
      LATER,
      {
        mapIds: ["countFirst"],
        programIds: ["forestBest", "emptyProgram"],
        thingProgramId: "emptyProgram",
      },
      /no program besides .*emptyProgram.* counts on countFirst/,
    ],
    [
      { forestBest: "noSuchMap" },
      { mapIds: ["countFirst"], programIds: ["forestBest"] },
      /forestBest is written for no map of the data: noSuchMap/,
    ],
  ];
  for (const [written, measurement, pattern] of refused)
    await withWrittenFor(written, () =>
      assert.rejects(
        () => measureProgression({ ...given, ...measurement }),
        pattern,
        JSON.stringify(measurement),
      ),
    );
});
