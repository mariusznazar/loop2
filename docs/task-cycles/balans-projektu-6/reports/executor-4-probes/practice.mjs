// Practice at the camp against the earning loop. Both sides start from a new character of one archetype
// with no rank bought, in a game whose chest is set to the same content again each real hour.
// node .../practice.mjs camp
// node .../practice.mjs loop <archetype> [part/parts]
//        every map with every reference program on one seed, then the three fastest of each threshold on
//        seeds 1-9, the median; with parts, 1/4 to 4/4 screen a part of the maps each into a file and
//        0/4 plays the fastest of those files
import { readFileSync, writeFileSync } from "node:fs";
import { setProgram } from "../../../../../dist/browser/sim/game.js";
import { MAPS } from "../../../../../dist/browser/sim/data/maps.js";
import { ITEMS } from "../../../../../dist/browser/sim/data/items.js";
import { ARCHETYPES } from "../../../../../dist/browser/sim/data/archetypes.js";
import { SKILLS } from "../../../../../dist/browser/sim/data/skills.js";
import { waitingPractice } from "../../../../../dist/browser/sim/loop.js";
import { piecesOfKinds, makeState } from "../../../../../balance/engine.mjs";
import { slotsOf } from "../../../../../balance/character.mjs";
import { rule } from "../../../../../tests/sim/camp-fixture.mjs";
import { programWithRules } from "../../../../../tests/sim/program-fixture.mjs";
import {
  loopState, passed, PROGRAM_ARCHETYPES, PROGRAM_NEEDS, PROGRAMS, START_MS,
} from "./common.mjs";

const DAYS = 7;
const HOURS = DAYS * 24;
const CAP = 60;
const below = (kind, value, more = {}) => ({ kind, value, ...more });
const eat = (item) => ({ kind: "eat", item });
const craft = (item) => ({ kind: "craft", item });
/** The mage eats early enough for its nature energy to come back (D-1007). */
const EAT = rule(eat("berry"), below("satietyBelow", 75));
const LIGHT = {
  elementalMage: rule({ kind: "lightCampfire" }, below("campfireLeftBelow", 1)),
  craftsman: rule({ kind: "flintCampfire" }, below("campfireLeftBelow", 1)),
  cook: rule({ kind: "lanternCampfire" }, below("campfireLeftBelow", 1)),
};
const TOOL = { elementalMage: {}, craftsman: { flint: 1 }, cook: { lantern: 1 } };
const ALL = Object.keys(ARCHETYPES);

/** The ways of growing each skill at the camp: archetypes, the chest of each hour, the rules. */
const CAMP_WAYS = [
  ["eating", ALL, { mushroom: 30, berry: 20 }, [rule(eat("mushroom"))], false],
  ["eating", ALL, { berry: 50 }, [rule(eat("berry"))], false],
  ["eating", ALL, { berry: 50, stick: 4 }, [EAT, rule(craft("driedBerry"))], true],
  ["campfireCrafting", ALL, { stick: 40, berry: 10 }, [EAT, rule({ kind: "feedCampfire", item: "stick" })], true],
  ["campfireCrafting", ALL, { stick: 40, berry: 10 }, [EAT, rule(craft("firewood"))], true],
  ["tending", ALL, { moss: 30, stick: 4, berry: 10 }, [EAT, rule(craft("bandage"))], true],
  ["flameSpell", ["elementalMage"], { stick: 20, fiber: 6, berry: 10, mushroomsWithBerries: 5 },
    [rule(eat("mushroomsWithBerries"), below("dishBelow", 1)), rule(eat("berry"), below("satietyBelow", 75)), rule(craft("lantern"))], true],
  ["weaponCrafting", ["craftsman"], { stone: 20, stick: 4, berry: 10 }, [EAT, rule(craft("stoneKnife"))], true],
  ["toolCrafting", ["craftsman"], { fiber: 30, stick: 4, berry: 10 }, [EAT, rule(craft("rope"))], true],
  ["clothingCrafting", ["craftsman"], { fiber: 36, stick: 4, berry: 10 }, [EAT, rule(craft("fiberCap"))], true],
  ["fireStriking", ["craftsman"], { stick: 20, berry: 10 }, [EAT], true],
  ["cooking", ["cook"], { berry: 40, stick: 4 }, [EAT, rule({ kind: "cookDish", item: "berrySoup" })], true],
  ["dressing", ["cook"], { wolfCarcass: 6, berry: 10 }, [EAT, rule({ kind: "dress", item: "wolfCarcass" })], false],
];
const GROWN = [...new Set(CAMP_WAYS.map(([skill]) => skill))];

const filled = (state, chest) => ({
  ...state,
  team: { ...state.team, chest: { pieces: { ...chest } }, chestPieces: piecesOfKinds(chest) },
});

/** The state with `rules` as the camp program of its one character. */
function atCamp(archetype, chest, rules) {
  const state = makeState({ archetype, chest });
  const [{ id }] = state.team.characters;
  const camp = { id: 90, name: "Obóz", kind: "camp", program: programWithRules(rules), contentRevision: 1 };
  return { ...state, programs: [...state.programs, camp], nextProgramId: 91,
    campPrograms: { [id]: 90 }, saveTimeMs: START_MS };
}

/** Notes in `times` the minute in which each threshold of `skill` is first reached. */
function note(times, practice, skill, minute) {
  for (const [at, threshold] of SKILLS[skill].thresholds.entries())
    if (practice >= threshold) times[at] ??= minute;
}

