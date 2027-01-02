/**
 * The tracker of the hints of the tutorial (D-482, D-04), outside React: it keeps in a memory of the
 * page which single hint stands now and hands a hint that comes to count as shown to the simulation,
 * through an act of the store, so a save follows it (D-207). The hints that have stood without yet
 * counting, the step a path stands at and the moments that last are in neither the game state nor the
 * save, so a reload empties them. The moments come from the game state (`tutorial-moments.ts`), from
 * the store, which tells it of its results, its sends and the stops of a map run, from the registry of
 * the screens, which tells it of each screen shown and whether that is an entry, so the visits come
 * from it (D-520), and from what the screens and the layer of the tutorial report: an entry with the
 * tab „Umiejętności”, an editing, a pick, the elements on the screen. One hint stands at a time, and
 * the hints that wait stand in the order their moments began (D-526). On the screen of a journey the
 * store gives the state with the journey in the place of the map run, so the hints of later moments
 * read the journey there, and the window and the steps of the first map run never stand on it. What it
 * remembers of the moments of a run is kept apart for the map run and for the journey, so that going
 * from one screen to the other ends no moment of the run left. It draws
 * nothing, and nothing runs when the module is imported.
 */
import type { ActionId } from "../sim/data/actions.js";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import {
  HINTS,
  WINDOW_KIND,
  type HintAct,
  type HintDef,
  type HintElement,
  type HintId,
  type HintMoment,
  type HintPath,
  type HintScreen,
} from "../sim/data/hints.js";
import { markHintShown, restoreHints, standingSteps } from "../sim/hints.js";
import { journeyShown, mapRun } from "../sim/outing.js";
import { mapRunEnded } from "../sim/run-end.js";
import type { GameState } from "../sim/types.js";
import type { Screen } from "./screen-address.js";
import { firstPick, takesPick } from "./send-lines.js";
import type { StateStore } from "./state-store.js";
import {
  mapRunGoesOn,
  rulesInCopy,
  stateMomentLasts,
} from "./tutorial-moments.js";
import {
  adviceKind,
  nextLayoutAdvice,
  sameAdvice,
  type LayoutHeld,
  type LayoutReport,
  type HeldAdvice,
} from "./tutorial-shared.js";

/** The hint that stands now. */
export type StandingHint = {
  readonly id: HintId;
  /** For a path of steps, the place in the path's data of the step that stands. */
  readonly step?: number;
  /** For a step of a later moment and the animation of the pick, the element it stands at. */
  readonly element?: HintElement;
  /** For the step of an advice of a program's layout or of a common condition, the advice it speaks of (D-810). */
  readonly advice?: HeldAdvice;
};

/** What the screens and the layer of the tutorial see, as far as the moments of the hints need it. */
export type TutorialFacts = {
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
  /** The menu „Konto” stands open: no window and no path of steps begins to stand under it (D-528). */
  readonly accountMenu: boolean;
};

/** A report of a screen or of the layer: the facts it changes, and the elements it shows or hides. */
export type TutorialReport = Partial<TutorialFacts> & {
  readonly elements?: Partial<Record<HintElement, boolean>>;
  /** The advices about the program the program panel shows now (D-810, D-1192). */
  readonly layout?: LayoutReport;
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
   * A result of the simulation stopped the map run or the journey, by „Restart”, „Zakończ” or its own
   * end: every moment of that run is over, also where the same result started the next one, and no
   * moment of the other, which goes on. The store calls it before the screens draw that result.
   */
  runStopped(outing: "mapRun" | "journey"): void;
  /** A result of the simulation has been taken. */
  observe(): void;
  /**
   * The registry shows `screen`, the screen its address names; `entering` where the change is an
   * entry to a screen, which begins a visit, and not a move between two addresses of one screen,
   * such as from the catalogue of Mapy to the page of a map. It is told before the screen is built,
   * so the steps of a visit begin before anything that screen reports at its entry (D-523).
   */
  moved(screen: Screen, entering: boolean): void;
  /**
   * „{n} z {m}” of the step that stands, for a path of steps: the steps that stand for the copy when
   * the path began to stand are its m, so the counter of the first map run reads 7 or 6 (D-482) and
   * keeps it once the step of the first rule has written the rule; null where no step of a path stands.
   */
  stepCounter(): StepCounter | null;
};

