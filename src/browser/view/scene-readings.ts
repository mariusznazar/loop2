/**
 * The readings of the scene (D-532): its memory and the passage from one landscape into another (D-1490),
 * with the times they go by, advanced at each reading of the game state and asked for what an instant
 * shows. It reads no page: the clock and the setting for
 * reduced motion come in from the host, which says when a reading is taken and when what runs ends.
 */
import type { GameEvent } from "../sim/run.js";
import { shownRun } from "../sim/outing.js";
import { encounterTurns } from "../sim/run-readouts.js";
import type { GameState, ShownRun } from "../sim/types.js";
import { sceneMapOf, sceneMapsOf } from "./map-landscape.js";
import {
  advanceMemory,
  firstMemory,
  memoryAnew,
  momentSettled,
  propsStand,
  restartedMemory,
  runsEnded,
} from "./scene-memory.js";
import type { MomentShown, SceneMemory } from "./scene-memory.js";
import { GAME_MOVEMENTS } from "./scene-movement.js";
import {
  landscapesAt,
  passageLeft,
  passageOver,
  passageRead,
} from "./scene-passage.js";
import type { LandscapeShare, Passage } from "./scene-passage.js";
import { sceneDrawing } from "./scene-picture.js";
import type { SceneDrawing } from "./scene-picture.js";
import type { SceneInstant } from "./scene-thing.js";
import { reachedAt, sceneAt, walkSettled } from "./scene-timeline.js";
import type { SceneShown } from "./scene-timeline.js";
import { shownTurnOf } from "./state-store.js";

/** What the scene shows at an instant, with the landscapes that make its picture then. */
export type SceneSeen = SceneShown & { landscapes: readonly LandscapeShare[] };

/**
 * The memory of the scene with its two times, both counted from the clock and never from frames, so a
 * break in the drawing delays nothing. The scene time stands while the scene does. The moment time is
 * the clock itself: the memory keeps when a moment began (D-322).
 */
export function createReadings(
  clock: () => number,
  reducedMotion: () => boolean,
) {
  let memory: SceneMemory | null = null;
  let drawing: SceneDrawing | null = null;
  /** The landscape of the run last read; null before the first one. */
  let passage: Passage | null = null;
  let passed = 0;
  let goingSince: number | null = null;
  /** Whether the next reading brings what passed out of sight, so that what it changes stands at once. */
  let owesStanding = false;
  /** The run as the player left its scene; null where the scene has read since, or had none. */
  let left: ShownRun | null = null;

  function instant(): SceneInstant {
    const now = clock();
    return {
      scene: passed + (goingSince === null ? 0 : now - goingSince),
      moment: now,
      reducedMotion: reducedMotion(),
    };
  }

  /**
   * The memory after the reading of `state`. The turns of a fight are asked for here, at a reading and
   * never at a frame, since counting them passes the minutes of the fight.
   */
  function advanced(
    before: SceneMemory,
    state: GameState,
    events: readonly GameEvent[],
    now: SceneInstant,
    late = 0,
  ): SceneMemory {
    return advanceMemory(
      before,
      state,
      drawing,
      events,
      () => reachedAt(before, now),
      { ...now, late, turn: shownTurnOf(state) },
      GAME_MOVEMENTS,
      encounterTurns(state),
    );
  }

  /**
   * Whether `state` is the journey the player left, gone on while its scene read nothing: what the scene
   * last showed of it is then no place to walk or to change from.
   */
  function wentOnAway(state: GameState): boolean {
    const run = shownRun(state);
    if (run === null || left === null) return false;
    if (!("world" in run) || !("world" in left)) return false;
    return run.world.seed === left.world.seed && run.minute !== left.minute;
  }

  /** The memory a reading goes on from, and whether it begins the scene anew. */
  function begunBy(
    state: GameState,
    events: readonly GameEvent[],
    now: SceneInstant,
  ): { before: SceneMemory; anew: boolean } {
    if (memory === null)
      return { before: firstMemory(state, events), anew: true };
    const again = wentOnAway(state)
      ? { ...restartedMemory(memory, state), seenEvents: events }
      : memoryAnew(memory, state, events);
    return again === null
      ? { before: walkSettled(memory, now), anew: false }
      : { before: again, anew: true };
  }

  /** The passage after the reading of `state`; where it begins `anew`, the landscape stands at once. */
  function passageAfter(
    state: GameState,
    now: SceneInstant,
    anew: boolean,
  ): Passage | null {
    const run = shownRun(state);
    if (run === null || drawing === null) return null;
    const passes =
      !anew &&
      !now.reducedMotion &&
      passage !== null &&
      sceneMapsOf(run).includes(passage.to);
    return passageRead(passes ? passage : null, {
      map: sceneMapOf(run),
      standing: drawing.standing,
      times: now,
    });
  }

  return {
    /** Takes a reading; false where it brings nothing new. */
    take(state: GameState, events: readonly GameEvent[]): boolean {
      const known = events === memory?.seenEvents;
      if (state === memory?.lastState && (known || events.length === 0))
        return false;
      const now = instant();
      const { before, anew } = begunBy(state, events, now);
      if (shownRun(state) !== null) left = null;
      drawing = sceneDrawing(state);
      memory = advanced(before, state, events, now);
      passage = passageAfter(state, now, anew || owesStanding);
      if (owesStanding) memory = propsStand(memory);
      owesStanding = false;
      passed = now.scene;
      goingSince = drawing?.standing === "going" ? now.moment : null;
      return true;
    },
    /**
     * Ends what runs and reads the same state again, so that a fight has its plan and its view at the
     * very next frame, and at the stop of its attack its turns still wait for „Wznów” (D-831).
     */
    endRuns() {
      if (memory === null) return;
      const now = instant();
      const ended = walkSettled(runsEnded(memory), now);
      passage &&= passageOver(passage);
      const { lastState, seenEvents } = ended;
      memory = advanced(ended, lastState, seenEvents, now, now.scene - passed);
    },
    /**
     * Has the props and the landscape stand as last read, for a scene nobody sees (D-1012, D-1490); with
     * `owed`, those of the next reading too, which brings the time that passed meanwhile.
     */
    settleUnseen(owed: boolean) {
      if (memory !== null) memory = propsStand(memory);
      passage &&= passageOver(passage);
      owesStanding ||= owed;
    },
    /** The player leaves the scene, which a journey does not wait for. */
    leave() {
      left = memory && shownRun(memory.lastState);
    },
    /** The moment whose effect plays; null where none does. */
    playing(): MomentShown | null {
      return memory?.moment?.playing ? memory.moment : null;
    },
    endMoment() {
      if (memory?.moment) memory = momentSettled(memory, memory.moment);
    },
    forget() {
      memory = null;
      drawing = null;
      passage = null;
      left = null;
    },
    /** What the instant shows. The effect of a moment ends no sooner than a passage under way (D-1491). */
    shown(): SceneSeen | null {
      if (memory === null || passage === null) return null;
      const now = instant();
      const shown = sceneAt(drawing, memory, now);
      if (shown === null) return null;
      const left = passageLeft(passage, now);
      const landscapes = landscapesAt(passage, now);
      if (left === 0) return { ...shown, landscapes };
      const momentEnds = memory.moment?.playing
        ? Math.max(shown.momentEnds ?? 0, now.moment + left)
        : shown.momentEnds;
      return { ...shown, landscapes, momentEnds, moves: true };
    },
  };
}
