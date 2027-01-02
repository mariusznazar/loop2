// Food at the camp: what one mage's loop brings in beyond what it eats, and how many characters it feeds.
// node .../food.mjs need                       what one character at the camp eats, by diet
// node .../food.mjs flow <own|new|late> <berries|all> [count]   the loops that bring the most: every map
//        and program on seeds 1-5 (1-2 for all) over 24 h, then the best [count] on seeds 1-100 over 24 and 72 h
// node .../food.mjs joint <own|new|late> <mapId> <programId> <carcasses> <berries|all>
//        the same loop and a camp of a cook and others in one game, seeds 1-30, 72 h: one to four fed (one or two on berries)
// node .../food.mjs one <own|new|late> <mapId> <programId> <carcasses>   the flow of one loop, seeds 1-100, and
//        the hour it stops in
// RESTART=1 in the environment starts a stopped loop again at the next full hour, as a player who looks in
// once an hour; STICKS=n lays n sticks for the camp's fire into the chest of `joint`; HOURS=from-to sets its hours.
// PEMMICAN=satiety/percent/minutes in the environment lays other numbers of „pemikan” on the built data.
// own: the measured starts of the last quick measurement, each on its map; new: a character with no practice
// on Skraj lasu and Las; late: the practice of the last map of the mage on every map, with the branches
// that help to gather.
import { ITEMS } from "../../../../../dist/browser/sim/data/items.js";
import { MAPS } from "../../../../../dist/browser/sim/data/maps.js";
import { startLoop } from "../../../../../dist/browser/sim/loop.js";
import { createCharacter } from "../../../../../dist/browser/sim/game.js";
import { keptPieceByPiece } from "../../../../../dist/browser/sim/piece-keeping.js";
import { buildSkills, makeState } from "../../../../../balance/engine.mjs";
import { skillsFor } from "../../../../../balance/character.mjs";
import { rule } from "../../../../../tests/sim/camp-fixture.mjs";
import { programWithRules } from "../../../../../tests/sim/program-fixture.mjs";
import {
  loopState, measuredStarts, passed, PROGRAM_NEEDS, PROGRAMS, START_MS,
} from "./common.mjs";

if (process.env.PEMMICAN) {
  const [satiety, percent, minutes] = process.env.PEMMICAN.split("/").map(Number);
  ITEMS.pemmican.food.satiety = satiety;
  Object.assign(ITEMS.pemmican.dish.effect, { percent, minutes });
}
const MAGE = "elementalMage";
/** The state with the mage's stopped loop started again, where RESTART asks for it. */
const again = (state, mapId) =>
  process.env.RESTART && Object.keys(state.loops).length === 0
    ? startLoop(state, { mapId, characterId: state.team.characters[0].id }, state.saveTimeMs).state
    : state;
const below = (kind, value) => ({ kind, value });
const has = (item, value) => ({ kind: "itemBelow", item, value, opposite: true });
const both = (...parts) => ({ connective: "all", parts });
const eat = (item) => ({ kind: "eat", item });
const HUNGRY = below("satietyBelow", 30);
const EATS_ALL = ["pemmican", "berrySoup", "driedMeat", "driedBerry", "berry", "mushroom"].map((item) => rule(eat(item), HUNGRY));
const withCamp = (state, index, rules) => {
  const id = 90 + index;
  const camp = { id, name: `Obóz ${id}`, kind: "camp", program: programWithRules(rules), contentRevision: 1 };
  return { ...state, programs: [...state.programs, camp], nextProgramId: id + 1,
    campPrograms: { ...state.campPrograms, [state.team.characters[index].id]: id } };
};

/** Pieces of `food` one character at the camp eats to stay out of hunger over 24 and 72 h. */
function needOf(food) {
  const chest = { [food]: 60 };
  let state = withCamp({ ...makeState({ archetype: "cook", chest }), saveTimeMs: START_MS }, 0, [rule(eat(food), HUNGRY)]);
  let eaten = 0;
  const at = {};
  for (let hour = 1; hour <= 240; hour += 1) {
    state = passed(state, 60);
    eaten += 60 - (state.team.chest.pieces[food] ?? 0);
    state = { ...state, team: { ...state.team, chest: { pieces: { ...chest } } } };
    if ([24, 72, 240].includes(hour)) at[hour] = eaten;
  }
  return { ...at, perDay: (at[240] - at[72]) / 7 };
}

const WITH_BRANCHES = ["keenEye", "fullHand", "strongBack", "practicedStep", "longStep", "quickMeal", "nourishingMeal"];
function startsOf(who) {
  const own = measuredStarts().filter((s) => s.archetype === MAGE && !s.withOpener);
  if (who === "own") return own.map(({ programId, start }) => ({ programId, start }));
  if (who === "new")
    return own.filter(({ mapId }) => ["forestEdge", "forest"].includes(mapId)).map(({ programId, start }) => ({
      programId, start: { ...start, skills: buildSkills(), gear: {}, gearPieces: undefined, chest: {}, chestPieces: [] },
    }));
  const last = own.filter(({ mapId }) => mapId === "slopeBlizzard");
  const maps = Object.keys(MAPS).filter((id) => (MAPS[id].measuredBy ?? MAGE) === MAGE);
  return last.flatMap(({ programId, start, practiceIn }) => {
    const skills = skillsFor(PROGRAMS[programId], practiceIn, [...WITH_BRANCHES, ...(PROGRAM_NEEDS[programId]?.branches ?? [])]);
    return maps.map((mapId) => ({ programId, start: { ...start, mapId, skills } }));
  });
}

