// The game state the browser tests stand on: a character that knows everything the data of the
// game hold, so that a new skill, item, branch, spell or creature joins what the tests measure with
// no change of a test. Everything is read from the data; only the first map is named.
import { ACTIONS, ACTION_GROUPS } from "../../dist/browser/sim/data/actions.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  createCharacter,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  setJourneyPaused,
  startJourney,
} from "../../dist/browser/sim/journey.js";
import { understandingCounts } from "../../dist/browser/sim/knowledge-seen.js";
import { makeFunction } from "../../dist/browser/sim/function-acts.js";
import { drawPiece } from "../../dist/browser/sim/pieces.js";
import { keptPieceByPiece } from "../../dist/browser/sim/piece-keeping.js";
import {
  copyProgram,
  createProgram,
  pickCampProgram,
  withProgramContent,
} from "../../dist/browser/sim/programs.js";
import { withConditionKind } from "../../dist/browser/view/condition-edits.js";
import {
  addGroup,
  addRule,
  offeredItems,
  offeredResources,
  withActionKind,
} from "../../dist/browser/view/program-editor.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

export const CHARACTER_ID = 1;
export const PROGRAM_ID = 1;
export const FUNCTION_ID = 1;
export const FIRST_MAP = "forestEdge";
export const JOURNEY_CHARACTER_ID = 2;
/** The game minutes the journey of `knownGame` stands at. */
const JOURNEY_MINUTES = 20;

/** One piece of every item of the data, and the piece itself of each kind kept piece by piece. */
function oneOfEach() {
  const items = Object.keys(ITEMS);
  return {
    counts: Object.fromEntries(items.map((item) => [item, 1])),
    pieces: items
      .filter(keptPieceByPiece)
      .map((item) => drawPiece(item, null, 1).piece),
  };
}

/**
 * Every tree at its last level with every rank of every branch. The ranks are set and not bought:
 * the points of a tree do not pay for all its branches, and the load compares no price (D-213).
 */
function everyBranch() {
  return Object.fromEntries(
    Object.entries(SKILLS).map(([skill, { thresholds }]) => [
      skill,
      {
        practice: thresholds.at(-1),
        ranks: Object.fromEntries(
          Object.entries(BRANCHES)
            .filter(([, branch]) => branch.skill === skill)
            .map(([id, branch]) => [id, branch.costs.length]),
        ),
      },
    ]),
  );
}

/**
 * A program with one rule for each action of the data, in one group of rules for each group of
 * actions, the rules taking the conditions of the data in turn.
 */
function everyAction(state) {
  const items = offeredItems(state);
  const resources = offeredResources(state);
  const conditions = Object.keys(CONDITIONS);
  let program = state.programs[0].program;
  let rules = 0;
  for (const actionGroup of Object.keys(ACTION_GROUPS)) {
    program = addGroup(program);
    const { id } = program.groups.at(-1);
    const kinds = Object.keys(ACTIONS).filter(
      (kind) => ACTIONS[kind].group === actionGroup,
    );
    for (const [index, kind] of kinds.entries()) {
      const condition = conditions[rules % conditions.length];
      rules += 1;
      program = addRule(program, id);
      // Either edit gives null where the new rule holds that kind already.
      program =
        withActionKind(program, id, index, kind, resources, items) ?? program;
      program =
        withConditionKind(program, id, index, condition, resources, items) ??
        program;
    }
  }
  return {
    ...state,
    programs: withProgramContent(state.programs, PROGRAM_ID, program),
  };
}

/** `state` with a camp program at the end of the list, assigned to the character. */
function withCampProgram(state) {
  const { nextProgramId } = state;
  return pickCampProgram(
    createProgram(state, "camp").state,
    CHARACTER_ID,
    nextProgramId,
  ).state;
}

/**
 * `state` with a function, made of the group with the most rules in a copy of the program, so that the
 * program the other measures open keeps its plain rules.
 */
function withFunction(state) {
  const { nextProgramId } = state;
  const copied = copyProgram(state, PROGRAM_ID).state;
  const { groups } = copied.programs.at(-1).program;
  const [largest] = groups.toSorted((a, b) => b.rules.length - a.rules.length);
  return makeFunction(copied, nextProgramId, largest.id).state;
}

/**
 * The team at home: the character with every branch and a camp program, the chest with every item,
 * every map solved.
 */
export function knownTeam() {
  let state = createCharacter(newKnowingGame(), "Agent").state;
  const { counts, pieces } = oneOfEach();
  const maps = Object.keys(MAPS);
  state = {
    ...state,
    knowledgeSeen: understandingCounts(state.understanding),
    hints: { shown: Object.keys(HINTS), restored: false },
    solvedMaps: maps,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: everyBranch(),
        completedMaps: maps,
      })),
      chest: { ...state.team.chest, pieces: counts },
      chestPieces: pieces,
    },
  };
  return withCampProgram(everyAction(state));
}

/**
 * `state` with a second character on a journey, a few minutes under way and stopped. It sets off with
 * the map program the game gives it.
 */
function withJourney(state) {
  const joined = createCharacter(state, "Lena").state;
  const started = startJourney(
    joined,
    { characterId: JOURNEY_CHARACTER_ID },
    0,
  ).state;
  const under = advanceJourney(started, JOURNEY_MINUTES).state;
  return setJourneyPaused(under, true).state;
}

/**
 * `knownTeam` with a function that a second map program uses, a map run of the first map going on,
 * stopped, with every item in its backpack, and a journey of a second character. The function stays out
 * of `knownTeam`, since the list „Funkcje” draws its items as the list of programs does, which the
 * tests of that team count.
 */
export function knownGame() {
  const sent = send(
    withFunction(knownTeam()),
    { mapId: FIRST_MAP, characterId: CHARACTER_ID },
    0,
  ).state;
  const { counts, pieces } = oneOfEach();
  const { run } = sent;
  const character = {
    ...run.character,
    backpack: counts,
    backpackPieces: pieces,
  };
  return withJourney(
    setPaused({ ...sent, run: { ...run, character } }, true).state,
  );
}
