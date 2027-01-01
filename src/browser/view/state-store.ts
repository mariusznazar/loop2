/**
 * The store of the game state, outside React (D-04, D-207, D-323): the one place that holds the
 * current game state, takes every result of the simulation, and, for an act of the player that
 * depends on the passing of time, makes the reading of the clock before the act runs. It holds the
 * clock and the saver of the game, so a moment of saving follows each change an act makes, and the
 * tracker of the hints of the tutorial, which it tells of each result, send and stop (D-482). It draws
 * nothing: the game view hears of each result and each reading through `onTaken` and `onReading`.
 * The work of the camp, which goes on with no act of the player, it saves by a rhythm of its own
 * (D-207). For a swap of games it saves the present game and holds it still (D-207). Beside the game
 * state it keeps the turn shown of the fight under way, which the clock and the scene go by (D-830), one
 * of the map run and one of the journey. The screen of the journey reads and acts through a store of its
 * own over this one (`journey-store.ts`), which says when that screen shows, for the hints alone: the
 * journey passes on every screen.
 * Nothing here runs when the module is imported.
 */
import type { AccountClient } from "../account-api.js";
import { withSaveTime, type GameResult } from "../sim/game.js";
import { startJourney } from "../sim/journey.js";
import { journeyShown, shownRun } from "../sim/outing.js";
import { mapRunEnded } from "../sim/run-end.js";
import { savedGame, type SavedGame } from "../sim/saved-game.js";
import type {
  CharacterId,
  GameState,
  ProgramId,
  ShownRun,
} from "../sim/types.js";
import type { MapId } from "../sim/data/maps.js";
import type { CopyAct } from "./chronicle-entries.js";
import { startClock } from "./clock.js";
import { followFight, type FightBox } from "./fight-followed.js";
import type { TurnShown } from "./fight-time.js";
import { createGameSaver, type LogoutSave } from "./game-saver.js";
import {
  createJourneyStore,
  type JourneyStore,
  type OutingStore,
} from "./journey-store.js";
import {
  createTutorialTracker,
  type TutorialTracker,
} from "./tutorial-tracker.js";

/** The current game state as a saved document, with the revision the saver last saw. */
export type KeptGame = {
  readonly document: SavedGame;
  /** The same game state, stamped as the document is, whose world of a journey the simulation reads. */
  readonly state: GameState;
  readonly revision: number;
  /**
   * Whether the saver's mark of the first save after a refused load is still pending (D-206), so a
   * game built from this kept state is marked until one of its saves is answered saved or
   * found on the server (D-209).
   */
  readonly afterRefusedLoad: boolean;
  /**
   * The save times of the saves whose outcome the game does not know, so that a game built from this
   * kept state still knows its own save on the server (D-209, D-211).
   */
  readonly unansweredSaves: readonly number[];
  /** Whether the outcome of a reset of the whole game is still unknown (D-661). */
  readonly unknownReset: boolean;
};

/** One result the store took, with what the game view needs to draw it and to remember it. */
export type Taken = {
  /** The result of the simulation call that replaced the state. */
  readonly result: GameResult;
  /** The game state the result replaced. */
  readonly before: GameState;
  /** What an act on the copy was, for the chronicle (D-342); undefined for any other result. */
  readonly copyAct: CopyAct | undefined;
  /** Whether this result ended a manual map run that had not ended before. */
  readonly endedRun: boolean;
  /** Whether this result ended a journey, by its return or a death, that had not ended before. */
  readonly endedJourney: boolean;
};

export type StateStoreOptions = {
  /** The state the game starts from. */
  readonly state: GameState;
  /** The revision of the saved game state `state` came from; 0 when the server held none. */
  readonly revision: number;
  /** The game was built from the server's save after a conflict (D-209). */
  readonly afterConflict?: boolean;
  /**
   * The game was built after a refused load, so its saves carry the mark until one is answered saved
   * or found on the server (D-206, D-209).
   */
  readonly afterRefusedLoad?: boolean;
  /** The save times of the saves of unknown outcome that came with a kept state (D-211). */
  readonly unansweredSaves?: readonly number[];
  /** A reset of unknown outcome came with a kept state (D-661). */
  readonly unknownReset?: boolean;
  /** The account client the saver saves through. */
  readonly client: Pick<AccountClient, "saveGame" | "loadSavedGame">;
  /** Another browser saved first: the page drops this game and loads the server's save. */
  onConflict(): void;
  /** The server holds a newer version: the saver has stopped for good. */
  onOutdated(): void;
  /** No session: the page keeps the current state for the same account and removes the game. */
  onSignedOut(): void;
  /** Called after each result that replaced the state, once the state is replaced. */
  onTaken(taken: Taken): void;
  /** Called after each reading of the clock, whether or not it changed the state. */
  onReading(): void;
  /** Called when the notice of a long catch-up comes, with true, and when it goes, with false (D-240). */
  onCatchingUp?(noticeStands: boolean): void;
};

