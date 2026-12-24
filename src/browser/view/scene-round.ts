/**
 * The round of a character that repeats its movement on two sides of a prop in turn: after each repeat
 * it walks across to the other side and repeats the movement there, to the end of what it does. The
 * memory keeps only when the round began, and the place at a time is counted from it, so an instant
 * asked for twice is the same (D-316). Which doing goes round is the plays' to say (D-18). Pure;
 * nothing runs when the module is imported.
 */
import { propPlaces } from "./scene-gathering.js";
import type { ScenePropPlace } from "../sim/data/scene.js";
import type { SceneInstant } from "./scene-timeline.js";
import type { Shown } from "./scene-memory.js";
import { movementLength, movementNow, WALK_MS } from "./scene-movement.js";
import type { Doing, DoingKept, MovementData } from "./scene-movement.js";
import type { Figure } from "../sim/data/figures.js";

export type SceneRound = {
  doing: Doing;
  /** The scene time at which the first repeat of the round began, or begins on arrival. */
  start: number;
  /** How long the character stays at a place, one repeat of its movement, in milliseconds. */
  stayMs: number;
  /** The place the round begins at, then the one across the prop. */
  places: readonly [ScenePropPlace, ScenePropPlace];
  /** The number of the walk that brought the character to the first place. */
  walk: number;
};

/** Whether what the character does now is what it goes round for, also begun anew. */
export function roundGoesOn(
  round: SceneRound | null,
  doing: Doing | null,
): boolean {
  return (
    round !== null &&
    doing !== null &&
    round.doing.kind === doing.kind &&
    round.doing.target === doing.target
  );
}

/**
 * The round a doing begins at the scene time `now` for a character shown as `shown`; null where the
 * plays give it none. It begins with the repeat under way where the movement goes on from the doing
 * before, so that no pose is cut.
 */
export function roundBegins(
  figure: Figure,
  kept: DoingKept,
  shown: Shown,
  now: number,
  data: MovementData,
): SceneRound | null {
  const { doing } = kept;
  const { movement, walksAcross, start } = movementNow(
    figure,
    kept,
    "place",
    shown.arrives,
    data,
  );
  const places = propPlaces(doing.target);
  if (!walksAcross || places === null) return null;
  if (movement.kind !== "described" || !movement.repeats) return null;
  const stayMs = movementLength(movement);
  const repeats = Math.max(0, Math.floor((now - start) / stayMs));
  return {
    doing,
    start: start + repeats * stayMs,
    stayMs,
    places,
    walk: shown.walk,
  };
}

/**
 * The round as it stands at the instant. Under reduced motion it waits at its first place, so that it
 * begins there where the setting is taken back.
 */
export const roundAt = (
  round: SceneRound,
  instant: SceneInstant,
): SceneRound =>
  instant.reducedMotion ? { ...round, start: instant.scene } : round;

/**
 * How the scene shows the character on its round at the instant: standing at one of the two places,
 * turned to the prop, or on a walk of its own between them. Before the round begins it is as given.
 */
export function shownOnRound(
  shown: Shown,
  round: SceneRound,
  instant: SceneInstant,
): Shown {
  const { start, stayMs, places, walk } = round;
  const passed = instant.scene - start;
  if (passed < 0) return shown;
  const turnMs = stayMs + WALK_MS;
  const turns = Math.floor(passed / turnMs);
  const here = places[turns % 2];
  const across = places[(turns + 1) % 2];
  const arrives = start + turns * turnMs;
  if (passed - turns * turnMs < stayMs)
    return {
      x: here.mageAt,
      from: null,
      start: turns === 0 ? shown.start : arrives - WALK_MS,
      arrives: turns === 0 && !instant.reducedMotion ? shown.arrives : arrives,
      facing: here.mageFaces,
      walk: walk + turns,
    };
  return {
    x: across.mageAt,
    from: here.mageAt,
    start: arrives + stayMs,
    arrives: arrives + turnMs,
    facing: across.mageAt > here.mageAt ? "right" : "left",
    walk: walk + turns + 1,
  };
}
