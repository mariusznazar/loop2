/**
 * The place of the scene on the screen of a map run (D-320 to D-322, D-349, D-551, D-552): while the
 * canvas of the scene's host shows the scene, the elements of the page over it, which are the flying
 * icon on its plaque, the plaques of a discovery and the badge over the character's head; otherwise
 * the still picture of the landscape of the map's kind, and under it, where the scene cannot be drawn,
 * the sentence that says so. The component draws no part of the scene itself: it hands the host the
 * empty place and each reading of the game, and puts the page elements where the host's last frame has
 * them, as percentages of the frame, with no animation of their own.
 *
 * The scene is a picture: no element of it takes the keyboard or a click and it is hidden from
 * assistive technology (D-321), and no text stands on it but the words of the badge. The sentence
 * stands outside the hidden part. Nothing runs when the module is imported.
 */
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { CSSProperties, RefObject } from "react";
import { SCENE } from "../sim/data/scene.js";
import type { GameEvent } from "../sim/run.js";
import type { GameState } from "../sim/types.js";
import type { SceneElements, SceneHost } from "./scene-host.js";
import { sceneDrawing, standingOf } from "./scene-picture.js";
import type { SceneBadge, SceneDrawing } from "./scene-picture.js";
import { percent } from "./scene-sheet.js";

export type SceneViewProps = {
  /** The host that owns the canvas of the scene and says where the page elements stand. */
  host: SceneHost;
  /** The game state the scene shows; nothing is drawn while it holds no map run. */
  state: GameState;
  /** The events of the simulation call that returned `state`; none where drawn again from that call. */
  events?: readonly GameEvent[];
  /** The address of the still picture of the map's kind, which comes with the game's code (D-552). */
  stillPicture: string;
};

/** Events of no simulation call, one value, so the host sees no new ones. */
const NO_EVENTS: readonly GameEvent[] = [];

const NOT_DRAWN = "Nie da się teraz pokazać animacji, ale gra działa dalej.";

/** An icon drawn as a mask, in the colour of the text of what holds it (D-43). */
function Icon({ href }: { href: string }) {
  return (
    <span
      className="icon-mask"
      aria-hidden="true"
      style={{ "--icon": `url("${href}")` } as CSSProperties}
    />
  );
}

/**
 * How far a box `width` wide whose left edge stands at `left` in a frame `frame` wide must move to lie
 * inside it with at least `gap` left to each edge: to the right by what it lacks on the left, to the
 * left by what it lacks on the right, and not at all where it keeps the gap.
 */
function inwardShift(
  left: number,
  width: number,
  frame: number,
  gap: number,
): number {
  if (left < gap) return gap - left;
  const over = left + width + gap - frame;
  return over > 0 ? -over : 0;
}

/** The step of the spacing scale left between the badge and an edge of the frame, in px. */
function edgeGap(badge: HTMLElement): number {
  const styles = badge.ownerDocument.defaultView?.getComputedStyle(badge);
  const step = Number.parseFloat(styles?.getPropertyValue("--space-xs") ?? "");
  return Number.isNaN(step) ? 0 : step;
}

/**
 * Moves the badge inward where its place over the character would cut it at the edge of the frame or put
 * it against that edge, so its words are read where the player looks (D-320). The move is the badge's own `translate`.
 */
function keepInFrame(badge: HTMLElement | null): void {
  const carrier = badge?.parentElement;
  const frame = badge?.closest<HTMLElement>(".scene");
  if (!badge || !carrier || !frame) return;
  const shift = inwardShift(
    carrier.offsetLeft + badge.offsetLeft,
    badge.offsetWidth,
    frame.clientWidth,
    edgeGap(badge),
  );
  if (shift === 0) badge.style.removeProperty("translate");
  else badge.style.setProperty("translate", `${shift}px 0`);
}

/**
 * Keeps the badge of `ref` inside the frame: after every commit, as its words and place change, and
 * where the window is resized, which changes the frame while the clock may stand.
 */
function useKeptInFrame(ref: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => keepInFrame(ref.current));
  useEffect(() => {
    const view = ref.current?.ownerDocument.defaultView;
    if (!view) return;
    const place = () => keepInFrame(ref.current);
    view.addEventListener("resize", place);
    return () => view.removeEventListener("resize", place);
  }, [ref]);
}

