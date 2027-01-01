/**
 * The area under the drawing of the screen of a map run, in React (D-311, D-338, D-343, D-344, D-346,
 * D-147, D-276, D-130, D-46, D-382, D-383): the tabs „Kronika” and „Teren” — the shared bar of tabs,
 * which stays at the top of the window — and under the one picked either the chronicle or the table
 * of revealed tiles. The chronicle is a row of the seven filter buttons, six for a journey, which has
 * no „Passa”, shared buttons selected in
 * their group, drawn as small rounded pills, and under it the list of the entries of the filter, newest
 * first, each row the game minute alone in a column and the entry's text in the role of its kind.
 * The paragraph of the last encounter stands among the entries at the place the chronicle memory
 * keeps for it, composed here from the `lastCombat` of the game state drawn, in the words of the
 * character's archetype (D-147). The list draws a window of the newest entries and grows it by a scroll near its
 * end, so the rows drawn do not grow with the chronicle, and a row is drawn again only when its own
 * entry changed (D-382).
 *
 * The picked tab and filter are the chronicle memory's, not the area's: a click tells the memory, and
 * the area reads the memory as an external store, so the pick outlives the area (D-346, D-383). A
 * rule panel opened in the program leaves the area as it is.
 *
 * In the phone layout the screen draws the bar of the tabs „Program”, „Kronika”, „Plecak” and „Teren”
 * itself and gives the area the tab picked there (D-515): the area then draws no bar of its own, and
 * holds the chronicle, the content of „Kronika”, and the table, the last of „Teren” (D-1420), both in
 * the page, each `hidden` while its tab is not picked, so that the window of the list and its scroll
 * stand at the return (D-382). The chronicle keeps its place in the tree in both layouts, so a change
 * of the width does not build it anew. In the computer layout the bar of the area carries what the
 * mockup draws under the names: under „Kronika” the count of the entries gained while it is not shown,
 * which the chronicle memory keeps, and under „Teren” a standing description (D-276). Nothing runs when
 * the module is imported.
 */
import { memo, useMemo, useState, useSyncExternalStore } from "react";
import { TERRAIN_TAB_NAME } from "../sim/data/hints.js";
import { shownRun } from "../sim/outing.js";
import type { GameState, LastCombat } from "../sim/types.js";
import { type ArchetypeWords, runnerWords } from "./archetype-words.js";
import type {
  Chronicle,
  ChronicleFilter,
  ChronicleSnapshot,
  ChronicleTab,
  PhoneTab,
} from "./chronicle.js";
import type { ChronicleRole } from "./chronicle-entries.js";
import { combatText } from "./combat-line.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactTabBar } from "./controls/react-tab-bar.js";
import type { Tab } from "./controls/react-tab-bar.js";
import { TileTable } from "./tile-table.js";

/** The description under „Teren”: it counts nothing and never changes (D-276). */
const TERRAIN_DESCRIPTION = "tabela odkrytych kafelków";

/**
 * The tabs of the computer layout in the order they stand, with their words and what stands under
 * them (D-311, D-276): under „Kronika” „+{n} nowe”, the entries gained while „Teren” is picked, and
 * nothing at zero; under „Teren” its description.
 */
function computerTabs(newEntries: number): Tab<ChronicleTab>[] {
  return [
    {
      key: "chronicle",
      text: "Kronika",
      counter: newEntries === 0 ? undefined : { text: `+${newEntries} nowe` },
    },
    {
      key: "terrain",
      text: TERRAIN_TAB_NAME,
      counter: { description: TERRAIN_DESCRIPTION },
    },
  ];
}

/** The filter buttons in the order they stand, with their words (D-343). */
const FILTERS: readonly (readonly [ChronicleFilter, string])[] = [
  ["all", "Wszystko"],
  ["discovery", "Odkrycia"],
  ["action", "Czynności"],
  ["combat", "Walka"],
  ["change", "Moje zmiany"],
  ["streak", "Passa"],
  ["world", "Świat"],
];

/** The filters of a journey, which has no streak. */
const JOURNEY_FILTERS = FILTERS.filter(([filter]) => filter !== "streak");

/** The empty list's sentence (D-343). */
const EMPTY = "Nic tu jeszcze nie ma.";

/** How many of a filter's newest entries the list draws first, and by how many a scroll grows that. */
const WINDOW_SIZE = 60;

/** How near the end of the list, in pixels of scroll, a scroll grows the window (D-382). */
const NEAR_END = 160;

/** What the screen gives the area; every render gives it whole. */
export type TabsAreaProps = {
  /** The game state the area draws; the table lists its map run, the paragraph is its `lastCombat`. */
  state: GameState;
  /** The chronicle memory of the map run, which holds the entries, the tab and the filter picked. */
  chronicle: Chronicle;
  /** The key of the hovered tile, „col,row”, or null when none is hovered; the table marks its row. */
  hovered: string | null;
  /** Called with the key of the row under the pointer, or null when none is under it. */
  onHover: (key: string | null) => void;
  /**
   * The tab picked in the bar of the phone layout, which the screen draws; left out, the area stands
   * in the computer layout with its own tabs „Kronika” and „Teren” (D-515, D-346).
   */
  phoneTab?: PhoneTab;
};

type RowProps = {
  minute: number;
  text: string;
  role: ChronicleRole;
};

