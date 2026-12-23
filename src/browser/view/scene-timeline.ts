/**
 * What the scene of a map run shows at one instant, as plain data: from the drawing of a game state,
 * the scene's memory with the times at which things started, and the times of the instant. Whoever
 * draws it needs to know nothing of the game. A movement goes by its time and never by the number of
 * calls, so an instant asked for twice, or after a pause in the drawing, is the same (D-316, D-319).
 * Pure: no page, no clock and no random number; nothing runs when the module is imported.
 */
import { SCENE } from "../sim/data/scene.js";
import { walkEnded } from "./scene-memory.js";
import type { Facing, SceneMemory, SceneTimes, Shown } from "./scene-memory.js";
import type { SceneDrawing } from "./scene-picture.js";
import type { ScenePoint, SceneSprite } from "./scene-sprite.js";

/** How long a walk lasts, in milliseconds, at every pace and over every distance (D-319). */
export const WALK_MS = 640;

/** How long a frame of a sheet shows, in milliseconds, at every pace (D-319). */
export const FRAME_MS = 160;

/** The share of the character's frame, from its foot up, over which the badge stands clear of the head. */
const BADGE_LIFT = 0.56;

/** The instant asked for: its two times and whether the system's setting asks for less motion. */
export type SceneInstant = SceneTimes & { reducedMotion: boolean };

/**
 * A thing the scene shows. `x` is the left edge of its frame and `y` the line it stands on, in the
 * scene's pixels, exact and not rounded. `faces` is the way it faces in the scene and `mirrored`
 * whether its picture has to be turned over for that.
 */
export type SceneThing = {
  picture: SceneSprite;
  /** The frame of the picture that shows, counted from 0. */
  frame: number;
  x: number;
  y: number;
  faces: Facing;
  mirrored: boolean;
  grey: boolean;
};

/** An icon on a plaque over the scene: the middle of the plaque, in the scene's pixels, and its opacity from 0 to 1. */
export type SceneIcon = ScenePoint & { href: string; opacity: number };

/** What the scene shows at an instant. */
export type SceneShown = {
  /** The things, from the lowest to the topmost. */
  things: SceneThing[];
  /** The tint from 0, cool, to 1, warm; the cold layer from 0 to 1; the frost in the scene's pixels. */
  strengths: { tint: number; cold: number; frost: number };
  /** What the page draws over the scene. */
  elements: {
    /** The point the badge stands on with the middle of its lower edge; null without a badge. */
    badge: ScenePoint | null;
    flight: SceneIcon | null;
    plaques: SceneIcon[];
  };
  /** Whether a later instant of the same state and memory can look different. */
  moves: boolean;
  /** The moment time at which the effect of the moment ends; null while none plays. */
  momentEnds: number | null;
};

/** The picture alone of what is drawn with it. */
function pictureOf({ href, width, height, frames }: SceneSprite): SceneSprite {
  return { href, width, height, frames };
}

/** The scene time passed since `start`; a frame of the page can carry a time a little before it. */
function sinceStart(start: number, instant: SceneInstant): number {
  return Math.max(0, instant.scene - start);
}

/** The frame a sheet that runs over and over shows, its first one at `start`. */
function loopFrame(
  sheet: SceneSprite,
  start: number,
  instant: SceneInstant,
): number {
  return instant.reducedMotion
    ? 0
    : Math.floor(sinceStart(start, instant) / FRAME_MS) % sheet.frames;
}

/** Whether the character is on its way: a walk that has run its time, or has none, is over. */
function onTheWay(shown: Shown, instant: SceneInstant): boolean {
  return (
    shown.from !== null &&
    !instant.reducedMotion &&
    sinceStart(shown.start, instant) < WALK_MS
  );
}

/** The left edge of the character's frame at the instant. */
function characterX(shown: Shown, instant: SceneInstant): number {
  if (shown.from === null || !onTheWay(shown, instant)) return shown.x;
  const share = sinceStart(shown.start, instant) / WALK_MS;
  return shown.from + (shown.x - shown.from) * share;
}

/**
 * The place the character has reached at the instant, which the memory's advance asks for: on a walk
 * where the walk has brought it, and in the clearing where the scene has shown none yet.
 */
export function reachedAt(memory: SceneMemory, instant: SceneInstant): number {
  return memory.shown === null
    ? SCENE.clearingX
    : characterX(memory.shown, instant);
}

/**
 * The memory with a walk ended that is over at the instant. It is taken before each advance: the memory
 * knows no length of a movement, and a character it holds to be walking would not turn to a creature
 * that attacks.
 */
export function walkSettled(
  memory: SceneMemory,
  instant: SceneInstant,
): SceneMemory {
  const { shown } = memory;
  return shown === null || onTheWay(shown, instant)
    ? memory
    : walkEnded(memory, shown.walk);
}

/** The props, which always stand. */
function propThings(drawing: SceneDrawing): SceneThing[] {
  return drawing.props.map((prop) => ({
    picture: pictureOf(prop),
    frame: 0,
    x: prop.x,
    y: prop.y,
    faces: "right",
    mirrored: false,
    grey: false,
  }));
}

/**
 * The campfire, where one stands. Its frames count from the start of the scene time, so they run on
 * where its flame turns small (D-373).
 */
function fireThings(
  drawing: SceneDrawing,
  instant: SceneInstant,
): SceneThing[] {
  const { fire } = drawing;
  if (fire === null) return [];
  return [
    {
      picture: pictureOf(fire),
      frame: fire.burning ? loopFrame(fire, 0, instant) : 0,
      x: fire.x,
      y: fire.y,
      faces: "right",
      mirrored: false,
      grey: !fire.burning,
    },
  ];
}

/**
 * The character: walking, bending where it gathers, or standing. Its frames count from the start of its
 * last walk or placing, which stays the same when the walk ends, so they never jump. Its sheets face
 * right.
 */
function characterThing(
  drawing: SceneDrawing,
  shown: Shown,
  instant: SceneInstant,
): SceneThing {
  const { mage, standing } = drawing;
  const walking = onTheWay(shown, instant);
  const bending = mage.bending && !walking;
  const picture = walking ? mage.run : bending ? mage.bend : mage.idle;
  const faces = (bending ? mage.bendFacing : null) ?? shown.facing;
  return {
    picture,
    frame: loopFrame(picture, shown.start, instant),
    x: characterX(shown, instant),
    y: SCENE.groundLine,
    faces,
    mirrored: faces === "left",
    grey: standing === "dead",
  };
}

/** Where the badge stands: over the middle of the character, clear of its head. */
function badgePlace(
  drawing: SceneDrawing,
  character: SceneThing,
): ScenePoint | null {
  const { width, height } = character.picture;
  return drawing.badge === null
    ? null
    : {
        x: character.x + width / 2,
        y: character.y - BADGE_LIFT * height,
      };
}

/**
 * What the scene shows at the instant, from the drawing of the game state the memory has last read;
 * null where no map run stands.
 */
export function sceneAt(
  drawing: SceneDrawing | null,
  memory: SceneMemory,
  instant: SceneInstant,
): SceneShown | null {
  const { shown } = memory;
  if (drawing === null || shown === null) return null;
  const character = characterThing(drawing, shown, instant);
  return {
    things: [
      ...propThings(drawing),
      ...fireThings(drawing, instant),
      character,
    ],
    strengths: { tint: 0, cold: 0, frost: 0 },
    elements: {
      badge: badgePlace(drawing, character),
      flight: null,
      plaques: [],
    },
    moves: drawing.standing === "going" && !instant.reducedMotion,
    momentEnds: null,
  };
}
