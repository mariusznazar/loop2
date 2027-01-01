/**
 * What the scene of a map run or a journey keeps from one reading to the next, and its advance from one
 * reading to the next (D-04, D-316, D-317, D-322): how it shows the mage, when its doing
 * began, the events of the last simulation call it has seen, the game state of its previous reading, the effect of a gathering's end, the creature's
 * effect and the run off of a met archetype it shows, the props that come and go, the warmth of the streak and the moment in which time stands still; and, where the
 * reading brings the turns of the fight under way, the plan of that fight, the place it is fought at and
 * the move of the view (D-532, D-831, D-835). All of it is the
 * scene's own memory and never the game state. The scene advances its memory while it draws, from the
 * state and the events it is drawn from, ends a walk, a return of the warmth or the effect of a moment,
 * and ends at once everything that runs, the other effects included, where it is cut. Each of these is
 * a pure function; the advance and the cut of everything return the memory they were given where nothing
 * changes, so that a scene drawn again on the same reading changes nothing. The module reads no page
 * and no clock: the place the mage has reached and the times at which things start come in from whoever
 * advances it. Nothing runs when the module is imported.
 */
import type { CreatureId } from "../sim/data/creatures.js";
import { SCENE } from "../sim/data/scene.js";
import { mapRun, shownRun } from "../sim/outing.js";
import type { GameEvent } from "../sim/run.js";
import type { EncounterTurns } from "../sim/run-readouts.js";
import type { ActiveCombat, GameMapRun, GameState } from "../sim/types.js";
import { metFigure, metFigureLeaves } from "./scene-archetype.js";
import type { MetFigureOut } from "./scene-archetype.js";
import { sceneEffect } from "./scene-gathering.js";
import type { SceneEffect } from "./scene-gathering.js";
import { viewRead } from "./scene-closer-view.js";
import type { CloserView } from "./scene-closer-view.js";
import { fightLeftMs, fightLooks } from "./fight-followed.js";
import { turnMs, type TurnShown } from "./fight-time.js";
import { fightTurns } from "./scene-fight-steps.js";
import { flashesShown, planFight, planFightAnew } from "./scene-fight-plan.js";
import type { FightPlan, FightRead, PlanMadeAt } from "./scene-fight-plan.js";
import { momentBegins } from "./scene-moments.js";
import { creatureEffect, creaturePlace, lyingOf } from "./scene-fight.js";
import type { CreaturePlace, SceneCreatureEffect } from "./scene-fight.js";
import { GAME_MOVEMENTS, movementNow, WALK_MS } from "./scene-movement.js";
import type { DoingKept, MovementData, Phase } from "./scene-movement.js";
import { sceneDrawing, warmthShown } from "./scene-picture.js";
import type { SceneDrawing, WarmthShown } from "./scene-picture.js";
import { propsAfter, propsSettled } from "./scene-props.js";
import type { PropKept } from "./scene-props.js";
import { roundBegins, roundGoesOn } from "./scene-round.js";
import type { SceneRound } from "./scene-round.js";
import type { SceneStanding } from "./scene-sprite.js";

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
 * time at which its walk, or its placing, started; the scene time at which it is at its place, the end
 * of its last walk, its placing or its stop on the way; the way it faces; and the number of the walk,
 * or of the placing at a first draw or a run started, which tells one walk from the next.
 */
export type Shown = {
  x: number;
  from: number | null;
  start: number;
  arrives: number;
  facing: Facing;
  walk: number;
};

/** The effect the scene shows, with the scene time at which the newest one started. */
export type Effects<Kind> = {
  shown: Kind | null;
  start: number;
};

/**
 * The moment in which time stands still that the scene shows, kept from reading to reading: its key,
 * whether its effect plays, and the moment time at which the reading that began it came. It plays only in the reading in which the moment begins; a scene drawn
 * again on the same moment, or on one that has played, stands on its last image (D-322).
 */
export type MomentShown = { key: string; playing: boolean; start: number };

/** The warmth of the streak, with the scene time at which its return, or its standing at once, started. */
type WarmthKept = WarmthShown & { start: number };

/** Where a fight is fought: the left edge of the mage's frame and the creature's place by it. */
export type FightPlace = { x: number; creature: CreaturePlace };

/**
 * What the scene keeps of one fight, from its first reading until it, or the moment that ends it, is
 * over: the minute of its attack, where it is fought and its plan, null once it is no longer under way.
 */
