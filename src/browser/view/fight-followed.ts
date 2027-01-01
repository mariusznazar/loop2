// The fight under way as the screen follows it (D-830): what it shows of the fight, which turn, the real
// time the fight has left and the time it holds the clock back. The clock, the memory of the scene and
// the store of the game state read it from here.
import { BALANCE } from "../sim/data/balance.js";
import { shownRun } from "../sim/outing.js";
import { mapRunEnded } from "../sim/run-end.js";
import { encounterTurns, type EncounterTurns } from "../sim/run-readouts.js";
import type { GameEvent } from "../sim/run.js";
import type { ActiveCombat, GameState, ShownRun } from "../sim/types.js";
import {
  ATTACK_SHOWN,
  clockRate,
  needMs,
  turnAdvanced,
  turnEntered,
  type TurnShown,
} from "./fight-time.js";
import { firstChanged, turnLooks, type TurnLook } from "./scene-turn-looks.js";

/**
 * The fight under way as the screen follows it (D-830): the turns it shows and which of them is shown,
 * kept beside the game state, no part of it and never saved.
 */
export type FightFollowed = {
  attackMinute: number;
  looks: readonly TurnLook[];
  turn: TurnShown;
};

/** Where the one value of the fight under way is kept; null without a fight. */
export type FightBox = { kept: FightFollowed | null };

/** The real time left of the fight under way at the usual rate of the clock. */
export function fightLeftMs(
  run: ShownRun,
  combat: ActiveCombat,
  { realMsCarry, pace }: GameState,
): number {
  return usualMs(combat.resolveMinute - run.minute, { realMsCarry, pace });
}

/** The real time the next `minutes` of the run take at the usual rate. */
export function usualMs(
  minutes: number,
  { realMsCarry, pace }: Pick<GameState, "realMsCarry" | "pace">,
): number {
  return (
    (minutes * 1000 - realMsCarry) / (BALANCE.gameMinutesPerRealSecond * pace)
  );
}

/** What each turn of the fight shows; none where the turns are not counted or no blow falls. */
export function fightLooks(run: ShownRun, turns: EncounterTurns): TurnLook[] {
  return turns.kind === "turns"
    ? turnLooks(turns.result, run.character.gear, turns.gearAfterTurns)
    : [];
}

/** The turn a fight is at when the screen first follows it: at its attack, or later in it, as after a load. */
function firstShown(
  state: GameState,
  run: ShownRun,
  combat: ActiveCombat,
  events: readonly GameEvent[],
  turns: number,
): TurnShown {
  // At a discovery in the minute of the attack the turns wait for „Wznów” with no run-in.
  if (state.discovery !== null && run.minute === combat.attackMinute)
    return { turn: 0, share: 0 };
  if (events.some((event) => event.kind === "attacked")) return ATTACK_SHOWN;
  const minutes = Math.min(
    combat.resolveMinute - combat.attackMinute,
    BALANCE.combatMinutes,
  );
  const wholeMs = usualMs(minutes, { realMsCarry: 0, pace: state.pace });
  return turnEntered(1 - fightLeftMs(run, combat, state) / wholeMs, turns);
}

/**
 * The fight followed once `state`, returned with `events`, is the game: the one kept, gone back to the
 * first turn a change of the program changed once time goes on (D-830), or a new one, or none. The very
 * one kept where nothing changes in it.
 */
export function followFight(
  kept: FightFollowed | null,
  state: GameState,
  events: readonly GameEvent[],
): FightFollowed | null {
  const run = shownRun(state);
  const combat = run?.activeCombat;
  if (!run || !combat || mapRunEnded(run)) return null;
  const same = kept?.attackMinute === combat.attackMinute ? kept : null;
  if (same !== null && state.paused) return same;
  const looks = fightLooks(run, encounterTurns(state));
  const { attackMinute } = combat;
  if (same === null) {
    const turn = firstShown(state, run, combat, events, looks.length);
    return { attackMinute, looks, turn };
  }
  const changed = firstChanged(same.looks, looks);
  if (changed === null) return same;
  const turn = turnAdvanced(same.turn, {
    elapsedMs: 0,
    pace: state.pace,
    turns: looks.length,
    changed,
  });
  return { attackMinute, looks, turn };
}

/**
 * The part of `elapsedMs` that the run does not pass because the turns still to be shown need more
 * time than the fight has left (D-830). The rate holds while they are shown, since what is needed and
 * what is left fall together; the time beyond them passes as usual.
 */
export function heldBackMs(
  { looks, turn }: FightFollowed,
  state: GameState,
  elapsedMs: number,
): number {
  const run = shownRun(state);
  if (!run?.activeCombat) return 0;
  const need = needMs(turn, looks.length, state.pace);
  const rate = clockRate(fightLeftMs(run, run.activeCombat, state), need);
  return Math.min(elapsedMs, need) * (1 - rate);
}
