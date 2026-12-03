// Screens variants of the numbers of Pustkowie or Martwa strefa, laid in memory with the instrument's
// overlay: for each variant it measures the map from its own chain and with the opener's character,
// as the mode progression does, from the chain summaries of chain.mjs. The stocks do not depend on
// the numbers of the two new maps, so each is brought out once per program. Run from the worktree's
// root with dist/ built.
// usage: node screen.mjs <chain.json> <variants.json> <seeds like 1-100> [programs,comma]
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (path) => import(pathToFileURL(resolve(path)).href);
const { stockFor, skillsFor } = await load("balance/progression.mjs");
const { applyOverlay } = await load("balance/overlay.mjs");
const { sweep, seedRange } = await load("balance/engine.mjs");
const { programLabels } = await load("balance/describe.mjs");
const { REFERENCE_PROGRAMS } = await load("tests/sim/reference-programs.mjs");

const [chainFile, variantsFile, seedsText, programsText] =
  process.argv.slice(2);
const chain = new Map(
  JSON.parse(readFileSync(chainFile, "utf8")).map((map) => [map.mapId, map]),
);
const variants = JSON.parse(readFileSync(variantsFile, "utf8"));
const [from, to] = seedsText.split("-").map(Number);
const seeds = seedRange(from, to);
const programIds = programsText
  ? programsText.split(",")
  : Object.keys(REFERENCE_PROGRAMS);
const labels = programLabels(REFERENCE_PROGRAMS);

const CHAINS = {
  wasteland: {
    own: ["forestEdge", "forest"],
    opener: "forest",
  },
  deadZone: {
    own: ["forestEdge", "forest", "forestDeep", "forestPack", "forestRavine"],
    opener: "forestRavine",
  },
};

// The same feed and candidates as balance/progression.mjs gives (feedOf, candidatesOf).
function feedOf(map, before) {
  if (map.stockMapId === null) return null;
  const supplier = before.find(({ mapId }) => mapId === map.stockMapId);
  const { take } = REFERENCE_PROGRAMS[map.bestProgramId].tripPlan;
  return {
    mapId: supplier.mapId,
    program: REFERENCE_PROGRAMS[supplier.bestProgramId],
    target: take.map(({ item, count }) => ({
      item,
      count: Math.min(count, map.stockChest[item] ?? 0),
    })),
  };
}
const candidatesOf = (before) =>
  before.map((map) => ({
    mapId: map.mapId,
    program: REFERENCE_PROGRAMS[map.bestProgramId],
    feed: feedOf(map, before),
  }));

function contextsOf(mapId) {
  const { own, opener } = CHAINS[mapId];
  const before = own.map((id) => chain.get(id));
  const practice = {};
  for (const map of before)
    for (const [id, value] of Object.entries(map.practicePaid))
      practice[id] = (practice[id] ?? 0) + value;
  const openerAt = own.indexOf(opener);
  return {
    own: { practice, candidates: candidatesOf(before) },
    opener: {
      practice: chain.get(opener).practiceIn,
      candidates: candidatesOf(before.slice(0, openerAt)),
    },
    openerBest: chain.get(opener).bestShare,
  };
}

const stocks = new Map();
function measure(mapId, side, context, programId) {
  const program = REFERENCE_PROGRAMS[programId];
  const key = `${mapId} ${side} ${programId}`;
  if (!stocks.has(key))
    stocks.set(
      key,
      stockFor({
        take: program.tripPlan.take,
        candidates: context.candidates,
        practice: context.practice,
      }),
    );
  const stock = stocks.get(key);
  const { summary } = sweep({
    mapId,
    program,
    seeds,
    skills: skillsFor(program, context.practice),
    gear: {},
    chest: stock.chest,
    chestPieces: stock.chestPieces,
  });
  return { programId, label: labels[programId], ...summary };
}

const percent = (value) => `${Math.round(value * 1000) / 10}%`;
for (const { name, mapId, patch } of variants) {
  const restore = applyOverlay({ MAPS: { [mapId]: patch } });
  const contexts = contextsOf(mapId);
  const line = [`${name} [${mapId}]`];
  for (const side of ["own", "opener"]) {
    const rows = programIds.map((id) =>
      measure(mapId, side, contexts[side], id),
    );
    const top = rows
      .filter((row) => row.solved > 0)
      .sort((a, b) => b.solvedShare - a.solvedShare)
      .slice(0, 5);
    line.push(
      `${side}: ${top.map((row) => `${row.label} ${percent(row.solvedShare)}`).join(" ") || "none solved"}`,
    );
  }
  line.push(`opener best ${percent(contexts.openerBest)}`);
  console.log(line.join(" | "));
  restore();
}
