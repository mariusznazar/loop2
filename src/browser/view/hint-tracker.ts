/**
 * The tracker of the hints of the tutorial (D-482, D-04), outside React: it says which hints stand
 * now and at which place, and hands a hint that comes to count as shown to the simulation. A hint
 * counts as shown at „✕”, or at the end of its moment once it has stood on the screen; the player
 * leaving the screen of its place ends no moment. Which hints stood without yet counting, which
 * moments once begun still last, in which window of a program rule, and which of them are over are
 * a memory of the page, in neither the game state nor the save, so a reload empties it. The screens
 * read the standing hints from it through `useSyncExternalStore` (`hint-reading.ts`, D-407) and
 * tell it what they drew and closed, and the store of the game state what its results and its sends
 * bring. It draws nothing, and nothing runs when the module is imported.
 */
import {
  HINTS,
  type HintDef,
  type HintId,
  type HintPlace,
  type HintSecondPlace,
} from "../sim/data/hints.js";
import { markHintShown } from "../sim/hints.js";
import type { GameState } from "../sim/types.js";
import { momentHolds, onceBegun } from "./hint-moments.js";
import type { StateStore } from "./state-store.js";

/** A window of a program rule: the panel that holds it, and whether that panel is a map run's. */
export type HintWindow = { readonly panel: object; readonly run: boolean };

/** A hint that stands now, with the place of the data it stands at. */
export type StandingHint = {
  readonly id: HintId;
  readonly place: HintPlace | HintSecondPlace;
  /** At the second place of a hint, the window whose pick began its moment there. */
  readonly window?: HintWindow;
};

/** A place a hint may stand at: the first place of a hint or its second. */
export type HintPlaceKind = HintPlace["kind"] | HintSecondPlace["kind"];

/** What a root of the page draws, as far as the list of the standing hints depends on it. */
export type HintFacts = {
  /** A card of an open map with a character is drawn. */
  readonly mapCard: boolean;
  /**
   * The places the root draws, whose hints alone the list holds, so that a change at another place
   * leaves it as it was and the root is not drawn anew; left out, every place.
   */
  readonly places?: readonly HintPlaceKind[];
};