export type FightKept = {
  attackMinute: number;
  place: FightPlace;
  plan: FightPlan | null;
};

/**
 * What the scene keeps from reading to reading: how it shows the mage, null until it draws a run;
 * what the mage does and since when, null while it does nothing; its round between the two sides of a
 * prop, from which `shown` follows, null while it goes on none;
 * the events of the last simulation call it has seen, so that it tells new ones; the game state of its
 * previous reading; the effect of a gathering's end, the creature's effect and the run off of a met
 * archetype it shows; the props that stand, come and go; the warmth of the
 * streak, null until it draws a run; the moment in which time stands still that it shows; the fight
 * it keeps, null without one; the last plan of a fight it has dropped, whose flashes count in the limit
 * of the next one (D-317); the move of its view, null until a reading with a run; and the seed of the
 * journey of the last run read, null where that was a map run or none was read.
 */
export type SceneMemory = {
  shown: Shown | null;
  doing: DoingKept | null;
  round: SceneRound | null;
  seenEvents: readonly GameEvent[];
  lastState: GameState;
  effects: Effects<SceneEffect>;
  creatureEffects: Effects<SceneCreatureEffect>;
  figureEffects: Effects<MetFigureOut>;
  props: readonly PropKept[];
  warmth: WarmthKept | null;
  moment: MomentShown | null;
  fight: FightKept | null;
  pastPlan: FightPlan | null;
  view: CloserView | null;
  journeySeed: number | null;
};

/**
 * The times of a reading; `late` is how long the scene has gone on since its state was returned, and
 * `turn` the turn of the fight shown at that state, as the clock goes by it.
 */
export type ReadingTimes = SceneTimes & { late?: number; turn?: TurnShown };

/**
 * A reading as the memory takes it: the game state, the scene's drawing of it, the events of the
 * simulation call, whether they are new to the scene, whether a run started among them, the times
 * of the reading, the data of the movements and the turns of the fight under way.
 */
type Reading = {
  state: GameState;
  drawing: SceneDrawing | null;
  events: readonly GameEvent[];
  fresh: boolean;
  started: boolean;
  times: ReadingTimes;
  data: MovementData;
  turns: EncounterTurns;
};

/** The memory of a scene before its first draw, which has seen the state and the events it is drawn from. */
export function firstMemory(
  state: GameState,
  events: readonly GameEvent[],
): SceneMemory {
  return {
    shown: null,
    doing: null,
    round: null,
    seenEvents: events,
    lastState: state,
    effects: { shown: null, start: 0 },
    creatureEffects: { shown: null, start: 0 },
    figureEffects: { shown: null, start: 0 },
    props: [],
    warmth: null,
    moment: null,
    fight: null,
    pastPlan: null,
    view: null,
    journeySeed: journeySeedOf(state, null),
  };
}

/**
 * The memory of a scene at a run started: as at a first draw, but the flashes of the last fight
 * still count in the limit (D-317). It has seen no events, so that a moment among those of the reading
 * plays.
 */
export function restartedMemory(
  memory: SceneMemory,
  state: GameState,
): SceneMemory {
  const pastPlan = memory.fight?.plan ?? memory.pastPlan;
  return { ...firstMemory(state, []), pastPlan };
}

/** The seed of the journey that `state` shows, null of a map run; `before` where it holds no run. */
function journeySeedOf(state: GameState, before: number | null): number | null {
  const run = shownRun(state);
  if (run === null) return before;
  return "world" in run ? run.world.seed : null;
}

/** Whether the events say that a map run or a journey has started, as „Restart” does too. */
export function startsRun(events: readonly GameEvent[]): boolean {
  return events.some(
    ({ kind }) => kind === "mapRunStarted" || kind === "journeyStarted",
  );
}

/**
 * The memory the reading of `state` with `events` begins the scene anew with; null where it goes on
 * from `memory`. A run started begins it anew. So does, as a first draw, a run of another outing than
 * the last one read, where either of them is a journey: a journey stands beside the map run, whose
 * scene must hold nothing of it.
 */
