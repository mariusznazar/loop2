import {
  passRealTime,
  settleCompletion,
  settleDeath,
  type GameResult,
} from "../sim/game.js";
import { catchUp, passLoops, startLoop } from "../sim/loop.js";
import { sendPlayer } from "../sim/tutorial.js";
import type { CharacterId, GameState, ProgramId } from "../sim/types.js";
import type { MapId } from "../sim/data/maps.js";

/** Access to the one game state the app holds; `apply` replaces it with a simulation result. */
export type GameStore = {
  get(): GameState;
  apply(result: GameResult): void;
};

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
   * not passed, and the loop clock goes on from where the catch-up leaves it.
   */
  catchUp(): void;
};

const TICK_MS = 200;

/**
 * Starts the clock: every 200 ms it makes a reading, of `performance.now()` for the real
 * milliseconds elapsed since its previous reading, which go to `passRealTime`, and of `Date.now()`
 * for the moment `settleDeath` settles a death at, `settleCompletion` settles the return of a use of
 * the team's resurrection by a first completion of a map at, and for the camp and the earning loops.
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
 * reading after it passes the whole time that went by.
 */
export function startClock(
  store: GameStore,
  onReading: () => void = () => undefined,
  stands: () => boolean = () => false,
): Clock {
  let previous = performance.now();
  let moment = Date.now();
  let loopClock = moment;
  let running = true;
  const reads = (): boolean => running && !stands();
  const flush = (): void => {
    if (!reads()) return;
    const now = performance.now();
    const elapsed = now - previous;
    previous = now;
    moment = Date.now();
    const passed = passRealTime(store.get(), elapsed);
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
      const caught = catchUp(store.get(), moment);
      loopClock = caught.clockMs;
      store.apply({ state: caught.state, events: caught.events });
      onReading();
    },
    dispose() {
      running = false;
      clearInterval(interval);
    },
  };
}
