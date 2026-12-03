// The probe of slice 14: wastelandCleanFlame on Pustkowie with the character, practice, stock
// candidates and seeds of the comparison of that wall (D-468): without the branch "Czysty płomień",
// with the ranks the comparison's practice buys when the branch is asked for too, and with the one
// rank of the branch granted, since the comparison's practice does not reach its price. No tracked
// file is changed. Run from the worktree's root with dist/ built:
//   node scripts/build.mjs && node .runs/executor-14/probe.mjs
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (path) => import(pathToFileURL(resolve(path)).href);
const { measureProgression, stockFor, skillsFor } = await load(
  "balance/progression.mjs",
);
const { sweep, seedRange, buildSkills, makeState } =
  await load("balance/engine.mjs");
const { buyBranch } = await load("dist/browser/sim/skills.js");
const { REFERENCE_PROGRAMS } = await load("tests/sim/reference-programs.mjs");

// The maps of the comparison of Pustkowie: its chain, Skraj lasu and Las, and Las — głębiej, the
// solvable map a map of the chain opens.
const ids = ["forestEdge", "forest", "forestDeep"];
const { maps } = measureProgression({ mapIds: ids });
const summaries = new Map(maps.map((map) => [map.mapId, map]));
const before = ids.map((id) => summaries.get(id));

// The same feed and candidates as balance/progression.mjs gives (feedOf, candidatesOf).
function feedOf(map) {
  if (map.stockMapId === null) return null;
  const supplier = summaries.get(map.stockMapId);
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
const candidates = before.map((map) => ({
  mapId: map.mapId,
  program: REFERENCE_PROGRAMS[map.bestProgramId],
  feed: feedOf(map),
}));

// The practice of the comparison: that of Pustkowie's own check, from Skraj lasu and Las.
const practice = {};
for (const map of before.slice(0, 2))
  for (const [id, value] of Object.entries(map.practicePaid))
    practice[id] = (practice[id] ?? 0) + value;

const program = REFERENCE_PROGRAMS.wastelandCleanFlame;
const stock = stockFor({
  take: program.tripPlan.take,
  candidates,
  practice,
});

function asked() {
  let state = makeState({ skills: buildSkills({ practice }) });
  const [character] = state.team.characters;
  for (;;) {
    const bought = buyBranch(state, character.id, "cleanFlame").state;
    if (bought === state) break;
    state = bought;
  }
  return state.team.characters[0].skills;
}

function granted() {
  const skills = structuredClone(skillsFor(program, practice));
  skills.flameSpell.ranks.cleanFlame = 1;
  return skills;
}

console.log(JSON.stringify({ practice, candidates: ids, stock }));
for (const [name, skills] of [
  ["without the branch", skillsFor(program, practice)],
  ["the branch bought from the comparison's practice", asked()],
  ["the branch granted", granted()],
]) {
  const { summary } = sweep({
    mapId: "wasteland",
    program,
    seeds: seedRange(1, 500),
    skills,
    gear: {},
    chest: stock.chest,
    chestPieces: stock.chestPieces,
  });
  console.log(
    JSON.stringify({
      name,
      flameSpell: skills.flameSpell,
      solved: summary.solved,
      solvedShare: summary.solvedShare,
      solveMinute: summary.solveMinute,
      deaths: summary.deaths,
      capped: summary.capped,
    }),
  );
}
