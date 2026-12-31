// What the tests of the camp share: its chest and campfire, a character and its entry of the camp, the
// camp programs of a team.
import {
  campCharacterMinute,
  campFrame,
  campFrameState,
  campMinuteStarts,
} from "../../dist/browser/sim/camp-minutes.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { newSkills } from "../../dist/browser/sim/skills.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

export const ALWAYS = { kind: "always" };
export const rule = (action, condition = ALWAYS) => ({ condition, action });

/** An action under way at the camp. */
export const under = (action, minutes, minutesLeft) => ({
  action,
  minutes,
  minutesLeft,
});

export const flint = ({ shortening = 0, wear = 0 } = {}) => ({
  kind: "flint",
  numbers: { shortening, uses: 20 },
  wear,
});

/** The camp as a whole: the chest holding `pieces`, an extinguished campfire unless `fire`. */
export function campStore(
  pieces,
  { fire = 0, leave = {}, chestPieces = [] } = {},
) {
  return {
    chest: { pieces },
    chestPieces,
    campfireMinutes: fire,
    emberMinutesLeft: 0,
    embersUsed: false,
    leaveAtLeast: leave,
  };
}

/** A character of a new game, of the archetype `archetypeId`, with the bought `ranks`. */
export function campCharacter(archetypeId = "elementalMage", ranks = {}) {
  const [first] = createCharacter(newKnowingGame(), "Ala", archetypeId).state
    .team.characters;
  const skills = newSkills(ARCHETYPES[archetypeId].predispositions);
  for (const [skill, bought] of Object.entries(ranks))
    skills[skill] = { practice: 0, ranks: bought };
  return { ...first, skills };
}

/** An entry of the camp, full and doing nothing unless told otherwise. */
export function campEntry({ satiety = 100, natureEnergy = 100, ...rest } = {}) {
  return {
    satiety,
    natureEnergy,
    seed: 7,
    pieceRandom: 11,
    flintRandom: 13,
    cookingRandom: 17,
    dressingRandom: 19,
    dish: null,
    current: null,
    stop: null,
    ...rest,
  };
}

/**
 * The camp programs of a team numbered from 1 in the order of `people`, one for each that has
 * `rules`, and their assignments.
 */
export function campProgramsOf(people) {
  const programs = [];
  const campPrograms = {};
  for (const [index, { rules }] of people.entries()) {
    if (!rules) continue;
    const id = index + 1;
    programs.push({
      id: 20 + id,
      name: `Obóz ${id}`,
      kind: "camp",
      program: programWithRules(rules),
      contentRevision: 1,
    });
    campPrograms[id] = 20 + id;
  }
  return { programs, campPrograms };
}

/**
 * A new game whose team is `people` in their order, numbered from 1: each of its `archetype`, or else
 * of the one given for all, with the camp program of its `rules` and what its `entry` of the camp has
 * otherwise than full and idle. The chest holds `pieces`, and `camp` is what the camp has otherwise
 * than an extinguished campfire with no reserve and no report.
 */
export function campGame(
  people,
  { archetype = "craftsman", pieces = {}, chestPieces = [], ...camp } = {},
) {
  let state = newKnowingGame();
  for (const [index, person] of people.entries()) {
    const name = `Postać ${index + 1}`;
    const made = person.archetype ?? archetype;
    state = createCharacter(state, name, made).state;
  }
  const { programs, campPrograms } = campProgramsOf(people);
  const characters = {};
  for (const [index, { entry = {} }] of people.entries())
    characters[state.team.characters[index].id] = campEntry(entry);
  return {
    ...state,
    programs: [...state.programs, ...programs],
    nextProgramId: 40,
    campPrograms,
    team: { ...state.team, chest: { pieces }, chestPieces },
    camp: {
      campfireMinutes: 0,
      emberMinutesLeft: 0,
      embersUsed: false,
      leaveAtLeast: {},
      characters,
      report: [],
      ...camp,
    },
  };
}

/** `minutes` of the camp in one pass, every character of the team passing each. */
export function campPassed(state, minutes, counted) {
  let frame = campFrame(state);
  for (let minute = 0; minute < minutes; minute += 1) {
    frame = campMinuteStarts(frame);
    for (const index of state.team.characters.keys())
      frame = campCharacterMinute(frame, index, counted);
  }
  return campFrameState(frame);
}
