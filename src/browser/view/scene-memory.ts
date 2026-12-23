/**
 * What the scene of a map run keeps from one reading to the next, and its advance from one reading to
 * the next (D-04, D-316, D-317, D-322): how it shows the mage, the events of the last simulation call it
 * has seen, the game state of its previous reading, the effect of a gathering's end, the creature's
 * effect and the run off of a met archetype it shows, the tint of its light and the moment in which time stands still. All of it is the
 * scene's own memory and never the game state. The scene advances its memory while it draws, from the
 * state and the events it is drawn from, and ends a walk, an effect, a return of the tint or the effect
 * of a moment where it runs out or is cancelled, or all of them at once. Each of these is a pure
 * function, which returns the memory it was given where nothing changes, so that a scene drawn again on
 * the same reading changes nothing. The module reads no page and no clock: the place the mage has
 * reached and the times at which things start come in from whoever advances it. Nothing runs when the
 * module is imported.
 */
import { SCENE } from "../sim/data/scene.js";
import type { GameEvent } from "../sim/run.js";
import type { GameState } from "../sim/types.js";
import { metFigure, metFigureLeaves } from "./scene-archetype.js";
import type { MetFigureOut } from "./scene-archetype.js";
import { sceneEffect } from "./scene-gathering.js";
import type { SceneEffect } from "./scene-gathering.js";
import { momentBegins } from "./scene-moments.js";
import { creatureEffect, creaturePlace } from "./scene-fight.js";
import type { CreaturePlace, SceneCreatureEffect } from "./scene-fight.js";
import { sceneDrawing, tintShown } from "./scene-picture.js";
import type { SceneDrawing, TintShown } from "./scene-picture.js";

/** The way the mage faces; its sheets face right. */
export type Facing = "right" | "left";

/**
 * The two times at which the memory keeps what starts, in milliseconds: the scene time, which passes
 * only while the scene goes on, so a stop holds what runs by it, and the moment time, which starts
 * with a moment in which time stands still and drives only its effect.
 */
export type SceneTimes = { scene: number; moment: number };

/**
 * How the scene shows the mage, kept from reading to reading: the left edge of its frame where it
 * stands or walks to, in the scene's pixels; where a walk started, or null while it stands; the scene
 * time at which its walk, or its placing, started; the way it faces; and the number of the walk, or of the placing at a first draw or a map run started, which keys
 * the mage's element, so each starts on a new one, its badge included.
 */
export type Shown = {
  x: number;
  from: number | null;
  start: number;
  facing: Facing;
  walk: number;
};

/**
 * The effect the scene shows, with the number that keys its element: each new effect starts on an
 * element of its own, and the number tells the effect that has ended from a newer one. `start` is the
 * scene time of the newest one.
 */
export type Effects<Kind> = {
  serial: number;
  shown: Kind | null;
  start: number;
};

/**
 * The moment in which time stands still that the scene shows, kept from reading to reading: its key,
 * whether its effect plays, and the moment time at which the reading that began it came. It plays only in the reading in which the moment begins; a scene drawn
 * again on the same moment, or on one that has played, stands on its last image, which is the style of
 * the elements with no animation, so that nothing but the effect is ever an animation (D-322).
 */
export type MomentShown = { key: string; playing: boolean; start: number };

/** The tint of the light, with the scene time at which its return, or its standing at once, started. */
type TintKept = TintShown & { start: number };

/**
 * What the scene keeps from reading to reading: how it shows the mage, null until it draws a map run;
 * the events of the last simulation call it has seen, so that it tells new ones; the game state of its
 * previous reading; the effect of a gathering's end, the creature's effect and the run off of a met
 * archetype it shows; the tint of its
 * light, null until it draws a map run; and the moment in which time stands still that it shows.
 */
export type SceneMemory = {
  shown: Shown | null;
  seenEvents: readonly GameEvent[];
  lastState: GameState;
  effects: Effects<SceneEffect>;
  creatureEffects: Effects<SceneCreatureEffect>;
  figureEffects: Effects<MetFigureOut>;
  tint: TintKept | null;
  moment: MomentShown | null;
};

/**
 * A reading as the memory takes it: the game state, the scene's drawing of it, the events of the
 * simulation call, whether they are new to the scene, whether a map run started among them and the
 * times of the reading.
 */
