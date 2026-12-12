/**
 * The strips of the regions in the tab „Krainy” of the screen Mapy, in React (D-325, D-331, D-149,
 * D-134, D-272): each region of the data in order with its name as the heading of a section, its
 * counter of the solved maps over all its maps and the bar of that share, and under them its strip,
 * on which the maps of the region stand as circles on a dashed path over the picture of the region.
 * What stands on a strip, and where, comes from the pure functions of `strip-lines.ts`; this part
 * writes it. A solved or waiting circle is a link to the page of its map, with the name of the map
 * under it; a padlock, a map not opened yet, is no link and has no name, only its condition. The
 * circle of an open map the search does not find stands dimmed by its colours mixed with `panel`,
 * never by opacity, and still opens its map. A strip whose every map is a padlock lies under a darker
 * layer on its picture alone. The part holds no state: the screen gives it the solved maps, the layout
 * and the text of the search. The part names no map, region, resource or creature: every name comes
 * from the data. Nothing here runs when the module is imported.
 */
import type { CSSProperties } from "react";
import { MAPS, REGION_PICTURES } from "../sim/data/maps.js";
import { RESOURCES } from "../sim/data/resources.js";
import { PICTURE_PIXEL } from "../sim/data/scene.js";
import type { MapId } from "../sim/types.js";
import { PADLOCK_ICON } from "./credits.js";
import { screenAddress } from "./screen-address.js";
import { stripLines } from "./strip-lines.js";
import type { RegionStrip, StripCircle, StripLayout } from "./strip-lines.js";

export type RegionStripsProps = {
  /** The maps the player has solved, from the game state. */
  solvedMaps: readonly MapId[];
  /** The layout of the screen, which sets the geometry of each strip. */
  layout: StripLayout;
  /** The text typed in the search; a circle of an open map it does not find stands dimmed. */
  query: string;
};

/**
 * The size of the picture of a region in its own pixels, which the strip draws at `PICTURE_PIXEL` times
 * each, 1344 × 200 px, never at a fractional scale (D-389, D-272). The stylesheet holds no length of it.
 */
const REGION_PICTURE = { width: 672, height: 100 } as const;

/** An icon of the icon directory drawn as a mask in the colour of the element that holds it (D-43). */
function IconMask({ name }: { name: string }) {
  return (
    <span
      className="icon-mask"
      aria-hidden="true"
      style={{ "--icon": `url("/icons/${name}.svg")` } as CSSProperties}
    />
  );
}

/**
 * Whether the search finds an open map: the name of the map or the name of one of its resources holds
 * the text typed, whatever the case and without the spaces at its ends; no text finds every map. The
 * Polish letters are not folded, so „ł” finds no „l” (D-325).
 */
function foundBySearch(id: MapId, query: string): boolean {
  const typed = query.trim().toLowerCase();
  if (typed === "") return true;
  const map = MAPS[id];
  return (
    map.name.toLowerCase().includes(typed) ||
    map.resources.some((resource) =>
      RESOURCES[resource.id].name.toLowerCase().includes(typed),
    )
  );
}

/** What stands in the circle of a solved or waiting map: „✓”, the icon of the attacker, or „●” (D-331). */
function Disc({ circle }: { circle: StripCircle }) {
  if (circle.state === "solved")
    return (
      <span className="region-disc" role="img" aria-label="Rozwiązana">
        ✓
      </span>
    );
  return (
    <span className="region-disc" role="img" aria-label="Czeka">
      {circle.icon === null ? "●" : <IconMask name={circle.icon} />}
    </span>
  );
}

/**
 * One circle at its centre on the strip. A solved or waiting map is a link to its page with its name
 * under it, dimmed where the search does not find it; a padlock is a plain element with the condition
 * under it, which opens nothing and stands outside the search (D-149).
 */
function Circle({ circle, query }: { circle: StripCircle; query: string }) {
  const place: CSSProperties = { left: circle.x, top: circle.y };
  if (circle.state === "padlock")
    return (
      <div className="region-circle padlock" style={place}>
        <span className="region-disc" aria-hidden="true">
          <IconMask name={PADLOCK_ICON.icon} />
        </span>
        <span className="region-condition">{circle.condition}</span>
      </div>
    );
  const dimmed = foundBySearch(circle.id, query) ? "" : " dimmed";
  return (
    <a
      className={`region-circle ${circle.state}${dimmed}`}
      href={screenAddress({ kind: "map", mapId: circle.id })}
      style={place}
    >
      <Disc circle={circle} />
      <span className="region-label">{circle.name}</span>
    </a>
  );
}

/** The strip: the picture at twice its pixels repeated sideways, the dashed path and the circles. */
function Strip({ strip, query }: { strip: RegionStrip; query: string }) {
  const picture: CSSProperties = {
    backgroundImage: `url("/sprites/${REGION_PICTURES[strip.region]}")`,
    backgroundSize: `${REGION_PICTURE.width * PICTURE_PIXEL}px ${REGION_PICTURE.height * PICTURE_PIXEL}px`,
  };
  const points = strip.circles
    .map((circle) => `${circle.x},${circle.y}`)
    .join(" ");
  return (
    <div className="region-frame">
      <div className="region-scroll">
        <div className="region-track" style={{ minWidth: strip.width }}>
          <div className="region-picture" style={picture} />
          <svg
            className="region-drawing"
            width={strip.width}
            aria-hidden="true"
            focusable="false"
          >
            <polyline className="region-path" points={points} />
          </svg>
          {strip.circles.map((circle) => (
            <Circle key={circle.id} circle={circle} query={query} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** One region: its heading with the counter and the bar, and under them its strip (D-325). */
function Region({
  strip,
  layout,
  query,
}: {
  strip: RegionStrip;
  layout: StripLayout;
  query: string;
}) {
  const counter = `${strip.solved} z ${strip.total}`;
  return (
    <section className={strip.dimmed ? "region locked-all" : "region"}>
      <div className="region-head">
        <h3 className="section-heading region-name">{strip.region}</h3>
        <span className="region-count">
          {layout === "computer" ? `${counter} rozwiązanych` : counter}
        </span>
        <span className="region-bar" aria-hidden="true">
          <span
            className="region-bar-fill"
            style={{ width: `${strip.share}%` }}
          />
        </span>
      </div>
      <Strip strip={strip} query={query} />
    </section>
  );
}

/** The strips of every region of the data, in the order of the data, for the solved maps and the layout. */
export function RegionStrips({ solvedMaps, layout, query }: RegionStripsProps) {
  const { regions } = stripLines(solvedMaps, layout);
  return (
    <div
      className={layout === "phone" ? "region-strips phone" : "region-strips"}
    >
      {regions.map((strip) => (
        <Region
          key={strip.region}
          strip={strip}
          layout={layout}
          query={query}
        />
      ))}
    </div>
  );
}
