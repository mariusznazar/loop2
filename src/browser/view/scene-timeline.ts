/**
 * What the scene of a map run shows at one instant, as plain data: from the drawing of a game state,
 * the scene's memory with the times at which things started, and the times of the instant. Whoever
 * draws it needs to know nothing of the game. A movement goes by its time and never by the number of
 * calls, so an instant asked for twice, or after a pause in the drawing, is the same (D-316, D-319).
 * The effect of a moment in which time stands still goes by the moment time and everything else by the
 * scene time, which the caller holds at a stop (D-322).
 * Pure: no page, no clock and no random number; nothing runs when the module is imported.
 */
import { SCENE, SCENE_EFFECTS, SCENE_FIRE } from "../sim/data/scene.js";
import { wrapLeft } from "../sim/spells.js";
import type { SceneSpeck } from "../sim/data/scene.js";
import type { Figure, Things } from "../sim/data/figures.js";
import type { MovementImage } from "../sim/data/movements.js";
import { metFigure } from "./scene-archetype.js";
import { scuffleCloud } from "./scene-fight.js";
import { figureLayers } from "./scene-figure.js";
import type { FigureLayer } from "./scene-figure.js";
import { propSide } from "./scene-gathering.js";
import { creatureStands, walkEnded, warmthReturned } from "./scene-memory.js";
import type { Facing, SceneMemory, SceneTimes, Shown } from "./scene-memory.js";
import type { SceneMoment, ScenePlaque } from "./scene-moments.js";
import {
  GAME_MOVEMENTS,
  movementImage,
  movementNow,
  WALK_MS,
} from "./scene-movement.js";
import type { HeldThings, MovementData } from "./scene-movement.js";
import type { SceneDrawing } from "./scene-picture.js";
import { roundAt, shownOnRound } from "./scene-round.js";
import { spriteOf } from "./scene-sprite.js";
import type {
  ScenePlacedSprite,
  ScenePoint,
  SceneSprite,
} from "./scene-sprite.js";

/** How long a frame of a sheet shows, in milliseconds, at every pace (D-319). */
export const FRAME_MS = 160;

/** How long a short effect of an ordinary event lasts, in milliseconds, at every pace (D-317). */
export const EFFECT_MS = 300;

/** How long a plaque of a discovery takes to come out of the landscape, in milliseconds. */
const PLAQUE_MS = 600;

/** How long after the plaque before it the next one comes out, in milliseconds. */
const PLAQUE_GAP_MS = 150;

/** How long a speck of light of a completion rises after its delay, in milliseconds. */
const SPECK_MS = 1800;

/** How long the warmth takes to return to a lower one after a loss of the streak, in milliseconds (D-620). */
const WARMTH_RETURN_MS = 2000;

/** The share of the character's frame, from its foot up, over which the badge stands clear of the head. */
const BADGE_LIFT = 0.56;

/** The instant asked for: its two times and whether the system's setting asks for less motion. */
export type SceneInstant = SceneTimes & { reducedMotion: boolean };

/**
 * What a thing is for the light and the shadows of the stage: a full flame or a small one, which light
 * the snow and have embers; dust, which throws no shadow; the picture of a spell or the sign of a lasting
 * effect, which throw none either and stand in the air in the plane of the characters. Only the timeline
 * sets it, from the data.
 */
export type SceneMark =
  "full-flame" | "small-flame" | "dust" | "spell" | "sign";

/**
 * A thing the scene shows. `x` is the left edge of its frame and `y` the line it stands on, in the
 * scene's pixels, exact and not rounded. `faces` is the way it faces in the scene and `mirrored`
 * whether its picture has to be turned over for that. `mark` is set on a flame, dust, a spell and a sign
 * only.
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
  mark?: SceneMark;
};

/**
 * A layer of a figure. With `part`, counted in the cell as drawn, only those pixels of the cell show, at
 * the place where they stand in the whole layer: a half of a weapon that broke.
 */
export type SceneLayer = FigureLayer & {
  part?: { left: number; top: number; width: number; height: number };
};