export function memoryAnew(
  memory: SceneMemory,
  state: GameState,
  events: readonly GameEvent[],
): SceneMemory | null {
  if (events !== memory.seenEvents && startsRun(events))
    return restartedMemory(memory, state);
  if (journeySeedOf(state, memory.journeySeed) === memory.journeySeed)
    return null;
  return { ...restartedMemory(memory, state), seenEvents: events };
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
        drawing.mage.figure.frame.width,
        drawing.creature.bite.width,
        SCENE.width,
      );
}

/**
 * The mage as it stands at a moment in which the creature `lying` lies at the kept place of its
 * fight: where it fought, its next walk held at the start (D-316); as given without either.
 */
export function heldWhereItFought(
  shown: Shown,
  fight: FightKept | null,
  lying: CreatureId | null,
): Shown {
  if (lying === null || fight === null) return shown;
  const { x } = fight.place;
  return { ...shown, x, from: shown.from === null ? null : x };
}

/**
 * The way the mage standing still turns: toward the creature that attacks, else the way the place its
 * action leads it to has it face (D-720); null where neither says one. A creature that lies beaten turns
 * the mage ahead of this, where the scene is drawn (D-316).
 */
export function standingFaces(
  drawing: SceneDrawing,
  mage: Shown,
): Facing | null {
  const { goal } = drawing.mage;
  const place = goal.kind === "at" ? goal.faces : undefined;
  return creatureStands(drawing, mage)?.side ?? place ?? null;
}

/**
 * The way the mage faces after a reading: toward the met archetype where it stands, though it has a
 * walk on to its next place; the way it walks; and, standing still, the way it turns there or, where
 * nothing turns it, the way it faced before (D-316).
 */
function facingAfter(
  drawing: SceneDrawing,
  mage: Shown,
  lying: CreatureId | null,
): Facing {
  const toMet = metFigure(drawing, mage, lying)?.mageFaces;
  if (toMet) return toMet;
  if (mage.from !== null) return mage.x > mage.from ? "right" : "left";
  return standingFaces(drawing, mage) ?? mage.facing;
}

/**
 * The mage as a reading finds it: a first draw, and a run started among new events, place it at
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
      arrives: reading.times.scene,
      facing: current?.facing ?? "right",
      walk: (current?.walk ?? 0) + 1,
    };
  return current;
}

/**
 * The mage after a walk to `place` starts from `from`, where it stands now, at the scene time `start`:
 * a mage already there stands, and any other starts a walk there with a number of its own.
 */
function walkTo(
  mage: Shown,
  place: number,
  from: number,
  start: number,
): Shown {
  return from === place
    ? { ...mage, x: place, from: null, arrives: start }
    : {
        ...mage,
        x: place,
        from,
        start,
        arrives: start + WALK_MS,
        walk: mage.walk + 1,
      };
}

/**
 * The mage after the walk the reading asks for, facing as `facingAfter` gives: a drawing that leads it
 * elsewhere starts a walk from the place reached, and one that leads it nowhere stops it there. A
 * mage that `staysOn`, placed by this reading or on a round that goes on, is where it is led.
 */
function mageMoved(
  mage: Shown | null,
  staysOn: boolean,
  reading: Reading,
  reached: () => number,
): Shown | null {
  const { drawing } = reading;
  if (drawing === null || mage === null) return mage;
  let current = mage;
  if (!staysOn) {
    let read: number | undefined;
    const from = () => (read ??= reached());
    const next = placeOf(drawing, from);
    if (next !== current.x)
      current = walkTo(current, next, from(), reading.times.scene);
  }
  const lying = lyingOf(shownRun(reading.state), drawing.standing);
  const facing = facingAfter(drawing, current, lying);
  return facing === current.facing ? current : { ...current, facing };
}

/** Whether the mage the memory shows is still on its way, its walks that are over ended. */
const phaseOf = (shown: Shown): Phase =>
  shown.from === null ? "place" : "way";

/**
 * What the mage does after a reading that shows it as `shown`. A doing keeps its start and its end
 * until another one, or none, takes its place; one of the same kind and target that follows it is told
 * by its later end. A repeating movement that the doing before plays at this reading goes on through a
 * doing that plays it too, unless a walk starts between the two (D-710).
 */