/** The place of the step that stands among the steps of its path, and how many those are, from 1. */
export type StepCounter = { readonly number: number; readonly of: number };

/**
 * A moment of a hint at one of its places: the first, at the moment the data name, the second of the step
 * on the campfire, or the entry to Siedziba at which the window of an archetype met on a map stands where it
 * has not stood at the meeting (D-1019).
 */
type Occasion = {
  readonly key: string;
  readonly id: HintId;
  readonly def: HintDef;
  readonly at: "first" | "second" | "entry";
};

/** Every occasion of the data, in the data's order, each hint's first place before its other one. */
const OCCASIONS: readonly Occasion[] = (Object.keys(HINTS) as HintId[]).flatMap(
  (id) => {
    const def: HintDef = HINTS[id];
    const occasion = (at: Occasion["at"]): Occasion => ({
      key: `${id} ${at}`,
      id,
      def,
      at,
    });
    return [
      occasion("first"),
      ...(secondPlaceOf(def) === undefined ? [] : [occasion("second")]),
      ...(def.moment.kind === "archetypeMet" ? [occasion("entry")] : []),
    ];
  },
);

/** The moments of a run, which a stop of the run ends. */
const RUN_MOMENTS: ReadonlySet<HintMoment["kind"]> = new Set([
  "firstMapRun",
  "discoveryBand",
  "discoveryNames",
  "archetypeMet",
  "chilled",
  "copyChanged",
  "ruleCannotStart",
  "copyTwoRules",
]);

/**
 * The moments that, going on at a restore, are no occurrence: an entry, which does not last, and the meeting
 * of an archetype, whose window returns at the next entry to Siedziba instead (D-528).
 */
const SPENT_AT_RESTORE: ReadonlySet<HintMoment["kind"]> = new Set([
  "visit",
  "skillsTab",
  "firstMapRun",
  "archetypeMet",
]);

/** Whether the moment of `occasion` is one of a run, of a journey as of a map run. */
function isOfOuting({ at, def }: Occasion): boolean {
  const { kind } = def.moment;
  return at === "first" && RUN_MOMENTS.has(kind) && kind !== "firstMapRun";
}

/** Whether the stop of a run ends `occasion`: a journey's stop ends none of the first map run. */
function endsAtStop(occasion: Occasion, journeyStop: boolean): boolean {
  const { at, def } = occasion;
  return (
    isOfOuting(occasion) ||
    (!journeyStop && at === "first" && def.moment.kind === "firstMapRun")
  );
}

const NO_FACTS: TutorialFacts = {
  skillsEntry: false,
  bracketEditing: false,
  pickedAction: null,
  accountMenu: false,
};

function secondPlaceOf(def: HintDef) {
  return def.kind === "step" || def.kind === "animation"
    ? def.secondPlace
    : undefined;
}

/** The element an occasion stands at: none for a path and a window, which need none on the screen. */
function elementOf(occasion: Occasion): HintElement | undefined {
  const { def } = occasion;
  if (def.kind === "steps" || def.kind === WINDOW_KIND) return undefined;
  const second = secondPlaceOf(def);
  return occasion.at === "second" && second !== undefined
    ? second.element
    : def.element;
}

/** One text for each moment, so that two hints of one moment can be told. */
function momentKey(moment: HintMoment): string {
  if (moment.kind === "visit") return `visit ${moment.screen}`;
  if (moment.kind === "discoveryNames") return `names ${moment.item}`;
  if (moment.kind === "archetypeMet") return `met ${moment.archetype}`;
  return moment.kind;
}

