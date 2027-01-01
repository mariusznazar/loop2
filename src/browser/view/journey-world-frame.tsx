/**
 * The frame of the whole discovered world of a journey in the phone layout (D-1595): tiles of one size in
 * a box of a constant height that the browser scrolls each way, so a finger, a wheel and a scrollbar pan
 * it and, where nothing is left to pan, scroll the page. It stands on the character and follows every
 * step at once; a scroll of the player's stops that, and „Pokaż postać” in the frame, a return to the tab
 * and a new journey, which the screen gives a frame of its own by its `key`, start it again.
 *
 * The box scrolls only as far as `reachFrom` says, from the place where it came to rest, and a scroll that
 * leads past every tile shows the nearest ones still (`held`). React draws the world around the middle
 * of the camp, which stands at a place of its own in the scrolled box; the size of that box, this place
 * and the scroll belong together, so the frame alone writes the three, in `place`. Nothing runs when the
 * module is imported.
 */
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { hexCenter } from "../sim/hex.js";
import type { GameJourney } from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import {
  held,
  joiningPoints,
  reachFrom,
  type Point,
  type Reach,
} from "./journey-pan.js";
import { TILE_SIZE } from "./terrain-picture.js";
import { seenTiles } from "./tile-list.js";

/** How long the scroll stands still before the frame counts as at rest, in milliseconds. */
const REST_MS = 150;

/** How far a finger may slide and still tap, in pixels. */
const TAP_SLIDE = 10;

/** The world as the frame goes along it: the middles of the drawn tiles and the points that join them. */
function worldPoints(journey: GameJourney): { tiles: Point[]; stops: Point[] } {
  const seen = seenTiles(journey);
  const middle = (tile: (typeof seen)[number]) => hexCenter(tile.at, TILE_SIZE);
  const { at } = journey.character;
  const tiles = seen.map(middle);
  // The hidden tiles beside a revealed one join nothing, so only the revealed ones are joined.
  const revealed = seen.filter((tile) => tile.revealed).map(middle);
  return {
    tiles,
    stops: [
      ...tiles,
      ...joiningPoints([...revealed, hexCenter(at, TILE_SIZE)]),
    ],
  };
}

export type JourneyWorldFrameProps = {
  journey: GameJourney;
  /** The name of the frame for a reader of the screen. */
  label: string;
  /** Whether the frame is out of sight, with the card that holds it. */
  hidden: boolean;
  /** Whether it is so only because the window at the end of the journey covers the screen. */
  covered: boolean;
  /** Called with what the drawing gives for a tap, save for the lift of a finger that slid. */
  onTap: (key: string | null) => void;
  /** Draws the world around the middle of the camp, with the tap it is to use. */
  children: (onTap: (key: string | null) => void) => ReactNode;
};

