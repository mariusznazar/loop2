/**
 * What each side of a fight does in a step of a turn, how long that takes and when a blow lands in it
 * (D-831): the movements the frame draws and the lengths the plan takes. It names no creature, action or
 * thing (D-18). Pure: no page and no clock; nothing runs when the module is imported.
 */
import { ACTIONS, type ActionDef } from "../sim/data/actions.js";
import {
  CREATURE_MOVEMENTS,
  type CreatureDoing,
  type CreatureMovement,
} from "../sim/data/creature-movements.js";
import type { CreatureId } from "../sim/data/creatures.js";
import { SPELL_PICTURES } from "../sim/data/fight-effects.js";
import type {
  DescribedMovement,
  TimedMovement,
} from "../sim/data/movements.js";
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
    // A blow the character's dodge avoided goes past it, and nothing throws the creature back.
    return step.tookHealth || step.dodge === "avoided" ? "bite" : "biteHeldOff";
  }
  if (step.side === "character") {
    if (step.counter)
      return step.counter === "hitTaken" ? "bite" : "biteHeldOff";
    if (step.answer === "dodge") return "dodge";
  }
  if (step.answer === "hurt" || step.answer === "balanceLost")
    return step.answer;
  return step.answer === "losingTurn" || losingMs !== null ? "lostTurn" : null;
}

/**
 * What the character does as a step begins; null where it has no action. Before a bite of the creature
 * lands it jumps at its dodge, or stands ready.
 */
export function characterDoing(step: TurnStep): Doing | null {
  if (step.side === "character")
    return { kind: step.action, target: step.thing };
  if (step.side === "creature" && step.dodge)
    return { kind: "dodge", target: null };
  if (step.side === "fall" || step.answer === "stands") return null;
  return { kind: "readiness", target: null };
}

/** How far into a movement it reaches farthest ahead, which is where its blow lands. */
function reachesAt({
  images,
  beatMs,
}: {
  images: readonly { shift?: { forward: number }; beats?: number }[];
  beatMs: number;
}): number {
  const reaches = images.map(({ shift }) => shift?.forward ?? 0);
  const farthest = reaches.indexOf(Math.max(...reaches));
  return images
    .slice(0, farthest)
    .reduce((sum, { beats = 1 }) => sum + beats * beatMs, 0);
}

/** The movement of the bite of a step, by which the creature strikes. */
const biteOf = (step: TurnStep, creature: CreatureId): CreatureMovement =>
  CREATURE_MOVEMENTS[creature][creatureDoing(step, null) ?? "bite"];

/** How far into the bite of a step it lands. */
export function biteLands(step: TurnStep, creature: CreatureId): number {
  return reachesAt(biteOf(step, creature));
}

/** How far into a movement its blow ends: after the image it stands on under reduced motion. */
export function blowEnds(movement: TimedMovement<{ beats?: number }>): number {
  const [first, ...rest] = movement.images;
  const images = [first, ...rest.slice(0, movement.still)] as const;
  return movementLength({ ...movement, images });
}

/** A movement that takes the place of the one a side began, `atMs` after that began. */
type Next<Does> = { does: Does; atMs: number } | null;

/**
 * The creature flinches from the character's blow at its dodge once the image of its bite has passed:
 * begun as the bite lands, the flinch would take its place and the player would not see it.
 */
export function creatureNext(
  step: TurnStep,
  creature: CreatureId,
): Next<CreatureDoing> {
  if (step.side !== "creature" || !step.hurt) return null;
  return { does: "hurt", atMs: blowEnds(biteOf(step, creature)) };
}

/** The character takes a bite when it lands: that of the creature's turn, or of its counterattack. */
export function characterNext(
  step: TurnStep,
  creature: CreatureId,
): Next<Doing> {
  let taken: "hitTaken" | "hitHeldOff" | null = null;
  if (step.side === "character") taken = step.counter;
  if (
    step.side === "creature" &&
    (step.answer === "hitTaken" || step.answer === "hitHeldOff")
  )
    taken = step.answer;
  if (!taken) return null;
  const does = { kind: taken, target: null };
  return { does, atMs: biteLands(step, creature) };
}

/** The movement of the data, also where a figure lacks a drawing of it. */
const described = (
  doing: Doing | null,
  { movements, plays, things }: MovementData,
) =>
  chooseMovement(movements, plays, doing, "place", () => false, things)
    .movement;

/** The length of a movement that plays once; one that goes over and over takes the time left to it. */
function onceLength(
  movement: ReturnType<typeof described> | CreatureMovement,
): number {
  if (!("images" in movement) || movement.repeats) return 0;
  return movementLength(movement);
}

/** How long the creature's movements of a step and what the character takes of a bite last together. */
function answerLength(
  step: TurnStep,
  creature: CreatureId,
  data: MovementData,
): number {
  const lengthOf = (doing: CreatureDoing | null): number =>
    doing === null ? 0 : onceLength(CREATURE_MOVEMENTS[creature][doing]);
  const flinch = creatureNext(step, creature);
  const taken = characterNext(step, creature);
  return Math.max(
    lengthOf(creatureDoing(step, null)),
    flinch ? flinch.atMs + lengthOf(flinch.does) : 0,
    taken ? taken.atMs + onceLength(described(taken.does, data)) : 0,
  );
}

/**
 * The length of a step: the longer of its two sides' movements. One that goes over and over, as standing
 * ready does, takes what time the other leaves it.
 */
function stepLength(
  step: TurnStep,
  creature: CreatureId,
  data: MovementData,
): number {
  return Math.max(
    onceLength(described(characterDoing(step), data)),
    answerLength(step, creature, data),
  );
}

/** Whether the effect of the character's action in combat has `field` in the data. */
function combatHas(step: CharacterStep, field: string): boolean {
  const { combat }: ActionDef = ACTIONS[step.action];
  return combat !== undefined && field in combat;
}

/**
 * The hit of a blow, a kick or a throw that the creature answers, by the hurt, its dodge or its
 * counterattack, and the length of that answer; null at any other step: at a spell, whose picture shows
 * when it reaches the creature, and at „Odskocz”, which moves away and hurts at its own moment, with no
 * hit to wait for (D-831, D-833, D-144).
 */
function hitOf(
  step: TurnStep,
  creature: CreatureId,
  data: MovementData,
): StepHit | null {
  if (step.side !== "character") return null;
  if (step.answer !== "hurt" && step.answer !== "dodge" && !step.counter)
    return null;
  if (SPELL_PICTURES[step.action] !== undefined) return null;
  if (combatHas(step, "avoids")) return null;
  const movement = described(characterDoing(step), data);
  if (movement.kind !== "described") return null;
  const answerMs = answerLength(step, creature, data);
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
  return reachesAt(movement);
}
