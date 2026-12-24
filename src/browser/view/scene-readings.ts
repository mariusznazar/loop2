/**
 * The readings of the scene (D-532): its memory with the times it goes by, advanced at each reading of
 * the game state and asked for what an instant shows. It reads no page: the clock and the setting for
 * reduced motion come in from the host, which says when a reading is taken and when what runs ends.
 */
import type { GameEvent } from "../sim/run.js";
import type { GameState } from "../sim/types.js";
import {
  advanceMemory,
  firstMemory,
  momentSettled,
  runsEnded,
} from "./scene-memory.js";
import type { MomentShown, SceneMemory } from "./scene-memory.js";
import { sceneDrawing } from "./scene-picture.js";
import type { SceneDrawing } from "./scene-picture.js";
import type { SceneInstant } from "./scene-thing.js";
import { reachedAt, sceneAt, walkSettled } from "./scene-timeline.js";
import type { SceneShown } from "./scene-timeline.js";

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

  function instant(): SceneInstant {
    const now = clock();
    return {
      scene: passed + (goingSince === null ? 0 : now - goingSince),
      moment: now,
      reducedMotion: reducedMotion(),
    };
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
        // Its events stay new to the memory, so that a moment among them plays.
        before = firstMemory(state, []);
      else before = walkSettled(memory, now);
      drawing = sceneDrawing(state);
      const reached = () => reachedAt(before, now);
      memory = advanceMemory(before, state, drawing, events, reached, now);
      passed = now.scene;
      goingSince = drawing?.standing === "going" ? now.moment : null;
      return true;
    },
    endRuns() {
      if (memory !== null) memory = runsEnded(memory);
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
