/**
 * The chronicle memory of one kind of outing, the manual map run or the journey (D-338, D-339, D-346,
 * D-147, D-382, D-383): the entries
 * in the memory of the page, never in the game state or the save, the place of the paragraph of the
 * last encounter, whether the last start of an activity recorded was a wait, the tab and the filter
 * picked in each layout, the count of entries gained while the chronicle was not shown, the number
 * of the outing, and a number that changes at every change of these, which a screen compares to
 * draw nothing again where nothing changed. A view creates it from the game state it is built from and
 * records into it every result, with the state before it and, for an act on the copy, what the act was;
 * a memory takes only the results of its own kind, so the two chronicles stay apart. It holds no React
 * and no DOM; nothing runs when the module is imported.
 */
import type { GameResult } from "../sim/game.js";
import { journeyShown, mapRun, shownRun } from "../sim/outing.js";
import type { GameState, ShownRun } from "../sim/types.js";
import {
  actEntries,
  eventEntries,
  eventEntry,
  type ChronicleEntry,
  type ChronicleKind,
  type CopyAct,
} from "./chronicle-entries.js";

/** The kind of outing a memory is for: the manual map run, or the journey. */
export type ChronicleOuting = "mapRun" | "journey";

/** The tab picked in the area with the tabs of the screen of a map run: „Kronika” or „Teren” (D-346). */
export type ChronicleTab = "chronicle" | "terrain";

/** The tab picked in the bar of the phone layout: „Program”, „Kronika”, „Plecak” or „Teren” (D-515). */
export type PhoneTab = "program" | "chronicle" | "backpack" | "terrain";

/** The layout in force, which the screen tells the memory (D-396). */
export type ChronicleLayout = "computer" | "phone";

/** The filter picked: „Wszystko”, or one kind of entry (D-343). */
export type ChronicleFilter = "all" | ChronicleKind;

/**
 * Where the paragraph of the last encounter stands: before the entry recorded `seq`-th, counted from
 * zero in the whole order, and after every earlier one, at the game minute of the attack (D-147).
 */
export type ParagraphPlace = { readonly seq: number; readonly minute: number };

/**
 * A row of a window: an entry, with a key that stays the entry's through the outing, or the place
 * of the paragraph of the last encounter, which the screen composes from the game state it draws.
 */
export type ChronicleRow =
  | { kind: "entry"; key: number; entry: ChronicleEntry }
  | { kind: "paragraph"; minute: number };

/** The rows of a window, newest first, and whether older rows of the filter stand beyond it. */
export type ChronicleWindow = { rows: ChronicleRow[]; more: boolean };

/** What the screen compares and reads at each draw; the same object while the number stays. */
export type ChronicleSnapshot = {
  readonly version: number;
  /** How many outings the memory has seen start, by a send or by „Restart”; a load counts none. */
  readonly runNumber: number;
  readonly tab: ChronicleTab;
  readonly phoneTab: PhoneTab;
  /** The entries gained while the chronicle was not shown in the layout in force (D-515). */
  readonly newEntries: number;
  readonly filter: ChronicleFilter;
  readonly paragraph: ParagraphPlace | null;
};

/** The chronicle memory. */
export type Chronicle = {
  readonly outing: ChronicleOuting;
  /**
   * Records a result the game takes, with the game state before it and, for an act of the player on
   * the copy, what the act was; the act's entries come before those of the result's events.
   */
  record(result: GameResult, before: GameState, act?: CopyAct): void;
  /** The player picks a tab. */
  pickTab(tab: ChronicleTab): void;
  /** The player picks a tab of the phone layout. */
  pickPhoneTab(tab: PhoneTab): void;
  /** The screen tells the layout in force; neither pick changes (D-346). */
  setLayout(layout: ChronicleLayout): void;
  /** The player picks a filter. */
  pickFilter(filter: ChronicleFilter): void;
  snapshot: () => ChronicleSnapshot;
  /**
   * Calls `listener` after each change of the chronicle, the tab or the filter — once for a result
   * recorded, however many entries it gave — and returns the way to stop; the screen reads the
   * memory with it as an external store, which takes `subscribe` and `snapshot` as functions
   * apart from the memory.
   */
  subscribe: (listener: () => void) => () => void;
  /**
   * The rows of the filter's `size` newest entries, newest first; for „Wszystko” with the paragraph
   * at its place where the window reaches it, and for „Walka” the paragraph alone.
   */
  window(filter: ChronicleFilter, size: number): ChronicleWindow;
  /** The `size` newest entries up to and including the death's entry, oldest first; none with no death. */
  entriesToDeath(size: number): ChronicleEntry[];
};