function campTimes(skill, archetype, chest, rules) {
  let state = atCamp(archetype, chest, rules);
  const times = [];
  for (let minute = 1; minute <= HOURS * 60; minute += 1) {
    state = passed(state, 1);
    note(times, state.team.characters[0].skills[skill].practice, skill, minute);
    if (minute % 60 === 0) state = filled(state, chest);
    if (times.length === SKILLS[skill].thresholds.length) break;
  }
  const { stop, natureEnergy } = state.camp.characters[state.team.characters[0].id];
  return { times, stop: stop?.kind ?? null, natureEnergy, practice: state.team.characters[0].skills[skill].practice };
}

/** The chest a loop finds each hour: its list three times as far as it fits, the rest berries. */
function loopChest(take) {
  const chest = {};
  let places = 0;
  const places1 = (item) => ITEMS[item].places ?? 1;
  for (let turn = 0; turn < 3; turn += 1)
    for (const { item, count } of take) {
      const fit = Math.min(count, Math.floor((CAP - places) / places1(item)));
      chest[item] = (chest[item] ?? 0) + fit;
      places += fit * places1(item);
    }
  chest.berry = (chest.berry ?? 0) + CAP - places;
  return chest;
}

const STEP = 10;
/**
 * The minutes to each threshold of each skill in an earning loop, in steps of ten. The gear the program
 * names is worn from the start and renewed each hour; a loop a death stopped starts again from nothing.
 */
function loopTimes(mapId, programId, archetype, seed) {
  const program = PROGRAMS[programId];
  const gear = {};
  for (const item of PROGRAM_NEEDS[programId]?.gear ?? []) {
    const slot = slotsOf(item).find((each) => gear[each] === undefined);
    if (slot) gear[slot] = item;
  }
  const chest = loopChest(program.tripPlan.take);
  const begun = (at) => loopState({ mapId, program, seed: seed + at, archetype, gear, chest });
  let state = begun(0);
  const times = Object.fromEntries(GROWN.map((skill) => [skill, [] ]));
  let deaths = 0;
  for (let minute = STEP; minute <= HOURS * 60; minute += STEP) {
    state = passed(state, STEP);
    const [character] = state.team.characters;
    const loop = state.loops[character.id];
    if (loop) {
      const waiting = waitingPractice(loop);
      for (const skill of GROWN)
        if (character.skills[skill])
          note(times[skill], waiting[skill] ?? 0, skill, minute);
    } else {
      deaths += 1;
      state = { ...begun(minute), saveTimeMs: START_MS + minute * 60000 };
    }
    if (minute % 60 === 0) {
      const fresh = makeState({ archetype, gear });
      state = filled(state, chest);
      state.team.characters = state.team.characters.map((each) => ({
        ...each, gear: fresh.team.characters[0].gear, gearPieces: fresh.team.characters[0].gearPieces,
      }));
    }
  }
  return { times, deaths };
}

const median = (values) => {
  const sorted = values.map((v) => v ?? Infinity).sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
};

if (process.argv[2] === "camp") {
  for (const [skill, archetypes, material, own, fire] of CAMP_WAYS)
    for (const archetype of archetypes) {
      const chest = fire ? { ...material, ...TOOL[archetype] } : material;
      const rules = fire ? [LIGHT[archetype], ...own] : own;
      // A character that eats first lights after it, as the first rule that can start is taken.
      const made = campTimes(skill, archetype, chest, rules);
      console.log(JSON.stringify({ skill, archetype, way: own.at(-1).action, ...made }));
    }
} else {
  const archetype = process.argv[3];
  const programs = Object.keys(PROGRAMS).filter((id) => PROGRAM_ARCHETYPES[id] === archetype);
  const [part, parts] = (process.argv[4] ?? "1/1").split("/").map(Number);
  const screened = [];
  if (part > 0) {
    for (const [at, mapId] of Object.keys(MAPS).entries())
      if (at % parts === part - 1)
        for (const programId of programs)
          screened.push({ mapId, programId, ...loopTimes(mapId, programId, archetype, 1) });
    if (parts > 1) {
      writeFileSync(`.runs/executor-4/screened-${archetype}-${part}.json`, JSON.stringify(screened));
      process.exit(0);
    }
  } else
    for (let each = 1; each <= parts; each += 1)
      screened.push(...JSON.parse(readFileSync(`.runs/executor-4/screened-${archetype}-${each}.json`, "utf8")));
  for (const skill of GROWN) {
    if (!ARCHETYPES[archetype].predispositions.includes(skill)) continue;
    const thresholds = SKILLS[skill].thresholds;
    const chosen = new Map();
    // For each threshold the three fastest pairs of the screening.
    for (const at of thresholds.keys())
      for (const pair of screened
        .filter(({ times }) => times[skill][at] !== undefined)
        .sort((a, b) => a.times[skill][at] - b.times[skill][at])
        .slice(0, 3))
        chosen.set(`${pair.mapId} ${pair.programId}`, pair);
    const played = [...chosen.values()].map(({ mapId, programId }) => ({
      mapId, programId,
      runs: Array.from({ length: 9 }, (_, i) => loopTimes(mapId, programId, archetype, i + 1).times[skill]),
    }));
    for (const [at, threshold] of thresholds.entries()) {
      const best = played
        .map(({ mapId, programId, runs }) => ({ mapId, programId, minutes: median(runs.map((r) => r[at])) }))
        .sort((a, b) => a.minutes - b.minutes)[0];
      console.log(JSON.stringify({ skill, archetype, threshold, ...(best ?? { minutes: null }) }));
    }
  }
}
