/**
 * The catalog of the maps under `#/mapy`, in React (D-325, D-331, D-134, D-149, D-276): the title „Mapy”
 * with the search field and its magnifying glass beside it, under them the bar of tabs `ReactTabBar` with
 * „Krainy”, „Co daje” and „Postęp”, each with its counter under its name, under the bar the switch of the
 * character whose solving the maps show (`maps-who.tsx`, D-1013), and under it what the tab holds. „Krainy” holds the strips of the regions (`region-strips.tsx`), in which the search dims the
 * circle of each open map it does not find; „Co daje” and „Postęp” are the lists of the pure lines of
 * `catalog-lines.ts`, which keep only the rows the search finds. A row is a link to `#/mapy/{map}` with
 * the state circle at its left, the name, under it the facts of the map and in „Co daje” under them the
 * numbers of the resource of its group, and the icons of its attackers; in „Postęp” each region of the data
 * stands, a region with no open map with its empty places alone, and a map not yet opened stands as an
 * empty place with no name.
 *
 * The tab and the typed text are the screen's, not this component's: they live while the screen Mapy
 * stands, under both of its addresses (D-325), so the screen holds them and gives them with the two
 * calls that change them. The layout is the page area's (D-396), read at the first draw and again at each
 * resize of the window. The component names no map, resource or creature: every name comes from the
 * lines. Nothing here runs when the module is imported.
 */
import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import type { MapId } from "../sim/data/maps.js";
import { catalogLines } from "./catalog-lines.js";
import type {
  CatalogFact,
  CatalogMapRow,
  CatalogResourceRow,
  PostepRegion,
  ResourceGroup,
} from "./catalog-lines.js";
import { ReactTabBar } from "./controls/react-tab-bar.js";
import type { Tab } from "./controls/react-tab-bar.js";
import { ReactTextField } from "./controls/react-text-field.js";
import { SEARCH_ICON } from "./credits.js";
import { MapsWho } from "./maps-who.js";
import type { MapsWhoProps } from "./maps-who.js";
import { phoneLayout } from "./over-screen.js";
import { RegionStrips } from "./region-strips.js";
import { screenAddress } from "./screen-address.js";
import { stripLines } from "./strip-lines.js";
import type { StripLayout } from "./strip-lines.js";
import { PRACTICE_WORDS, SOLVED_BY_OTHER_WORDS } from "./viewer-lines.js";
import type { Viewer } from "./viewer-lines.js";

/** The three tabs of the catalog, in the order the screen shows them (D-325). */
export type CatalogTab = "krainy" | "coDaje" | "postep";

export type MapCatalogProps = {
  /** The maps the player has solved, from the game state. */
  solvedMaps: readonly MapId[];
  /** The archetypes the player knows, so those met, from the game state. */
  archetypes: readonly ArchetypeId[];
  /** The tab that is picked; it opens on „Krainy”. */
  tab: CatalogTab;
  /** The text typed in the search, as the player typed it. */
  query: string;
  /** Called with the tab the player picks. */
  onTab: (tab: CatalogTab) => void;
  /** Called with the text of the search field after each change. */
  onQuery: (query: string) => void;
  /** The record of D-440 for a map, or null; the catalog asks at each draw, so a new record shows at once. */
  recordOf: (mapId: MapId) => number | null;
  /**
   * The switch over the content of the tabs, with the team and the character picked in it (D-1013); left out,
   * the catalog is the team's and draws no switch.
   */
  who?: MapsWhoProps;
};

/** An icon of the icon directory drawn as a mask in the colour of the text beside it (D-43). */
function IconMask({
  name,
  className = "maps-catalog-icon",
}: {
  name: string;
  className?: string;
}) {
  return (
    <span
      className={`icon-mask ${className}`}
      aria-hidden="true"
      style={{ "--icon": `url("/icons/${name}.svg")` } as CSSProperties}
    />
  );
}

/**
 * The state circle of a map: filled where the map is solved, empty where it is open, and empty in the
 * colour of a solved one where somebody else than the picked character solved it (D-1014).
 */
