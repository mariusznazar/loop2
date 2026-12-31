import { BALANCE } from "../sim/data/balance.js";
import {
  passRealTime,
  settleCompletion,
  settleDeath,
  type GameResult,
} from "../sim/game.js";
import {
  catchUpPart,
  loopSpan,
  passLoops,
  startLoop,
  type LoopPass,
} from "../sim/loop.js";
import { sendPlayer } from "../sim/tutorial.js";
import { mapRunEnded } from "../sim/run-end.js";
import { encounterTurns, type EncounterTurns } from "../sim/run-readouts.js";
import type { GameEvent } from "../sim/run.js";
import type {
  ActiveCombat,
  CharacterId,
  GameMapRun,
  GameState,
  ProgramId,
} from "../sim/types.js";
import type { MapId } from "../sim/data/maps.js";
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

/**
 * Access to the one game state the app holds; `apply` replaces it with a simulation result. `fight` is
 * the store's one value of the fight under way; the clock keeps its own for a holder without one.
 */
export type GameStore = {
  get(): GameState;
  apply(result: GameResult): void;
  readonly fight?: FightBox;
};

/** The real time left of the fight under way at the usual rate of the clock. */
export function fightLeftMs(
  run: GameMapRun,
  combat: ActiveCombat,
  { realMsCarry, pace }: GameState,
): number {
  return usualMs(combat.resolveMinute - run.minute, { realMsCarry, pace });
}

/** The real time the next `minutes` of the map run take at the usual rate. */
function usualMs(
  minutes: number,
  { realMsCarry, pace }: Pick<GameState, "realMsCarry" | "pace">,
): number {
  return (
    (minutes * 1000 - realMsCarry) / (BALANCE.gameMinutesPerRealSecond * pace)
  );
}

/** What each turn of the fight shows; none where the turns are not counted or no blow falls. */
export function fightLooks(run: GameMapRun, turns: EncounterTurns): TurnLook[] {
  return turns.kind === "turns"
    ? turnLooks(turns.result, run.character.gear, turns.gearAfterTurns)
    : [];
}