/** The places in the path's data of the steps that stand for the copy of `state`, in order. */
function stepPlaces(path: HintPath, state: GameState): number[] {
  return standingSteps(path, rulesInCopy(state) > 0).map((step) =>
    path.steps.indexOf(step),
  );
}

/**
 * The hint of a moment that is no path, as it stands: the element it stands at, and for an advice about a program
 * the advice the tracker holds (D-810, D-1192).
 */
function standingOf(occasion: Occasion, held: LayoutHeld | null): StandingHint {
  const element = elementOf(occasion);
  const { kind } = occasion.def;
  const advice =
    kind === "advice" || kind === "programAdvice" ? held?.advice : undefined;
  return {
    id: occasion.id,
    ...(element === undefined ? {} : { element }),
    ...(advice === undefined ? {} : { advice }),
  };
}

/**
 * „{n} z {m}” of the step that stands in the path it stands in, from the paths that have begun to stand; null
 * where no step of a path stands.
 */
function stepCounterOf(
  standing: StandingHint | null,
  progress: ReadonlyMap<HintId, Going>,
): StepCounter | null {
  const going =
    standing?.step === undefined ? undefined : progress.get(standing.id);
  return going === undefined
    ? null
    : { number: going.plan.indexOf(going.at) + 1, of: going.plan.length };
}

/** A path that has begun to stand: the place of its step that stands, and the places of its steps. */
type Going = { readonly at: number; readonly plan: readonly number[] };

/**
 * The step after the one `going` stands at that still stands for the copy of `state`: the step of
 * the first rule stands only while the copy holds no rule (D-482); undefined after the last.
 */
function nextPlace(
  going: Going,
  path: HintPath,
  state: GameState,
): number | undefined {
  const now = stepPlaces(path, state);
  return going.plan.find((place) => place > going.at && now.includes(place));
}

/**
 * Where the path of `path` stands after the act `act` on its step: the place of the step it goes on at, or
 * null where the path is over, by a skip or after its last step that stands for the copy (D-482). Pure.
 */
function pathAfter(
  going: Going | undefined,
  path: HintPath,
  act: HintAct,
  state: GameState,
): Going | null {
  const next = going && nextPlace(going, path, state);
  if (act === "skip" || going === undefined || next === undefined) return null;
  return { ...going, at: next };
}

/**
 * Where the player is, as the registry of the screens tells it: the screen, the screen the visit
 * began on, the archetypes the player knew then, and whether the hints were brought back during that visit.
 */
type Place = {
  readonly screen: Screen;
  readonly began: Screen;
  readonly known: readonly ArchetypeId[];
  readonly broughtBack: boolean;
};

/**
 * Whether the steps of the first visit of `screen` can stand at the visit of `place` (D-520). Never
 * at the visit in which the hints were brought back, since an entry does not last and they return at
 * the next. On Siedziba and on Mapy a character can be sent (`takesPick`), as the card with „Wybierz
 * mapę →” and the pick of the card „Wyślij na wyprawę” need; on Postać the character the screen shows
 * can, so a waiting character, at the camp too, lets none stand (D-447). On Mapy
 * only at a visit that began on the catalogue, and from the catalogue: they begin at the strip of a
 * region and go on at the page of a map that „Dalej” opens (D-521). `begun` says the path has begun.
 */
function visitLets(
  screen: HintScreen,
  place: Place | null,
  state: GameState,
  begun: boolean,
): boolean {
  if (place === null || place.broughtBack) return false;
  const { began } = place;
  switch (screen) {
    case "headquarters":
      return began.kind === "headquarters" && firstPick(state) !== null;
    case "character":
      return began.kind === "character" && takesPick(state, began.characterId);
    case "maps":
      return (
        began.kind === "maps" &&
        firstPick(state) !== null &&
        (begun || place.screen.kind === "maps")
      );
  }
}

