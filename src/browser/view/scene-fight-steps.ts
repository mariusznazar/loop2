/**
 * What each side of a fight does in a step of a turn, how long that takes and when a blow lands in it
 * (D-831): the movements the frame draws and the lengths the plan takes. It names no creature, action or
 * thing (D-18). Pure: no page and no clock; nothing runs when the module is imported.
 */
import { ACTIONS, type ActionDef } from "../sim/data/actions.js";
import {
  CREATURE_MOVEMENTS,
  type CreatureDoing,
} from "../sim/data/creature-movements.js";
import type { CreatureId } from "../sim/data/creatures.js";
import { SPELL_PICTURES } from "../sim/data/fight-effects.js";
import type { DescribedMovement } from "../sim/data/movements.js";
import type { FightTurn, StepHit } from "./scene-fight-plan.js";
import {
  chooseMovement,
  GAME_MOVEMENTS,
  movementLength,
  type Doing,
  type MovementData,
} from "./scene-movement.js";
import type { CharacterStep, TurnLook, TurnStep } from "./scene-turn-looks.js";

/** How long a thrown weapon flies from the hand to the creature, in milliseconds. */
export const FLIGHT_MS = 100;

/** What the creature does in a step; null where it only stands. */
export function creatureDoing(
  step: TurnStep,
  losingMs: number | null,
): CreatureDoing | null {
  if (step.side === "fall") return "fall";
  if (step.side === "creature") {
    if (step.action === "lost") return "lostTurn";
    if (step.action === "dodge") return "dodge";
    return step.tookHealth ? "bite" : "biteHeldOff";
  }
  if (step.answer === "hurt" || step.answer === "balanceLost")
    return step.answer;
  return step.answer === "losingTurn" || losingMs !== null ? "lostTurn" : null;
}

/** What the character does in a step; null where it has no action. */
export function characterDoing(step: TurnStep): Doing | null {
  if (step.side === "character")
    return { kind: step.action, target: step.thing };
  if (step.side === "fall" || step.answer === "stands") return null;
  return { kind: step.answer, target: null };
}

/**
 * The length of a step: the longer of its two movements. One that goes over and over, as standing
 * ready does, takes what time the other leaves it.
 */
function stepLength(
  step: TurnStep,
  creature: CreatureId,
  { movements, plays, things }: MovementData,
): number {
  const doing = creatureDoing(step, null);
  // The length is the movement's own, also where a figure lacks a drawing of it.
  const character = chooseMovement(
    movements,
    plays,
    characterDoing(step),
    "place",
    () => false,
    things,
  ).movement;
  const played = [
    character,
    ...(doing === null ? [] : [CREATURE_MOVEMENTS[creature][doing]]),
  ];
  return Math.max(
    ...played.map((movement) =>
      "images" in movement && !movement.repeats ? movementLength(movement) : 0,
    ),
  );
}

/** Whether the effect of the character's action in combat has `field` in the data. */
function combatHas(step: CharacterStep, field: string): boolean {
  const { combat }: ActionDef = ACTIONS[step.action];
  return combat !== undefined && field in combat;
}

/**
 * The hit of a blow, a kick or a throw that hurts the creature, and the length of its answer; null at any
 * other step: at a spell, whose picture shows when it reaches the creature, and at a dodge, which moves
 * away and hurts at its own moment, with no hit to wait for (D-831, D-833, D-144).
 */
function hitOf(
  step: TurnStep,
  creature: CreatureId,
  { movements, plays, things }: MovementData,
): StepHit | null {
  if (step.side !== "character" || step.answer !== "hurt") return null;
  if (SPELL_PICTURES[step.action] !== undefined) return null;
  if (combatHas(step, "avoids")) return null;
  const { movement } = chooseMovement(
    movements,
    plays,
    characterDoing(step),
    "place",
    () => false,
    things,
  );
  if (movement.kind !== "described") return null;
  const answerMs = movementLength(CREATURE_MOVEMENTS[creature][step.answer]);
  return { atMs: blowLands(step, movement), answerMs };
}

/** The turns of a fight with `creature` as the plan takes them, from what the scene shows of each. */
export function fightTurns(
  looks: readonly TurnLook[],
  creature: CreatureId,
  data: MovementData = GAME_MOVEMENTS,
): FightTurn[] {
  return looks.map((look) => ({
    look,
    stepsMs: look.steps.map((step) => stepLength(step, creature, data)),
    hits: look.steps.map((step) => hitOf(step, creature, data)),
    flashesAtMs: look.steps.map((step) =>
      step.side === "character"
        ? (SPELL_PICTURES[step.action]?.flash.startsAtMs ?? null)
        : null,
    ),
  }));
}

export const throws = (step: TurnStep): boolean =>
  step.side === "character" && combatHas(step, "throws");

/** Where the hand of a throw lets the weapon go: the last image that shows it, and when it ends. */
export function letsGo(movement: DescribedMovement): {
  at: number;
  ends: number;
} {
  const [first, ...rest] = movement.images;
  const at = movement.images.reduce(
    (last, { things }, index) => (things === undefined ? last : index),
    -1,
  );
  const images = [first, ...rest.slice(0, at)] as const;
  return { at, ends: movementLength({ ...movement, images }) };
}

/**
 * How far into the movement of a step its blow lands: where the image begins in which the character
 * reaches farthest ahead, and at a throw where the weapon ends its flight.
 */
export function blowLands(step: TurnStep, movement: DescribedMovement): number {
  if (throws(step)) return letsGo(movement).ends + FLIGHT_MS;
  const { images, beatMs } = movement;
  const reaches = images.map(({ shift }) => shift?.forward ?? 0);
  const farthest = reaches.indexOf(Math.max(...reaches));
  return images
    .slice(0, farthest)
    .reduce((sum, { beats = 1 }) => sum + beats * beatMs, 0);
}
