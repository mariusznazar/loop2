/**
 * The strips of the regions in the tab „Krainy” of the screen Mapy, in React (D-325, D-331, D-149,
 * D-134, D-272): each region of the data in order with its name as the heading of a section, its
 * counter of the solved maps over all its maps and the bar of that share, both the picked character's
 * where one is picked over the maps (D-325, D-1014), and under them its strip,
 * on which the maps of the region stand as circles on a dashed path over the picture of the region.
 * What stands on a strip, and where, comes from the pure functions of `strip-lines.ts`; this part
 * writes it. A solved or waiting circle is a link to the page of its map, with the name of the map
 * under it; a padlock, a map not opened yet, is no link and has no name, only its condition. The
 * circle of an open map the search does not find stands dimmed by its colours mixed with `panel`,
 * never by opacity, and still opens its map. A strip whose every map is a padlock lies under a darker
 * layer on its picture alone. A strip longer than its area scrolls sideways in its own frame (D-331,
 * D-396): in the computer layout by the two arrows at the heading of its region, in the phone layout by
 * a drag, with a fade at each edge beyond which circles stand and the counter „jeszcze {n} →” of the
 * circles whose centre stands beyond the right edge. The circle of an open map with a figure the player
 * has not met carries a badge with a bust, and at each edge beyond which such a map stands a sign scrolls
 * to the nearest one and gives its circle the focus. A strip opens at the map the lines name, and,
 * while the screen stands and the pick over the maps does not change, stays where the player left it in the places the screen gives it through
 * `StripPlacesContext`. The first region of the data, with its heading and its strip, carries the mark the
 * first step of the tutorial lights up (D-521). The solved maps, the archetypes the player knows, the
 * layout and the text of the search come from the screen; the part holds only what a browser says of each scroll box. The part names no map,
 * region, resource or creature: every name comes from the data. Nothing here runs when the module is
 * imported.
 */
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { CSSProperties, RefObject } from "react";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { REGION_PICTURES } from "../sim/data/map-defs.js";
import type { RegionName } from "../sim/data/map-defs.js";
import { RESOURCES } from "../sim/data/resources.js";
import { PICTURE_PIXEL } from "../sim/data/scene.js";
import { ReactButton } from "./controls/react-button.js";
import { PADLOCK_ICON, SOMEBODY_ICON } from "./credits.js";
import { screenAddress } from "./screen-address.js";
import {
  countBeyondRightEdge,
  somebodyBeyond,
  stripLines,
} from "./strip-lines.js";
import { PRACTICE_WORDS, SOLVED_BY_OTHER_WORDS } from "./viewer-lines.js";
import type { Viewer } from "./viewer-lines.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import type { RegionStrip, StripCircle, StripLayout } from "./strip-lines.js";

export type RegionStripsProps = {
  /** The maps the player has solved, from the game state. */
  solvedMaps: readonly MapId[];
  /** The archetypes the player knows, from the game state, so those the player has met. */
  archetypes: readonly ArchetypeId[];
  /** The layout of the screen, which sets the geometry of each strip. */
  layout: StripLayout;
  /** The text typed in the search; a circle of an open map it does not find stands dimmed. */
  query: string;
  /** The character picked over the maps, or null or left out for the whole team (D-325, D-331). */
  viewer?: Viewer | null;
};

/**
 * The size of the picture of a region in its own pixels, which the strip draws at `PICTURE_PIXEL` times
 * each, 1344 × 200 px, never at a fractional scale (D-389, D-272). The stylesheet holds no length of it.
 */
const REGION_PICTURE = { width: 672, height: 100 } as const;

/**
 * The style that lays the picture of a region at twice its pixels: its file from the data of the regions
 * and its size, never a fractional scale, which the strip of the region and the top of the page of a map
 * both draw (D-272, D-389). The sheet gives the repeat sideways and the place of the picture.
 */