/** The program with the food, and where asked the carcasses first, on its list „Wynieś”; sticks for the fire last. */
function bringing(program, carcasses, everything) {
  const own = program.tripPlan.bring.filter(({ item }) => !["berry", "mushroom"].includes(item));
  const first = carcasses > 0 ? [{ item: "wolfCarcass", count: carcasses }, { item: "bearCarcass", count: carcasses }] : [];
  const food = [{ item: "berry", count: 15 }, ...(everything ? [{ item: "mushroom", count: 15 }] : [])];
  return { ...program, tripPlan: { ...program.tripPlan, bring: [...first, ...food, ...own] } };
}

const reserveOf = (program) => Object.fromEntries(program.tripPlan.take.map(({ item, count }) => [item, count]));

/** What the loop leaves beyond its own use at 24 and 72 h: each hour all above its list leaves the chest. */
function flowOnce({ start, program, seed, hours }) {
  const reserve = reserveOf(program);
  let state = loopState({ ...start, program, seed });
  const net = {};
  for (const [item, count] of Object.entries(start.chest)) net[item] = -count;
  const out = {};
  for (let hour = 1; hour <= hours; hour += 1) {
    state = passed(state, 60);
    if (Object.keys(state.loops).length === 0) { out.stopHour ??= hour; out.stops = (out.stops ?? 0) + 1; }
    const pieces = { ...state.team.chest.pieces };
    for (const item of Object.keys(pieces)) {
      if (keptPieceByPiece(item)) continue;
      const extra = pieces[item] - (reserve[item] ?? 0);
      if (extra <= 0) continue;
      net[item] = (net[item] ?? 0) + extra;
      pieces[item] -= extra;
    }
    state = { ...state, team: { ...state.team, chest: { pieces } } };
    state = again(state, start.mapId);
    if (hour === 24 || hour === 72) {
      const now = { ...net };
      for (const [item, count] of Object.entries(pieces)) now[item] = (now[item] ?? 0) + count;
      out[hour] = now;
    }
  }
  out.stopped = Object.keys(state.loops).length === 0;
  return out;
}

const meanFlow = (runs, hour) => {
  const sum = {};
  for (const run of runs) for (const [item, n] of Object.entries(run[hour])) sum[item] = (sum[item] ?? 0) + n / runs.length;
  return sum;
};
/** Characters fed beside the mage for `days` days from a flow, all of it made into the food that lasts longest. */
function fedBy(flow, days, need, everything) {
  const berry = Math.max(0, flow.berry ?? 0);
  if (!everything) return berry / days / need.berry;
  const meat = 3 * Math.max(0, flow.wolfCarcass ?? 0) + 5 * Math.max(0, flow.bearCarcass ?? 0);
  const pemmican = Math.min(meat / 2, berry / 3);
  const soups = (berry - 3 * pemmican) / 3;
  const dried = meat - 2 * pemmican;
  return (pemmican / need.pemmican + soups / need.berrySoup + dried / need.driedMeat +
    Math.max(0, flow.mushroom ?? 0) / need.mushroom) / days;
}

const NEED = () => Object.fromEntries(["berry", "pemmican", "berrySoup", "driedMeat", "mushroom"].map((f) => [f, needOf(f).perDay]));
const seeds = (n) => Array.from({ length: n }, (_, i) => i + 1);

function flow(who, what, count = 8) {
  const everything = what === "all";
  const need = NEED();
  const rows = [];
  for (const { programId, start } of startsOf(who))
    for (const carcasses of everything ? [0, 1, 2, 3] : [0]) {
      if (carcasses > 0 && !(MAPS[start.mapId].attackers ?? []).length) continue;
      const program = bringing(PROGRAMS[programId], carcasses, everything);
      const runs = seeds(everything ? 2 : 5).map((seed) => flowOnce({ start, program, seed, hours: 24 }));
      rows.push({ programId, start, carcasses, program, fed: fedBy(meanFlow(runs, 24), 1, need, everything) });
    }
  rows.sort((a, b) => b.fed - a.fed);
  const round = (flow) => Object.entries(flow).filter(([, n]) => Math.abs(n) >= 0.5).map(([i, n]) => `${i} ${n.toFixed(1)}`).join(", ");
  for (const { programId, start, carcasses, program } of rows.slice(0, count)) {
    const runs = seeds(100).map((seed) => flowOnce({ start, program, seed, hours: 72 }));
    const [day, three] = [meanFlow(runs, 24), meanFlow(runs, 72)];
    console.log(`| ${who} ${what} | ${start.mapId} | ${programId} | ${carcasses} | ${fedBy(day, 1, need, everything).toFixed(2)} | ${fedBy(three, 3, need, everything).toFixed(2)} | ${runs.filter((r) => r.stopped).length} | 24 h: ${round(day)}; 72 h: ${round(three)} |`);
  }
}

