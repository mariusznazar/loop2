/**
 * The camp picture of Siedziba with its close-up (D-1690, D-1691): the painted picture of the whole
 * camp with a control over each character, and the chosen one from close beside it, or under it in the
 * phone layout, with its name, its archetype, the line of the camp and the ways to the others and to
 * its screen. It keeps what the picture remembers beside the game state and the chosen character, and
 * it owns the painter of `camp-canvas.ts`: it shows the painter nothing while Siedziba or the page is
 * not shown. The still ground lies under the canvases, which stay clear until the pictures have come
 * and where they cannot be painted. Nothing runs when the module is imported.
 */
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { ARCHETYPES } from "../sim/data/archetypes.js";
import { CAMP_PICTURE } from "../sim/data/camp-scene.js";
import type { CharacterId, GameState } from "../sim/types.js";
import { createCampPainter } from "./camp-canvas.js";
import { keptChoice, pressedCharacter, steppedChoice } from "./camp-choice.js";
import {
  campFigures,
  NO_CAMP_MEMORY,
  readCamp,
  type CampFigure,
  type CampMemory,
} from "./camp-figures.js";
import { campLine } from "./camp-lines.js";
import { campCloseUp, campFigureBox } from "./camp-scene.js";
import { inCamp } from "./character-status.js";
import { ReactButton } from "./controls/react-button.js";
import { phoneLayout } from "./over-screen.js";
import { REDUCED_MOTION, watchedQuery, watchedTab } from "./page-watch.js";
import { loadPicture } from "./scene-pictures.js";
import { spriteOf } from "./scene-sprite.js";
import { screenAddress } from "./screen-address.js";

/** The pixels of the page to one of the drawing, where the picture is drawn large. */
const LARGE = 2;

function watchWindow(changed: () => void): () => void {
  window.addEventListener("resize", changed);
  return () => window.removeEventListener("resize", changed);
}

const watchMotion = (changed: () => void) =>
  watchedQuery(window, REDUCED_MOTION).watch(changed);

const motionReduced = () => watchedQuery(window, REDUCED_MOTION).value();

const watchVisibility = (changed: () => void) =>
  watchedTab(document).watch(changed);

const pageHidden = () => !watchedTab(document).value();

const now = () => window.performance.now();

/** The width of the content the element stands in, as the page measures it. */
function useWidth(element: { current: HTMLElement | null }): number {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const measure = () => setWidth(element.current?.clientWidth ?? 0);
    measure();
    const stop = watchWindow(measure);
    // A scrollbar that comes narrows the content with no resize of the window.
    const sizes = window.ResizeObserver && new window.ResizeObserver(measure);
    if (element.current) sizes?.observe(element.current);
    return () => {
      stop();
      sizes?.disconnect();
    };
  }, [element]);
  return width;
}

/** What the screen read last, with what the picture remembers and who is chosen. */
type Reading = {
  state: GameState | null;
  visit: number | null;
  hidden: boolean;
  phone: boolean;
  /** The characters of the team, by which the next one after a leaving is found. */
  team: readonly CharacterId[];
  memory: CampMemory;
  /** The characters at their places, over which the controls lie. */
  figures: readonly CampFigure[];
  chosen: CharacterId | null;
};

const UNREAD: Reading = {
  state: null,
  visit: null,
  hidden: false,
  phone: false,
  team: [],
  memory: NO_CAMP_MEMORY,
  figures: [],
  chosen: null,
};

type Inputs = Pick<Reading, "visit" | "hidden" | "phone"> & {
  state: GameState;
};

/** The reading after `before`: a new visit is an entering, which chooses anew. */
function readingAfter(before: Reading, inputs: Inputs): Reading {
  const { state, visit, hidden, phone } = inputs;
  const entered = visit !== null && visit !== before.visit;
  const shown = visit !== null && !hidden;
  const screen = !shown ? "hidden" : entered ? "entered" : "shown";
  const memory = readCamp(before.memory, state, screen, now());
  const team = state.team.characters.map(({ id }) => id);
  const chosen = keptChoice(
    entered ? null : before.chosen,
    entered ? [] : before.team,
    team.filter((id) => inCamp(state, id)),
    phone,
  );
  // A screen not shown keeps its controls, so that no focus is lost while the page is hidden.
  const figures = shown
    ? campFigures(memory, 0, { reducedMotion: true })
    : before.figures;
  return { ...inputs, team, memory, figures, chosen };
}