/**
 * Whether the visit of `place` is an entry to Siedziba at which the window of the archetype stands: the player
 * knew the archetype when the visit began, so one met while Siedziba stands open waits for the next entry, as
 * the windows do after the hints were brought back in that visit (D-1019, D-528).
 */
function entryLets(archetype: ArchetypeId, place: Place | null): boolean {
  return (
    place !== null &&
    !place.broughtBack &&
    place.began.kind === "headquarters" &&
    place.known.includes(archetype)
  );
}

/**
 * Whether the state the game is built from holds a first map run whose window or steps a reload left
 * standing: a map run goes on, still marked as begun paused for the tutorial (D-519), and its steps do
 * not count as shown. The window and the steps keep out of reach all but the „Zamknij” of a sentence of a
 * loss (D-529), and the map run paused until their last step, which resumes it and so takes the mark off, so
 * the steps stand again from step 1, after the window where it does not count. A load brings every map run that
 * goes on back
 * paused (D-212), so a later map run the player paused at its first game minute differs from the first
 * by the mark alone.
 */
function leftByReload(state: GameState): boolean {
  return (
    mapRun(state)?.pausedForTutorial === true &&
    mapRunGoesOn(state) &&
    !state.hints.shown.includes("firstRunSteps")
  );
}

/**
 * Whether the hint of `occasion` can stand on the screen the player is on: the window and the steps of the
 * first map run stand on the screen of that map run alone, the window of an archetype at its meeting on the
 * screen of the map run or the journey of the meeting, and no hint stands on the screen of a map run or a
 * journey that has ended, an editing opened there included.
 */
function screenLets(
  { at, def }: Occasion,
  place: Place | null,
  state: GameState,
): boolean {
  if (place === null) return true;
  if (place.screen.kind === "run") return mapRunGoesOn(state);
  const { kind } = def.moment;
  if (place.screen.kind === "journey")
    return kind !== "firstMapRun" && mapRunGoesOn(state);
  return !(
    kind === "firstMapRun" ||
    (kind === "archetypeMet" && at === "first")
  );
}

/**
 * The occasions a tracker built on `state` takes as spent. Once the hints were brought back, a meeting that
 * already stands may be the one they were brought back at, which a reload does not tell from a fresh one, so its
 * window waits for the next entry to Siedziba (D-528), where a window not closed at its meeting stands too (D-1019).
 */
function spentAtLoad(state: GameState | null): string[] {
  if (!state?.hints.restored) return [];
  return OCCASIONS.filter(
    ({ at, def: { moment } }) =>
      at === "first" &&
      moment.kind === "archetypeMet" &&
      stateMomentLasts(moment, state) === true,
  ).map(({ key }) => key);
}

/** What the tracker remembers of each occasion, by its key. */
type OccasionMemory = {
  /** The occasions whose moment lasts, each with the number of its begin, so that they stand in order. */
  readonly begun: Map<string, number>;
  /** The occasions whose hint has stood on the screen and does not count as shown yet. */
  readonly stood: Set<string>;
  /** The occasions that went on at a restore: they begin again only once they have stopped. */
  readonly spent: Set<string>;
};

const memoryWith = (spent: readonly string[]): OccasionMemory => ({
  begun: new Map(),
  stood: new Set(),
  spent: new Set(spent),
});

/** Changes the moments of a run that `memory` holds for those of the other run, which `parked` holds. */
function swapOuting(memory: OccasionMemory, parked: OccasionMemory): void {
  for (const { key } of OCCASIONS.filter(isOfOuting)) {
    const begun = memory.begun.get(key);
    const other = parked.begun.get(key);
    for (const [held, value] of [
      [memory.begun, other],
      [parked.begun, begun],
    ] as const)
      if (value === undefined) held.delete(key);
      else held.set(key, value);
    for (const field of ["stood", "spent"] as const) {
      const here = memory[field].delete(key);
      if (parked[field].delete(key)) memory[field].add(key);
      if (here) parked[field].add(key);
    }
  }
}

