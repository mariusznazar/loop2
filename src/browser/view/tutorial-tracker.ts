/**
 * The tracker of the hints of the tutorial (D-482, D-04), outside React: it keeps in a memory of the
 * page which single hint stands now and hands a hint that comes to count as shown to the simulation,
 * through an act of the store, so a save follows it (D-207). The hints that have stood without yet
 * counting, the step a path stands at and the moments that last are in neither the game state nor the
 * save, so a reload empties them. The moments come from the game state (`tutorial-moments.ts`), from
 * the store, which tells it of its results, its sends and the stops of a map run, and from what the
 * screens and the layer of the tutorial report: a visit, an entry, an editing, a pick, the elements on
 * the screen. One hint stands at a time, and the hints that wait stand in the order their moments
 * began (D-526). It draws nothing, and nothing runs when the module is imported.
 */
import type { ActionId } from "../sim/data/actions.js";
import {
  HINTS,
  type HintAct,
  type HintDef,
  type HintElement,
  type HintId,
  type HintMoment,
  type HintPath,
  type HintScreen,
} from "../sim/data/hints.js";
import { markHintShown, restoreHints, standingSteps } from "../sim/hints.js";
import type { GameState } from "../sim/types.js";
import type { StateStore } from "./state-store.js";
import {
  mapRunGoesOn,
  rulesInCopy,
  stateMomentLasts,
} from "./tutorial-moments.js";

/** The hint that stands now. */
export type StandingHint = {
  readonly id: HintId;
  /** For a path of steps, the place in the path's data of the step that stands. */
  readonly step?: number;
  /** For a step of a later moment and the animation of the pick, the element it stands at. */
  readonly element?: HintElement;
};

/** What the screens and the layer of the tutorial see, as far as the moments of the hints need it. */
export type TutorialFacts = {
  /**
   * The screen of a first visit whose visit goes on and at which its steps can stand (D-520): on
   * Mapy from the catalogue on, the page of a map its first step opens included (D-521); null on any
   * other screen and at a visit at which they cannot stand.
   */
  readonly visit: HintScreen | null;
  /** An entry to the screen Postać on which the tab „Umiejętności” stands goes on (D-523). */
  readonly skillsEntry: boolean;
  /** An editing of a program rule or of a rule group in which a bracket stands is open (D-524). */
  readonly bracketEditing: boolean;
  /**
   * The action the player picked in an open editing of a program rule, from the pick while that
   * editing stays open with it; null otherwise. An editing opened on a rule that holds the action
   * already reports no pick.
   */
  readonly pickedAction: ActionId | null;
  /** The menu „Konto” stands open: no hint begins to stand under it (D-528). */
  readonly accountMenu: boolean;
  /** The screen of a map run that has ended stands: no hint stands on it. */
  readonly endedRunShown: boolean;
};

/** A report of a screen or of the layer: the facts it changes, and the elements it shows or hides. */
export type TutorialReport = Partial<TutorialFacts> & {
  readonly elements?: Partial<Record<HintElement, boolean>>;
};

export type TutorialTracker = {
  /** Calls `listener` after each change of the hint that stands; returns the way to stop. */
  readonly subscribe: (listener: () => void) => () => void;
  /**
   * The hint that stands now, or null. It changes nothing and gives the same value until what stands
   * changes, as a snapshot of `useSyncExternalStore` does.
   */
  standing(): StandingHint | null;
  /** A screen or the layer reports what it sees. */
  report(report: TutorialReport): void;
  /** The layer drew the standing hint `id` on the screen: from now on it has stood. */
  stood(id: HintId): void;
  /**
   * The player pressed the button of the standing hint `id` that does `act`; the layer carries out
   * the act on the game itself, such as the rule written or the map run resumed.
   */
  press(id: HintId, act: HintAct): void;
  /**
   * Brings every hint back (D-280), as an act of the player, which is a moment of saving: an entry to
   * a screen and the first map run that go on are no next occurrence of their moments (D-528).
   */
  restore(): void;
  /** „Wejdź” has sent a character into a manual map run. */
  sent(): void;
  /**
   * A result of the simulation stopped the map run by „Restart” or „Zakończ”: every moment of that
   * run is over, also where the same result started the next one. The store calls it before the
   * screens draw that result.
   */
  runStopped(): void;
  /** A result of the simulation has been taken. */
  observe(): void;
};

