// The one way a journey is read and changed by what is written for the map run of the game state: the
// journey stands for a moment in the place of that map run, and whatever an act made of it goes back to
// `GameState.journey`, so that the map run of another character never notices.
import { rejudgedFaults } from "./fault-marks.js";
import type { GameResult } from "./game.js";
import { programById } from "./program-lookup.js";
import { reconcileWritten } from "./programs.js";
import type { GameJourney, GameMapRun, GameState, ShownRun } from "./types.js";

/**
 * What the map run of the game state and a journey each keep of their own, and so what changes places
 * where one stands for the other: every field both have. The type refuses a list that lacks one.
 */
const OUTING_FIELDS: Record<keyof GameJourney & keyof GameState, true> = {
  ruleCounts: true,
  ruleFaults: true,
  paused: true,
  discovery: true,
  realMsCarry: true,
};

export type OutingFields = Pick<GameState, keyof typeof OUTING_FIELDS>;

/** The outing's own fields of `from`, a game state or a journey, and nothing else of it. */
function outingFields<From extends OutingFields>(
  from: From,
): Pick<From, keyof OutingFields> {
  const names = Object.keys(OUTING_FIELDS) as (keyof OutingFields)[];
  return Object.fromEntries(names.map((name) => [name, from[name]])) as Pick<
    From,
    keyof OutingFields
  >;
}

/** The run a shown state holds: the map run, or in a state of `journeyShown` the journey. */
export function shownRun(state: GameState): ShownRun | null {
  return state.run;
}

/** The run a shown state holds where it is a map run, and null where a journey stands in its place. */
export function mapRun(state: GameState): GameMapRun | null {
  const run = shownRun(state);
  return run === null || "world" in run ? null : run;
}

/** The journey that stands in the place of the map run of `shown`, as it stands there; null where none does. */
export function journeyIn(shown: GameState): GameJourney | null {
  const run = shownRun(shown);
  if (run === null || !("world" in run)) return null;
  return { ...run, ...outingFields(shown), ruleCounts: shown.ruleCounts! };
}

/** The shown state of each state asked for, so that what is remembered by a state holds for it too. */
const shownStates = new WeakMap<GameState, GameState>();

/**
 * The game state with its journey in the place of the map run, and with the counts, the marks at the
 * rules, the pause, the discovery, the carried time and the pace of the journey; no program of counts,
 * which a journey does not have. Null without a journey, and the same object for the same state. The
 * map run of another character is not in it, so it answers what concerns the journey and its character
 * alone.
 */
export function journeyShown(state: GameState): GameState | null {
  const known = shownStates.get(state);
  if (known) return known;
  const { journey, ...rest } = state;
  if (!journey) return null;
  const shown: GameState = {
    ...rest,
    ...outingFields(journey),
    run: journey,
    countsProgram: null,
    pace: state.journeyPace,
  };
  shownStates.set(state, shown);
  return shown;
}

/**
 * The whole game after `passed`, a shown state of `before` that an act or the minutes of the journey
 * changed: all of it but the journey, which the caller puts there, with the map run and what stands
 * beside it as `before` held them. Counts that stand beside a saved program after „Zakończ” are brought
 * to its new content, as any change of a saved program does.
 */
export function besideJourney(before: GameState, passed: GameState): GameState {
  const { run, ruleCounts, countsProgram, pace } = before;
  const own: GameState = {
    ...passed,
    ...outingFields(before),
    run,
    countsProgram,
    pace,
  };
  const counted = programById(before.programs, countsProgram);
  const written = programById(passed.programs, countsProgram);
  const unchanged =
    counted === written && before.functions === passed.functions;
  if (!counted || !written || unchanged) return own;
  return rejudgedFaults({
    ...own,
    ruleCounts: reconcileWritten(
      ruleCounts,
      { program: counted.program, functions: before.functions },
      { program: written.program, functions: passed.functions },
    ),
  });
}

/**
 * Carries out on the journey an act written for the map run of the game state, such as an edit of the
 * copy, a save of it or a switch of the program. Takes only acts on the run and its copy: an act that
 * starts or ends a map run, or on the lists of programs and functions alone, belongs to the whole state,
 * since the map run of another character is not in the shown one. Where the act changes nothing, the very
 * state comes back. Throws without a journey and where the act left none.
 */
export function inJourney(
  state: GameState,
  act: (shown: GameState) => GameResult,
): GameResult {
  const shown = journeyShown(state);
  if (!shown) throw new Error("inJourney: there is no journey");
  const result = act(shown);
  if (result.state === shown) return { state, events: result.events };
  const journey = journeyIn(result.state);
  if (!journey) throw new Error("inJourney: the act left no journey");
  return {
    state: { ...besideJourney(state, result.state), journey },
    events: result.events,
  };
}