/** The turn a fight is at when the screen first follows it: at its attack, or later in it, as after a load. */
function firstShown(
  state: GameState,
  run: GameMapRun,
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
  const { run } = state;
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
 * The part of `elapsedMs` that the map run does not pass because the turns still to be shown need more
 * time than the fight has left (D-830). The rate holds while they are shown, since what is needed and
 * what is left fall together; the time beyond them passes as usual.
 */
function heldBackMs(
  { looks, turn }: FightFollowed,
  state: GameState,
  elapsedMs: number,
): number {
  const { run } = state;
  if (!run?.activeCombat) return 0;
  const need = needMs(turn, looks.length, state.pace);
  const rate = clockRate(fightLeftMs(run, run.activeCombat, state), need);
  return Math.min(elapsedMs, need) * (1 - rate);
}

/** Past the rounding of a time, so that a span up to a minute reaches it. */
const PAST_MS = 1e-6;

/**
 * The most game minutes one pass of the run takes. A pass that meets an attack is made again up to it,
 * so without a bound a long gap would be passed anew, whole, at each of its attacks.
 */
const PASS_MINUTES = 60;

/**
 * Passes `elapsedMs` of real time to the map run and moves the turn shown by it. An attack on the way
 * splits the time, so that what follows it passes at the rate of the fight it starts.
 */
function passRun(
  fight: FightBox,
  state: GameState,
  elapsedMs: number,
): GameResult {
  let current = state;
  let left = elapsedMs;
  const events: GameEvent[] = [];
  fight.kept = followFight(fight.kept, current, events);
  for (;;) {
    const kept = current.paused ? null : fight.kept;
    const span = Math.min(left, usualMs(PASS_MINUTES, current) + PAST_MS);
    const held = kept === null ? 0 : heldBackMs(kept, current, span);
    let passed = passRealTime(current, span - held);
    const attack = passed.events.find((event) => event.kind === "attacked");
    let used = span;
    if (attack && current.run) {
      const toAttack =
        usualMs(attack.minute - current.run.minute, current) + PAST_MS;
      if (toAttack + held < span) {
        used = toAttack + held;
        passed = passRealTime(current, toAttack);
      }
    }
    // A run that stands still takes the rest of the time at once: none of it passes.
    const { run, paused } = passed.state;
    if (!run || paused || mapRunEnded(run)) used = left;
    if (kept !== null) {
      const turn = turnAdvanced(kept.turn, {
        elapsedMs: used,
        pace: current.pace,
        turns: kept.looks.length,
        changed: null,
      });
      fight.kept = { ...kept, turn };
    }
    fight.kept = followFight(fight.kept, passed.state, passed.events);
    events.push(...passed.events);
    current = passed.state;
    left -= used;
    if (left <= 0) return { state: current, events };
  }
}

export type Clock = {
  /**
   * Makes a reading now: passes the real time elapsed since the clock's previous reading to the
   * simulation, then the whole minutes of the camp and the earning loops since the loop clock
   * (D-242), and settles a death and a first completion of the manual run at the real date read, and
   * hands the store one result of all of it.
   */
  flush(): void;
  /**
   * The real date, in milliseconds, of the clock's latest reading: the one it read at its start
   * until the first flush, then the one of the latest flush. The view draws the passing of real
   * time from it; the game state never holds it.
   */
  moment(): number;
  /**
   * The real date, in milliseconds, to stamp on a save of the state the store holds. It is that of the
   * latest reading, except while a catch-up is still owed to the state the game was built on: until its
   * last part is done, and for good where the clock was disposed before, it is the save time that state
   * came with, so that the next load catches up every missed minute.
   */
  saveTime(): number;
  /** Whether a catch-up goes on in parts, or was broken off by `dispose`: the store takes no result then. */
  catchingUp(): boolean;
  /**
   * Sends a character as the player's „Wejdź” does, passing the real date of the reading it makes
   * first to the simulation as the send's real time; the program number, where given, goes to the
   * simulation's send with it. The first map run of a game, and the first after the hints are brought
   * back, begins paused at its first game minute, every other begins running (D-519).
   */
  send(ids: {
    mapId: MapId;
    characterId: CharacterId;
    programId?: ProgramId;
  }): void;
  /**
   * Stops the clock for good: its interval is cleared, and `flush` and `send` no longer reach
   * the simulation. A game leaving the page disposes its clock, so no hidden game runs on.
   */
  dispose(): void;
  /**
   * Puts a character into an earning loop, passing the real date of the reading it makes first to
   * the simulation as the earning loop's real time; the program number, where given, goes with it.
   */
  startLoop(ids: {
    mapId: MapId;
    characterId: CharacterId;
    programId?: ProgramId;
  }): void;
  /**
   * The catch-up after a load (D-247): makes a reading of the date and passes the whole minutes
   * of the camp and the earning loops from the game state's save time to it. The manual map run is
   * not passed, and the loop clock goes on from where the catch-up leaves it. A catch-up that has not
   * ended in half a second goes on in parts, each from a timer (D-240); until the last is done the
   * store keeps its state, no reading is made and no character is sent.
   */
  catchUp(): void;
};

const TICK_MS = 200;

/** How long a catch-up goes on in one piece, and the least time its notice stands (D-240). */
const HALF_SECOND_MS = 500;
/** The real time one part of a catch-up aims at, short enough for the page to stay alive between parts. */
const PART_MS = 30;
/** The game minutes of the first part, before the speed of the computer is known. */
const FIRST_PART_MINUTES = 60;

type CatchUpOptions = {
  readonly state: GameState;
  readonly fromMs: number;
  /** The one reading the missed minutes are measured to, however long the parts take. */
  readonly nowMs: number;
  /** Whether the game stands still (D-207): the parts wait, since the store would refuse the result. */
  readonly stands: () => boolean;
  readonly onNotice: (stands: boolean) => void;
  readonly onDone: (passed: LoopPass) => void;
};

/**
 * Passes a catch-up part after part: for half a second in one piece, then each part from a timer, so
 * that the page draws between them, with the notice standing from then on for half a second at least
 * (D-240). The size of a part follows the time the one before it took, so that a slow computer gets
 * parts as short as a fast one. Returns the call that stops the parts and takes the notice away.
 */
function passCatchUp(options: CatchUpOptions): () => void {
  const { nowMs } = options;
  const startedAt = performance.now();
  const events: GameEvent[] = [];
  let state = options.state;
  let clockMs = options.fromMs;
  let minutes = FIRST_PART_MINUTES;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let noticeStands = false;
  const showNotice = (stands: boolean): void => {
    if (noticeStands === stands) return;
    noticeStands = stands;
    options.onNotice(stands);
  };
  /** Passes one part; true where it was the last. */
  const passPart = (): boolean => {
    const before = performance.now();
    const part = catchUpPart(state, clockMs, nowMs, minutes);
    state = part.state;
    clockMs = part.clockMs;
    events.push(...part.events);
    const fitting = Math.floor(
      (minutes * PART_MS) / (performance.now() - before),
    );
    minutes = Math.max(1, Math.min(minutes * 2, fitting));
    return loopSpan(clockMs, nowMs).minutes === 0;
  };
  const done = (): void => options.onDone({ state, events, clockMs });

  let last = passPart();
  while (!last && performance.now() - startedAt < HALF_SECOND_MS)
    last = passPart();
  if (last) {
    done();
    return () => undefined;
  }

  showNotice(true);
  const shownAt = performance.now();
  const goOn = (): void => {
    if (options.stands()) {
      timer = setTimeout(goOn, TICK_MS);
      return;
    }
    if (!passPart()) {
      timer = setTimeout(goOn, 0);
      return;
    }
    const left = HALF_SECOND_MS - (performance.now() - shownAt);
    if (left > 0) timer = setTimeout(() => showNotice(false), left);
    done();
    if (left <= 0) showNotice(false);
  };
  timer = setTimeout(goOn, 0);
  return () => {
    clearTimeout(timer);
    showNotice(false);
  };
}

/**
 * Starts the clock: every 200 ms it makes a reading, of `performance.now()` for the real
 * milliseconds elapsed since its previous reading, which go to `passRealTime`, and of `Date.now()`
 * for the moment `settleDeath` settles a death at, `settleCompletion` settles the return of a use of
 * the team's resurrection by a first completion of a map at, and for the camp and the earning loops.
 * While the turns of a fight need more time than it has left, the map run passes slower (D-830), and
 * the camp and the earning loops go by the real clock as before.
 * The clock holds the loop clock, a date up to which the whole minutes of both have been passed
 * (D-242); a reading passes the manual run, then the camp and the earning loops, which take the
 * team's uses of the resurrection at the minutes' own moments, none after the reading, and then
 * settles the manual run at the reading, and takes the loop clock's new
 * value before it hands the store the result, as a moment of saving inside `apply` reads the clock again and would
 * otherwise pass the same minutes twice. The store gets one result of each reading, the events of
 * the passing of time with the state settled, so it never holds a death unsettled, and
 * an unchanged game gives it the very state it holds. Time elapsed while the tab is hidden counts
 * too, since it is measured, not counted in ticks; a date that jumps changes no pace. After each
 * reading's result has gone to the store, `onReading` is called, so the view can draw what the
 * passing of real time changes without a game state changing; a disposed clock calls nothing.
 * While `stands` says the game stands still (D-207) the clock makes no reading, and the first
 * reading after it passes the whole time that went by. `onCatchingUp` is told when the notice of a
 * long catch-up comes and when it goes.
 */
export function startClock(
  store: GameStore,
  onReading: () => void = () => undefined,
  stands: () => boolean = () => false,
  onCatchingUp: (noticeStands: boolean) => void = () => undefined,
): Clock {
  let previous = performance.now();
  let moment = Date.now();
  let loopClock = moment;
  let running = true;
  let catchingUp = false;
  let stopCatchUp: () => void = () => undefined;
  // The save time of a loaded state until its catch-up is done; null where none is owed.
  let owedFrom = store.get().saveTimeMs;
  const fight = store.fight ?? { kept: null };
  const reads = (): boolean => running && !catchingUp && !stands();
  const flush = (): void => {
    if (!reads()) return;
    const now = performance.now();
    const elapsed = now - previous;
    previous = now;
    moment = Date.now();
    const passed = passRun(fight, store.get(), elapsed);
    const loops = passLoops(passed.state, loopClock, moment);
    loopClock = loops.clockMs;
    // The earning loops' ends lie at the minutes' own moments, none after the reading, so they take the
    // team's uses of the resurrection before the manual run's death and completion, settled at the reading.
    const settled = settleCompletion(
      settleDeath(loops.state, moment).state,
      moment,
    ).state;
    store.apply({
      state: settled,
      events: [...passed.events, ...loops.events],
    });
    onReading();
  };
  const interval = setInterval(flush, TICK_MS);
  return {
    flush,
    moment: () => moment,
    saveTime: () => owedFrom ?? moment,
    catchingUp: () => catchingUp,
    send(ids) {
      if (!reads()) return;
      flush();
      store.apply(sendPlayer(store.get(), ids, moment));
    },
    startLoop(ids) {
      if (!reads()) return;
      flush();
      store.apply(startLoop(store.get(), ids, moment));
    },
    catchUp() {
      if (!reads()) return;
      moment = Date.now();
      const state = store.get();
      catchingUp = true;
      stopCatchUp = passCatchUp({
        state,
        // A game never saved has no time away.
        fromMs: state.saveTimeMs ?? moment,
        nowMs: moment,
        stands,
        onNotice: onCatchingUp,
        onDone(caught) {
          catchingUp = false;
          owedFrom = null;
          loopClock = caught.clockMs;
          store.apply({ state: caught.state, events: caught.events });
          onReading();
        },
      });
    },
    dispose() {
      running = false;
      clearInterval(interval);
      stopCatchUp();
    },
  };
}
