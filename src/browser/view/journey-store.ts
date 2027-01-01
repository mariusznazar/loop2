/**
 * The store of the screen of a journey (D-1160, D-283): the one game state read with the journey in the
 * place of the map run, and the acts of that screen carried back onto the journey, so that what is
 * written for the screen of a map run serves a journey too and the map run of another character never
 * notices. It holds no state of the game, only whether the screen of the journey shows, which the
 * clock, the saver and the tracker of the hints go by. Nothing here runs when the module is imported.
 */
import { noFaults } from "../sim/fault-marks.js";
import type { GameResult } from "../sim/game.js";
import {
  endJourney,
  restartJourney,
  setJourneyPace,
  setJourneyPaused,
} from "../sim/journey.js";
import {
  besideJourney,
  inJourney,
  journeyShown,
  type OutingFields,
} from "../sim/outing.js";
import { mapRunEnded } from "../sim/run-end.js";
import type { GameState, JourneyPace } from "../sim/types.js";
import type { StateStore } from "./state-store.js";

/** What reads and changes an outing through the store: the map run, or the journey in its place. */
export type OutingStore = Pick<StateStore, "get" | "act" | "halted">;

/**
 * `get` gives the game state with the journey in the place of the map run, and with no run where no
 * journey stands; `act` takes results made from that state.
 */
export type JourneyStore = OutingStore &
  Pick<StateStore, "hints"> & {
    /** Whether the screen of the journey shows, the only time at which the journey passes. */
    shows(): boolean;
    /** The player comes onto the screen of the journey. */
    entered(): void;
    /** The player leaves it: a journey that goes on is paused as „Pauza” does, a moment of saving. */
    left(): void;
    /** Sets the pace of journeys, which is none of the maps'. */
    setPace(pace: JourneyPace): void;
    /** „Restart”: the same character sets off into a new world; nothing without a journey. */
    restart(): void;
    /** „Zakończ”; nothing without a journey. */
    end(): void;
  };

/** The state without a journey as its screen reads it, kept by state so that the same one comes back. */
const emptyViews = new WeakMap<GameState, GameState>();

function withoutRun(state: GameState): GameState {
  const known = emptyViews.get(state);
  if (known) return known;
  const none: OutingFields = {
    ruleCounts: null,
    ruleFaults: noFaults(),
    paused: false,
    discovery: null,
    realMsCarry: 0,
  };
  const view: GameState = {
    ...state,
    ...none,
    run: null,
    countsProgram: null,
    pace: state.journeyPace,
  };
  emptyViews.set(state, view);
  return view;
}

/** `result`, made from what the store of the journey gives for `state`, as a result of the whole game. */
function ofWholeGame(state: GameState, result: GameResult): GameResult {
  if (state.journey) return inJourney(state, () => result);
  // After „Zakończ” a hint may still come to count as shown, which needs no journey.
  return result.state === withoutRun(state)
    ? { state, events: result.events }
    : { state: besideJourney(state, result.state), events: result.events };
}

/** Makes the store of the screen of the journey over the store of the game. */
export function createJourneyStore(
  game: Pick<StateStore, "get" | "act" | "halted" | "moment" | "hints">,
): JourneyStore {
  let shows = false;
  return {
    get: () => journeyShown(game.get()) ?? withoutRun(game.get()),
    act(body) {
      game.act((take) =>
        body((result, copyAct) =>
          take(ofWholeGame(game.get(), result), copyAct),
        ),
      );
    },
    halted: () => game.halted(),
    get hints() {
      return game.hints;
    },
    shows: () => shows,
    entered() {
      if (shows) return;
      shows = true;
      game.hints.observe();
    },
    left() {
      if (!shows) return;
      // While the screen still counts as shown, so that the time up to this moment passes.
      game.act((take) => {
        const { journey } = game.get();
        if (journey && !mapRunEnded(journey) && !journey.paused)
          take(setJourneyPaused(game.get(), true));
      });
      shows = false;
      game.hints.observe();
    },
    setPace(pace) {
      game.act((take) => take(setJourneyPace(game.get(), pace)));
    },
    restart() {
      game.act((take) => {
        if (game.get().journey) take(restartJourney(game.get(), game.moment()));
      });
    },
    end() {
      game.act((take) => {
        if (game.get().journey) take(endJourney(game.get()));
      });
    },
  };
}