/**
 * The still forest under a canvas, as the painter lays it: drawn `scale` times, from the point
 * `left`, `top` of the picture.
 */
function Ground({
  scale,
  left = 0,
  top = 0,
}: {
  scale: number;
  left?: number;
  top?: number;
}) {
  const { picture, up, repeatedRows } = CAMP_PICTURE.ground;
  const repeated = CAMP_PICTURE.height - up - (picture.height - repeatedRows);
  return (
    <div className="camp-view-ground">
      {[repeated, -up].map((y) => (
        <img
          key={y}
          src={spriteOf(picture).href}
          alt=""
          draggable={false}
          style={{
            left: -left * scale,
            top: (y - top) * scale,
            width: picture.width * scale,
            height: picture.height * scale,
          }}
        />
      ))}
    </div>
  );
}

/** The part of the picture about the chosen character, in its canvas. */
function Near({
  figure,
  canvas,
}: {
  figure: CampFigure | undefined;
  canvas: (node: HTMLCanvasElement | null) => void;
}) {
  const { width, height, scale } = CAMP_PICTURE.closeUp;
  const size = { width: width * scale, height: height * scale };
  const crop = figure ? campCloseUp(figure) : { x: 0, y: 0 };
  return (
    <div className="camp-view-near" aria-hidden="true" style={size}>
      <Ground scale={scale} left={crop.x} top={crop.y} />
      <canvas ref={canvas} style={size} />
    </div>
  );
}

type CloserProps = {
  state: GameState;
  /** The chosen character, or null with nobody at the camp. */
  chosen: CharacterId | null;
  figures: readonly CampFigure[];
  phone: boolean;
  canvas: (node: HTMLCanvasElement | null) => void;
  /** The ref of a control that may go while it holds the focus. */
  held: (node: Element | null) => () => void;
  onChoose: (id: CharacterId) => void;
  onClose: () => void;
};

/** The close-up with its words and controls. */
function Closer(props: CloserProps) {
  const { state, chosen, figures, phone, held } = props;
  const { closeUp } = CAMP_PICTURE;
  const style = { width: closeUp.width * closeUp.scale };
  const character = state.team.characters.find(({ id }) => id === chosen);
  if (character === undefined)
    return (
      <div className="camp-view-closer" style={style}>
        <p className="camp-view-empty">W obozie nie ma nikogo.</p>
      </div>
    );
  const atCamp = state.team.characters
    .map(({ id }) => id)
    .filter((id) => inCamp(state, id));
  const step = (by: 1 | -1) =>
    props.onChoose(steppedChoice(atCamp, character.id, by));
  return (
    <div className="camp-view-closer" style={style}>
      <Near
        figure={figures.find(({ id }) => id === chosen)}
        canvas={props.canvas}
      />
      <p className="camp-view-name">{character.name}</p>
      <p className="camp-view-archetype">
        {ARCHETYPES[character.archetypeId].name}
      </p>
      <p className="camp-view-line">{campLine(state, character.id)}</p>
      <div className="camp-view-actions">
        {atCamp.length > 1 ? (
          <>
            <ReactButton
              text="‹"
              label="Poprzednia postać"
              variant="square"
              buttonRef={held}
              onClick={() => step(-1)}
            />
            <ReactButton
              text="›"
              label="Następna postać"
              variant="square"
              buttonRef={held}
              onClick={() => step(1)}
            />
          </>
        ) : null}
        <a
          ref={held}
          className="button"
          href={screenAddress({
            kind: "character",
            characterId: character.id,
          })}
        >
          Postać →
        </a>
        {phone ? (
          <ReactButton
            text="✕"
            label="Zamknij"
            variant="close"
            buttonRef={held}
            onClick={props.onClose}
          />
        ) : null}
      </div>
    </div>
  );
}

/**
 * The camp picture with its close-up. `visit` is null while Siedziba is not shown and takes a new
 * number at each entering of it.
 */