function doingAfter(
  memory: SceneMemory,
  reading: Reading,
  shown: Shown | null,
): DoingKept | null {
  const { drawing, times, data } = reading;
  if (drawing === null || shown === null) return null;
  const { doing, figure, leftMs } = drawing.mage;
  if (doing === null) return null;
  const before = reading.started ? null : memory.doing;
  if (
    before !== null &&
    before.doing.kind === doing.kind &&
    before.doing.target === doing.target &&
    before.doing.endMinute === doing.endMinute
  )
    return before;
  const start = times.scene;
  const kept = { doing, start, ends: start + leftMs, goesOn: null };
  const stood = memory.shown;
  if (before === null || stood === null || stood.walk !== shown.walk)
    return kept;
  const now = (of: DoingKept, mage: Shown) =>
    movementNow(figure, of, phaseOf(mage), mage.arrives, data);
  const last = now(before, stood);
  const { movement } = now(kept, shown);
  return movement === last.movement &&
    movement.kind === "described" &&
    movement.repeats
    ? { ...kept, goesOn: { movement, start: last.start } }
    : kept;
}

/** The round after a reading: the one that goes on, or the one the doing begins. */
function roundAfter(
  { round }: SceneMemory,
  goesOn: boolean,
  { drawing, times, data }: Reading,
  shown: Shown | null,
  doing: DoingKept | null,
): SceneRound | null {
  if (goesOn) return round;
  if (drawing === null || shown === null || doing === null) return null;
  return roundBegins(drawing.mage.figure, doing, shown, times.scene, data);
}

/**
 * The mage of the previous reading where the scene draws it at this one: on a round at the place it has
 * reached, and otherwise at the place it stands at or walks to, or the start of a walk held at a stop.
 */
function mageDrawn(
  memory: SceneMemory,
  shown: Shown | null,
  reached: () => number,
): Shown | null {
  return memory.round === null || shown === null
    ? shown
    : { ...shown, x: reached(), from: null };
}

/** The effects with none shown; the ones given where none shows. */
function dropped<Kind>(effects: Effects<Kind>): Effects<Kind> {
  return effects.shown === null ? effects : { ...effects, shown: null };
}

/**
 * The run off of a met archetype after a reading: it starts where the scene goes on from the stop of
 * the meeting, from the place the archetype stood at there, beside the mage of the previous reading,
 * `shown`; a run started, or no run, leaves none.
 */
function figureEffectsAfter(
  memory: SceneMemory,
  reading: Reading,
  shown: Shown | null,
): Effects<MetFigureOut> {
  const { figureEffects, lastState } = memory;
  const { state, drawing } = reading;
  if (drawing === null || reading.started) return dropped(figureEffects);
  if (state === lastState || drawing.standing !== "going" || shown === null)
    return figureEffects;
  const before = sceneDrawing(lastState);
  if (before === null) return figureEffects;
  const lying = lyingOf(shownRun(lastState), before.standing);
  const mage = heldWhereItFought(shown, memory.fight, lying);
  const made = metFigureLeaves(before, mage, lying);
  return made === null
    ? figureEffects
    : { shown: made, start: reading.times.scene };
}

/**
 * The effect of a gathering's end and the creature's effect after a reading, from the previous reading
 * and the events of this one, made only where the scene goes on: an effect whose turn comes at a stop
 * is overdue and dropped (D-317). A run started, or no run, leaves none. Each effect stands at
 * the place of the mage of the previous reading, `shown`, and not at where the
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
      effects: dropped(effects),
      creatureEffects: dropped(creatureEffects),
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
    memory.fight?.place.x ?? shown.x,
    drawing.mage.figure.frame.width,
    SCENE.width,
  );
  const start = reading.times.scene;
  return {
    effects: made === null ? effects : { shown: made, start },
    creatureEffects:
      madeCreature === null ? creatureEffects : { shown: madeCreature, start },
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
 * The warmth after a reading as `warmthShown` gives; a new return, or a new standing at once, starts at the
 * scene time, and one that goes on keeps its start.
 */
function warmthAfter(
  warmth: WarmthKept | null,
  reading: Reading,
): WarmthKept | null {
  const { drawing, started, times } = reading;
  if (drawing === null) return null;
  const next = warmthShown(warmth, drawing.warmth, drawing.standing, started);
  if (next === warmth) return warmth;
  const start = next.serial === warmth?.serial ? warmth.start : times.scene;
  return { ...next, start };
}

/**
 * The props after a reading: at once as the drawing gives them where the scene is `placed` and where time
 * stops at a discovery, a death or a completion, and otherwise as `propsAfter` gives (D-1012).
 */