const KINDS: readonly ChronicleKind[] = [
  "action",
  "discovery",
  "combat",
  "change",
  "streak",
  "world",
];

/** For each kind, the places of its entries in the whole order. */
type KindIndex = Record<ChronicleKind, number[]>;

function emptyIndex(): KindIndex {
  return Object.fromEntries(
    KINDS.map((kind) => [kind, []]),
  ) as unknown as KindIndex;
}

/**
 * `state` as the memory of `outing` reads it: for a journey, with the journey in the place of the map
 * run, whether the whole game state came or one that shows it already.
 */
function seenBy(state: GameState, outing: ChronicleOuting): GameState {
  return outing === "journey" ? (journeyShown(state) ?? state) : state;
}

/** The run of the kind `outing` that `state` holds, and null where it holds none. */
function runOf(state: GameState, outing: ChronicleOuting): ShownRun | null {
  if (outing === "mapRun") return mapRun(state);
  const run = shownRun(seenBy(state, outing));
  return run !== null && "world" in run ? run : null;
}

/**
 * Whether a result is the journey's: a state of it shows the journey in the place of the map run, or
 * it changed the journey and left the map run as it was, as a start, an end, the passing of its
 * minutes and an act through `inJourney` do. An event names no outing, so the states tell.
 */
function ofJourney(before: GameState, after: GameState): boolean {
  const shows = (state: GameState) =>
    shownRun(state) !== null && mapRun(state) === null;
  if (shows(before) || shows(after)) return true;
  return before.journey !== after.journey && before.run === after.run;
}

/**
 * The chronicle of `outing` in the game state the game view is built from: no entry; after a load of a map run
 * whose last encounter the state holds, the paragraph of that encounter as its first place, at the
 * game minute of the attack (D-339); the wait marked where the map run's current activity is a wait,
 * so a wait that goes on gives no second entry; „Kronika” and „Wszystko” picked on the computer,
 * „Program” on the phone, and no new entry counted.
 *
 * Recording leaves a result of the other kind of outing aside (`ofJourney`) and follows the events of
 * each other result in order: an outing ended — by „Zakończ”, or by „Restart” before its new start —
 * clears the entries, the paragraph and the wait; an outing started
 * clears them too, counts one more outing in the snapshot and, with no outing ended in the same
 * result, as at a send, picks „Kronika”, „Program” and „Wszystko” again, while „Restart” keeps the
 * picks (D-343, D-346, D-515); each entry gained while the layout in force does not show the chronicle
 * adds one to the count of new entries, which showing it, a send and „Restart” zero (D-515). The start of a wait gives its entry only where the last start recorded was
 * not a wait; an attack moves the paragraph to the end of the order at its minute and ends the wait;
 * every other event gives the entries `eventEntries` gives it, in their order, or none. A journey has
 * no streak, so its chronicle takes no entry of one.
 */