/** Takes the result of an act of the player into the game; an act on the copy says what it was. */
export type Take = (result: GameResult, copyAct?: CopyAct) => void;

export type StateStore = {
  /** The one current game state. */
  get(): GameState;
  /** The real moment of the clock's latest reading, which the resurrection's plaques and lines are drawn at. */
  moment(): number;
  /** Whether `halt()` was called: the store takes no result any more (D-323). */
  halted(): boolean;
  /**
   * The tracker of the hints of the tutorial (D-482): the layer of the tutorial reads from it the one
   * hint that stands, and the screens tell it what they see; a hint it counts as shown goes through
   * `act`, so a save follows it (D-207).
   */
  readonly hints: TutorialTracker;
  /**
   * An act of the player that depends on time: the clock makes one reading first, which may itself
   * take a result, and then `body` runs with the `take` of the act. Each result `take` replaces the
   * state with is a moment of saving (D-207).
   */
  act(body: (take: Take) => void): void;
  /** An act of the player with no reading before it: a new character, a bought branch rank and one taken back (D-409). */
  actWithoutCatchUp(body: (take: Take) => void): void;
  /**
   * Sends a character into a manual map run as the player's „Wejdź” does; the clock's reading comes
   * first (D-207). The first map run of a game, and the first after the hints are brought back, begins
   * paused at its first game minute (D-519).
   */
  send(ids: {
    mapId: MapId;
    characterId: CharacterId;
    programId?: ProgramId;
  }): void;
  /**
   * Sets a character off on a journey, which passes from then on; the clock's reading comes first.
   */
  startJourney(ids: { characterId: CharacterId; programId?: ProgramId }): void;
  /** The store of the screen of the journey. */
  readonly journey: JourneyStore;
  /** The outing whose screen shows: the journey while its screen does, otherwise the map run. */
  outing(): OutingStore;
  /** Puts a character into an earning loop; the clock's reading comes first (D-207). */
  startLoop(ids: {
    mapId: MapId;
    characterId: CharacterId;
    programId?: ProgramId;
  }): void;
  /**
   * The catch-up after a load, the last step of building (D-247). While a long one goes on in parts the
   * store takes no result, and a save or a kept state holds the state from before it with the save time
   * that state came with, so no missed minute is lost (D-240).
   */
  catchUp(): void;
  /** The current game state, real time passed first, as a document to keep in the page (D-211). */
  keep(): KeptGame;
  /** A moment of saving the page calls itself. */
  saveNow(): void;
  /** The save before logout and its outcome (D-97). */
  saveBeforeLogout(): Promise<LogoutSave>;
  /**
   * Saves the present game for a swap of games and holds it still from the moment the save leaves:
   * the clock makes no reading, the store takes no result and the saver sends nothing (D-207). The
   * game goes on by itself on every outcome but `saved`, and after `saved` only at `goOn`.
   */
  saveAndStandStill(): Promise<LogoutSave>;
  /** Lets a game held still go on; the first reading passes the time that went by. */
  goOn(): void;
  /** Whether the outcome of a reset of the whole game is unknown, as the saver holds it (D-661). */
  unknownReset(): boolean;
  rememberUnknownReset(): void;
  /** The sentence of the header line of saving (D-208), or null while the line says nothing. */
  saveSentence(): string | null;
  /** Calls `listener` after each change of that sentence; returns the call that stops it. */
  subscribeSaveSentence(listener: () => void): () => void;
  /** From now on every result is refused and the clock stops (D-323). Calling it again does nothing. */
  halt(): void;
  /** Stops the clock and the saver. */
  dispose(): void;
};

/** The real time between two saves of the work at the camp (D-207). */
const CAMP_SAVE_MS = 5 * 60_000;

/** The turn shown at each state a store has held in a fight. */
const turnsShown = new WeakMap<GameState, TurnShown>();

/**
 * The turn of the fight that the store holding `state` shows, so that the scene goes by the same value
 * as the clock; undefined without a fight and for a state no store holds.
 */
export const shownTurnOf = (state: GameState): TurnShown | undefined =>
  turnsShown.get(state);

/**
 * Brings `fight` to `state`, returned with `events`, and has `shownTurnOf` give its turn for that state;
 * `state` is null where the outing of the fight does not stand.
 */