export function JourneyWorldFrame({
  journey,
  label,
  hidden,
  covered,
  onTap,
  children,
}: JourneyWorldFrameProps) {
  const [following, setFollowing] = useState(true);
  // The player left the tab, so the frame follows again when they come back.
  if (hidden && !covered && !following) setFollowing(true);

  const frame = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const camp = useRef<HTMLDivElement>(null);
  /** Where the frame stands and how far it may go from there; null until it is first placed. */
  const stands = useRef<{ at: Point; reach: Reach } | null>(null);
  /** The scroll the frame last gave the box itself. */
  const own = useRef<Point>({ x: 0, y: 0 });
  const world = useRef<ReturnType<typeof worldPoints> | null>(null);
  /** The timer that waits for a scroll of the player's to come to rest. */
  const resting = useRef<number | null>(null);
  const touched = useRef(false);
  const latest = useRef(journey);
  useLayoutEffect(() => {
    latest.current = journey;
  });

  const half = (box: HTMLDivElement): Point => ({
    x: box.clientWidth / 2,
    y: box.clientHeight / 2,
  });

  /** Puts the middle of the camp where the frame, standing at `at`, holds a tile. */
  function drawAt(at: Point, reach: Reach): void {
    if (!frame.current || !camp.current || !world.current) return;
    const shown = held(world.current.tiles, at, half(frame.current));
    const x = (reach.right + reach.left) / 2 - (at.x - shown.x);
    const y = (reach.bottom + reach.top) / 2 - (at.y - shown.y);
    camp.current.style.left = `calc(50% - ${x}px)`;
    camp.current.style.top = `calc(50% - ${y}px)`;
  }

  /** Puts the frame at `at`, or at the nearest place that holds a stop, and sets how far it may go. */
  function place(at: Point): void {
    const box = frame.current;
    if (!box || !field.current || !world.current) return;
    const { stops, tiles } = world.current;
    const nearest = held(stops, at, half(box));
    const place = { x: Math.round(nearest.x), y: Math.round(nearest.y) };
    const shown = held(tiles, place, half(box));
    const reach = reachFrom(stops, place, shown, half(box));
    stands.current = { at: place, reach };
    field.current.style.width = `calc(100% + ${reach.right - reach.left}px)`;
    field.current.style.height = `calc(100% + ${reach.bottom - reach.top}px)`;
    drawAt(place, reach);
    box.scrollLeft = place.x - reach.left;
    box.scrollTop = place.y - reach.top;
    // Read back, since a browser keeps the scroll in steps of its own.
    own.current = { x: box.scrollLeft, y: box.scrollTop };
  }

  function stopResting(): void {
    if (resting.current !== null) window.clearTimeout(resting.current);
    resting.current = null;
  }

  /** After the player's scroll has come to rest, sets how far the frame may go from where it stands. */
  function restSoon(): void {
    stopResting();
    resting.current = window.setTimeout(() => {
      resting.current = null;
      settle.current();
    }, REST_MS);
  }

  function onScroll(): void {
    const box = frame.current;
    if (!box || stands.current === null || hidden) return;
    // The frame's own scroll comes back as an event too, and is no pan.
    const { x, y } = own.current;
    if (following && box.scrollLeft === x && box.scrollTop === y) return;
    const { reach } = stands.current;
    const now = {
      x: reach.left + box.scrollLeft,
      y: reach.top + box.scrollTop,
    };
    stands.current = { at: now, reach };
    drawAt(now, reach);
    setFollowing(false);
    restSoon();
  }

  const { at } = journey.character;
  const { revealed } = journey.world;
  // The effects below read the last render through this, so that a game minute that moved nothing sets
  // none of them anew.
  const settle = useRef(() => {});
  useLayoutEffect(() => {
    settle.current = () => {
      // A frame that is not laid out holds no tile; it comes here again once it has a size.
      if (hidden || frame.current?.clientWidth === 0) return;
      // A scroll under way sets how far the frame may go once it rests.
      const scrolls = touched.current || resting.current !== null;
      if (following) place(hexCenter(at, TILE_SIZE));
      else if (!scrolls && stands.current !== null) place(stands.current.at);
    };
  });
  // The world or the character has changed, or the frame came into sight: a frame that follows goes to
  // the character, another keeps its place in the world, which a growing world does not move.
  useLayoutEffect(() => {
    if (hidden) return;
    world.current = worldPoints(latest.current);
    if (following) stopResting();
    settle.current();
  }, [revealed, at.q, at.r, hidden, following]);

  // A frame of another size holds other tiles, and the screen of a journey is built before it stands in
  // the page, where it gets its size.
  useEffect(() => {
    const box = frame.current;
    const Observer = box?.ownerDocument.defaultView?.ResizeObserver;
    if (!box || Observer === undefined) return;
    const observer = new Observer(() => settle.current());
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  useEffect(() => stopResting, []);

  // A drag the browser takes for a scroll sends no lift of the finger, but one that had nothing to
  // scroll does.
  const pressed = useRef<Point | null>(null);
  const slid = useRef(false);
  const onPointerUp = (event: PointerEvent): void => {
    const from = pressed.current;
    slid.current =
      from !== null &&
      Math.hypot(event.clientX - from.x, event.clientY - from.y) > TAP_SLIDE;
  };
  const lifted = (): void => {
    touched.current = false;
    if (!following) restSoon();
  };

  return (
    <div className="journey-world">
      <div
        ref={frame}
        className="journey-world-frame"
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={onScroll}
        onTouchStart={() => {
          touched.current = true;
        }}
        onTouchEnd={lifted}
        onTouchCancel={lifted}
        onPointerDownCapture={(event) => {
          pressed.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUpCapture={onPointerUp}
      >
        <div ref={field} className="journey-world-field">
          <div ref={camp} className="journey-world-camp">
            {children((key) => {
              if (!slid.current) onTap(key);
            })}
          </div>
        </div>
      </div>
      {following ? null : (
        <div className="journey-world-back">
          <ReactButton
            text="Pokaż postać"
            onClick={() => {
              // The button goes, and the focus it held would fall to the page.
              frame.current?.focus({ preventScroll: true });
              setFollowing(true);
            }}
          />
        </div>
      )}
    </div>
  );
}
