// Times the catch-up of 12 characters over 30 days (D-247) with half of them waiting for a whole set.
// Run from the root of the worktree after `npm run build`: node <this file> [repeats]
import { pathToFileURL } from "node:url";
const root = pathToFileURL(`${process.cwd()}/`);
const from = (path) => import(new URL(path, root));
const { BALANCE } = await from("dist/browser/sim/data/balance.js");
const { createCharacter, setProgram, withSaveTime } = await from("dist/browser/sim/game.js");
const { catchUp, startLoop } = await from("dist/browser/sim/loop.js");
const { campEntry, campProgramsOf, rule } = await from("tests/sim/camp-fixture.mjs");
const { programFromRules } = await from("tests/sim/program-fixture.mjs");
const { REFERENCE_PROGRAMS } = await from("tests/sim/reference-programs.mjs");
const { completedByAll, newKnowingGame } = await from("tests/sim/understanding-fixture.mjs");

const S = 1_760_000_800_000;
const DAYS_30 = 30 * 24 * 60 * 60_000;
const REPEATS = Number(process.argv[2] ?? 5);
// No loop stops, so that all go on for the 30 days, as in the dearest measurement of D-247.
BALANCE.resurrectionUses = 1e9;

const e = (item, count) => ({ item, count });
const craft = (item) => ({ kind: "craft", item });
const below = (item, value) => ({ kind: "itemBelow", item, value });

const waits = (take, rules) => ({
  mapId: "forest",
  program: { ...REFERENCE_PROGRAMS.forestBest, tripPlan: { take, bring: [e("berry", 15), e("fiber", 15)], waitForAll: true } },
  rules,
});
const goes = (mapId, program, take, bring) => ({
  mapId,
  program: { ...program, tripPlan: { take: take ?? program.tripPlan.take, bring: bring ?? program.tripPlan.bring } },
});
const { forestBest, forestDeepBest } = REFERENCE_PROGRAMS;

const work = [
  rule({ kind: "eat", item: "berry" }, { kind: "satietyBelow", value: 60 }),
  rule({ kind: "feedCampfire", item: "stick" }, { kind: "campfireLeftBelow", value: 60 }),
  rule(craft("rope"), below("rope", 6)),
  rule(craft("driedBerry"), below("driedBerry", 6)),
  rule(craft("bandage"), below("bandage", 6)),
];
const endless = [work[0], work[1], rule(craft("rope"), below("rope", 6)), rule(craft("driedBerry"))];
const goesInstead = ({ program, ...rest }) => ({
  ...rest,
  program: { ...program, tripPlan: { take: program.tripPlan.take, bring: program.tripPlan.bring } },
});
const six = (make) => Array.from({ length: 6 }, (_, index) => make(index));
const lacksLantern = () => waits([e("lantern", 1), e("berry", 5)]);
const SETS = [
  [e("rope", 2), e("berry", 3)],
  [e("driedBerry", 3), e("stick", 6)],
  [e("bandage", 2), e("rope", 1)],
];

const TAKEN = [e("rope", 1), e("driedBerry", 2), e("bandage", 1), e("stick", 8)];