export function regionPictureStyle(region: RegionName): CSSProperties {
  return {
    backgroundImage: `url("/sprites/${REGION_PICTURES[region]}")`,
    backgroundSize: `${REGION_PICTURE.width * PICTURE_PIXEL}px ${REGION_PICTURE.height * PICTURE_PIXEL}px`,
  };
}

/**
 * Where the player left the strip of each region while the screen stands, by the key of the region and
 * the layout (D-331). The screen gives the strips one store through `StripPlacesContext`, so it ends
 * with the screen and a strip drawn anew, after „← Mapy” or another tab, stands where it was left.
 */
export type StripPlaces = {
  read(key: string): number | undefined;
  write(key: string, left: number): void;
  /** Forgets every place, so each strip drawn after it opens anew (D-331). */
  clear(): void;
};

/** A store of the places of strips that lives as long as the component that holds it. */
export function useStripPlaces(): StripPlaces {
  const [places] = useState<StripPlaces>(() => {
    const held = new Map<string, number>();
    return {
      read: (key) => held.get(key),
      write: (key, left) => void held.set(key, left),
      clear: () => held.clear(),
    };
  });
  return places;
}

/** The places the screen gives its strips; strips given none keep their places for as long as they are drawn. */
export const StripPlacesContext = createContext<StripPlaces | null>(null);

/** What a browser says of a scroll box: how far it is scrolled, how wide it is and how wide its content is. */
type Reading = { left: number; width: number; content: number };

/** A box that has no width yet, drawn out of the page: nothing is beyond its edges. */
const UNLAID: Reading = { left: 0, width: 0, content: 0 };

/** A few px of play at an end of a strip, since a browser gives a scroll in fractions of a pixel (the mockup's 4, `mapy.html` lines 290-291). */
const EDGE_PLAY = 4;

/** An arrow moves a strip by this share of its width: most of it, so that circles stay in sight to go by (mockup, line 296). */
const ARROW_SHARE = 0.7;

/** The circle a strip opens at stands this many steps from its left edge, so that the circle before it stands in sight (mockup, line 298). */
const OPENING_STEPS = 1.5;

const readingOf = (box: HTMLElement): Reading => ({
  left: box.scrollLeft,
  width: box.clientWidth,
  content: box.scrollWidth,
});

/** Puts a scroll box at `left` at once, though the stylesheet scrolls it smoothly: the strip is placed, not scrolled. */
function jump(box: HTMLElement, left: number): void {
  box.style.scrollBehavior = "auto";
  box.scrollLeft = left;
  box.style.scrollBehavior = "";
}

/** The scroll at which a strip opens at a map: that circle one and a half steps from the left edge, at most as far as the start. */
function scrollTo(strip: RegionStrip, mapId: MapId | null): number {
  const at = strip.circles.findIndex((circle) => circle.id === mapId);
  const circle = strip.circles[at];
  const first = strip.circles[0];
  const second = strip.circles[1];
  if (
    at <= 0 ||
    circle === undefined ||
    first === undefined ||
    second === undefined
  )
    return 0;
  return Math.max(0, circle.x - OPENING_STEPS * (second.x - first.x));
}

/** What the heading and the frame of a region read and call to scroll its strip. */
type StripScroll = {
  boxRef: RefObject<HTMLDivElement | null>;
  reading: Reading;
  /** Called with the scroll box at each scroll the browser reports. */
  scrolled(box: HTMLElement): void;
  /** Moves the strip by most of its width, to the right (1) or to the left (-1). */
  move(direction: 1 | -1): void;
};

/**
 * The scroll of the strip of one region. The box is laid out by the browser, outside React, so it is
 * read after the commit and again when it changes its width, and a strip drawn out of the page, as the
 * screen is, is placed when its width first comes. It is placed once: at the place the player left it,
 * or, where none was left, at the map it opens at, and after that only the player moves it (D-331).
 */
