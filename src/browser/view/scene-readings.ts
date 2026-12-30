/**
 * The readings of the scene (D-532): its memory with the times it goes by, advanced at each reading of
 * the game state and asked for what an instant shows. It reads no page: the clock and the setting for
 * reduced motion come in from the host, which says when a reading is taken and when what runs ends.
 */
import type { GameEvent } from "../sim/run.js";
import { encounterTurns } from "../sim/run-readouts.js";
import type { GameState } from "../sim/types.js";
import {
  advanceMemory,
  firstMemory,
  momentSettled,
  propsStand,
  restartedMemory,
  runsEnded,
} from "./scene-memory.js";
import type { MomentShown, SceneMemory } from "./scene-memory.js";
import { GAME_MOVEMENTS } from "./scene-movement.js";
import { sceneDrawing } from "./scene-picture.js";
import type { SceneDrawing } from "./scene-picture.js";
import type { SceneInstant } from "./scene-thing.js";
import { reachedAt, sceneAt, walkSettled } from "./scene-timeline.js";
import type { SceneShown } from "./scene-timeline.js";
import { shownTurnOf } from "./state-store.js";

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
  let passed = 0;
  let goingSince: number | null = null;
  /** Whether the next reading brings what passed out of sight, so that its props stand at once. */
  let owesProps = false;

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

  return {
    /** Takes a reading; false where it brings nothing new. */
    take(state: GameState, events: readonly GameEvent[]): boolean {
      const known = events === memory?.seenEvents;
      if (state === memory?.lastState && (known || events.length === 0))
        return false;
      const now = instant();
      let before: SceneMemory;
      if (memory === null) before = firstMemory(state, events);
      else if (!known && events.some((e) => e.kind === "mapRunStarted"))
        before = restartedMemory(memory, state);
      else before = walkSettled(memory, now);
      drawing = sceneDrawing(state);
      memory = advanced(before, state, events, now);
      if (owesProps) memory = propsStand(memory);
      owesProps = false;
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
      const { lastState, seenEvents } = ended;
      memory = advanced(ended, lastState, seenEvents, now, now.scene - passed);
    },
    /**
     * Has the props stand as last read, for a scene nobody sees (D-1012); with `owed`, those of the next
     * reading too, which brings the time that passed meanwhile.
     */
    settleProps(owed: boolean) {
      if (memory !== null) memory = propsStand(memory);
      owesProps ||= owed;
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
    },
    shown(): SceneShown | null {
      return memory === null ? null : sceneAt(drawing, memory, instant());
    },
  };
}
