// What the tests of the camp share: its chest and campfire, a character and its entry of the camp, the
// camp programs of a team, and a freeze that makes a write into an argument throw.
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

/** `value` frozen with everything it holds. */
export function frozen(value) {
  if (typeof value === "object" && value !== null) {
    Object.values(value).forEach(frozen);
    Object.freeze(value);
  }
  return value;
}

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