/** A moment of a hint at one of its places: its first place, or the second of the step on the campfire. */
type Occasion = {
  readonly key: string;
  readonly id: HintId;
  readonly def: HintDef;
  readonly second: boolean;
};

/** Every occasion of the data, in the data's order, each hint's first place before its second. */
const OCCASIONS: readonly Occasion[] = (Object.keys(HINTS) as HintId[]).flatMap(
  (id) => {
    const def: HintDef = HINTS[id];
    const first = { key: id, id, def, second: false };
    return secondPlaceOf(def) === undefined
      ? [first]
      : [first, { key: `${id} second`, id, def, second: true }];
  },
);

/** The moments of a map run, which a stop of the run ends. */
const RUN_MOMENTS: ReadonlySet<HintMoment["kind"]> = new Set([
  "firstMapRun",
  "discoveryBand",
  "discoveryNames",
  "chilled",
  "copyChanged",
  "ruleCannotStart",
  "copyTwoRules",
]);

/** The moments that are an entry, which does not last, so that going on at a restore it is no occurrence. */
const ENTRY_MOMENTS: ReadonlySet<HintMoment["kind"]> = new Set([
  "visit",
  "skillsTab",
  "firstMapRun",
]);

const NO_FACTS: TutorialFacts = {
  visit: null,
  skillsEntry: false,
  bracketEditing: false,
  pickedAction: null,
  accountMenu: false,
  endedRunShown: false,
};

function secondPlaceOf(def: HintDef) {
  return def.kind === "step" || def.kind === "animation"
    ? def.secondPlace
    : undefined;
}

/** The element an occasion stands at: none for a path and a window, which need none on the screen. */
function elementOf(occasion: Occasion): HintElement | undefined {
  const { def } = occasion;
  if (def.kind !== "step" && def.kind !== "animation") return undefined;
  const second = secondPlaceOf(def);
  return occasion.second && second !== undefined ? second.element : def.element;
}

/** One text for each moment, so that two hints of one moment can be told. */
function momentKey(moment: HintMoment): string {
  if (moment.kind === "visit") return `visit ${moment.screen}`;
  if (moment.kind === "discoveryNames") return `names ${moment.item}`;
  return moment.kind;
}

/** The places in the path's data of the steps that stand for the copy of `state`, in order. */
function stepPlaces(path: HintPath, state: GameState): number[] {
  return standingSteps(path, rulesInCopy(state) > 0).map((step) =>
    path.steps.indexOf(step),
  );
}