/**
 * Takes as spent the moments of the run whose screen does not show that a restore leaves spent: nothing
 * else would tell them from a meeting after it, once that screen shows again (D-528).
 */
function spendParked(parked: OccasionMemory): void {
  for (const { key, def } of OCCASIONS)
    if (SPENT_AT_RESTORE.has(def.moment.kind) && parked.begun.delete(key)) {
      parked.stood.delete(key);
      parked.spent.add(key);
    }
}

/**
 * Whether the state read is of another run than that of the screen of `place`, as it is between the word
 * of the registry and that of the screen of a journey, which come one after the other.
 */
function readsOther(place: Place | null, journeyShows: boolean): boolean {
  return place !== null && (place.screen.kind === "journey") !== journeyShows;
}

/** Ends the moment of `occasion` in `held`: a hint that stood there is due to count as shown. */
function endIn(
  held: OccasionMemory,
  { key, id, def }: Occasion,
  due: Set<HintId>,
): void {
  held.begun.delete(key);
  if (held.stood.delete(key) && def.kind !== "steps") due.add(id);
}

/** What the tracker reads of the game and acts on. */
export type TrackedGame = Pick<StateStore, "get" | "act" | "halted"> & {
  /** The whole game, whichever outing shows: bringing the hints back is an act on all of it. */
  readonly whole: Pick<StateStore, "get" | "act">;
  /** Whether `get` gives the journey in the place of the map run. */
  journeyShows(): boolean;
};

/** What the tracker remembers that the moments not of the game state are read from. */
type Memory = {
  readonly facts: TutorialFacts;
  /** The second places whose moment a pick began. */
  readonly picked: ReadonlySet<string>;
  readonly place: Place | null;
  /** The occasions whose moment has begun. */
  readonly begun: ReadonlyMap<string, number>;
  readonly firstRun: boolean;
  readonly layout: LayoutHeld | null;
};

/** Whether the moment of `occasion` lasts in `state` with what the tracker remembers. */
function momentLasts(
  occasion: Occasion,
  state: GameState,
  memory: Memory,
): boolean {
  const { facts, place } = memory;
  if (occasion.at === "second")
    return (
      memory.picked.has(occasion.key) &&
      facts.pickedAction !== null &&
      secondPlaceOf(occasion.def)?.actions.includes(facts.pickedAction) === true
    );
  const { moment } = occasion.def;
  if (occasion.at === "entry")
    return moment.kind === "archetypeMet" && entryLets(moment.archetype, place);
  const held = stateMomentLasts(moment, state);
  if (held !== null) return held;
  switch (moment.kind) {
    case "visit":
      return visitLets(
        moment.screen,
        place,
        state,
        memory.begun.has(occasion.key),
      );
    case "skillsTab":
      return facts.skillsEntry;
    case "sharedCondition":
    case "sameRules":
    case "longGroup":
      return (
        memory.layout !== null &&
        adviceKind(memory.layout.advice) === moment.kind
      );
    case "firstBracket":
      return facts.bracketEditing;
    case "firstMapRun":
      // Not read from the state: a journey shown says nothing of the map run left standing behind it.
      return memory.firstRun;
    // The kinds the game state holds have returned above.
    case "discoveryBand":
    case "discoveryNames":
    case "archetypeMet":
    case "chilled":
    case "copyChanged":
    case "ruleCannotStart":
    case "copyTwoRules":
      return false;
  }
}

/**
 * Whether the hint of `occasion` takes the page out of reach while it stands: a window or a path of steps (D-482).
 * What stays in reach is the „Zamknij” of a sentence of a loss (D-529), which the reach leaves out.
 */
function isModal({ def }: Occasion): boolean {
  return def.kind === WINDOW_KIND || def.kind === "steps";
}

