/**
 * The card of the drawing of the map, of the goods of the world: under „Rysunek mapy” the drawing of
 * the game map, the line of the marked tile under it and, in the computer layout, „Powiększ” in the row
 * of the heading, which opens the same two large in a window in the middle of the screen (D-1100). The
 * marked tile is the screen's, so the two drawings, their lines and the table of revealed tiles mark
 * one tile. On a journey the card of the computer layout is „Okolica”, the surroundings of the
 * character, and its window „Cały odkryty świat”, all that is known of the world with the legend of its
 * lands, which the card of the phone layout holds itself, in a frame the player pans (D-1476, D-1595).
 * Each of them gives the way from the camp. Whether the window stands is a state of this card; the
 * screen tells it through its `ref` that the player has left, and the card closes the window itself
 * where the phone layout or the end-of-run window leaves it no place. Nothing runs when the module is
 * imported.
 */
import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
  type RefObject,
} from "react";
import { JOURNEY_LANDS, LANDS } from "../sim/data/lands.js";
import { shownRun } from "../sim/outing.js";
import { ReactButton } from "./controls/react-button.js";
import { journeyStanding } from "../sim/journey-tiles.js";
import { fromCampText } from "./journey-words.js";
import { JourneyWorldFrame } from "./journey-world-frame.js";
import { OverScreen } from "./over-screen.js";
import { TerrainDrawing } from "./terrain-drawing.js";
import { longestTileLine, tileLine } from "./tile-list.js";
import type { GameJourney, GameState } from "../sim/types.js";

const CAPTION = "Rysunek mapy";
const SURROUNDINGS_CAPTION = "Okolica";
const WORLD_CAPTION = "Cały odkryty świat";

/** How many times its size in the phone layout a tile of a journey grows to in the window (D-1100). */
const LARGEST_IN_WINDOW = 2;

/** What the screen may ask of the card from outside a drawing of it. */
export type MapCardHandle = {
  /** Closes the window of the large map; nothing where none stands. */
  close: () => void;
};

/** What a drawing of the map and its line take from the screen; every render gives it whole. */
type MapViewProps = {
  /** The game state with its map run. */
  state: GameState;
  /** The key of the marked tile, „col,row”, or null. */
  hovered: string | null;
  onHover: (key: string | null) => void;
  onTap: (key: string | null) => void;
};

/** The journey the state shows, or null where it shows a map run or none. */
function journeyOf(state: GameState): GameJourney | null {
  const run = shownRun(state);
  return run !== null && "world" in run ? run : null;
}

/** „16 kafelków od obozu”: how far from the camp the character of a journey is, as the header says it. */
function FromCamp({ journey }: { journey: GameJourney }) {
  return (
    <p className="journey-distance">
      {fromCampText(journeyStanding(journey).tilesToCamp)}
    </p>
  );
}

/** The legend of the colours of the lands under the drawing of the whole world of a journey. */
function LandLegend() {
  return (
    <ul className="land-legend">
      {JOURNEY_LANDS.map((land) => (
        <li key={land}>
          <span className={`land-swatch land-${land}`} aria-hidden="true" />
          {LANDS[land].name}
        </li>
      ))}
    </ul>
  );
}

/**
 * The window of the large map. A drawing taken off the page under the cursor sends no pointerleave,
 * so the window, however it goes, takes the mark of the tile the cursor stood on in it along.
 */