type Reading = {
  state: GameState;
  drawing: SceneDrawing | null;
  events: readonly GameEvent[];
  fresh: boolean;
  started: boolean;
  times: SceneTimes;
};

/** The memory of a scene before its first draw, which has seen the state and the events it is drawn from. */
export function firstMemory(
  state: GameState,
  events: readonly GameEvent[],
): SceneMemory {
  return {
    shown: null,
    seenEvents: events,
    lastState: state,
    effects: { serial: 0, shown: null, start: 0 },
    creatureEffects: { serial: 0, shown: null, start: 0 },
    figureEffects: { serial: 0, shown: null, start: 0 },
    tint: null,
    moment: null,
  };
}

/**
 * Where the drawing leads the mage: the place of its goal, or, where its goal is to stay, the place it
 * has reached, which `reached` gives and which is read only where the goal is to stay (D-318, D-319).
 */
export function placeOf(drawing: SceneDrawing, reached: () => number): number {
  const { goal } = drawing.mage;
  return goal.kind === "at" ? goal.place.x : reached();
}

/**
 * Where the creature that attacks stands, from the place the mage stands at; null where the drawing
 * has no creature or the scene does not show the mage yet.
 */
export function creatureStands(
  drawing: SceneDrawing | null,
  shown: Shown | null,
): CreaturePlace | null {
  return drawing === null || drawing.creature === null || shown === null
    ? null
    : creaturePlace(
        shown.x,
        drawing.mage.idle.width,
        drawing.creature.bite.width,
        drawing.background.width,
      );
}

/**
 * The way the mage faces after a reading: toward the met archetype where it stands, though it has a
 * walk on to its next place; the way it walks; and, standing still, toward the creature that attacks,
 * keeping the way it faces after the fight and after a meeting (D-316).
 */
function facingAfter(drawing: SceneDrawing, mage: Shown): Facing {
  const toMet = metFigure(drawing, mage)?.mageFaces;
  if (toMet) return toMet;
  if (mage.from !== null) return mage.x > mage.from ? "right" : "left";
  return creatureStands(drawing, mage)?.side ?? mage.facing;
}

/**
 * The mage as a reading finds it: a first draw, and a map run started among new events, place it at
 * its place at once.
 */
function mageAfter(shown: Shown | null, reading: Reading): Shown | null {
  const { drawing } = reading;
  let current = shown;
  if (drawing !== null && (current === null || reading.started))
    current = {
      x: placeOf(drawing, () => SCENE.clearingX),
      from: null,
      start: reading.times.scene,
      facing: current?.facing ?? "right",
      walk: (current?.walk ?? 0) + 1,
    };
  return current;
}

/**
 * The mage after a walk to `place` starts from `from`, where it stands now, at the scene time `start`:
 * a mage already there stands, and any other walks there on a new element.
 */
function walkTo(
  mage: Shown,
  place: number,
  from: number,
  start: number,
): Shown {
  return from === place
    ? { ...mage, x: place, from: null }
    : { ...mage, x: place, from, start, walk: mage.walk + 1 };
}

/**
 * The mage after the walk the reading asks for, facing as `facingAfter` gives: a drawing that leads it
 * elsewhere starts a walk from the place reached, and one that leads it nowhere stops it there. A
 * mage placed by this reading is already where it is led.
 */
function mageMoved(
  mage: Shown | null,
  placed: boolean,
  reading: Reading,
  reached: () => number,
): Shown | null {
  const { drawing } = reading;
  if (drawing === null || mage === null) return mage;
  let current = mage;
  if (!placed) {
    let read: number | undefined;
    const from = () => (read ??= reached());
    const next = placeOf(drawing, from);
    if (next !== current.x)
      current = walkTo(current, next, from(), reading.times.scene);
  }
  const facing = facingAfter(drawing, current);
  return facing === current.facing ? current : { ...current, facing };
}

/**
 * The run off of a met archetype after a reading: it starts where the scene goes on from the stop of
 * the meeting, from the place the archetype stood at there, beside the mage of the previous reading;
 * a map run started, or no map run, leaves none.
 */
