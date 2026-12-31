/**
 * The time a fight takes on the screen (D-830): the length of a turn and of the run-in before the first
 * one, which turn is shown and how much of it has passed, the time the turns still to be shown need and
 * how much the clock slows for them. The plan of a fight and whatever else times a fight read this one
 * count. Pure: no page and no clock; nothing runs when the module is imported.
 */

/** How long a turn lasts, in milliseconds at the pace 1. */
const TURN_MS = 1000;

/** How long the creature that attacks runs in, in milliseconds at the pace 1. */
const RUN_IN_MS = 300;

export const turnMs = (pace: number): number => TURN_MS / pace;
export const runInMs = (pace: number): number => RUN_IN_MS / pace;

/**
 * `turn` counts from 0; `share` is the part of it that has passed, the same at every pace, so a change of
 * the pace takes back no turn. It is below 0 while the creature still runs in before the first turn, and 1
 * once the last turn has ended.
 */
export type TurnShown = { turn: number; share: number };

export const ATTACK_SHOWN: TurnShown = {
  turn: 0,
  share: -RUN_IN_MS / TURN_MS,
};

/** The turn shown where `position` turns have passed of `turns`. */
function shownAt(position: number, turns: number): TurnShown {
  const turn = Math.max(
    0,
    Math.min(Math.floor(position), Math.max(0, turns - 1)),
  );
  return { turn, share: Math.min(1, position - turn) };
}

/** The real time the turns still to be shown need, the rest of the run-in with them. */
export function needMs(
  { turn, share }: TurnShown,
  turns: number,
  pace: number,
): number {
  return Math.max(0, turns - turn - share) * turnMs(pace);
}

/** The rate of the clock: `leftMs` is the real time left of the fight at the usual rate. */
export function clockRate(leftMs: number, neededMs: number): number {
  return neededMs > 0 ? Math.min(1, Math.max(0, leftMs) / neededMs) : 1;
}

/** The turn a fight is entered at, after a load or a return to the screen, `part` of it having passed. */
export function turnEntered(part: number, turns: number): TurnShown {
  return shownAt(Math.min(1, Math.max(0, part)) * turns, turns);
}

/**
 * The turn shown at a reading, `elapsedMs` of real time after the one that gave `before`. `changed` is the
 * first turn a change of the program changed, or null: the scene goes back to it where its time has begun,
 * and otherwise goes on (D-830).
 */
export function turnAdvanced(
  before: TurnShown,
  {
    elapsedMs,
    pace,
    turns,
    changed,
  }: {
    elapsedMs: number;
    pace: number;
    turns: number;
    changed: number | null;
  },
): TurnShown {
  const position = before.turn + before.share + elapsedMs / turnMs(pace);
  return shownAt(Math.min(position, changed ?? position), turns);
}