function sameStanding(
  one: StandingHint | null,
  other: StandingHint | null,
): boolean {
  return (
    one === other ||
    (one !== null &&
      other !== null &&
      one.id === other.id &&
      one.step === other.step &&
      one.element === other.element)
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

/** The paths of steps whose moment is `moment`, which „Pomiń samouczek” of a window skips with it. */
function pathsOf(moment: HintMoment): HintId[] {
  return OCCASIONS.filter(
    ({ def }) =>
      def.kind === "steps" && momentKey(def.moment) === momentKey(moment),
  ).map(({ id }) => id);
}

/**
 * The hints due to count as shown, and the count of them through an act of the store, so that it is
 * a moment of saving (D-207); the act reads the clock first, so the state marked is the one read
 * inside it. A result that reading brings may call back into the count: it leaves what it brought due
 * to the count under way. Nothing after `halt()` (D-323).
 */
function counter(game: Pick<StateStore, "get" | "act" | "halted">) {
  const due = new Set<HintId>();
  let counting = false;
  return {
    due,
    count: (): void => {
      if (counting) return;
      counting = true;
      try {
        while (due.size > 0 && !game.halted()) {
          game.act((take) => {
            const before = game.get();
            const fresh = [...due].filter(
              (id) => !before.hints.shown.includes(id),
            );
            due.clear();
            if (fresh.length === 0) return;
            take({ state: fresh.reduce(markHintShown, before), events: [] });
          });
        }
      } finally {
        counting = false;
      }
    },
  };
}

/** Makes the tracker of the hints of the game that `game` holds; the memory starts empty. */
export function createTutorialTracker(
  game: Pick<StateStore, "get" | "act" | "halted">,
): TutorialTracker {
  let facts = NO_FACTS;
  const onScreen = new Set<HintElement>();
  /** The occasions whose moment lasts, each with the number of its begin, so that they stand in order. */
  const begun = new Map<string, number>();
  let begins = 0;
  /** The occasions that went on at a restore: they begin again only once they have stopped. */
  const spent = new Set<string>();
  /** The second places whose moment a pick began; they last while the editing holds such a pick. */
  const picked = new Set<string>();
  /** The occasions whose hint has stood on the screen and does not count as shown yet. */
  const stood = new Set<string>();
  const { due, count } = counter(game);
  /** The place of the step each path that has begun to stand stands at. */
  const progress = new Map<HintId, number>();
  /** A map run „Wejdź” started goes on, with no stop since. */
  let firstRun = false;
  let holder: Occasion | null = null;
  let snapshot: StandingHint | null = null;
  const { subscribe, changed } = listening();

  function lasts(occasion: Occasion, state: GameState): boolean {
    if (occasion.second)
      return (
        picked.has(occasion.key) &&
        facts.pickedAction !== null &&
        secondPlaceOf(occasion.def)?.actions.includes(facts.pickedAction) ===
          true
      );
    const { moment } = occasion.def;
    const held = stateMomentLasts(moment, state);
    if (held !== null) return held;
    switch (moment.kind) {
      case "visit":
        return facts.visit === moment.screen;
      case "skillsTab":
        return facts.skillsEntry;
      case "firstBracket":
        return facts.bracketEditing;
      default:
        return firstRun && mapRunGoesOn(state);
    }
  }

  /** The moment of `occasion` is over: a hint that stood there counts, and a path left halfway goes. */
  function ended(occasion: Occasion): void {
    begun.delete(occasion.key);
    if (stood.delete(occasion.key) && occasion.def.kind !== "steps")
      due.add(occasion.id);
    if (occasion.def.kind === "steps") progress.delete(occasion.id);
    if (holder?.key === occasion.key) holder = null;
  }

  /** Brings the memory to the game state and the facts: ends the moments over and begins the new ones. */
  function follow(): void {
    const state = game.get();
    if (!mapRunGoesOn(state)) firstRun = false;
    for (const occasion of OCCASIONS) {
      if (!lasts(occasion, state)) {
        spent.delete(occasion.key);
        if (begun.has(occasion.key)) ended(occasion);
      } else if (!begun.has(occasion.key) && !spent.has(occasion.key)) {
        begins += 1;
        begun.set(occasion.key, begins);
      }
    }
  }

  function canStand(occasion: Occasion, state: GameState): boolean {
    if (
      !begun.has(occasion.key) ||
      due.has(occasion.id) ||
      state.hints.shown.includes(occasion.id) ||
      facts.endedRunShown
    )
      return false;
    const element = elementOf(occasion);
    return element === undefined || onScreen.has(element);
  }

  /** The hint as it stands at `occasion`; a path begins at its first step that stands. */
  function standingAt(occasion: Occasion, state: GameState): StandingHint {
    const { id, def } = occasion;
    if (def.kind === "steps") {
      const step = progress.get(id) ?? stepPlaces(def, state)[0];
      progress.set(id, step);
      return { id, step };
    }
    const element = elementOf(occasion);
    return element === undefined ? { id } : { id, element };
  }

  /** Picks the one hint that stands and tells the listeners where it changed. */
  function update(): void {
    const state = game.get();
    if (holder !== null && !canStand(holder, state)) holder = null;
    if (holder === null && !facts.accountMenu) {
      const waiting = OCCASIONS.filter((each) => canStand(each, state));
      waiting.sort(
        (one, other) => (begun.get(one.key) ?? 0) - (begun.get(other.key) ?? 0),
      );
      holder = waiting[0] ?? null;
    }
    const next = holder === null ? null : standingAt(holder, state);
    if (sameStanding(next, snapshot)) return;
    snapshot = next;
    changed();
  }

  function settle(): void {
    follow();
    count();
    update();
  }

  /** A pick of an action begins the second place of each hint that names it, once the hints are back. */
  function picks(action: ActionId): void {
    const state = game.get();
    if (!state.hints.restored) return;
    for (const occasion of OCCASIONS) {
      const first = OCCASIONS.find(
        (each) => each.id === occasion.id && !each.second,
      );
      const offered = secondPlaceOf(occasion.def)?.actions.includes(action);
      if (occasion.second && offered && first && !lasts(first, state))
        picked.add(occasion.key);
    }
  }

  /** The path at `occasion` goes on from its step, and counts once the player goes past the last. */
  function goOn(occasion: Occasion, path: HintPath, act: HintAct): void {
    const from = progress.get(occasion.id) ?? -1;
    const next = stepPlaces(path, game.get()).find((place) => place > from);
    if (act !== "skip" && next !== undefined) {
      progress.set(occasion.id, next);
      return;
    }
    due.add(occasion.id);
    progress.delete(occasion.id);
    holder = null;
  }

  // A moment the state the game is built from holds has begun, with no result to bring it.
  follow();
  update();

  return {
    subscribe,
    standing: () => snapshot,
    report(report) {
      const { elements, ...changes } = report;
      const before = facts.pickedAction;
      facts = { ...facts, ...changes };
      for (const [element, shown] of Object.entries(elements ?? {}))
        if (shown) onScreen.add(element as HintElement);
        else onScreen.delete(element as HintElement);
      if (facts.pickedAction === null) picked.clear();
      else if (facts.pickedAction !== before) picks(facts.pickedAction);
      settle();
    },
    stood(id) {
      if (holder !== null && snapshot?.id === id) stood.add(holder.key);
    },
    press(id, act) {
      const occasion = holder;
      if (occasion === null || snapshot?.id !== id) return;
      const { def } = occasion;
      if (def.kind === "steps") goOn(occasion, def, act);
      else if (def.kind === "window") {
        due.add(id);
        if (act === "skip")
          for (const path of pathsOf(def.moment)) due.add(path);
        holder = null;
      } else if (act === "understood") {
        due.add(id);
        holder = null;
      }
      count();
      update();
    },
    restore() {
      game.act((take) => {
        for (const occasion of OCCASIONS)
          if (
            ENTRY_MOMENTS.has(occasion.def.moment.kind) &&
            begun.has(occasion.key)
          ) {
            // Its hint does not count for having stood before the hints came back.
            stood.delete(occasion.key);
            ended(occasion);
            spent.add(occasion.key);
          }
        take({ state: restoreHints(game.get()), events: [] });
      });
    },
    sent() {
      firstRun = true;
      settle();
    },
    runStopped() {
      firstRun = false;
      for (const occasion of OCCASIONS)
        if (
          !occasion.second &&
          RUN_MOMENTS.has(occasion.def.moment.kind) &&
          begun.has(occasion.key)
        )
          ended(occasion);
    },
    observe: settle,
  };
}
