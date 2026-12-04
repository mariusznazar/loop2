/**
 * The tracker of the hints of the tutorial (D-482, D-04), outside React: it says which hints stand
 * now and at which place, and hands a hint that comes to count as shown to the simulation. A hint
 * counts as shown at „✕”, or at the end of its moment once it has stood on the screen; the player
 * leaving the screen of its place ends no moment. Which hints stood without yet counting, which
 * moments once begun still last and which of them are over are a memory of the page, in neither
 * the game state nor the save, so a reload empties it. The screens tell it what they drew and
 * closed, and the store of the game state what its results and its sends bring. It draws nothing,
 * and nothing runs when the module is imported.
 */
import {
  HINTS,
  type HintDef,
  type HintId,
  type HintPlace,
  type HintSecondPlace,
} from "../sim/data/hints.js";
import { markHintShown } from "../sim/hints.js";
import { momentHolds, onceBegun } from "./hint-moments.js";
import type { StateStore } from "./state-store.js";

/** A hint that stands now, with the place of the data it stands at. */
export type StandingHint = {
  readonly id: HintId;
  readonly place: HintPlace | HintSecondPlace;
};

/** What a screen draws that the game state does not hold. */
export type HintFacts = {
  /** A card of an open map with a character is drawn. */
  readonly mapCard: boolean;
};

export type HintTracker = {
  /**
   * The hints that stand now, each once, none of them counted as shown. A card of an open map with
   * a character that `facts` names begins the moment of the hint that stands there. It changes no
   * game state, so a screen may ask while it draws.
   */
  standing(facts: HintFacts): StandingHint[];
  /** The frame of the standing hint `id` has stood on the screen. */
  stood(id: HintId): void;
  /** „✕”: the hint counts as shown at once. */
  closed(id: HintId): void;
  /**
   * The player picked, in an open window of a program rule, one of the actions the second place of
   * the hint `id` names. Its moment there begins once the hints have been brought back and while the
   * hint does not count as shown, and lasts until `ended(id)`.
   */
  began(id: HintId): void;
  /** The window in which the second place of the hint `id` may have begun has closed. */
  ended(id: HintId): void;
  /** „Wejdź” has sent a character into a map run. */
  sent(): void;
  /**
   * A result of the simulation has stopped the map run, by „Restart” or „Zakończ”: every moment of
   * that run is over, also where the same result started the next one. The store calls it before
   * the screens draw that result, so that what they draw of the next run is not taken for what
   * stood in the stopped one; the following `observe()` counts what is over.
   */
  runStopped(): void;
  /** A result of the simulation has been taken: counts the hints whose moments are over. */
  observe(): void;
};

/** Every hint of the data, in the data's order. */
const IDS = Object.keys(HINTS) as HintId[];

function hintOf(id: HintId): HintDef {
  return HINTS[id];
}

/** Makes the tracker of the hints of the game that `game` holds; the memory starts empty. */
export function createHintTracker(
  game: Pick<StateStore, "get" | "act" | "halted">,
): HintTracker {
  /** The hints that have stood on the screen in a moment that still lasts. */
  const stood = new Set<HintId>();
  /** The hints that stood and whose moment is over, or that were closed: to count as shown. */
  const due = new Set<HintId>();
  /** The hints whose moment, one that outlasts the state it starts at, has begun and lasts. */
  const begun = new Set<HintId>();
  /**
   * The hints whose moment at the second place has begun and lasts, each with whether it stands
   * there: it does unless a moment at its first place began before it and still lasts.
   */
  const inWindow = new Map<HintId, boolean>();
  /** A count is under way: what a result taken inside its act brings due, it counts too. */
  let counting = false;

  function shown(id: HintId): boolean {
    return game.get().hints.shown.includes(id);
  }

  /** The moment the hint stood in is over. */
  function over(id: HintId): void {
    if (stood.delete(id)) due.add(id);
  }

  /** The moment at the first place of the hint is over, so a moment in a window takes its place. */
  function firstPlaceOver(id: HintId): void {
    over(id);
    if (inWindow.has(id)) inWindow.set(id, true);
  }

  /** Brings the memory to the game state: ends the moments it ends and begins those it starts. */
  function follow(): void {
    const state = game.get();
    for (const id of IDS) {
      const goesOn = onceBegun(id);
      if (goesOn !== null) {
        if (begun.has(id) && !goesOn(state)) {
          begun.delete(id);
          over(id);
        }
        if (momentHolds(id, state)) begun.add(id);
      } else if (
        hintOf(id).moment.kind !== "mapCard" &&
        inWindow.get(id) !== true &&
        !momentHolds(id, state)
      ) {
        firstPlaceOver(id);
      }
    }
  }

  /** The place the hint's moment lasts at now, or null while none of its moments lasts. */
  function placeOf(
    id: HintId,
    facts: HintFacts,
  ): HintPlace | HintSecondPlace | null {
    const hint = hintOf(id);
    if (inWindow.get(id) === true) return hint.secondPlace ?? null;
    if (hint.moment.kind === "mapCard")
      return facts.mapCard ? hint.place : null;
    const lasts =
      onceBegun(id) === null ? momentHolds(id, game.get()) : begun.has(id);
    return lasts ? hint.place : null;
  }

  /**
   * Counts the hints due as shown, through an act of the store, so that it is a moment of saving
   * (D-207); the act reads the clock first, so the state marked is the one read inside it. A
   * result that reading brings may call back here: it leaves what it brought due to this count.
   * Nothing after `halt()` (D-323).
   */
  function count(): void {
    if (counting) return;
    counting = true;
    try {
      while (due.size > 0 && !game.halted()) {
        game.act((take) => {
          let state = game.get();
          for (const id of due) state = markHintShown(state, id);
          due.clear();
          take({ state, events: [] });
        });
      }
    } finally {
      counting = false;
    }
  }

  // A moment the state the game is built from starts has begun, with no result to bring it.
  follow();

  return {
    standing(facts) {
      follow();
      return IDS.flatMap((id) => {
        if (shown(id) || due.has(id)) return [];
        const place = placeOf(id, facts);
        return place === null ? [] : [{ id, place }];
      });
    },
    stood(id) {
      if (!shown(id) && !due.has(id)) stood.add(id);
    },
    closed(id) {
      if (shown(id)) return;
      stood.delete(id);
      due.add(id);
      count();
    },
    began(id) {
      follow();
      const offered =
        hintOf(id).secondPlace !== undefined && game.get().hints.restored;
      if (offered && !shown(id) && !inWindow.has(id))
        inWindow.set(id, !momentHolds(id, game.get()));
    },
    ended(id) {
      follow();
      const stoodThere = inWindow.get(id) === true;
      inWindow.delete(id);
      if (stoodThere) over(id);
      count();
    },
    sent() {
      for (const id of IDS) if (hintOf(id).moment.kind === "mapCard") over(id);
      count();
    },
    runStopped() {
      for (const id of IDS) {
        // The card of a map and a window of a program rule are no part of a map run.
        if (hintOf(id).moment.kind === "mapCard" || inWindow.get(id) === true)
          continue;
        begun.delete(id);
        firstPlaceOver(id);
      }
    },
    observe() {
      follow();
      count();
    },
  };
}