function StateCircle({ row }: { row: CatalogMapRow }) {
  const [state, sign, words] =
    row.byOther !== undefined
      ? ["other", "○", SOLVED_BY_OTHER_WORDS]
      : row.solved
        ? ["solved", "●", "Rozwiązana"]
        : ["", "○", "Otwarta"];
  return (
    <span
      className={`maps-catalog-state ${state}`.trim()}
      role="img"
      aria-label={words}
    >
      {sign}
    </span>
  );
}

/** The class of a fact by its role: `warning`, `text` where the fact says so (the record, D-440), else the facts' own. */
function factClass(fact: CatalogFact): string {
  if (fact.warning) return "maps-catalog-fact maps-card-warning";
  return fact.role === "text"
    ? "maps-catalog-fact maps-catalog-record"
    : "maps-catalog-fact";
}

/** One fact of a row; it is an element of its own so that a narrow row breaks between facts, never inside one. */
function Fact({ fact }: { fact: CatalogFact }) {
  return <span className={factClass(fact)}>{fact.text}</span>;
}

/** Facts joined by „ · ”, each one in the role `warning` where it is a warning. */
function Facts({ facts }: { facts: readonly CatalogFact[] }) {
  return (
    <span className="maps-catalog-facts">
      {facts.map((fact, index) => (
        <span key={fact.text}>
          {index === 0 ? "" : " · "}
          <Fact fact={fact} />
        </span>
      ))}
    </span>
  );
}

/**
 * A row of a map: its state, its name, under the name the line of its facts and, where the row is one of
 * „Co daje”, under that the line of the numbers of the resource of its group, and at the end of the first
 * line the icons of its attackers; a link to its page (D-325).
 */
function MapRowItem({
  row,
  numbers,
}: {
  row: CatalogMapRow;
  numbers?: ReactNode;
}) {
  return (
    <li>
      <a
        className="maps-list-item maps-catalog-row"
        href={screenAddress({ kind: "map", mapId: row.id })}
      >
        <StateCircle row={row} />
        <span className="maps-catalog-main">
          <span className="maps-catalog-name">
            {row.name}
            {row.byOther?.practice ? (
              <>
                {" "}
                <span className="maps-catalog-practice">{PRACTICE_WORDS}</span>
              </>
            ) : null}
          </span>{" "}
          <Facts facts={row.facts} />
          {numbers}
        </span>
        <span className="maps-catalog-icons">
          {row.icons.map((icon, index) => (
            <IconMask key={`${icon}|${index}`} name={icon} />
          ))}
        </span>
      </a>
    </li>
  );
}

/** The line of the numbers of the resource of a row of „Co daje”: what the map holds of it, and how fast it comes back. */
function ResourceNumbers({ row }: { row: CatalogResourceRow }) {
  return (
    <span className="maps-catalog-facts maps-catalog-numbers">
      <Fact fact={{ text: row.spread, warning: false }} />
      {" · "}
      <Fact fact={row.renewal} />
    </span>
  );
}