/** A row of the list: the minute alone in its column, the text in the role of its kind (D-343). */
const Row = memo(function Row({ minute, text, role }: RowProps) {
  return (
    <li className="chronicle-row">
      <span className="chronicle-minute">{minute}</span>
      <span
        className={
          role === "text" ? "chronicle-text" : `chronicle-text ${role}`
        }
      >
        {text}
      </span>
    </li>
  );
});

type ListProps = {
  chronicle: Chronicle;
  snapshot: ChronicleSnapshot;
  /** The last encounter of the map run, or null when it has none. */
  combat: LastCombat | null;
  /** The words of the character's archetype the paragraph's rows begin with; null with no encounter. */
  words: ArchetypeWords | null;
};

/**
 * The list of the filter picked. Its window is its own state, and the chronicle keys it by the
 * filter and the number of the map run, so picking a filter and the start of a map run, by a send or
 * by „Restart”, start the window anew (D-382). The window is read from the memory only when the
 * memory, the filter or the window changed.
 */
function ChronicleList({ chronicle, snapshot, combat, words }: ListProps) {
  const [size, setSize] = useState(WINDOW_SIZE);
  const visible = useMemo(
    () => chronicle.window(snapshot.filter, size),
    [chronicle, snapshot, size],
  );
  const paragraph = useMemo(
    () =>
      combat === null || words === null ? null : combatText(combat, words),
    [combat, words],
  );
  const rows = visible.rows.flatMap((row) => {
    if (row.kind === "entry")
      return [
        <Row
          key={row.key}
          minute={row.entry.minute}
          text={row.entry.text}
          role={row.entry.role}
        />,
      ];
    return paragraph === null
      ? []
      : [
          <Row
            key="paragraph"
            minute={row.minute}
            text={paragraph}
            role="text"
          />,
        ];
  });
  if (rows.length === 0) return <p className="chronicle-empty">{EMPTY}</p>;
  return (
    <ul
      className="chronicle-list"
      onScroll={(event) => {
        const list = event.currentTarget;
        if (
          visible.more &&
          list.scrollHeight - list.scrollTop - list.clientHeight < NEAR_END
        )
          setSize(size + WINDOW_SIZE);
      }}
    >
      {rows}
    </ul>
  );
}

/**
 * The chronicle: the filter row and the list under it, `hidden` where its tab is not shown. It is
 * drawn again only when the memory, the tab or filter picked or the encounter changed, not at each
 * reading of the clock.
 */
const ChronicleView = memo(function ChronicleView({
  chronicle,
  snapshot,
  combat,
  words,
  hidden,
  card,
}: ListProps & { hidden: boolean; card: boolean }) {
  return (
    <div className={card ? "chronicle card" : "chronicle"} hidden={hidden}>
      <div className="chronicle-filters">
        {(chronicle.outing === "journey" ? JOURNEY_FILTERS : FILTERS).map(
          ([filter, text]) => (
            <ReactButton
              key={filter}
              text={text}
              variant="filter-pill"
              selected={snapshot.filter === filter}
              onClick={() => chronicle.pickFilter(filter)}
            />
          ),
        )}
      </div>
      <ChronicleList
        key={`${snapshot.filter}:${snapshot.runNumber}`}
        chronicle={chronicle}
        snapshot={snapshot}
        combat={combat}
        words={words}
      />
    </div>
  );
});

/**
 * The area under the drawing. In the computer layout: the tabs, and under the one picked the
 * chronicle or the table of revealed tiles, the other left out, in the card of the area. In the phone
 * layout, where the area draws no box: no tabs, and the chronicle and the table both, each a card of its
 * own (`.card`) and hidden while its tab of the phone is not picked. Each part stands at one place in both
 * layouts.
 */
export function TabsArea({
  state,
  chronicle,
  hovered,
  onHover,
  phoneTab,
}: TabsAreaProps) {
  const snapshot = useSyncExternalStore(
    chronicle.subscribe,
    chronicle.snapshot,
  );
  const phone = phoneTab !== undefined;
  const combat = shownRun(state)?.lastCombat ?? null;
  const words = combat === null ? null : runnerWords(state);
  const chronicleShown = phone
    ? phoneTab === "chronicle"
    : snapshot.tab === "chronicle";
  const tableShown = phone ? phoneTab === "terrain" : !chronicleShown;
  return (
    <>
      {phone ? null : (
        <ReactTabBar
          className="run-tabs-row"
          dense
          onPanel
          tabs={computerTabs(snapshot.newEntries)}
          chosen={snapshot.tab}
          onPick={(tab) => {
            if (tab === snapshot.tab) return;
            // The table leaves, so the tile its row marked is no longer hovered.
            onHover(null);
            chronicle.pickTab(tab);
          }}
        />
      )}
      {phone || chronicleShown ? (
        <ChronicleView
          chronicle={chronicle}
          snapshot={snapshot}
          combat={combat}
          words={words}
          hidden={!chronicleShown}
          card={phone}
        />
      ) : null}
      {phone || tableShown ? (
        <div
          className={phone ? "run-tabs-table card" : "run-tabs-table"}
          hidden={!tableShown}
        >
          <TileTable state={state} hovered={hovered} onHover={onHover} />
        </div>
      ) : null}
    </>
  );
}
