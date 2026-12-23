/**
 * What the scene of a map run shows at one instant, as plain data: from the drawing of a game state,
 * the scene's memory with the times at which things started, and the times of the instant. Whoever
 * draws it needs to know nothing of the game. A movement goes by its time and never by the number of
 * calls, so an instant asked for twice, or after a pause in the drawing, is the same (D-316, D-319).
 * Pure: no page, no clock and no random number; nothing runs when the module is imported.
 */
import { SCENE, SCENE_EFFECTS } from "../sim/data/scene.js";
import { metFigure } from "./scene-archetype.js";
import { scuffleCloud } from "./scene-fight.js";
import { creatureStands, walkEnded } from "./scene-memory.js";
import type { Facing, SceneMemory, SceneTimes, Shown } from "./scene-memory.js";
import type { SceneDrawing } from "./scene-picture.js";
import type {
  ScenePlacedSprite,
  ScenePoint,
  SceneSprite,
} from "./scene-sprite.js";

/** How long a walk lasts, in milliseconds, at every pace and over every distance (D-319). */
export const WALK_MS = 640;

/** How long a frame of a sheet shows, in milliseconds, at every pace (D-319). */
export const FRAME_MS = 160;

/** How long a short effect of an ordinary event lasts, in milliseconds, at every pace (D-317). */
export const EFFECT_MS = 300;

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

/** A thing drawn where its placed sprite stands: its first frame, facing right and in colour. */
function thingOf(
  sprite: ScenePlacedSprite,
  look: Partial<Omit<SceneThing, "picture">> = {},
): SceneThing {
  return {
    picture: pictureOf(sprite),
    frame: 0,
    x: sprite.x,
    y: sprite.y,
    faces: "right",
    mirrored: false,
    grey: false,
    ...look,
  };
}

/**
 * The share, from 0, of its time that a short effect started at `start` has run; null where its time is
 * over, also where no frame was drawn while it ran.
 */
function effectShare(start: number, instant: SceneInstant): number | null {
  const passed = sinceStart(start, instant);
  return passed < EFFECT_MS ? passed / EFFECT_MS : null;
}

/** The frame of a sheet played once through the time of an effect; under reduced motion `still`. */
function onceFrame(
  sheet: SceneSprite,
  share: number,
  instant: SceneInstant,
  still = 0,
): number {
  return instant.reducedMotion
    ? still
    : Math.min(Math.floor(share * sheet.frames), sheet.frames - 1);
}

/** How far a thing that runs `distance` in the time of an effect has come; nowhere under reduced motion. */
function ran(distance: number, share: number, instant: SceneInstant): number {
  return instant.reducedMotion ? 0 : distance * share;
}

/**
 * The ease-in of CSS, `cubic-bezier(0.42, 0, 1, 1)`, at the share of time `share`: the curve's time grows
 * with its parameter, so halving finds the parameter. The ease-out of CSS is its mirror.
 */
function easeIn(share: number): number {
  let low = 0;
  let high = 1;
  for (let step = 0; step < 30; step += 1) {
    const u = (low + high) / 2;
    const time = 1.26 * (1 - u) ** 2 * u + 3 * (1 - u) * u ** 2 + u ** 3;
    if (time < share) low = u;
    else high = u;
  }
  const u = (low + high) / 2;
  return 3 * (1 - u) * u ** 2 + u ** 3;
}

/** The props, which always stand. */
function propThings(drawing: SceneDrawing): SceneThing[] {
  return drawing.props.map((prop) => thingOf(prop));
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
    thingOf(fire, {
      frame: fire.burning ? loopFrame(fire, 0, instant) : 0,
      grey: !fire.burning,
    }),
  ];
}

/** The cloud of dust of a miss, played once through its time; nothing where no miss shows. */
function dustThings(memory: SceneMemory, instant: SceneInstant): SceneThing[] {
  const { shown, start } = memory.effects;
  const share = effectShare(start, instant);
  if (shown?.kind !== "dust" || share === null) return [];
  const frame = onceFrame(shown.sprite, share, instant);
  return [thingOf(shown.sprite, { frame })];
}

/**
 * The icon of a gathered resource on its way from where it was gathered to the mage, in an arc: across
 * evenly, and eased up to a peak above the higher of its two ends and down again. Under reduced motion it
 * stands where it lands (D-317, D-365).
 */
function flightOf(
  memory: SceneMemory,
  instant: SceneInstant,
): SceneIcon | null {
  const { shown, start } = memory.effects;
  const share = effectShare(start, instant);
  if (shown?.kind !== "flight" || share === null) return null;
  const { from, to, href } = shown;
  if (instant.reducedMotion) return { href, x: to.x, y: to.y, opacity: 1 };
  const fromY = from.y - to.y;
  const peak = Math.min(fromY, 0) - SCENE_EFFECTS.arc;
  const rise =
    share < 0.5
      ? fromY + (peak - fromY) * (1 - easeIn(1 - 2 * share))
      : peak * (1 - easeIn(2 * share - 1));
  const x = from.x + (to.x - from.x) * share;
  return { href, x, y: to.y + rise, opacity: 1 };
}