export function CampOverview({
  state,
  visit,
}: {
  state: GameState;
  visit: number | null;
}) {
  const root = useRef<HTMLDivElement>(null);
  const whole = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState<HTMLCanvasElement | null>(null);
  const phone = useSyncExternalStore(watchWindow, phoneLayout);
  const reducedMotion = useSyncExternalStore(watchMotion, motionReduced);
  const hidden = useSyncExternalStore(watchVisibility, pageHidden);
  const content = useWidth(root);
  const [reading, setReading] = useState(UNREAD);
  if (
    reading.state !== state ||
    reading.visit !== visit ||
    reading.hidden !== hidden ||
    reading.phone !== phone
  )
    setReading(readingAfter(reading, { state, visit, hidden, phone }));
  const { memory, figures, chosen } = reading;
  const { width, height } = CAMP_PICTURE;
  const scale = !phone || content >= width * LARGE ? LARGE : 1;
  const size = { width: width * scale, height: height * scale };

  const [painter] = useState(() =>
    createCampPainter({
      loadPicture,
      now,
      later(run, ms) {
        const timer = window.setTimeout(run, ms);
        return () => window.clearTimeout(timer);
      },
      firelight: () =>
        window
          .getComputedStyle(document.documentElement)
          .getPropertyValue("--scene-firelight")
          .trim(),
    }),
  );
  // After each drawing of the component: the painter paints only where something differs.
  useLayoutEffect(() => {
    painter.show(
      visit === null || hidden
        ? null
        : {
            whole: whole.current!,
            closeUp: near,
            camp: state.camp,
            memory,
            chosen,
            reducedMotion,
          },
    );
  });
  useEffect(() => () => painter.show(null), [painter]);

  // A control that goes while it holds the focus would drop it to the page: React detaches its ref
  // before it takes the element out, and the focus then goes to the control of the chosen character, of
  // the first one, or to the picture itself.
  const lost = useRef(false);
  const held = useCallback(
    (node: Element | null) => () => {
      if (node?.contains(document.activeElement)) lost.current = true;
    },
    [],
  );
  const control = (id: CharacterId | null) =>
    root.current?.querySelector<HTMLElement>(`[data-camp-figure="${id}"]`);
  useLayoutEffect(() => {
    if (!lost.current) return;
    lost.current = false;
    if (document.activeElement !== document.body) return;
    const first =
      root.current?.querySelector<HTMLElement>("[data-camp-figure]");
    // No scroll: the player may have moved down the screen since the control that goes took it.
    (control(chosen) ?? first ?? root.current)?.focus({ preventScroll: true });
  });

  const choose = (id: CharacterId | null) =>
    setReading((before) => ({ ...before, chosen: id }));
  function close(): void {
    control(chosen)?.focus();
    choose(null);
  }
  /** A press of a pointer takes the nearest figure, wherever it stands at the moment. */
  function pressAt(event: MouseEvent<HTMLElement>): void {
    // A press from the keyboard or a reader counts no clicks, and its own control answers it.
    if (!event.detail) return;
    const box = event.currentTarget.getBoundingClientRect();
    const point = {
      x: (event.clientX - box.left) / scale,
      y: (event.clientY - box.top) / scale,
    };
    const shown = campFigures(memory, now(), { reducedMotion });
    const taken = pressedCharacter(point, shown, scale);
    if (taken === null) return;
    // The browser gave the focus to the control on top, which need not be that of the one taken.
    control(taken)?.focus({ preventScroll: true });
    choose(taken);
  }

  const present = state.team.characters.filter(({ id }) => inCamp(state, id));
  return (
    <div className="camp-view" ref={root} tabIndex={-1}>
      <div className="camp-view-stage" style={size} onClick={pressAt}>
        <div aria-hidden="true">
          <Ground scale={scale} />
          <canvas ref={whole} style={size} />
        </div>
        {present.map((character) => {
          const figure = figures.find(({ id }) => id === character.id);
          if (figure === undefined) return null;
          const box = campFigureBox(figure);
          return (
            <button
              key={character.id}
              ref={held}
              type="button"
              className="camp-view-figure"
              data-camp-figure={character.id}
              aria-label={`${character.name}, ${campLine(state, character.id)}`}
              aria-pressed={character.id === chosen}
              style={{
                left: box.x * scale,
                top: box.y * scale,
                width: box.width * scale,
                height: box.height * scale,
              }}
              onClick={(event) => {
                if (!event.detail) choose(character.id);
              }}
            />
          );
        })}
      </div>
      {chosen !== null || (!phone && present.length === 0) ? (
        <Closer
          state={state}
          chosen={chosen}
          figures={figures}
          phone={phone}
          canvas={setNear}
          held={held}
          onChoose={choose}
          onClose={close}
        />
      ) : null}
    </div>
  );
}