function readingProps(
  { props }: SceneMemory,
  { drawing, times }: Reading,
  placed: boolean,
): readonly PropKept[] {
  if (drawing === null) return props.length === 0 ? props : [];
  const { standing } = drawing;
  const stopped = standing !== "going" && standing !== "paused";
  return propsAfter(props, drawing.props, times, placed || stopped);
}

/** The fight under way at a reading, as the turns given with it tell; null where none is. */
function combatUnderWay({
  state,
  drawing,
  turns,
}: Reading): ActiveCombat | null {
  if (drawing === null || turns.kind === "noEncounter") return null;
  return mapRun(state)?.activeCombat ?? null;
}

/** The fight under way as its plan takes it. */
function fightRead(
  { state, turns, data, times }: Reading,
  run: GameMapRun,
  combat: ActiveCombat,
): FightRead {
  return {
    turns: fightTurns(fightLooks(run, turns), combat.creatureId, data),
    leftMs: fightLeftMs(run, combat, state) - (times.late ?? 0),
    minutes: combat.resolveMinute - combat.attackMinute,
    pace: state.pace,
  };
}

/**
 * What a plan not yet kept is made at. The stop of the attack's own discovery is told by a discovery
 * standing in the very minute of the attack, also after a load there.
 */
function planMadeAt(
  { drawing, events, fresh }: Reading,
  run: GameMapRun,
  combat: ActiveCombat,
): PlanMadeAt {
  if (drawing?.standing === "discovery" && run.minute === combat.attackMinute)
    return "attackStop";
  return fresh && events.some((e) => e.kind === "attacked")
    ? "attack"
    : "fightUnderWay";
}

/** A difference of the plan and the clock too small to be told from the time between their readings. */
const DRIFT_MS = 50;

/** How many turns of `plan` have passed at the scene time `now`, below 0 before the first one. */
function planPosition({ turnsFrom, turns, pace }: FightPlan, now: number) {
  const length = turnMs(pace);
  if (now < turnsFrom) return (now - turnsFrom) / length;
  const under = turns.findIndex(({ ends }) => now < ends);
  if (under === -1) return turns.length;
  // Counted from its end, which a change of the pace moves and its beginning does not.
  return under + 1 - (turns[under].ends - now) / length;
}

/** `plan` with all that is still to be shown `by` milliseconds later. */
function planMoved(plan: FightPlan, by: number): FightPlan {
  const { runIn, turnsFrom, turns, threatFrom } = plan;
  const span = <T extends { begins: number; ends: number }>(of: T): T => ({
    ...of,
    begins: of.begins + by,
    ends: of.ends + by,
  });
  return {
    ...plan,
    runIn: runIn && span(runIn),
    turnsFrom: turnsFrom + by,
    threatFrom: threatFrom + by,
    turns: turns.map((turn) => ({
      ...span(turn),
      threatFrom: turn.threatFrom + by,
      loses: turn.loses && { ...turn.loses, begins: turn.loses.begins + by },
      steps: turn.steps.map((step) => ({
        ...span(step),
        flashFrom: step.flashFrom === null ? null : step.flashFrom + by,
        stillEnds: step.stillEnds + by,
      })),
    })),
  };
}

/** `plan` showing at this reading the turn the clock goes by (D-830), where the two differ. */
function alignedPlan(plan: FightPlan, times: ReadingTimes): FightPlan {
  const { turn: shown, scene: now, late = 0 } = times;
  const count = plan.turns.length;
  if (shown === undefined || count === 0) return plan;
  const length = turnMs(plan.pace);
  const target = Math.min(count, shown.turn + shown.share + late / length);
  const by = (planPosition(plan, now) - target) * length;
  return Math.abs(by) <= DRIFT_MS ? plan : planMoved(plan, by);
}

/**
 * The plan of the fight under way after a reading: the one kept, made anew where time goes on, or a
 * first one, which counts the flashes shown shortly before.
 */
function planAfter(
  { fight, pastPlan }: SceneMemory,
  reading: Reading,
  run: GameMapRun,
  combat: ActiveCombat,
): FightPlan {
  const now = reading.times.scene;
  const before =
    fight?.attackMinute === combat.attackMinute ? fight.plan : null;
  if (before !== null)
    return reading.drawing?.standing === "going"
      ? planFightAnew(before, fightRead(reading, run, combat), now)
      : before;
  const past = fight?.plan ?? pastPlan;
  return planFight(
    fightRead(reading, run, combat),
    now,
    planMadeAt(reading, run, combat),
    past === null ? [] : flashesShown(past, now),
  );
}

