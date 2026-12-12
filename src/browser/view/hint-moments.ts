/**
 * The part of the moment of a hint of the tutorial that the game state holds (D-482, D-04): the
 * moment each hint names in its data, read without the word „pierwszy”. Every moment the state holds
 * is one of a manual map run that has not ended, so none holds on the screen of an ended one. For a
 * moment that outlasts the state it starts at, these functions say where it starts and what it
 * still asks of the state to go on; keeping it as begun, and counting a hint as shown, is the
 * tracker's (`hint-tracker.ts`). Pure; nothing runs when the module is imported.
 */
import { BALANCE } from "../sim/data/balance.js";
import {
  HINTS,
  type HintDef,
  type HintId,
  type HintMoment,
} from "../sim/data/hints.js";
import { mapRunEnded, nowAndNext } from "../sim/game.js";
import { copyHasUnsavedChanges, programById } from "../sim/programs.js";
import type { GameMapRun, GameState } from "../sim/types.js";

/** The manual map run of `state` while it has not ended; null otherwise. */
function runGoingOn(state: GameState): GameMapRun | null {
  return state.run !== null && !mapRunEnded(state.run) ? state.run : null;
}

/** The program rules the copy of the map run holds, in all its rule groups. */
function rulesInCopy(run: GameMapRun): number {
  return run.copy.program.groups.reduce(
    (count, group) => count + group.rules.length,
    0,
  );
}

/** Whether `state`, whose map run `run` has not ended, is in the moment or at its start. */
function holdsInRun(
  moment: HintMoment,
  state: GameState,
  run: GameMapRun,
): boolean {
  switch (moment.kind) {
    // The page of a map is a matter of the screen, not of the game state.
    case "mapCard":
      return false;
    case "mapRun":
      return true;
    // The wait is the one „Teraz” writes, read from the pick of the simulation.
    case "copyWithoutRule":
      return rulesInCopy(run) === 0 && nowAndNext(state)?.now.kind === "wait";
    case "discoveryBand":
      return state.discovery !== null;
    case "twoRules":
      return rulesInCopy(run) >= 2;
    case "chilled":
      return run.body.temperature < BALANCE.body.chilledBelow;
    // A copy whose program is gone counts as unsaved, but has no „Zapisz w programie” (D-168).
    case "copyChanged":
      return (
        copyHasUnsavedChanges(state) &&
        programById(state.programs, run.copy.programId) !== undefined
      );
    case "discoveryNames":
      return state.discovery?.items.includes(moment.item) === true;
  }
}

/**
 * Whether the moment of the hint `id` holds in `state`; for a moment that outlasts the state it
 * starts at, whether `state` is one it starts at. False for the moment at the page of a map.
 */
export function momentHolds(id: HintId, state: GameState): boolean {
  const run = runGoingOn(state);
  const { moment }: HintDef = HINTS[id];
  return run !== null && holdsInRun(moment, state, run);
}

/**
 * For the hint `id` whose moment, once begun in a map run, outlasts the state it started at: what
 * the moment still asks of the state to go on. The moment at a copy with no program rule goes on in
 * a map run not ended while the copy gets none, the one at two program rules until that map run
 * ends. Null for every other hint, whose moment lasts only as long as the state holds it.
 */
export function onceBegun(id: HintId): ((state: GameState) => boolean) | null {
  const { moment }: HintDef = HINTS[id];
  switch (moment.kind) {
    case "copyWithoutRule":
      return (state) => {
        const run = runGoingOn(state);
        return run !== null && rulesInCopy(run) === 0;
      };
    case "twoRules":
      return (state) => runGoingOn(state) !== null;
    default:
      return null;
  }
}