/** The camp in one game with the loop: a cook that dresses, cooks and eats, and `others` who only eat. */
function jointOnce({ start, program, seed, others, everything }) {
  let state = loopState({ ...start, program, seed });
  for (let i = 0; i <= others; i += 1) state = createCharacter(state, `O${i}`, "cook").state;
  const cook = (item) => ({ kind: "cookDish", item });
  const eats = everything ? EATS_ALL : [rule(eat("berry"), HUNGRY)];
  const works = everything
    ? [
        rule({ kind: "lanternCampfire" }, below("campfireLeftBelow", 1)),
        rule({ kind: "dress", item: "bearCarcass" }), rule({ kind: "dress", item: "wolfCarcass" }),
        rule(cook("pemmican")), rule({ kind: "craft", item: "driedMeat" }, has("meat", 8)),
        rule(cook("berrySoup"), both(has("berry", 3), { kind: "itemBelow", item: "meat", value: 2 })),
      ]
    : [];
  state = withCamp(state, 1, [...eats, ...works]);
  for (let i = 1; i <= others; i += 1) state = withCamp(state, 1 + i, eats);
  const lantern = makeState({ chest: { lantern: 1 } }).team;
  state = { ...state,
    camp: { ...state.camp, leaveAtLeast: reserveOf(program) },
    team: everything ? { ...state.team,
      chest: { pieces: { ...state.team.chest.pieces, lantern: 1 + (state.team.chest.pieces.lantern ?? 0) } },
      chestPieces: [...state.team.chestPieces, ...lantern.chestPieces] } : state.team };
  const [from, to] = (process.env.HOURS ?? "24-72").split("-").map(Number);
  if (everything && process.env.STICKS) state.team.chest.pieces.stick = (state.team.chest.pieces.stick ?? 0) + Number(process.env.STICKS);
  let hungry = 0;
  let minutes = 0;
  for (let step = 10; step <= to * 60; step += 10) {
    state = passed(state, 10);
    if (step % 60 === 0) state = again(state, start.mapId);
    if (step <= from * 60) continue;
    for (const { id } of state.team.characters.slice(1)) {
      minutes += 1;
      if (state.camp.characters[id].satiety < 25) hungry += 1;
    }
  }
  return hungry / minutes;
}

const [, , mode, ...args] = process.argv;
if (mode === "need")
  for (const food of ["berry", "driedBerry", "mushroom", "driedMeat", "berrySoup", "stew", "mushroomsWithBerries", "pemmican"])
    console.log(food, JSON.stringify(needOf(food)), `satiety ${ITEMS[food].food.satiety}`);
else if (mode === "one") {
  const [who, mapId, programId, carcasses] = args;
  const { start } = startsOf(who).find((s) => s.start.mapId === mapId && s.programId === programId);
  const program = bringing(PROGRAMS[programId], Number(carcasses), true);
  const need = NEED();
  const runs = seeds(100).map((seed) => flowOnce({ start, program, seed, hours: 72 }));
  const stops = runs.map((r) => r.stopHour ?? Infinity).sort((a, b) => a - b);
  for (const hour of [24, 72]) {
    const f = meanFlow(runs, hour);
    console.log(`| ${who} ${mapId} ${programId} ${carcasses} | ${hour} h | fed ${fedBy(f, hour / 24, need, true).toFixed(2)} | berry ${(f.berry ?? 0).toFixed(1)}, bear ${(f.bearCarcass ?? 0).toFixed(1)}, wolf ${(f.wolfCarcass ?? 0).toFixed(1)}, stick ${(f.stick ?? 0).toFixed(1)} |`);
  }
  console.log(`first stop: hour ${stops[0]} to ${stops[99]}, median ${stops[50]}; stops a run ${(runs.reduce((a, r) => a + (r.stops ?? 0), 0) / 100).toFixed(1)}`);
} else if (mode === "flow") flow(args[0], args[1], args[2] && Number(args[2]));
else {
  const [who, mapId, programId, carcasses, what] = args;
  const { start } = startsOf(who).find((s) => s.start.mapId === mapId && s.programId === programId);
  const everything = what === "all";
  const program = bringing(PROGRAMS[programId], Number(carcasses), everything);
  for (let fed = 1; fed <= (everything ? 4 : 2); fed += 1) {
    const shares = seeds(30).map((seed) => jointOnce({ start, program, seed, others: fed - 1, everything }));
    console.log(`| ${who} ${what} | ${mapId} ${programId} ${carcasses} | ${fed} at the camp | hungry ${((shares.reduce((a, b) => a + b, 0) / shares.length) * 100).toFixed(1)} % of hours ${process.env.HOURS ?? "24-72"} |`);
  }
}