/**
 * Whether the scene stands at a stop in the last minute of the fight kept: its own end, or a moment
 * that came with it.
 */
function atEndOf(
  fight: FightKept,
  { lastCombat, minute }: GameMapRun,
  standing: SceneStanding,
): boolean {
  return (
    standing !== "going" &&
    standing !== "paused" &&
    lastCombat?.attackMinute === fight.attackMinute &&
    (lastCombat.result === null || lastCombat.resolveMinute === minute)
  );
}

/**
 * The fight kept after a reading that shows the mage as `shown`. Its place is taken at its first
 * reading, from where the two sides then stand.
 */
function fightAfter(
  memory: SceneMemory,
  reading: Reading,
  shown: Shown | null,
): FightKept | null {
  const { fight } = memory;
  const { state, drawing } = reading;
  const run = mapRun(state);
  if (run === null || drawing === null || shown === null) return null;
  const combat = combatUnderWay(reading);
  if (combat === null) {
    if (fight === null || !atEndOf(fight, run, drawing.standing)) return null;
    return fight.plan === null ? fight : { ...fight, plan: null };
  }
  const same = fight?.attackMinute === combat.attackMinute ? fight : null;
  const creature = same?.place.creature ?? creatureStands(drawing, shown);
  if (creature === null) return null;
  const plan = alignedPlan(
    planAfter(memory, reading, run, combat),
    reading.times,
  );
  if (same !== null && plan === same.plan) return same;
  const place = same?.place ?? { x: shown.x, creature };
  return { attackMinute: combat.attackMinute, place, plan };
}

/**
 * The move of the view after a reading: toward the closer view round the fight `fight` while it is under
 * way; the one kept where the reading changes nothing in it.
 */
function viewAfter(
  { view }: SceneMemory,
  reading: Reading,
  fight: FightKept | null,
): CloserView | null {
  const { drawing, times } = reading;
  if (drawing === null) return null;
  const middle =
    fight !== null && combatUnderWay(reading) !== null
      ? fight.place.creature.middle
      : null;
  const next = viewRead(view, { middle, standing: drawing.standing, times });
  return view !== null &&
    next.from === view.from &&
    next.to === view.to &&
    next.gone === view.gone &&
    next.standing === view.standing
    ? view
    : next;
}

/** The parts of the memory that are of a fight, as they are where a reading brings no turns. */
function fightPartsAfter(
  memory: SceneMemory,
  reading: Reading,
  shown: Shown | null,
): Pick<SceneMemory, "fight" | "pastPlan" | "view"> {
  const fight = fightAfter(memory, reading, shown);
  const dropped = fight?.plan ? null : memory.fight?.plan;
  return {
    fight,
    pastPlan: dropped ?? memory.pastPlan,
    view: viewAfter(memory, reading, fight),
  };
}

/**
 * The memory after the reading of `state`, drawn as `drawing`, with the events of the simulation call
 * that returned it, at the times `times`; the memory given where the reading changes nothing in it.
 * `reached` gives the place the mage has reached at this instant, on a walk under way the place the
 * walk has brought it to, and is read only where the reading moves or stops it. The warmth
 * stands at once at a first draw and at a run started, and otherwise follows the reading as
 * `warmthShown` gives. The movements of the mage are those of `data`. `turns` is what the simulation
 * tells of the turns of the fight under way.
 */