function useStripScroll(
  strip: RegionStrip,
  key: string,
  places: StripPlaces,
): StripScroll {
  const boxRef = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState<Reading>(UNLAID);
  const [opening] = useState(() => scrollTo(strip, strip.openAt));
  const placed = useRef(false);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (box === null) return;
    const measure = () => {
      if (!placed.current && box.clientWidth > 0) {
        placed.current = true;
        jump(box, places.read(key) ?? opening);
        places.write(key, box.scrollLeft);
      }
      setReading(readingOf(box));
    };
    measure();
    const Observer = box.ownerDocument.defaultView?.ResizeObserver;
    if (Observer === undefined) return;
    const observer = new Observer(measure);
    observer.observe(box);
    return () => {
      observer.disconnect();
    };
  }, [key, opening, places]);

  return {
    boxRef,
    reading,
    scrolled(box) {
      if (placed.current) places.write(key, box.scrollLeft);
      setReading(readingOf(box));
    },
    move(direction) {
      const box = boxRef.current;
      if (box !== null)
        box.scrollLeft += direction * ARROW_SHARE * box.clientWidth;
    },
  };
}

/** How far the strip can be scrolled, from its start to its end. */
const reachOf = ({ width, content }: Reading) => Math.max(0, content - width);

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

/** What a reader of the screen hears of each state of a circle that stands in no padlock. */
const STATE_WORDS = {
  solved: "Rozwiązana",
  other: SOLVED_BY_OTHER_WORDS,
  waiting: "Czeka",
} as const;

/** What stands in the circle of a solved or waiting map: „✓”, the icon of the attacker, or „●” (D-331). */
function Disc({ circle }: { circle: StripCircle }) {
  const solved = circle.state === "solved" || circle.state === "other";
  const state = STATE_WORDS[circle.state as keyof typeof STATE_WORDS];
  return (
    <span
      className="region-disc"
      role="img"
      aria-label={circle.somebody ? `${state}, ktoś tu jest` : state}
    >
      {solved ? (
        "✓"
      ) : circle.icon === null ? (
        "●"
      ) : (
        <IconMask name={circle.icon} />
      )}
      {circle.somebody ? (
        <span className="region-somebody" aria-hidden="true">
          <IconMask name={SOMEBODY_ICON.icon} />
        </span>
      ) : null}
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
      data-map={circle.id}
      style={place}
    >
      <Disc circle={circle} />
      <span className="region-label">{circle.name}</span>
      {circle.practice ? (
        <span className="region-practice">{PRACTICE_WORDS}</span>
      ) : null}
    </a>
  );
}

/**
 * Gives the circle `target` of the strip in `box` the focus, without the browser's own scroll to it,
 * and scrolls the strip to it as the strip opens at a map (D-331).
 */
function scrollToSomebody(
  box: HTMLElement | null,
  strip: RegionStrip,
  target: StripCircle,
): void {
  if (box === null) return;
  box
    .querySelector<HTMLElement>(`[data-map="${target.id}"]`)
    ?.focus({ preventScroll: true });
  box.scrollLeft = scrollTo(strip, target.id);
}

/** The strip: the picture at twice its pixels repeated sideways, the dashed path and the circles. */
function Strip({
  strip,
  query,
  scroll,
}: {
  strip: RegionStrip;
  query: string;
  scroll: StripScroll;
}) {
  const picture = regionPictureStyle(strip.region);
  const points = strip.circles
    .map((circle) => `${circle.x},${circle.y}`)
    .join(" ");
  const { reading } = scroll;
  const reach = reachOf(reading);
  const beyond =
    reading.width > 0
      ? countBeyondRightEdge(strip.circles, reading.left, reading.width)
      : 0;
  const somebody =
    reading.width > 0
      ? somebodyBeyond(strip.circles, reading.left, reading.width)
      : { left: null, right: null };
  return (
    <div className="region-frame">
      {(["left", "right"] as const).map((side) => {
        const target = somebody[side];
        return target === null ? null : (
          <ReactButton
            key={side}
            kind="edge-sign"
            side={side}
            icon={SOMEBODY_ICON.icon}
            label="Przewiń: ktoś tu jest"
            onClick={() =>
              scrollToSomebody(scroll.boxRef.current, strip, target)
            }
          />
        );
      })}
      <div
        className="region-scroll"
        ref={scroll.boxRef}
        onScroll={(event) => scroll.scrolled(event.currentTarget)}
      >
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
      {reading.left > EDGE_PLAY ? (
        <span className="region-fade left" aria-hidden="true" />
      ) : null}
      {reading.left < reach - EDGE_PLAY ? (
        <span className="region-fade right" aria-hidden="true" />
      ) : null}
      {beyond > 0 ? (
        <span className="region-more">{`jeszcze ${beyond} →`}</span>
      ) : null}
    </div>
  );
}

