// The reset of a saved game by scope (D-402): the window ticks some of five fields, and the game that
// stays is made here, so that the window and the page cannot differ about what a scope is.
import { returnedToCamp } from "./camp-state.js";
import { closedOutings, type Goods } from "./closed-outings.js";
import { noFaults } from "./fault-marks.js";
import { withJourneyLessons } from "./journey-opening.js";
import type { FunctionList } from "./function-copy.js";
import { newGame } from "./game.js";
import type { ItemId } from "./data/items.js";
import { understandingCounts } from "./knowledge-seen.js";
import { keepCopy, type KeptFrom } from "./kept-copy.js";
import { FIRST_PROGRAM_NAME, emptyProgram } from "./programs.js";
import { programById } from "./program-lookup.js";
import { newUnderstanding } from "./understanding.js";
import type { GameMapRun, GameState, Team } from "./types.js";

/** The five fields of the window; all five ticked by hand is the whole game. */
export type ResetScope = {
  characters: boolean;
  chest: boolean;
  maps: boolean;
  discoveries: boolean;
  programs: boolean;
};

/**
 * The next state of a reset; `lost` is what the closing of the outings could not put into the chest
 * (D-546), and `keptName` the name of the program the copy of a closed map run was kept as, or null, as
 * `keptJourneyName` is for the copy of a closed journey.
 */
export type ResetResult = {
  state: GameState;
  lost: Partial<Record<ItemId, number>>;
  keptName: string | null;
  keptJourneyName: string | null;
};

const NOTHING: Goods = { counts: {}, pieces: [] };

/** The scope the reset acts on: „Odkrycia” ticks and locks „Postacie”, since the discoveries hold their archetypes. */
export function effectiveScope(scope: ResetScope): ResetScope {
  return scope.discoveries ? { ...scope, characters: true } : scope;
}

/** Whether the scope is the whole game, which the window shows as „Wszystko”. */
export function isWholeScope(scope: ResetScope): boolean {
  return Object.values(scope).every(Boolean);
}

/**
 * The state after a reset of `requested` at the real moment `nowMs`. The whole game is a new game
 * made at that moment; any other scope keeps the moment the game was made, the hints, the pace and
 * the counters. A scope with nothing ticked is a programming error, since the window cannot confirm it.
 */