/** The way a creature faces and whether its sheets, which face left, are turned over for it. */
function creatureLook(faces: Facing): Pick<SceneThing, "faces" | "mirrored"> {
  return { faces, mirrored: faces === "right" };
}

/**
 * The creature that attacks and the cloud of its scuffle. In the time of its attack's effect it runs in
 * from the right edge on its run sheet, facing the way it runs and with no cloud yet; where time stands
 * still for good, and under reduced motion, it stands beside the mage at once (D-316, D-317).
 */
function creatureThings(
  drawing: SceneDrawing,
  memory: SceneMemory,
  instant: SceneInstant,
): { creature: SceneThing[]; cloud: SceneThing[] } {
  const { creature, standing } = drawing;
  const place = creatureStands(drawing, memory.shown);
  if (creature === null || place === null) return { creature: [], cloud: [] };
  const y = SCENE.groundLine + creature.sink;
  const { shown, start } = memory.creatureEffects;
  const attacked = shown?.kind === "creatureIn" && shown.key === creature.key;
  const share = attacked ? effectShare(start, instant) : null;
  if (
    share !== null &&
    !instant.reducedMotion &&
    (standing === "going" || standing === "paused")
  ) {
    const edge = drawing.background.width;
    const running = thingOf(
      { ...creature.run, x: edge - (edge - place.x) * share, y },
      {
        frame: onceFrame(creature.run, share, instant),
        ...creatureLook("left"),
      },
    );
    return { creature: [running], cloud: [] };
  }
  // The frames of a fight loop from its attack, where the memory keeps it.
  const since = attacked ? start : 0;
  const sheet = creature.scuffling ? creature.bite : creature.idle;
  const standingThing = thingOf(
    { ...sheet, x: place.x, y },
    {
      frame: loopFrame(sheet, since, instant),
      ...creatureLook(place.side === "right" ? "left" : "right"),
    },
  );
  const cloud = scuffleCloud(place, creature.cloud);
  return {
    creature: [standingThing],
    cloud: creature.scuffling
      ? [thingOf(cloud, { frame: loopFrame(cloud, since, instant) })]
      : [],
  };
}

/**
 * The creature that was defeated, falling where it stood, or the one that departs, running off to the
 * right edge; under reduced motion it stands still at its place, a defeated one lying (D-316, D-317).
 */
function creatureEndThings(
  memory: SceneMemory,
  instant: SceneInstant,
): SceneThing[] {
  const { shown, start } = memory.creatureEffects;
  const share = effectShare(start, instant);
  if (shown === null || shown.kind === "creatureIn" || share === null)
    return [];
  const { sprite } = shown;
  const look = creatureLook(shown.faces);
  if (shown.kind === "creatureDown") {
    const frame = onceFrame(sprite, share, instant, sprite.frames - 1);
    return [thingOf(sprite, { frame, ...look })];
  }
  const x = sprite.x + ran(shown.run, share, instant);
  const frame = onceFrame(sprite, share, instant);
  return [thingOf(sprite, { frame, x, ...look })];
}

/**
 * The met archetype: standing beside the mage at the stop of its meeting, and after „Wznów” running off
 * to the right edge; its sheets face right. It stands beside the place where the mage is drawn, which for
 * a walk that is over at once under reduced motion is the walk's place, and the mage turns to it there.
 */
function figureThings(
  drawing: SceneDrawing,
  memory: SceneMemory,
  shown: Shown,
  instant: SceneInstant,
): { things: SceneThing[]; mageFaces: Facing | null } {
  const mage = onTheWay(shown, instant) ? shown : { x: shown.x, from: null };
  const standing = metFigure(drawing, mage);
  const things =
    standing === null
      ? []
      : [
          thingOf(standing.idle, {
            faces: standing.faces,
            mirrored: standing.faces === "left",
          }),
        ];
  const { shown: out, start } = memory.figureEffects;
  const share = effectShare(start, instant);
  if (out !== null && share !== null) {
    const x = out.sprite.x + ran(out.run, share, instant);
    const frame = onceFrame(out.sprite, share, instant);
    things.push(thingOf(out.sprite, { frame, x }));
  }
  return { things, mageFaces: standing?.mageFaces ?? null };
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
  turnedTo: Facing | null,
): SceneThing {
  const { mage, standing } = drawing;
  const walking = onTheWay(shown, instant);
  const bending = mage.bending && !walking;
  const picture = walking ? mage.run : bending ? mage.bend : mage.idle;
  const faces = (bending ? mage.bendFacing : null) ?? turnedTo ?? shown.facing;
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
  const figure = figureThings(drawing, memory, shown, instant);
  const character = characterThing(drawing, shown, instant, figure.mageFaces);
  const fight = creatureThings(drawing, memory, instant);
  return {
    things: [
      ...propThings(drawing),
      ...fireThings(drawing, instant),
      ...dustThings(memory, instant),
      ...fight.creature,
      ...creatureEndThings(memory, instant),
      ...figure.things,
      character,
      ...fight.cloud,
    ],
    strengths: { tint: 0, cold: 0, frost: 0 },
    elements: {
      badge: badgePlace(drawing, character),
      flight: flightOf(memory, instant),
      plaques: [],
    },
    moves: drawing.standing === "going" && !instant.reducedMotion,
    momentEnds: null,
  };
}