/** The badge over the character's head: the icon of the action, its words and the progress bar. */
function Badge({ badge }: { badge: SceneBadge }) {
  const ref = useRef<HTMLDivElement>(null);
  useKeptInFrame(ref);
  return (
    <div ref={ref} className="scene-badge">
      <Icon href={badge.href} />
      <span className="scene-badge-words">{badge.words}</span>
      <span className="scene-badge-bar">
        <span
          className="scene-badge-fill"
          style={{ "--progress": badge.progress } as CSSProperties}
        />
      </span>
    </div>
  );
}

/**
 * The page elements over the canvas at the places of the frame last drawn, from the bottom: the flying
 * icon, the plaques of a discovery, then the badge. The badge's carrier is as wide as the frame with
 * its middle at the badge's point, so the badge is centred on it by the layout alone.
 */
function PageElements({
  elements,
  badge,
  badgeKey,
}: {
  elements: SceneElements;
  badge: SceneBadge | null;
  /** One value for one action, so its bar fills on, and another for the next, which starts empty. */
  badgeKey: string;
}) {
  const at = (x: number, y: number) => ({
    left: percent(x, SCENE.width),
    top: percent(y, SCENE.height),
  });
  const { flight, plaques } = elements;
  return (
    <>
      {flight === null ? null : (
        <div
          className="scene-flight-plaque"
          style={{ ...at(flight.x, flight.y), opacity: flight.opacity }}
        >
          <Icon href={flight.href} />
        </div>
      )}
      {plaques.map((plaque) => (
        <div
          key={plaque.href}
          className="scene-discovery-plaque"
          style={{ ...at(plaque.x, plaque.y), opacity: plaque.opacity }}
        >
          <Icon href={plaque.href} />
        </div>
      ))}
      {badge === null || elements.badge === null ? null : (
        <div
          className="scene-badge-carrier"
          style={at(elements.badge.x - SCENE.width / 2, elements.badge.y)}
        >
          <Badge key={badgeKey} badge={badge} />
        </div>
      )}
    </>
  );
}

/** How many map runs the events have started since the component came, one per „Restart”. */
function useMapRunStarts(events: readonly GameEvent[]): number {
  const [kept, setKept] = useState({ events, count: 0 });
  if (kept.events === events) return kept.count;
  const started = events.some((event) => event.kind === "mapRunStarted");
  const count = kept.count + (started ? 1 : 0);
  setKept({ events, count });
  return count;
}

/**
 * The description of the scene for one render; null where the scene's code cannot give it, since its
 * error must not reach React, which would take the whole screen down (D-551). The host reads the same
 * state in the layout effect under its guard, so the fault ends there in `scene-error` with its line.
 */
function drawingOf(state: GameState): SceneDrawing | null {
  try {
    return sceneDrawing(state);
  } catch {
    return null;
  }
}

/**
 * The scene. The canvas is drawn by the host in its place before the host says `drawn`, so the still
 * picture goes only where the scene stands already; no page element is drawn in any other condition.
 */
export function SceneView({
  host,
  state,
  events = NO_EVENTS,
  stillPicture,
}: SceneViewProps) {
  const { condition } = useSyncExternalStore(host.subscribe, host.snapshot);
  const elements = useSyncExternalStore(host.subscribeElements, host.elements);
  const starts = useMapRunStarts(events);
  // A ref callback, so the place is given to the host before the layout effect that reads.
  const attach = useCallback(
    (place: HTMLDivElement | null) =>
      place === null ? undefined : host.attach(place),
    [host],
  );
  useLayoutEffect(() => {
    host.read(state, events);
  }, [host, state, events]);

  const { run } = state;
  if (run === null) return null;
  const standing = standingOf(state, run);
  // The drawing only where the canvas shows the scene of this state.
  const drawing = condition === "drawn" ? drawingOf(state) : null;
  const drawn = drawing !== null;
  return (
    <>
      <div
        className="scene scene-view"
        aria-hidden="true"
        data-standing={standing}
      >
        {drawn ? null : (
          <img
            className="scene-still"
            // A page given no address has none to load, and an empty one React reports as an error.
            src={stillPicture || undefined}
            alt=""
            decoding="sync"
          />
        )}
        <div
          className="scene-picture"
          data-paused={drawn && standing === "paused" ? "" : undefined}
        >
          <div ref={attach} className="scene-canvas-place" />
          {drawing !== null && elements !== null ? (
            <PageElements
              elements={elements}
              badge={drawing.badge}
              badgeKey={`${starts}-${state.run?.current?.startMinute}`}
            />
          ) : null}
        </div>
      </div>
      {condition === "not-drawn" ? (
        <p className="scene-note">{NOT_DRAWN}</p>
      ) : null}
    </>
  );
}