export function resetByScope(
  state: GameState,
  requested: ResetScope,
  nowMs: number,
): ResetResult {
  if (!Object.values(requested).some(Boolean))
    throw new Error("resetByScope: no field of the scope is ticked");
  const scope = effectiveScope(requested);
  if (isWholeScope(scope))
    return {
      state: newGame(nowMs),
      lost: {},
      keptName: null,
      keptJourneyName: null,
    };

  // A manual map run, a journey and the loops end when the maps or the characters go; the rest of the reset
  // then works on what they leave.
  const outingsEnd = scope.characters || scope.maps;
  let team: Team = state.team;
  let lost: ResetResult["lost"] = {};
  if (scope.maps && !scope.characters) {
    const closed = closedOutings(state, NOTHING, nowMs);
    team = closed.team;
    // With „Skrzynka” the chest goes with all that was put into it, so no part of it is named.
    if (!scope.chest) lost = closed.lost;
  }

  // The unsaved changes of the copies of a closed run and of a closed journey stay as programs, unless the
  // programs go too.
  let { programs, nextProgramId } = state;
  let functions: FunctionList = {};
  const keepOf = (
    outing: Pick<GameMapRun, "copy"> | undefined | null,
    from: KeptFrom,
  ) => {
    if (!outing || !outingsEnd || scope.programs) return null;
    const { name, ...kept } = keepCopy(
      programs,
      nextProgramId,
      outing.copy,
      from,
      {
        ...state,
        ...functions,
      },
    );
    const { programs: listed, nextProgramId: next, ...added } = kept;
    programs = listed;
    nextProgramId = next;
    functions = { ...functions, ...added };
    return name;
  };
  const keptName = keepOf(state.run, "run");
  const keptJourneyName = keepOf(state.journey, "journey");

  if (scope.characters)
    team = {
      ...team,
      characters: [],
      resurrectionUsesSpent: 0,
      resurrectionNextReturnAtMs: null,
    };
  if (scope.maps)
    team = {
      ...team,
      characters: team.characters.map((character) => ({
        ...character,
        completedMaps: [],
      })),
    };
  if (scope.chest) team = { ...team, chest: { pieces: {} }, chestPieces: [] };

  if (scope.programs) {
    programs = [
      {
        id: nextProgramId,
        name: FIRST_PROGRAM_NAME,
        kind: "map",
        program: emptyProgram(),
        contentRevision: 0,
      },
    ];
    nextProgramId += 1;
    // The number of the next function stays, as every counter does; a game with none keeps its shape.
    if (state.functions) functions = { functions: [] };
  }

  // The copy belongs to no program once its program is deleted; its name stays with it.
  const withoutProgram = <Outing extends Pick<GameMapRun, "copy">>(
    outing: Outing,
  ): Outing => {
    const { copy } = outing;
    const deletedName =
      programById(state.programs, copy.programId)?.name ?? copy.deletedName;
    return { ...outing, copy: { ...copy, programId: null, deletedName } };
  };
  const { journey, ...rest } = state;
  const journeyStays =
    journey && !outingsEnd
      ? { journey: scope.programs ? withoutProgram(journey) : journey }
      : {};
  let run = state.run;
  let { paused, discovery, realMsCarry } = state;
  if (outingsEnd) {
    // The load refuses what only a run holds once there is none.
    run = null;
    paused = false;
    discovery = null;
    realMsCarry = 0;
  } else if (scope.programs && run) run = withoutProgram(run);
  // The counts of a run going on belong to its copy, which stays; the counts beside a program after
  // „Zakończ” go with the programs, or with the run that they counted.
  const runStays = !outingsEnd && state.run !== null;
  const countsEnd =
    !runStays && ((outingsEnd && state.run !== null) || scope.programs);

  // A completed run or journey the maps' reset closes comes back to the camp as at „Zakończ”.
  const back = [state.run, journey].reduce(
    (held, outing) =>
      scope.maps && outing?.completion
        ? returnedToCamp(held, outing.character.id, outing)
        : held,
    state,
  );
  // The campfire burns on; the report of the camp goes with the report on loops.
  const camp = {
    ...back.camp,
    leaveAtLeast: scope.chest ? {} : back.camp.leaveAtLeast,
    characters: scope.characters ? {} : back.camp.characters,
    report: outingsEnd ? [] : back.camp.report,
  };

  const solvedMaps = scope.maps ? [] : state.solvedMaps;
  // What the journeys teach stays known while they stay open (D-118).
  const understanding = scope.discoveries
    ? withJourneyLessons(newUnderstanding(), solvedMaps)
    : state.understanding;
  return {
    state: {
      ...rest,
      ...journeyStays,
      team,
      ...functions,
      programs,
      nextProgramId,
      mapPrograms: scope.characters || scope.programs ? {} : state.mapPrograms,
      campPrograms:
        scope.characters || scope.programs ? {} : state.campPrograms,
      lastEnteredProgram: scope.programs ? null : state.lastEnteredProgram,
      understanding,
      // A figure met again after the discoveries went leaves its tool again (D-541).
      toolsLeftBy: scope.discoveries ? [] : state.toolsLeftBy,
      knowledgeSeen: scope.discoveries
        ? understandingCounts(understanding)
        : state.knowledgeSeen,
      discovery,
      realMsCarry,
      solvedMaps,
      ruleCounts: countsEnd ? null : state.ruleCounts,
      countsProgram: countsEnd ? null : state.countsProgram,
      // The faults go with the counts, and with the character whose ended run they name.
      ruleFaults: countsEnd || scope.characters ? noFaults() : state.ruleFaults,
      run,
      paused,
      loops: outingsEnd ? {} : state.loops,
      stoppedLoops: outingsEnd ? {} : state.stoppedLoops,
      awayReport: outingsEnd ? [] : state.awayReport,
      camp,
    },
    lost,
    keptName,
    keptJourneyName,
  };
}