/** The path of steps of the first visit of `screen` among those that wait; undefined where it does not wait. */
function stepsOf(
  screen: HintScreen,
  waiting: readonly Occasion[],
): Occasion | undefined {
  return waiting.find(
    ({ def: { kind, moment } }) =>
      kind === "steps" && moment.kind === "visit" && moment.screen === screen,
  );
}

/**
 * The hint that stands of those that wait, in the order their moments began (D-526), save two windows that
 * yield to the steps of a first visit waiting with them, whichever was reported first: that of the first
 * skills to the steps of Postać (D-523), and that of an archetype met on a map to the steps of Siedziba. The
 * windows of several archetypes stand in the order of the data (D-1019).
 */
function firstOf(waiting: readonly Occasion[]): Occasion | null {
  const head = waiting[0];
  if (head === undefined) return null;
  switch (head.def.moment.kind) {
    case "skillsTab":
      return stepsOf("character", waiting) ?? head;
    case "archetypeMet":
      return (
        stepsOf("headquarters", waiting) ??
        OCCASIONS.find(
          (each) =>
            each.def.moment.kind === "archetypeMet" && waiting.includes(each),
        ) ??
        head
      );
    default:
      return head;
  }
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
      one.element === other.element &&
      sameAdvice(one.advice, other.advice))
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

/**
 * The advice held after a report of a panel, with what the player has seen: the hints shown, and whether the
 * hint of the advice held has stood, which the occasions that stood tell.
 */
function heldAfter(
  held: LayoutHeld | null,
  report: LayoutReport,
  shown: readonly HintId[],
  stood: ReadonlySet<string>,
): LayoutHeld | null {
  return nextLayoutAdvice(held, report, {
    shown,
    stood: held !== null && stood.has(`${adviceKind(held.advice)} first`),
  });
}