export function createChronicle(
  state: GameState,
  outing: ChronicleOuting = "mapRun",
): Chronicle {
  let entries: ChronicleEntry[] = [];
  let byKind = emptyIndex();
  const run = runOf(state, outing);
  const combat = run?.lastCombat ?? null;
  let paragraph: ParagraphPlace | null = combat
    ? { seq: 0, minute: combat.attackMinute }
    : null;
  let waiting = run?.current?.activity.kind === "wait";
  // The place of the death's entry among the entries, null while no death is recorded.
  let deathAt: number | null = null;
  let tab: ChronicleTab = "chronicle";
  let phoneTab: PhoneTab = "program";
  let layout: ChronicleLayout = "computer";
  // The entries gained while the chronicle was not shown; zeroed with the entries and when shown.
  let newEntries = 0;
  let filter: ChronicleFilter = "all";
  let version = 0;
  let runNumber = 0;
  let snapshot: ChronicleSnapshot | null = null;
  const listeners = new Set<() => void>();

  function notify(): void {
    for (const listener of [...listeners]) listener();
  }

  function changed(): void {
    version += 1;
    snapshot = null;
  }

  /** Whether the layout in force shows the chronicle: each layout reads its own pick (D-346). */
  function shown(): boolean {
    return layout === "phone" ? phoneTab === "chronicle" : tab === "chronicle";
  }

  /** Showing the chronicle clears the count of the entries gained meanwhile. */
  function seen(): void {
    if (newEntries === 0 || !shown()) return;
    newEntries = 0;
    changed();
  }

  function add(entry: ChronicleEntry): void {
    if (outing === "journey" && entry.kind === "streak") return;
    byKind[entry.kind].push(entries.length);
    entries.push(entry);
    if (!shown()) newEntries += 1;
    changed();
  }

  function clear(): void {
    if (entries.length > 0 || paragraph !== null || waiting) changed();
    newEntries = 0;
    entries = [];
    byKind = emptyIndex();
    paragraph = null;
    waiting = false;
    deathAt = null;
  }

  function pick(
    nextTab: ChronicleTab,
    nextFilter: ChronicleFilter,
    nextPhone: PhoneTab = phoneTab,
  ): void {
    if (nextTab === tab && nextFilter === filter && nextPhone === phoneTab)
      return;
    tab = nextTab;
    filter = nextFilter;
    phoneTab = nextPhone;
    changed();
    seen();
  }

  /** A pick the player makes: the listeners hear of it where it changed anything. */
  function picked(
    nextTab: ChronicleTab,
    nextFilter: ChronicleFilter,
    nextPhone: PhoneTab = phoneTab,
  ): void {
    const from = version;
    pick(nextTab, nextFilter, nextPhone);
    if (version !== from) notify();
  }

  function setLayout(next: ChronicleLayout): void {
    if (next === layout) return;
    layout = next;
    const from = version;
    seen();
    if (version !== from) notify();
  }

  function record(result: GameResult, before: GameState, act?: CopyAct) {
    if (ofJourney(before, result.state) !== (outing === "journey")) return;
    const from = version;
    const after = seenBy(result.state, outing);
    if (act)
      for (const entry of actEntries(act, seenBy(before, outing), after))
        add(entry);
    let ended = false;
    for (const event of result.events) {
      switch (event.kind) {
        case "mapRunEnded":
        case "journeyEnded":
          ended = true;
          clear();
          break;
        case "mapRunStarted":
        case "journeyStarted":
          clear();
          runNumber += 1;
          changed();
          if (!ended) pick("chronicle", "all", "program");
          break;
        case "attacked":
          paragraph = { seq: entries.length, minute: event.minute };
          waiting = false;
          changed();
          break;
        case "activityStarted": {
          const wait = event.activity.kind === "wait";
          if (!(wait && waiting)) add(eventEntry(event, after)!);
          waiting = wait;
          break;
        }
        case "characterDied": {
          const entry = eventEntry(event, after);
          if (entry) {
            deathAt = entries.length;
            add(entry);
          }
          break;
        }
        default:
          for (const entry of eventEntries(event, after)) add(entry);
      }
    }
    if (version !== from) notify();
  }

  function window(shown: ChronicleFilter, size: number): ChronicleWindow {
    if (shown === "combat")
      return {
        rows: paragraph
          ? [{ kind: "paragraph", minute: paragraph.minute }]
          : [],
        more: false,
      };
    // Only the window is read, never the whole chronicle: in the whole order an entry's place is its
    // index, in a kind's order its index points into the whole order.
    const kind = shown === "all" ? null : byKind[shown];
    const count = kind ? kind.length : entries.length;
    const from = Math.max(0, count - Math.max(0, size));
    const at = kind ? null : paragraph;
    const rows: ChronicleRow[] = [];
    for (let i = count - 1; i >= from; i -= 1) {
      if (at && at.seq === i + 1)
        rows.push({ kind: "paragraph", minute: at.minute });
      const seq = kind ? kind[i] : i;
      rows.push({ kind: "entry", key: seq, entry: entries[seq] });
    }
    if (at && at.seq === from)
      rows.push({ kind: "paragraph", minute: at.minute });
    return { rows, more: from > 0 };
  }

  function entriesToDeath(size: number): ChronicleEntry[] {
    if (deathAt === null) return [];
    const from = Math.max(0, deathAt + 1 - Math.max(0, size));
    return entries.slice(from, deathAt + 1);
  }

  return {
    outing,
    record,
    pickTab: (next) => picked(next, filter),
    pickFilter: (next) => picked(tab, next),
    pickPhoneTab: (next) => picked(tab, filter, next),
    setLayout,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    snapshot() {
      snapshot ??= {
        version,
        runNumber,
        tab,
        phoneTab,
        newEntries,
        filter,
        paragraph,
      };
      return snapshot;
    },
    window,
    entriesToDeath,
  };
}