function MapWindow({
  state,
  hovered,
  onHover,
  onTap,
  opener,
  onClose,
}: MapViewProps & {
  opener: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}) {
  const underCursor = useRef<string | null>(null);
  useEffect(
    () => () => {
      if (underCursor.current !== null) onHover(null);
    },
    [onHover],
  );
  const line = tileLine(state, hovered);
  const journey = journeyOf(state);
  const caption = journey === null ? CAPTION : WORLD_CAPTION;
  return (
    <OverScreen
      opener={opener}
      label={caption}
      onClose={onClose}
      place="middle"
      closeButton
      takesFocus
      className={
        journey === null ? "map-window" : "map-window journey-map-window"
      }
    >
      <h2 className="map-window-heading">{caption}</h2>
      {journey === null ? null : <FromCamp journey={journey} />}
      <div className="map-window-drawing">
        <TerrainDrawing
          state={state}
          hovered={hovered}
          onHover={(key) => {
            underCursor.current = key;
            onHover(key);
          }}
          onTap={onTap}
          largest={journey === null ? undefined : LARGEST_IN_WINDOW}
        />
      </div>
      {journey === null ? null : <LandLegend />}
      {/* The line keeps its room while empty, so the drawing keeps its size under the cursor. */}
      <p className="tile-line">{line}</p>
    </OverScreen>
  );
}

/** The card of the drawing of the map, with the way to the large map in the computer layout. */
export function MapCard({
  state,
  hovered,
  onHover,
  onTap,
  phone,
  covered,
  hidden,
  ref,
}: MapViewProps & {
  /** Whether the card is `hidden`, kept in the page. */
  hidden: boolean;
  phone: boolean;
  /** Whether the end-of-run window stands over the screen. */
  covered: boolean;
  ref: Ref<MapCardHandle>;
}) {
  const [open, setOpen] = useState(false);
  // Closed rather than set aside, so that only „Powiększ” opens the window again (D-1100).
  if (open && (phone || covered)) setOpen(false);
  useImperativeHandle(ref, () => ({ close: () => setOpen(false) }), []);
  const opener = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLElement>(null);
  // The button and the window leave the page in the phone layout; the focus they held would fall
  // to the page.
  const wasPhone = useRef(phone);
  useEffect(() => {
    if (
      phone &&
      !wasPhone.current &&
      document.activeElement === document.body
    ) {
      card.current
        ?.closest<HTMLElement>(".run-screen")
        ?.focus({ preventScroll: true });
    }
    wasPhone.current = phone;
  }, [phone]);
  const line = tileLine(state, hovered);
  const journey = journeyOf(state);
  const caption =
    journey === null ? CAPTION : phone ? WORLD_CAPTION : SURROUNDINGS_CAPTION;
  return (
    <section ref={card} className="card world-map" hidden={hidden}>
      <div className="world-map-heading">
        <h3 className="part-name">{caption}</h3>
        {phone ? null : (
          <ReactButton
            text="Powiększ"
            variant="small"
            expanded={open}
            buttonRef={opener}
            onClick={() => setOpen((now) => !now)}
          />
        )}
      </div>
      {journey !== null && phone ? (
        <>
          <FromCamp journey={journey} />
          <JourneyWorldFrame
            key={journey.world.seed}
            journey={journey}
            label={WORLD_CAPTION}
            hidden={hidden}
            covered={covered}
            onTap={onTap}
          >
            {(onTapOfFrame) => (
              <TerrainDrawing
                state={state}
                hovered={hovered}
                onHover={onHover}
                onTap={onTapOfFrame}
                arrow
                aroundCamp
              />
            )}
          </JourneyWorldFrame>
          <LandLegend />
        </>
      ) : (
        <>
          <div className="world-drawing">
            <TerrainDrawing
              state={state}
              hovered={hovered}
              onHover={onHover}
              onTap={onTap}
              scope="surroundings"
              arrow
            />
          </div>
          {journey === null ? null : <FromCamp journey={journey} />}
        </>
      )}
      {/* The stylesheet keeps the room of the longest line in the computer layout alone. */}
      {line === null ? null : (
        <p
          className="tile-line"
          data-longest={phone ? undefined : longestTileLine(state)}
        >
          <span>{line}</span>
        </p>
      )}
      {open ? (
        <MapWindow
          state={state}
          hovered={hovered}
          onHover={onHover}
          onTap={onTap}
          opener={opener}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </section>
  );
}