/** Makes the tracker of the hints of the game that `game` holds; the memory starts empty. */
export function createTutorialTracker(game: TrackedGame): TutorialTracker {
  let facts = NO_FACTS;
  const onScreen = new Set<HintElement>();
  const memory = memoryWith(spentAtLoad(game.whole.get()));
  const { begun, stood, spent } = memory;
  let begins = 0;
  /** The moments of the run whose screen does not show: at the start, those of a journey. */
  const parked = memoryWith(spentAtLoad(journeyShown(game.whole.get())));
  let journeyFollowed = false;
  /** The second places whose moment a pick began; they last while the editing holds such a pick. */
  const picked = new Set<string>();
  const { due, count } = counter(game);
  /** Each path that has begun to stand: the step it stands at and the steps it holds. */
  const progress = new Map<HintId, Going>();
  /** The first map run goes on: one „Wejdź” started, with no stop since, or one a reload left. */
  let firstRun = leftByReload(game.get());
  /** The one advice about a program held, and the panel that reported it (D-810, D-1192). */
  let held: LayoutHeld | null = null;
  /** Where the registry last told the player is; null before it has told. */
  let place: Place | null = null;
  let holder: Occasion | null = null;
  let snapshot: StandingHint | null = null;
  const { subscribe, changed } = listening();

  const lasts = (occasion: Occasion, state: GameState): boolean =>
    momentLasts(occasion, state, {
      facts,
      picked,
      place,
      begun,
      firstRun,
      layout: held,
    });

  /** The moment of `occasion` is over: a hint that stood there counts, and a path left halfway goes. */
  function ended(occasion: Occasion): void {
    endIn(memory, occasion, due);
    if (occasion.def.kind === "steps") progress.delete(occasion.id);
    if (holder?.key === occasion.key) holder = null;
  }

  /** Brings the memory to the game state and the facts: ends the moments over and begins the new ones. */
  function follow(): void {
    const state = game.get();
    if (game.journeyShows() !== journeyFollowed) {
      journeyFollowed = !journeyFollowed;
      swapOuting(memory, parked);
      if (holder !== null && isOfOuting(holder)) holder = null;
    }
    const run = mapRun(state);
    if (run !== null && mapRunEnded(run)) firstRun = false;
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
      !screenLets(occasion, place, state) ||
      (isOfOuting(occasion) && readsOther(place, game.journeyShows())) ||
      !begun.has(occasion.key) ||
      due.has(occasion.id) ||
      state.hints.shown.includes(occasion.id)
    )
      return false;
    const element = elementOf(occasion);
    return element === undefined || onScreen.has(element);
  }

  /**
   * The hint as it stands at `occasion`; a path begins at its first step that stands, with the steps
   * that stand for the copy then.
   */
  function standingAt(occasion: Occasion, state: GameState): StandingHint {
    const { id, def } = occasion;
    if (def.kind === "steps") {
      const plan = stepPlaces(def, state);
      const going = progress.get(id) ?? { at: plan[0], plan };
      progress.set(id, going);
      return { id, step: going.at };
    }
    return standingOf(occasion, held);
  }

  /**
   * Picks the one hint that stands and tells the listeners where it changed. While the menu „Konto” stands open, a
   * window and a path of steps, which would dim it and take it out of reach, wait; a step of a later moment, which
   * takes nothing out of reach, stands under it (D-528).
   */
  function update(): void {
    const state = game.get();
    if (holder !== null && !canStand(holder, state)) holder = null;
    if (holder === null) {
      const waiting = OCCASIONS.filter(
        (each) =>
          canStand(each, state) && !(facts.accountMenu && isModal(each)),
      );
      waiting.sort(
        (one, other) => (begun.get(one.key) ?? 0) - (begun.get(other.key) ?? 0),
      );
      holder = firstOf(waiting);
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
        (each) => each.id === occasion.id && each.at === "first",
      );
      const offered = secondPlaceOf(occasion.def)?.actions.includes(action);
      if (occasion.at === "second" && offered && first && !lasts(first, state))
        picked.add(occasion.key);
    }
  }

  /** The path at `occasion` goes on from its step, and counts once the player goes past the last. */
  function goOn(occasion: Occasion, path: HintPath, act: HintAct): void {
    const going = pathAfter(progress.get(occasion.id), path, act, game.get());
    if (going !== null) {
      progress.set(occasion.id, going);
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
      const { elements, layout, ...changes } = report;
      if (layout !== undefined)
        held = heldAfter(held, layout, game.get().hints.shown, stood);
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
      else if (def.kind === WINDOW_KIND) {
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
      game.whole.act((take) => {
        if (place !== null) place = { ...place, broughtBack: true };
        for (const occasion of OCCASIONS)
          if (
            SPENT_AT_RESTORE.has(occasion.def.moment.kind) &&
            begun.has(occasion.key)
          ) {
            // Its hint does not count for having stood before the hints came back.
            stood.delete(occasion.key);
            ended(occasion);
            spent.add(occasion.key);
          }
        spendParked(parked);
        take({ state: restoreHints(game.whole.get()), events: [] });
      });
    },
    sent() {
      firstRun = true;
      settle();
    },
    runStopped(outing) {
      const journeyStop = outing === "journey";
      if (!journeyStop) firstRun = false;
      // Each of the two may stop while the moments of the other are the ones followed.
      const followed = journeyStop === journeyFollowed;
      for (const occasion of OCCASIONS)
        if (!followed && isOfOuting(occasion)) endIn(parked, occasion, due);
        else if (endsAtStop(occasion, journeyStop) && begun.has(occasion.key))
          ended(occasion);
    },
    observe: settle,
    moved(screen, entering) {
      place =
        entering || place === null
          ? {
              screen,
              began: screen,
              known: game.get().understanding.archetypes,
              broughtBack: false,
            }
          : { ...place, screen };
      settle();
    },
    stepCounter: () => stepCounterOf(snapshot, progress),
  };
}