export type HintTracker = {
  /**
   * Calls `listener` after each change of the memory that may change what stands, with a new game
   * state or without one; returns the way to stop.
   */
  readonly subscribe: (listener: () => void) => () => void;
  /**
   * The hints that stand now, each once, none of them counted as shown. The moment of the hint at a
   * card of an open map with a character holds while `facts` names such a card. It changes nothing,
   * so a screen reads it while it draws, and it gives the same list until what stands changes, as a
   * snapshot of `useSyncExternalStore` does.
   */
  standing(facts: HintFacts): readonly StandingHint[];
  /** The frame of the standing hint `id` has stood on the screen. */
  stood(id: HintId): void;
  /** „✕”: the hint counts as shown at once. */
  closed(id: HintId): void;
  /**
   * The player picked, in an open window of a program rule, one of the actions the second place of
   * the hint `id` names. Its moment there begins once the hints have been brought back and while the
   * hint does not count as shown, and lasts until `ended(id)`. It is the moment of `window`, the
   * window of the pick; while it lasts, a pick in another window changes nothing.
   */
  began(id: HintId, window?: HintWindow): void;
  /** The hints whose moment at the second place lasts in a window that `which` takes. */
  begunIn(which: (window: HintWindow) => boolean): HintId[];
  /** The window in which the second place of the hint `id` may have begun has closed. */
  ended(id: HintId): void;
  /** „Wejdź” has sent a character into a map run. */
  sent(): void;
  /**
   * A result of the simulation has stopped the map run, by „Restart” or „Zakończ”: every moment of
   * that run is over, also where the same result started the next one. The store calls it before
   * the screens draw that result, so that what they draw of the next run is not taken for what
   * stood in the stopped one; the following `observe()` counts what is over and tells the listeners.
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

/** Whether the two lists hold the same hints at the same places, in the same windows. Pure. */
function sameStanding(
  one: readonly StandingHint[],
  other: readonly StandingHint[],
): boolean {
  return (
    one.length === other.length &&
    one.every(
      ({ id, place, window }, index) =>
        other[index].id === id &&
        other[index].place === place &&
        other[index].window === window,
    )
  );
}

/** The listeners of one memory of the page, and the call that tells them all of a change. */
function listening() {
  const listeners = new Set<() => void>();
  return {
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    changed: (): void => {
      for (const listener of [...listeners]) listener();
    },
  };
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
   * The hints whose moment at the second place has begun and lasts, each with the window it began in
   * and whether it stands there: it does unless a moment at its first place began before it and
   * still lasts.
   */
  const inWindow = new Map<HintId, { stands: boolean; window?: HintWindow }>();
  /** The list last given for each of the facts asked with, kept while what it holds stays. */
  const given = new Map<string, readonly StandingHint[]>();
  const { subscribe, changed } = listening();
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
    const there = inWindow.get(id);
    if (there !== undefined) there.stands = true;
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
        inWindow.get(id)?.stands !== true &&
        !momentHolds(id, state)
      ) {
        firstPlaceOver(id);
      }
    }
  }

  /** Whether the moment at the first place lasts in `state`: it holds there or, once begun, goes on. */
  function lasts(id: HintId, state: GameState): boolean {
    return (
      momentHolds(id, state) ||
      (begun.has(id) && onceBegun(id)?.(state) === true)
    );
  }

  /** The hint as it stands now, or null while none of its moments lasts. Changes nothing. */
  function standingOf(id: HintId, facts: HintFacts): StandingHint | null {
    if (shown(id) || due.has(id)) return null;
    const { moment, place, secondPlace } = hintOf(id);
    const there = inWindow.get(id);
    if (there?.stands === true && secondPlace !== undefined)
      return { id, place: secondPlace, window: there.window };
    const stands =
      moment.kind === "mapCard" ? facts.mapCard : lasts(id, game.get());
    return stands ? { id, place } : null;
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
    subscribe,
    standing(facts) {
      const { places } = facts;
      const now = IDS.flatMap((id) => standingOf(id, facts) ?? []).filter(
        ({ place }) => places?.includes(place.kind) ?? true,
      );
      const asked = `${facts.mapCard} ${places?.join(" ") ?? "every"}`;
      const before = given.get(asked);
      if (before !== undefined && sameStanding(before, now)) return before;
      given.set(asked, now);
      return now;
    },
    stood(id) {
      if (!shown(id) && !due.has(id)) stood.add(id);
    },
    closed(id) {
      if (shown(id)) return;
      stood.delete(id);
      due.add(id);
      count();
      changed();
    },
    began(id, window) {
      follow();
      const offered =
        hintOf(id).secondPlace !== undefined && game.get().hints.restored;
      if (offered && !shown(id) && !inWindow.has(id))
        inWindow.set(id, { stands: !momentHolds(id, game.get()), window });
      changed();
    },
    begunIn(which) {
      return [...inWindow].flatMap(([id, { window }]) =>
        window !== undefined && which(window) ? [id] : [],
      );
    },
    ended(id) {
      follow();
      const stoodThere = inWindow.get(id)?.stands === true;
      inWindow.delete(id);
      if (stoodThere) over(id);
      count();
      changed();
    },
    sent() {
      for (const id of IDS) if (hintOf(id).moment.kind === "mapCard") over(id);
      count();
      changed();
    },
    runStopped() {
      for (const id of IDS) {
        // The card of a map and a window of a program rule are no part of a map run.
        const inItsWindow = inWindow.get(id)?.stands === true;
        if (hintOf(id).moment.kind === "mapCard" || inItsWindow) continue;
        begun.delete(id);
        firstPlaceOver(id);
      }
    },
    observe() {
      follow();
      count();
      changed();
    },
  };
}