function figureEffectsAfter(
  memory: SceneMemory,
  reading: Reading,
): Effects<MetFigureOut> {
  const { figureEffects, lastState, shown } = memory;
  const { state, drawing } = reading;
  if (drawing === null || reading.started)
    return figureEffects.shown === null
      ? figureEffects
      : { ...figureEffects, shown: null };
  if (state === lastState || drawing.standing !== "going" || shown === null)
    return figureEffects;
  const before = sceneDrawing(lastState);
  const made = before === null ? null : metFigureLeaves(before, shown);
  return made === null
    ? figureEffects
    : {
        serial: figureEffects.serial + 1,
        shown: made,
        start: reading.times.scene,
      };
}

/**
 * The effect of a gathering's end and the creature's effect after a reading, from the previous reading
 * and the events of this one, made only where the scene goes on: an effect whose turn comes at a stop
 * is overdue and dropped (D-317). A map run started, or no map run, leaves none. Each effect stands at
 * the place the mage stands at or walks to at the previous reading, `shown`, and not at where the
 * action that starts in this reading leads it.
 */
function effectsAfter(
  memory: SceneMemory,
  reading: Reading,
  shown: Shown | null,
): Pick<SceneMemory, "effects" | "creatureEffects"> {
  const { effects, creatureEffects, lastState } = memory;
  const { state, drawing, events } = reading;
  if (drawing === null || reading.started)
    return {
      effects: effects.shown === null ? effects : { ...effects, shown: null },
      creatureEffects:
        creatureEffects.shown === null
          ? creatureEffects
          : { ...creatureEffects, shown: null },
    };
  if (
    state === lastState ||
    !reading.fresh ||
    drawing.standing !== "going" ||
    shown === null
  )
    return { effects, creatureEffects };
  const made = sceneEffect(lastState, state, events, shown.x);
  // The creature's effect of the same reading is kept apart: the minute that ends a gathering can also
  // bring the attack, and each effect belongs to its own part of the scene.
  const madeCreature = creatureEffect(
    lastState,
    state,
    events,
    shown.x,
    drawing.mage.idle.width,
    drawing.background.width,
  );
  const start = reading.times.scene;
  return {
    effects:
      made === null
        ? effects
        : { serial: effects.serial + 1, shown: made, start },
    creatureEffects:
      madeCreature === null
        ? creatureEffects
        : { serial: creatureEffects.serial + 1, shown: madeCreature, start },
  };
}

/**
 * The moment in which time stands still after a reading, a discovery, a death or a completion: its
 * effect plays in the reading whose events carry it and, as the first draw of a scene has no such
 * events, not at a redraw, after a return to the screen or a load, where the scene stands on its last
 * image at once.
 */
function momentAfter(
  moment: MomentShown | null,
  reading: Reading,
): MomentShown | null {
  const { drawing } = reading;
  if (drawing === null || drawing.moment === null) return null;
  if (moment !== null && moment.key === drawing.moment.key) return moment;
  return {
    key: drawing.moment.key,
    playing: reading.fresh && momentBegins(drawing.standing, reading.events),
    start: reading.times.moment,
  };
}

/**
 * The tint after a reading as `tintShown` gives; a new return, or a new standing at once, starts at the
 * scene time, and one that goes on keeps its start.
 */
function tintAfter(tint: TintKept | null, reading: Reading): TintKept | null {
  const { drawing, started, times } = reading;
  if (drawing === null) return null;
  const next = tintShown(tint, drawing.tint, drawing.standing, started);
  if (next === tint) return tint;
  const start = next.serial === tint?.serial ? tint.start : times.scene;
  return { ...next, start };
}

/**
 * The memory after the reading of `state`, drawn as `drawing`, with the events of the simulation call
 * that returned it, at the times `times`; the memory given where the reading changes nothing in it.
 * `reached` gives the place the mage has reached at this instant, on a walk under way the place the
 * walk has brought it to, and is read only where the reading moves or stops it. The tint of the light
 * stands at once at a first draw and at a map run started, and otherwise follows the reading as
 * `tintShown` gives.
 */