/**
 * The two arrows at the heading of a region in the computer layout, inactive at the end the strip stands
 * at (D-331). An arrow that goes inactive under the player's focus, because the step it made reached
 * that end, hands the focus to the other arrow, which stands nearest, and never to the page, whose
 * focus would send a player of the keyboard back to the top of the screen.
 */
function Arrows({ scroll }: { scroll: StripScroll }) {
  const { reading } = scroll;
  const atStart = reading.left <= EDGE_PLAY;
  const atEnd = reading.left >= reachOf(reading) - EDGE_PLAY;
  const left = useRef<HTMLButtonElement>(null);
  const right = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const held = left.current?.ownerDocument.activeElement;
    if (atEnd && held === right.current) left.current?.focus();
    else if (atStart && held === left.current) right.current?.focus();
  });
  return (
    <span className="region-arrows">
      <ReactButton
        text="‹"
        variant="square"
        label="W lewo"
        disabled={atStart}
        buttonRef={left}
        onClick={() => scroll.move(-1)}
      />
      <ReactButton
        text="›"
        variant="square"
        label="W prawo"
        disabled={atEnd}
        buttonRef={right}
        onClick={() => scroll.move(1)}
      />
    </span>
  );
}

/** One region: its heading with the counter, the bar and, in the computer layout, the arrows, and under them its strip (D-325). */
function Region({
  strip,
  layout,
  query,
  places,
  first,
  owner,
}: {
  strip: RegionStrip;
  layout: StripLayout;
  query: string;
  places: StripPlaces;
  /** Whether this is the first region of the data, which the first step of the tutorial lights up (D-521). */
  first: boolean;
  /** „Kuba: ” before the counter, which says whose it is, or empty for the whole team (D-325). */
  owner: string;
}) {
  const counter = `${owner}${strip.solved} z ${strip.total}`;
  const scroll = useStripScroll(strip, `${layout}:${strip.region}`, places);
  return (
    <section
      className={strip.dimmed ? "region locked-all" : "region"}
      {...(first ? { [TUTORIAL_MARKS.element]: "mapsRegionStrip" } : {})}
    >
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
        {layout === "computer" ? <Arrows scroll={scroll} /> : null}
      </div>
      <Strip strip={strip} query={query} scroll={scroll} />
    </section>
  );
}

/** The strips of every region of the data, in the order of the data, for the solved maps and the layout. */
export function RegionStrips({
  solvedMaps,
  archetypes,
  layout,
  query,
  viewer = null,
}: RegionStripsProps) {
  const { regions } = stripLines(solvedMaps, layout, archetypes, viewer);
  const own = useStripPlaces();
  const places = useContext(StripPlacesContext) ?? own;
  return (
    <div
      className={layout === "phone" ? "region-strips phone" : "region-strips"}
    >
      {regions.map((strip, place) => (
        <Region
          // A strip of another pick is a new one, which opens anew (D-331).
          key={`${layout}:${strip.region}:${viewer?.id ?? "team"}`}
          owner={viewer === null ? "" : `${viewer.name}: `}
          first={place === 0}
          strip={strip}
          layout={layout}
          query={query}
          places={places}
        />
      ))}
    </div>
  );
}