/**
 * A thing drawn as layers of pictures, the figure of a described movement, which the scene treats as
 * one (D-711). `x` is the left edge of the figure's frame and `y` the line it stands on, as of a
 * thing of one picture; `sink` rows of the frame lie below that line. Its layers, from the back to
 * the front, are placed in the frame and turned and mirrored as they show.
 */
export type SceneFigure = Pick<SceneThing, "x" | "y" | "faces"> & {
  width: number;
  height: number;
  sink: number;
  layers: readonly SceneLayer[];
};

/** An icon on a plaque over the scene: the middle of the plaque, in the scene's pixels, and its opacity from 0 to 1. */
export type SceneIcon = ScenePoint & { href: string; opacity: number };

/** What the scene shows at an instant. */
export type SceneShown = {
  /** The things, from the lowest to the topmost. */
  things: (SceneThing | SceneFigure)[];
  /** The thing of `things` that is the character; null where the scene shows none. */
  character: SceneThing | SceneFigure | null;
  /** The warmth and the gold from 0 to 1; the cold layer from 0 to 1; the frost in the scene's pixels. */
  strengths: { warmth: number; gold: number; cold: number; frost: number };
  /** The glow of Otulina around the character, drawn under it; null while Otulina does not last. */
  glow: SceneGlow | null;
  /** The specks of light of a completion that show, over everything but the page's elements. */
  specks: SceneSpeckShown[];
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
  /**
   * The time the weather is drawn at, in real milliseconds: the scene time, and 0 under reduced motion,
   * where the weather stands still as a picture (D-317).
   */
  weatherTime: number;
};

/**
 * The glow of Otulina: the left edge of its box and the line the box ends on, in the scene's pixels, its
 * size, and whether it is the box round a character that lies dead.
 */
export type SceneGlow = {
  x: number;
  y: number;
  width: number;
  height: number;
  lying: boolean;
};

/** A speck of light, a square of one pixel of the scene at its left edge `x` and its top `y`. */
export type SceneSpeckShown = Pick<SceneSpeck, "x" | "y">;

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

/** Whether the return of the warmth that started at `start` is still on its way at the instant. */
function warmthOnTheWay(start: number, instant: SceneInstant): boolean {
  return (
    !instant.reducedMotion && sinceStart(start, instant) < WARMTH_RETURN_MS
  );
}

/** The memory with the character where its round has brought it at the instant. */
function onRound(memory: SceneMemory, instant: SceneInstant): SceneMemory {
  const { shown } = memory;
  if (shown === null || memory.round === null) return memory;
  const round = roundAt(memory.round, instant);
  return { ...memory, round, shown: shownOnRound(shown, round, instant) };
}

/**
 * The memory with the character where its round has brought it, and a walk and a return of the warmth
 * ended that are over at the instant. It is taken before
 * each advance: the memory by itself ends neither, and a character it holds to be walking would
 * not turn to a creature that attacks, nor a warmth it holds to be returning start a new return.
 */
export function walkSettled(
  before: SceneMemory,
  instant: SceneInstant,
): SceneMemory {
  const memory = onRound(before, instant);
  const { shown, warmth } = memory;
  const walked =
    shown === null || onTheWay(shown, instant)
      ? memory
      : walkEnded(memory, shown.walk);
  return warmth === null || warmthOnTheWay(warmth.start, instant)
    ? walked
    : warmthReturned(walked, warmth.serial);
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
  const small = fire.href === spriteOf(SCENE_FIRE.low.picture).href;
  return [
    thingOf(fire, {
      frame: fire.burning ? loopFrame(fire, 0, instant) : 0,
      grey: !fire.burning,
      mark: small ? "small-flame" : "full-flame",
    }),
  ];
}

/** The cloud of dust of a miss, played once through its time; nothing where no miss shows. */
function dustThings(memory: SceneMemory, instant: SceneInstant): SceneThing[] {
  const { shown, start } = memory.effects;
  const share = effectShare(start, instant);
  if (shown?.kind !== "dust" || share === null) return [];
  const frame = onceFrame(shown.sprite, share, instant);
  return [thingOf(shown.sprite, { frame, mark: "dust" })];
}