/** A region of „Postęp”: its maps, then one empty place with no name for each map not yet opened. */
function PostepGroup({ region }: { region: PostepRegion }) {
  return (
    <section className="maps-catalog-region">
      <h3 className="maps-catalog-region-header section-heading">
        {region.region}{" "}
        <span className="maps-catalog-region-count">{region.count}</span>
      </h3>
      <ul className="maps-list-items" aria-label={region.header}>
        {region.rows.map((row) => (
          <MapRowItem key={row.id} row={row} />
        ))}
        {Array.from({ length: region.empty }, (_, index) => (
          <li
            key={index}
            className="maps-catalog-empty-place"
            aria-hidden="true"
          >
            <span className="maps-catalog-empty-bar" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A group of „Co daje”: one resource with its icon, name and count, and the maps that give it. */
function ResourceGroupItem({ group }: { group: ResourceGroup }) {
  return (
    <section className="maps-catalog-region">
      <h3 className="maps-catalog-region-header section-heading">
        <IconMask name={group.icon} />
        <span className="maps-catalog-group-name">{group.name}</span>
        <span className="maps-catalog-group-count">{group.count}</span>
      </h3>
      <ul className="maps-list-items" aria-label={group.name}>
        {group.rows.map((row) => (
          <MapRowItem
            key={row.id}
            row={row}
            numbers={<ResourceNumbers row={row} />}
          />
        ))}
      </ul>
    </section>
  );
}

/** The layout of the page area (D-396), which a resize of the window brings anew. */
function useStripLayout(): StripLayout {
  const [phone, setPhone] = useState(phoneLayout);
  useEffect(() => {
    const read = () => setPhone(phoneLayout());
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);
  return phone ? "phone" : "computer";
}

/**
 * The tabs with the counters the mockup draws under their names: „{n} czeka” under „Krainy” while a map
 * waits, which invites the player to act, and nothing at none; „lista po zasobach” under „Co daje”;
 * „{m} z {n}” under „Postęp” (D-325, D-499).
 */
function tabsOf(
  solvedMaps: readonly MapId[],
  archetypes: readonly ArchetypeId[],
): Tab<CatalogTab>[] {
  const { counters } = stripLines(solvedMaps, "computer", archetypes);
  return [
    {
      key: "krainy",
      text: "Krainy",
      counter:
        counters.krainy === null
          ? undefined
          : { text: counters.krainy, invites: true },
    },
    { key: "coDaje", text: "Co daje", counter: { text: "lista po zasobach" } },
    { key: "postep", text: "Postęp", counter: { text: counters.postep } },
  ];
}

/** The list under the tab „Co daje” or „Postęp”: its counter, the sentence where nothing fits the search, its groups. */
function ListTab({
  solvedMaps,
  tab,
  query,
  recordOf,
  viewer,
}: Pick<MapCatalogProps, "solvedMaps" | "query" | "recordOf"> & {
  tab: "coDaje" | "postep";
  viewer: Viewer | null;
}) {
  const lines = catalogLines({
    solvedMaps,
    query,
    view: tab,
    viewer,
    recordOf,
  });
  return (
    <>
      <p className="maps-catalog-counter">{lines.counter}</p>
      {lines.none === null ? null : (
        <p className="maps-catalog-none">{lines.none}</p>
      )}
      {lines.view === "postep"
        ? lines.regions.map((region) => (
            <PostepGroup key={region.header} region={region} />
          ))
        : null}
      {lines.view === "coDaje"
        ? lines.groups.map((group) => (
            <ResourceGroupItem key={group.resource} group={group} />
          ))
        : null}
    </>
  );
}

/** The catalog: the title and the search, the bar of tabs and the picked tab (D-325). */
export function MapCatalog({
  solvedMaps,
  archetypes,
  tab,
  query,
  onTab,
  onQuery,
  recordOf,
  who,
}: MapCatalogProps) {
  const layout = useStripLayout();
  const viewer =
    who?.characters.find((character) => character.id === who.viewerId) ?? null;
  return (
    <div className="maps-catalog">
      <div className="maps-catalog-top">
        <h2 className="maps-catalog-title">Mapy</h2>
        <div className="maps-catalog-search">
          <IconMask
            name={SEARCH_ICON.icon}
            className="maps-catalog-search-icon"
          />
          <ReactTextField
            label="Szukaj mapy albo zasobu"
            hint="szukaj mapy albo zasobu"
            spellCheck={false}
            value={query}
            onChange={(event) => onQuery(event.target.value)}
          />
        </div>
      </div>
      <ReactTabBar
        className="maps-catalog-tabs"
        tabs={tabsOf(solvedMaps, archetypes)}
        chosen={tab}
        onPick={onTab}
      />
      {who === undefined ? null : <MapsWho {...who} />}
      <div className="maps-catalog-body">
        {tab === "krainy" ? (
          <RegionStrips
            solvedMaps={solvedMaps}
            archetypes={archetypes}
            layout={layout}
            query={query}
            viewer={viewer}
          />
        ) : (
          <ListTab
            solvedMaps={solvedMaps}
            tab={tab}
            query={query}
            recordOf={recordOf}
            viewer={viewer}
          />
        )}
      </div>
    </div>
  );
}