function follow(
  fight: FightBox,
  state: GameState | null,
  events: GameResult["events"],
): void {
  fight.kept = state && followFight(fight.kept, state, events);
  if (state && fight.kept) turnsShown.set(state, fight.kept.turn);
}

/** Whether an outing that went on at `before` has ended at `after`. */
const endedBetween = (
  before: ShownRun | null | undefined,
  after: ShownRun | null | undefined,
): boolean => !!before && !mapRunEnded(before) && !!after && mapRunEnded(after);

/** Whether the outing in the place of the map run of `state` passes: present, not ended, not paused. */
function passes(state: GameState | null): boolean {
  if (state === null) return false;
  const run = shownRun(state);
  return run !== null && !mapRunEnded(run) && !state.paused;
}

/**
 * What the work at the camp changes: the camp, and what it takes from and gives to the team. Compared
 * by what it holds, since each passed minute gives new objects, also where it changed nothing.
 */
const campWork = ({ camp, team }: GameState): string =>
  JSON.stringify([camp, team.chest, team.chestPieces, team.characters]);

/**
 * When the work at the camp is due a save (D-207): the camp's work differs from the one last sent,
 * and 5 real minutes have passed since the last save this rhythm counted, or since the start.
 */
function createCampRhythm(start: GameState, startMs: number) {
  let sent = start;
  let countedFrom = startMs;
  return {
    /** Every save request holds `state`, whatever its moment of saving was. */
    sending(state: GameState): void {
      sent = state;
    },
    /** Whether `state`, read at `nowMs`, is due; a due one is counted, so its caller saves it. */
    due(state: GameState, nowMs: number): boolean {
      // A date turned back would otherwise hold the rhythm until it passed the old save.
      countedFrom = Math.min(countedFrom, nowMs);
      if (nowMs - countedFrom < CAMP_SAVE_MS) return false;
      if (campWork(state) === campWork(sent)) return false;
      countedFrom = nowMs;
      return true;
    },
  };
}

/**
 * Builds the store: the clock first, then the saver, as the game has always started them, so the
 * clock's timer is registered before the saver's. The store replaces the state only with the state a
 * simulation function returned.
 */