export function advanceMemory(
  memory: SceneMemory,
  state: GameState,
  drawing: SceneDrawing | null,
  events: readonly GameEvent[],
  reached: () => number,
  times: SceneTimes,
): SceneMemory {
  const fresh = events !== memory.seenEvents;
  const started = fresh && events.some((e) => e.kind === "mapRunStarted");
  const reading: Reading = { state, drawing, events, fresh, started, times };
  const stood = mageAfter(memory.shown, reading);
  const { effects, creatureEffects } = effectsAfter(memory, reading, stood);
  const figureEffects = figureEffectsAfter(memory, reading);
  const shown = mageMoved(stood, stood !== memory.shown, reading, reached);
  const tint = tintAfter(memory.tint, reading);
  const moment = momentAfter(memory.moment, reading);
  const unchanged =
    shown === memory.shown &&
    events === memory.seenEvents &&
    state === memory.lastState &&
    effects === memory.effects &&
    creatureEffects === memory.creatureEffects &&
    figureEffects === memory.figureEffects &&
    tint === memory.tint &&
    moment === memory.moment;
  return unchanged
    ? memory
    : {
        shown,
        seenEvents: events,
        lastState: state,
        effects,
        creatureEffects,
        figureEffects,
        tint,
        moment,
      };
}

/**
 * The memory after the walk numbered `walk` has ended, run to its place or cancelled: the mage stands
 * at the walk's place from now on, so a scene hidden and shown again, which starts its animations anew,
 * does not walk it again from where it set out.
 */
export function walkEnded(memory: SceneMemory, walk: number): SceneMemory {
  const now = memory.shown;
  return now !== null && now.walk === walk && now.from !== null
    ? { ...memory, shown: { ...now, from: null } }
    : memory;
}

/**
 * The memory after the effect of a gathering's end numbered `serial` has ended, run out or cancelled:
 * it is dropped, so a scene hidden and shown again does not play an effect that is overdue (D-317).
 */
export function effectEnded(memory: SceneMemory, serial: number): SceneMemory {
  const now = memory.effects;
  return now.serial === serial
    ? { ...memory, effects: { ...now, shown: null } }
    : memory;
}

/** The memory after the creature's effect numbered `serial` has ended, as `effectEnded` gives. */
export function creatureEffectEnded(
  memory: SceneMemory,
  serial: number,
): SceneMemory {
  const now = memory.creatureEffects;
  return now.serial === serial
    ? { ...memory, creatureEffects: { ...now, shown: null } }
    : memory;
}

/** The memory after the run off of a met archetype numbered `serial` has ended, as `effectEnded` gives. */
export function figureEffectEnded(
  memory: SceneMemory,
  serial: number,
): SceneMemory {
  const now = memory.figureEffects;
  return now.serial === serial
    ? { ...memory, figureEffects: { ...now, shown: null } }
    : memory;
}

/**
 * The memory after the return to the cool tint numbered `serial` has run to its end or was cut: the
 * layer stands where it is from now on, so a scene hidden and shown again does not run it again.
 */
export function tintReturned(memory: SceneMemory, serial: number): SceneMemory {
  const now = memory.tint;
  return now !== null && now.serial === serial && now.from !== null
    ? { ...memory, tint: { ...now, from: null } }
    : memory;
}

/**
 * The memory after everything that runs ends at once, as for a scene hidden or a change to reduced
 * motion (D-367): the mage stands at its walk's place, the effects are gone, the tint is at its goal and
 * the moment on its last image.
 */
export function runsEnded(memory: SceneMemory): SceneMemory {
  let ended = memory;
  if (ended.shown !== null) ended = walkEnded(ended, ended.shown.walk);
  if (ended.effects.shown !== null)
    ended = effectEnded(ended, ended.effects.serial);
  if (ended.creatureEffects.shown !== null)
    ended = creatureEffectEnded(ended, ended.creatureEffects.serial);
  if (ended.figureEffects.shown !== null)
    ended = figureEffectEnded(ended, ended.figureEffects.serial);
  if (ended.tint !== null) ended = tintReturned(ended, ended.tint.serial);
  if (ended.moment?.playing) ended = momentSettled(ended, ended.moment);
  return ended;
}

/** The memory after the effect of the moment `moment` has ended: the scene stands on its last image. */
export function momentSettled(
  memory: SceneMemory,
  moment: MomentShown,
): SceneMemory {
  return { ...memory, moment: { ...moment, playing: false } };
}