/**
 * The icon of a gathered resource on its way from where it was gathered to the mage, in an arc: across
 * evenly, and eased up to a peak above the higher of its two ends and down again. Under reduced motion it
 * stands where it lands (D-317, D-365). It follows a mage that goes on its round, to land where it is.
 */
function flightOf(
  memory: SceneMemory,
  character: SceneThing | SceneFigure,
  instant: SceneInstant,
): SceneIcon | null {
  const { shown, start } = memory.effects;
  const share = effectShare(start, instant);
  if (shown?.kind !== "flight" || share === null) return null;
  const { from, href } = shown;
  const { round } = memory;
  const to =
    round === null || instant.scene < round.start
      ? shown.to
      : { ...shown.to, x: character.x + SCENE_EFFECTS.body.x };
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
    const edge = SCENE.width;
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
      ? [
          thingOf(cloud, {
            frame: loopFrame(cloud, since, instant),
            mark: "dust",
          }),
        ]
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
  const mage =
    onTheWay(shown, instant) && memory.round === null
      ? shown
      : { x: characterX(shown, instant), from: null };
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

/** How long the effect of a moment lasts, in milliseconds of moment time; 0 where nothing of it moves. */
function momentLength(drawing: SceneDrawing, moment: SceneMoment): number {
  switch (moment.kind) {
    case "discovery":
      return moment.plaques.length === 0
        ? 0
        : PLAQUE_MS + (moment.plaques.length - 1) * PLAQUE_GAP_MS;
    case "death":
      return drawing.mage.death.frames * FRAME_MS;
    case "completion":
      return Math.max(...moment.specks.map((speck) => speck.delay)) + SPECK_MS;
  }
}

/**
 * The moment in which time stands still at the instant: how long its effect has played and the moment
 * time at which it ends. Both are null where no effect plays: on the last image, which stands after the
 * effect, on a scene drawn again and under reduced motion (D-317, D-322).
 */
function momentPlayed(
  drawing: SceneDrawing,
  memory: SceneMemory,
  instant: SceneInstant,
): { passed: number | null; ends: number | null } {
  const { moment } = drawing;
  const kept = memory.moment;
  if (moment !== null && kept?.playing && !instant.reducedMotion) {
    const passed = Math.max(0, instant.moment - kept.start);
    const length = momentLength(drawing, moment);
    if (passed < length) return { passed, ends: kept.start + length };
  }
  return { passed: null, ends: null };
}

/**
 * The character after its death, `passed` milliseconds into its fall or, at null, lying: the frames of
 * its death sheet, played once, which falls to the right. It falls toward the middle of the frame, so
 * that the fallen character lies inside the frame whichever way it faced, and it is grey (D-322).
 */
function fallenThing(
  drawing: SceneDrawing,
  shown: Shown,
  passed: number | null,
): SceneThing {
  const { death } = drawing.mage;
  const last = death.frames - 1;
  const faces = shown.x + SCENE.mageMiddle > SCENE.width / 2 ? "left" : "right";
  return {
    picture: death,
    frame:
      passed === null ? last : Math.min(Math.floor(passed / FRAME_MS), last),
    x: shown.x,
    y: SCENE.groundLine,
    faces,
    mirrored: faces === "left",
    grey: true,
  };
}

/**
 * A figure in one image of a described movement, standing where `place` says, its `y` the line it
 * stands on. Throws where the figure lacks a drawing of the image, which the caller has ruled out.
 */
export function sceneFigure(
  figure: Figure,
  image: MovementImage,
  held: HeldThings,
  things: Things,
  place: Pick<SceneFigure, "x" | "y" | "faces">,
): SceneFigure {
  const layers = figureLayers(figure, image, held, things, place.faces);
  if (layers === null) throw new Error("the figure cannot draw the movement");
  const { frame, sink } = figure;
  return { ...place, ...frame, sink, layers };
}

/**
 * The character in the movement the data give its doing, on the way or at the place. The frames of a
 * sheet count from the start of its last walk or placing, which stays the same when the walk ends, so
 * they never jump, and the sheets face right. A described movement counts from a start of its own.
 */
function characterThing(
  drawing: SceneDrawing,
  memory: SceneMemory,
  shown: Shown,
  instant: SceneInstant,
  turnedTo: Facing | null,
  data: MovementData,
): SceneThing | SceneFigure {
  const { mage } = drawing;
  const { movement, held, turnsToProp, start, givenMs } = movementNow(
    mage.figure,
    memory.doing,
    onTheWay(shown, instant) ? "way" : "place",
    shown.arrives,
    data,
  );
  const toProp = turnsToProp
    ? propSide(mage.doing?.target ?? null, shown.x)
    : null;
  const faces = toProp ?? turnedTo ?? shown.facing;
  const place = { x: characterX(shown, instant), y: SCENE.groundLine, faces };
  if (movement.kind === "sheet") {
    const picture = mage[movement.sheet];
    return {
      picture,
      frame: loopFrame(picture, shown.start, instant),
      ...place,
      mirrored: faces === "left",
      grey: false,
    };
  }
  const passed = instant.reducedMotion ? null : sinceStart(start, instant);
  const image = movementImage(movement, passed, givenMs);
  return sceneFigure(mage.figure, image, held, data.things, place);
}

/** Where the badge stands: over the middle of the character, clear of its head. */
function badgePlace(
  drawing: SceneDrawing,
  character: SceneThing | SceneFigure,
): ScenePoint | null {
  // The character's frame and never its layers, so the badge does not move with a movement.
  const { width, height } =
    "layers" in character ? character : character.picture;
  return drawing.badge === null
    ? null
    : {
        x: character.x + width / 2,
        y: character.y - BADGE_LIFT * height,
      };
}

/**
 * The plaques of a discovery `passed` milliseconds into its effect or, at null, at their places. They
 * come out one after another, each from the landscape to its place and fading in, eased out; before its
 * turn a plaque stands unseen where it comes from (D-322).
 */
function plaquesAt(
  plaques: readonly ScenePlaque[],
  passed: number | null,
): SceneIcon[] {
  return plaques.map(({ href, x, y, from }, index) => {
    const share =
      passed === null ? 1 : (passed - index * PLAQUE_GAP_MS) / PLAQUE_MS;
    const come = share <= 0 ? 0 : share >= 1 ? 1 : 1 - easeIn(1 - share);
    return {
      href,
      x: x - (x - from.x) * (1 - come),
      y: y - (y - from.y) * (1 - come),
      opacity: come,
    };
  });
}

/**
 * The specks of light that show `passed` milliseconds into the effect of a completion: each rises its
 * whole height after its delay, a pixel at a time, and goes out. The last image, at null, has none.
 */
function specksAt(
  moment: SceneMoment | null,
  passed: number | null,
): SceneSpeckShown[] {
  if (moment?.kind !== "completion" || passed === null) return [];
  return moment.specks.flatMap(({ x, y, rise, delay }) => {
    const share = (passed - delay) / SPECK_MS;
    return share >= 0 && share < 1
      ? [{ x, y: y - Math.floor(share * rise) }]
      : [];
  });
}

/** How far the cold layer has come in: with the fall after a death of cold, and none otherwise. */
function coldOf(drawing: SceneDrawing, passed: number | null): number {
  const { moment } = drawing;
  if (moment?.kind !== "death" || !moment.cold) return 0;
  return passed === null ? 1 : passed / momentLength(drawing, moment);
}

/**
 * The warmth at the instant: on a return, on its way from the warmth it started at to the one the
 * memory shows, evenly; otherwise the one the memory shows (D-620).
 */
function warmthAt(memory: SceneMemory, instant: SceneInstant): number {
  const { warmth } = memory;
  if (warmth === null) return 0;
  if (warmth.from === null || !warmthOnTheWay(warmth.start, instant))
    return warmth.shown;
  const share = sinceStart(warmth.start, instant) / WARMTH_RETURN_MS;
  return warmth.from + (warmth.shown - warmth.from) * share;
}

/**
 * The glow of Otulina round the character, while Otulina lasts on the map run of the state last read: a
 * state of the scene, so it stands at every stop, and no effect that runs out (D-317).
 */
function glowOf(
  drawing: SceneDrawing,
  memory: SceneMemory,
  character: SceneThing | SceneFigure,
  lying: boolean,
): SceneGlow | null {
  const { run } = memory.lastState;
  if (run === null || wrapLeft(run) === null) return null;
  const box = lying ? drawing.mage.glow.lying : drawing.mage.glow.standing;
  return {
    x: character.x + box[character.faces],
    y: character.y + box.under,
    width: box.width,
    height: box.height,
    lying,
  };
}

/**
 * Whether a short effect stands under reduced motion, where it does not move and yet goes when its time
 * is over, so that the scene has to be drawn again then. A creature that attacks stands as it will after
 * its effect, so its effect is none of these. At a stop the scene time holds them.
 */
function stillEffectStands(
  memory: SceneMemory,
  instant: SceneInstant,
): boolean {
  if (!instant.reducedMotion) return false;
  const { effects, creatureEffects, figureEffects } = memory;
  const creature =
    creatureEffects.shown?.kind === "creatureIn" ? null : creatureEffects;
  return [effects, creature, figureEffects].some(
    (kept) =>
      kept !== null &&
      kept.shown !== null &&
      effectShare(kept.start, instant) !== null,
  );
}

/**
 * What the scene shows at the instant, from the drawing of the game state the memory has last read;
 * null where no map run stands. The movements of the character are those of `data`, the same the memory
 * was advanced with.
 */
export function sceneAt(
  drawing: SceneDrawing | null,
  kept: SceneMemory,
  instant: SceneInstant,
  data: MovementData = GAME_MOVEMENTS,
): SceneShown | null {
  const memory = onRound(kept, instant);
  const { shown } = memory;
  if (drawing === null || shown === null) return null;
  const figure = figureThings(drawing, memory, shown, instant);
  const dead = drawing.standing === "dead";
  const moment = momentPlayed(drawing, memory, instant);
  const character = dead
    ? fallenThing(drawing, shown, moment.passed)
    : characterThing(drawing, memory, shown, instant, figure.mageFaces, data);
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
    character,
    strengths: {
      warmth: warmthAt(memory, instant),
      gold: drawing.gold,
      cold: coldOf(drawing, moment.passed),
      frost: drawing.frost,
    },
    glow: glowOf(drawing, memory, character, dead),
    specks: specksAt(drawing.moment, moment.passed),
    elements: {
      badge: badgePlace(drawing, character),
      flight: flightOf(memory, character, instant),
      plaques:
        drawing.moment?.kind === "discovery"
          ? plaquesAt(drawing.moment.plaques, moment.passed)
          : [],
    },
    moves:
      moment.ends !== null ||
      (drawing.standing === "going" &&
        (!instant.reducedMotion || stillEffectStands(memory, instant))),
    momentEnds: moment.ends,
    weatherTime: instant.reducedMotion ? 0 : instant.scene,
  };
}

/**
 * What the scene shows with the things given at the share of the streak given, and all else at rest: no
 * cold, no frost, no glow, no specks, nothing over the canvas and the weather at time 0. For whoever
 * draws drawings with no map run behind them.
 */
export function shownAtRest(
  things: SceneShown["things"],
  streakShare: number,
): SceneShown {
  return {
    things,
    character: null,
    strengths: { warmth: streakShare, gold: 0, cold: 0, frost: 0 },
    glow: null,
    specks: [],
    elements: { badge: null, flight: null, plaques: [] },
    moves: false,
    momentEnds: null,
    weatherTime: 0,
  };
}