export function createStateStore(options: StateStoreOptions): StateStore {
  let state: GameState = options.state;
  let halted = false;
  /** The saver is reading the state for a request it is about to send. */
  let readForSave = false;
  const fight: FightBox = { kept: null };
  const journeyFight: FightBox = { kept: null };
  const followFights = (events: GameResult["events"]): void => {
    follow(fight, state, events);
    follow(journeyFight, journeyShown(state), events);
  };
  followFights([]);

  /** Whether the store takes no result now. */
  const refuses = (): boolean =>
    halted || saver.standing() || clock.catchingUp();

  /**
   * Puts a result into the game: the one place every result passes, the clock's readings, a send, a
   * catch-up and every act of the player alike. A result after `halt()` and one that holds the very
   * state the store holds are ignored (D-323), and so is every result while the game stands still
   * (D-207) or a long catch-up goes on, whose own result comes once it is over (D-240). Returns null
   * where the state was not replaced, and otherwise whether the result is a moment of saving by itself.
   */
  function place(
    result: GameResult,
    copyAct?: CopyAct,
  ): { readonly saves: boolean } | null {
    if (refuses() || result.state === state) return null;
    const before = state;
    const endedRun = endedBetween(before.run, result.state.run);
    const endedJourney = endedBetween(before.journey, result.state.journey);
    const loopMoved = result.events.some(
      ({ kind }) => kind === "loopRunEnded" || kind === "loopSetOff",
    );
    state = result.state;
    followFights(result.events);
    // Before the screens draw, so that a „Restart” ends the hints' moments of the run it stopped.
    for (const { kind } of result.events)
      if (kind === "mapRunEnded" || kind === "journeyEnded")
        hints.runStopped(kind === "journeyEnded" ? "journey" : "mapRun");
    options.onTaken({ result, before, copyAct, endedRun, endedJourney });
    // A game minute that ends the map run or the journey, and a result in which an earning loop's map
    // run ended or a waiting one set off, however many, is one moment of saving (D-207).
    return { saves: endedRun || endedJourney || loopMoved };
  }

  /** Takes a result with the moment of saving it makes; returns whether the state was replaced. */
  function take(result: GameResult, copyAct?: CopyAct): boolean {
    const placed = place(result, copyAct);
    if (placed?.saves) saver.moment();
    return placed !== null;
  }

  /**
   * Takes what one reading of the clock passed, the journey's result made from the state the first one
   * left, with one moment of saving for both (D-207) and for the work of the camp that is due one.
   */
  function takeReading(
    first: GameResult,
    then?: (state: GameState) => GameResult,
  ): void {
    const placed = [place(first)];
    if (then) placed.push(place(then(state)));
    // A reading the saver makes for a request is saved by that request, and one that changed nothing
    // still saves what earlier minutes of the camp changed.
    const campDue = campRhythm.due(state, clock.moment()) && !readForSave;
    if (campDue || placed.some((one) => one?.saves)) saver.moment();
    if (placed.some((one) => one !== null)) hints.observe();
  }

  const wholeGame: OutingStore = {
    get: () => state,
    act: (body) => act(body),
    halted: () => halted,
  };
  const journey = createJourneyStore({
    ...wholeGame,
    moment: () => clock.moment(),
    get hints() {
      return hints;
    },
  });
  const outing = (): OutingStore => (journey.shows() ? journey : wholeGame);

  const clock = startClock(
    {
      fight,
      journeyFight,
      get: () => state,
      apply: takeReading,
    },
    () => options.onReading(),
    () => saver.standing(),
    (noticeStands) => options.onCatchingUp?.(noticeStands),
  );
  const campRhythm = createCampRhythm(options.state, clock.moment());
  const saver = createGameSaver({
    client: options.client,
    read() {
      readForSave = true;
      try {
        clock.flush();
      } finally {
        readForSave = false;
      }
      campRhythm.sending(state);
      return state;
    },
    moment: () => clock.saveTime(),
    // The rhythm of 30 seconds is that of a map run and a journey, while either passes; earning loops are
    // saved at acts, at the end of a map run, when a waiting one sets off and at a hidden page.
    runPasses: () => passes(state) || passes(journeyShown(state)),
    state,
    revision: options.revision,
    afterConflict: options.afterConflict ?? false,
    afterRefusedLoad: options.afterRefusedLoad ?? false,
    unansweredSaves: options.unansweredSaves ?? [],
    unknownReset: options.unknownReset ?? false,
    onConflict: () => options.onConflict(),
    onOutdated: () => options.onOutdated(),
    onSignedOut: () => options.onSignedOut(),
  });

  /** The `take` of an act of the player: a changed state is a moment of saving (D-207). */
  const takeAsAct: Take = (result, copyAct) => {
    if (!take(result, copyAct)) return;
    saver.moment();
    // After the moment of the result itself: a hint this result brings to count as shown follows
    // with a moment of its own.
    hints.observe();
  };

  const act: StateStore["act"] = (body) => {
    clock.flush();
    body(takeAsAct);
  };
  // The tracker follows the outing whose screen shows: on the screen of a journey it reads the journey
  // in the place of the map run, which `mapRun` of `outing.ts` tells apart.
  const hints = createTutorialTracker({
    get: () => outing().get(),
    act: (body) => outing().act(body),
    whole: wholeGame,
    journeyShows: () => journey.shows(),
    // A hint due to count stays due while the store takes nothing, and counts once it goes on.
    halted: refuses,
  });

  return {
    ...wholeGame,
    moment: () => clock.moment(),
    hints,
    journey,
    outing,
    actWithoutCatchUp(body) {
      body(takeAsAct);
    },
    send(ids) {
      const before = state;
      clock.send(ids);
      if (state !== before) saver.moment();
      // A „Wejdź” that sent the character, paused where it is the first map run; the clock's reading
      // before it starts no map run.
      if (before.run === null && state.run !== null) hints.sent();
    },
    startJourney(ids) {
      if (refuses()) return;
      act((take) => take(startJourney(state, ids, clock.moment())));
    },
    startLoop(ids) {
      const before = state;
      clock.startLoop(ids);
      if (state !== before) saver.moment();
    },
    catchUp: () => clock.catchUp(),
    keep(): KeptGame {
      clock.flush();
      const stamped = withSaveTime(state, clock.saveTime());
      return {
        document: savedGame(stamped),
        state: stamped,
        revision: saver.revision(),
        afterRefusedLoad: saver.marked(),
        unansweredSaves: saver.unansweredSaves(),
        unknownReset: saver.unknownReset(),
      };
    },
    saveNow: () => saver.moment(),
    saveBeforeLogout: () => saver.saveBeforeLogout(),
    saveAndStandStill: () => saver.saveAndStandStill(),
    goOn: () => saver.goOn(),
    unknownReset: () => saver.unknownReset(),
    rememberUnknownReset: () => saver.rememberUnknownReset(),
    saveSentence: () => saver.sentence(),
    subscribeSaveSentence: (listener) => saver.subscribe(listener),
    halt() {
      halted = true;
      clock.dispose();
    },
    dispose() {
      clock.dispose();
      saver.dispose();
    },
  };
}