const arrangements = {
  "1 forest: 6 wait for a lantern nobody makes, 6 go": {
    people: [...six(lacksLantern), ...six(() => goes("forest", forestBest))],
  },
  "1 forestDeep: the same, the 6 on Las - glebiej": {
    people: [...six(lacksLantern), ...six(() => goes("forestDeep", forestDeepBest))],
  },
  "2a: the camp eats out the chest, as the loops bring too little food": {
    people: [...six((i) => waits(SETS[i % 3], work)), ...six((i) => goes("forestDeep", forestDeepBest, i % 2 ? TAKEN : undefined))],
  },
  "2b: food and fire for 30 days; things made up to 6, taken by loops, sets come whole": {
    stocked: true,
    people: [...six((i) => waits(SETS[i % 3], work)), ...six((i) => goes("forestDeep", forestDeepBest, i % 2 ? TAKEN : undefined))],
  },
  "2c: as 2b, but each set holds a lantern too, so all 6 wait and work to the end": {
    stocked: true,
    people: [...six((i) => waits([...SETS[i % 3], e("lantern", 1)], work)), ...six((i) => goes("forestDeep", forestDeepBest, i % 2 ? TAKEN : undefined))],
  },
  "2d: as 2c, the work never standing": {
    stocked: true,
    people: [...six((i) => waits([...SETS[i % 3], e("lantern", 1)], endless)), ...six((i) => goes("forestDeep", forestDeepBest, i % 2 ? TAKEN : undefined))],
  },
  "2e: as 2b, but each set also asks for 8 sticks, which only the loops bring, and take": {
    stocked: true,
    noSticks: true,
    people: [...six((i) => waits([e("stick", 8), ...SETS[i % 3].filter(({ item }) => item !== "stick")], work)), ...six((i) => goes("forestDeep", forestDeepBest, i % 2 ? TAKEN.slice(0, 3) : undefined))],
  },
  "control for 2b: the same 12 with no waiting, each going with what is there": {
    stocked: true,
    people: [...six((i) => goesInstead(waits(SETS[i % 3], work))), ...six((i) => goes("forestDeep", forestDeepBest, i % 2 ? TAKEN : undefined))],
  },
  "control: 12 go on Las - glebiej, nobody waits": {
    people: [...six(() => goes("forestDeep", forestDeepBest)), ...six(() => goes("forestDeep", forestDeepBest))],
  },
};
const { ONLY = "" } = process.env;

const CAPACITY = BALANCE.chestCapacity;
/** A `stocked` chest has room and materials for all the work, which 6 loops do not bring. */
function game({ people, stocked = false, noSticks = false }) {
  BALANCE.chestCapacity = stocked ? 1e9 : CAPACITY;
  const many = stocked ? 1e6 : 0;
  let state = setProgram(newKnowingGame(), programFromRules()).state;
  // A craftsman makes the ropes; the reference programs of the loops light the fire of a mage.
  for (const { rules } of people) state = createCharacter(state, "Ala", rules ? "craftsman" : "elementalMage").state;
  state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest", "forestDeep"] });
  const { programs, campPrograms } = campProgramsOf(people);
  state = {
    ...state,
    programs: [...state.programs, ...programs],
    campPrograms,
    camp: {
      ...state.camp,
      campfireMinutes: stocked ? 50_000 : 600,
      characters: Object.fromEntries(people.map((_, i) => [i + 1, campEntry({ seed: i + 1 })])),
    },
    team: { ...state.team, chest: { pieces: { stick: noSticks ? 0 : 12 + many, berry: 12 + many, moss: 6 + many, fiber: 6 + many } } },
  };
  for (const [index, { mapId, program }] of people.entries()) {
    const [first, ...rest] = state.programs;
    state = startLoop(
      { ...state, programs: [{ ...first, program }, ...rest] },
      { mapId, characterId: index + 1, programId: first.id },
      S + index,
    ).state;
  }
  return withSaveTime(state, S);
}

for (const [name, arrangement] of Object.entries(arrangements)) {
  if (!name.startsWith(ONLY)) continue;
  const { people } = arrangement;
  const state = game(arrangement);
  const times = [];
  let passed;
  for (let repeat = 0; repeat < REPEATS; repeat += 1) {
    const start = performance.now();
    passed = catchUp(state, S + DAYS_30);
    times.push(performance.now() - start);
  }
  times.sort((one, other) => one - other);
  const { awayReport, loops, camp } = passed.state;
  const count = (kind) => passed.events.filter((event) => event.kind === kind).length;
  const line = (id) => awayReport.find((one) => one.characterId === id);
  console.log(name);
  console.log(
    `  median ${(times[Math.floor(times.length / 2)] / 1000).toFixed(2)} s, longest ${(times.at(-1) / 1000).toFixed(2)} s;`,
    `loops left ${Object.keys(loops).length}, ends ${count("loopRunEnded")}, set off ${count("loopSetOff")}`,
  );
  console.log(
    "  minutes waited of 43200:", people.map((_, i) => line(i + 1).waited?.minutes ?? 0).join(" "),
    "| made:", JSON.stringify(camp.report.map(({ made }) => Object.values(made).reduce((a, b) => a + b, 0))),
  );
  if (process.env.STOPS) console.log(JSON.stringify(passed.state.team.chest.pieces), camp.report.map(({ stops, made }) => JSON.stringify([made, stops])).join("\n"));
}