export function advanceMemory(
  memory: SceneMemory,
  state: GameState,
  drawing: SceneDrawing | null,
  events: readonly GameEvent[],
  reached: () => number,
  times: ReadingTimes,
  data: MovementData = GAME_MOVEMENTS,
  turns: EncounterTurns,
): SceneMemory {
  const fresh = events !== memory.seenEvents;
  const started = fresh && startsRun(events);
  const reading: Reading = {
    state,
    drawing,
    events,
    fresh,
    started,
    times,
    data,
    turns,
  };
  const stood = mageAfter(memory.shown, reading);
  const drawn = mageDrawn(memory, stood, reached);
  const { effects, creatureEffects } = effectsAfter(memory, reading, drawn);
  const figureEffects = figureEffectsAfter(
    memory,
    reading,
    mageDrawn(memory, memory.shown, reached),
  );
  const placed = stood !== memory.shown;
  const goesOn =
    !placed && roundGoesOn(memory.round, drawing?.mage.doing ?? null);
  const shown = mageMoved(stood, placed || goesOn, reading, reached);
  const doing = doingAfter(memory, reading, shown);
  const round = roundAfter(memory, goesOn, reading, shown, doing);
  const props = readingProps(memory, reading, placed);
  const warmth = warmthAfter(memory.warmth, reading);
  const moment = momentAfter(memory.moment, reading);
  const { fight, pastPlan, view } = fightPartsAfter(memory, reading, shown);
  const journeySeed = journeySeedOf(state, memory.journeySeed);
  const unchanged =
    shown === memory.shown &&
    doing === memory.doing &&
    round === memory.round &&
    events === memory.seenEvents &&
    state === memory.lastState &&
    effects === memory.effects &&
    creatureEffects === memory.creatureEffects &&
    figureEffects === memory.figureEffects &&
    props === memory.props &&
    warmth === memory.warmth &&
    moment === memory.moment &&
    fight === memory.fight &&
    pastPlan === memory.pastPlan &&
    view === memory.view &&
    journeySeed === memory.journeySeed;
  return unchanged
    ? memory
    : {
        shown,
        doing,
        round,
        seenEvents: events,
        lastState: state,
        effects,
        creatureEffects,
        figureEffects,
        props,
        warmth,
        moment,
        fight,
        pastPlan,
        view,
        journeySeed,
      };
}

/**
 * The memory after the walk numbered `walk` has ended, run to its place or cut: the mage stands
 * at the walk's place from now on, so it does not walk again from where it set out.
 */
export function walkEnded(memory: SceneMemory, walk: number): SceneMemory {
  const now = memory.shown;
  return now !== null && now.walk === walk && now.from !== null
    ? { ...memory, shown: { ...now, from: null } }
    : memory;
}

/**
 * The memory after the return of the warmth numbered `serial` has run to its end or was cut: the
 * warmth stands at its goal from now on, so a scene hidden and shown again does not run it again.
 */
export function warmthReturned(
  memory: SceneMemory,
  serial: number,
): SceneMemory {
  const now = memory.warmth;
  return now !== null && now.serial === serial && now.from !== null
    ? { ...memory, warmth: { ...now, from: null } }
    : memory;
}

/** The memory with its props standing as last read, none of them coming or going any more (D-1012). */
export function propsStand(memory: SceneMemory): SceneMemory {
  const props = propsSettled(memory.props);
  return props === memory.props ? memory : { ...memory, props };
}

/**
 * The memory after everything that runs ends at once, as for a scene hidden or a change to reduced
 * motion (D-367): the mage stands at its walk's place, the effects are gone, so that a scene shown again
 * does not play one that is overdue (D-317), the props stand as last read, the warmth is at its goal and
 * the moment on its last image.
 * The fight kept and the view are gone, so the next reading takes them as after a return to the screen;
 * the flashes of its plan still count.
 */
export function runsEnded(memory: SceneMemory): SceneMemory {
  let ended = memory;
  if (ended.shown !== null) ended = walkEnded(ended, ended.shown.walk);
  const effects = dropped(ended.effects);
  const creatureEffects = dropped(ended.creatureEffects);
  const figureEffects = dropped(ended.figureEffects);
  if (
    effects !== ended.effects ||
    creatureEffects !== ended.creatureEffects ||
    figureEffects !== ended.figureEffects
  )
    ended = { ...ended, effects, creatureEffects, figureEffects };
  ended = propsStand(ended);
  if (ended.warmth !== null) ended = warmthReturned(ended, ended.warmth.serial);
  if (ended.moment?.playing) ended = momentSettled(ended, ended.moment);
  if (ended.fight !== null || ended.view !== null) {
    const pastPlan = ended.fight?.plan ?? ended.pastPlan;
    ended = { ...ended, fight: null, pastPlan, view: null };
  }
  return ended;
}

/** The memory after the effect of the moment `moment` has ended: the scene stands on its last image. */
export function momentSettled(
  memory: SceneMemory,
  moment: MomentShown,
): SceneMemory {
  return { ...memory, moment: { ...moment, playing: false } };
}
