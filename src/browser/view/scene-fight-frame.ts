/**
 * What stands in the scene of both sides of a fight at an instant of its plan (D-831): the image of the
 * creature, the movement of the character with what it holds and wears, the signs on the creature, the
 * picture of a spell and the pieces of a weapon that broke or was thrown, and how long the steps of the
 * turns are, which the plan takes. It says nothing of where the sides stand in the scene.
 * It names no creature, action or thing: they come from the plan, the sides and the data (D-18). Pure:
 * no page and no clock, so a plan and an instant always give the same answer.
 */
import {
  ACTIONS,
  type ActionDef,
  type ActionId,
  type LastingEffect,
} from "../sim/data/actions.js";
import {
  CREATURE_BACKS,
  CREATURE_MOVEMENTS,
  CREATURE_POSES,
  CREATURE_SIGN_SHIFTS,
  type CreatureDoing,
  type SignShifts,
} from "../sim/data/creature-movements.js";
import type { CreatureId } from "../sim/data/creatures.js";
import {
  EFFECT_SIGNS,
  SPELL_PICTURES,
  type EffectPicture,
  type SignPlace,
  type SpellPictures,
  type SpellPlace,
} from "../sim/data/fight-effects.js";
import type { CellPixel, Figure } from "../sim/data/figures.js";
import type {
  DescribedMovement,
  Movement,
  MovementImage,
} from "../sim/data/movements.js";
import { SCENE_CREATURES, type ScenePicture } from "../sim/data/scene.js";
import {
  fightAt,
  type FightInstant,
  type FightPlan,
  type FightTurn,
  type PlannedStep,
  type PlannedTurn,
  type StepHit,
} from "./scene-fight-plan.js";
import { figureLayers } from "./scene-figure.js";
import type { FigureLayer } from "./scene-figure.js";
import type { Facing } from "./scene-memory.js";
import {
  chooseMovement,
  figureMovement,
  GAME_MOVEMENTS,
  movementImage,
  movementLength,
  type Doing,
  type HeldThings,
  type MovementData,
} from "./scene-movement.js";
import { spriteOf, type SceneSprite } from "./scene-sprite.js";
import type {
  CharacterStep,
  TurnLook,
  TurnStep,
  Worn,
} from "./scene-turn-looks.js";

/** How far each half of a broken weapon drifts from where it broke, in the scene's pixels. */
const APART_PX = 3;

/** How far a thrown weapon flies from the hand to the creature, in the scene's pixels, and how long. */
const FLIGHT_PX = 14;
const FLIGHT_MS = 100;

/** The two sides of a fight: the creature, and the character's figure and the way it faces. */
export type FightSides = {
  creature: CreatureId;
  figure: Figure;
  faces: Facing;
  data?: MovementData;
};

export type FightCreature = {
  picture: SceneSprite;
  frame: number;
  /** Whole pixels, the way the creature faces and up, by which it stands off its place. */
  shift: { forward: number; up: number };
  /** How much lower its back lies than where it stands. */
  sunk: number;
  /** How far the signs at a part of it go with that part in the drawing of the frame, by their effect. */
  signShifts: SignShifts;
};

/**
 * The movement of the character, what its hands hold and the time it has gone, which `movementImage`
 * takes as it is: null under reduced motion.
 */
export type FightCharacter = {
  movement: Movement;
  held: HeldThings;
  ms: number | null;
};

/** One cell of a picture of a fight, its anchor on the place. */
export type FightEffect<Place> = {
  picture: ScenePicture;
  cell: number;
  anchor: CellPixel;
  place: Place;
};

export type FightSpell = {
  castFrom: SpellPictures["castFrom"];
  steady: FightEffect<SpellPlace> | null;
  /** Shows over the steady picture. */
  flash: FightEffect<SpellPlace> | null;
};

/**
 * A part of a held thing's cell: the cell stands in the frame of the character's figure as `x`, `y`,
 * `turns` and `mirrored` say, and only the pixels of `part`, counted in the cell as drawn, show.
 */
export type FightPiece = FigureLayer & {
  part: { left: number; top: number; width: number; height: number };
};

export type FightFrame = {
  creature: FightCreature;
  /** The share of its run-in the creature has made; null where it does not run in. */
  runIn: number | null;
  character: FightCharacter;
  /** What the character wears and wields; null where the plan says nothing of it and the run's gear shows. */
  worn: Worn | null;
  signs: (FightEffect<SignPlace> & { kind: LastingEffect["kind"] })[];
  spell: FightSpell | null;
  /** The pieces of the weapon that broke in the turn, or the whole weapon in the flight of a throw. */
  pieces: FightPiece[];
};

type StepInstant = Extract<FightInstant, { kind: "step" }>;

export function creatureImage(
  id: CreatureId,
  doing: CreatureDoing | null,
  ms: number | null,
): FightCreature {
  const image =
    doing === null
      ? ({ sheet: "idle", frame: 0 } as const)
      : movementImage(CREATURE_MOVEMENTS[id][doing], ms);
  const { sheet, frame } = image;
  const picture =
    sheet === "poses" ? CREATURE_POSES[id] : SCENE_CREATURES[id][sheet];
  const shift = ("shift" in image && image.shift) || { forward: 0, up: 0 };
  const sunk = CREATURE_BACKS[id][sheet]?.[frame] ?? 0;
  const signShifts = CREATURE_SIGN_SHIFTS[id]?.[sheet]?.[frame] ?? {};
  return { picture: spriteOf(picture), frame, shift, sunk, signShifts };
}

/** What the creature does in a step; null where it only stands. */
function creatureDoing(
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
function characterDoing(step: TurnStep): Doing | null {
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
  if (combatHas(step, "reducesNextDamageBy")) return null;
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

/** A character that lacks a drawing of the movement stands as with none (D-711). */
function characterMovement(
  doing: Doing | null,
  ms: number | null,
  { figure, data = GAME_MOVEMENTS }: FightSides,
): FightCharacter {
  const { movement, held } = figureMovement(figure, doing, "place", data);
  return { movement, held, ms };
}

/** How far into a movement its blow ends: after the image it stands on under reduced motion. */
function blowEnds(movement: DescribedMovement): number {
  const [first, ...rest] = movement.images;
  const images = [first, ...rest.slice(0, movement.still)] as const;
  return movementLength({ ...movement, images });
}

const throws = (step: TurnStep): boolean =>
  step.side === "character" && combatHas(step, "throws");

/** Where the hand of a throw lets the weapon go: the last image that shows it, and when it ends. */
function letsGo(movement: DescribedMovement): { at: number; ends: number } {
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
function blowLands(step: TurnStep, movement: DescribedMovement): number {
  if (throws(step)) return letsGo(movement).ends + FLIGHT_MS;
  const { images, beatMs } = movement;
  const reaches = images.map(({ shift }) => shift?.forward ?? 0);
  const farthest = reaches.indexOf(Math.max(...reaches));
  return images
    .slice(0, farthest)
    .reduce((sum, { beats = 1 }) => sum + beats * beatMs, 0);
}

/** The layer of the thing in the hand in an image, and the way ahead of the figure; none where it shows none. */
function heldLayer(
  image: MovementImage,
  held: HeldThings,
  { figure, faces, data = GAME_MOVEMENTS }: FightSides,
): { layer: FigureLayer | undefined; ahead: number } {
  const layers = figureLayers(figure, image, held, data.things, faces) ?? [];
  const files = Object.values(held).map((id) => data.things[id]?.picture.file);
  return {
    layer: layers.find(({ picture }) => files.includes(picture.file)),
    ahead: faces === "right" ? 1 : -1,
  };
}

/** The weapon on its way from the hand to the creature, `ms` into a throw; none under reduced motion. */
function flying(
  { movement, held }: FightCharacter,
  ms: number | null,
  sides: FightSides,
): FightPiece[] {
  if (movement.kind !== "described" || ms === null) return [];
  const { at, ends } = letsGo(movement);
  if (at < 0 || ms < ends || ms >= ends + FLIGHT_MS) return [];
  const { layer, ahead } = heldLayer(movement.images[at], held, sides);
  if (layer === undefined) return [];
  const { width, height } = layer.picture;
  const x = layer.x + ahead * Math.round((FLIGHT_PX * (ms - ends)) / FLIGHT_MS);
  return [{ ...layer, x, part: { left: 0, top: 0, width, height } }];
}

/**
 * The two halves of the thing in the hand at the blow, `fallen` of their way to the line the character
 * stands on, from 0 to 1.
 */
function halves(
  movement: DescribedMovement,
  held: HeldThings,
  fallen: number,
  sides: FightSides,
): FightPiece[] {
  const { figure } = sides;
  const image = movement.images[movement.still];
  const { layer, ahead } = heldLayer(image, held, sides);
  if (layer === undefined) return [];
  const { width, height } = layer.picture;
  const half = height / 2;
  const floor = figure.frame.height - figure.sink - 1;
  return [0, half].map((top) => {
    // The lowest row of the half in the cell as turned.
    const bottom = [top + half - 1, width - 1, height - 1 - top, width - 1][
      layer.turns
    ];
    const drop = Math.max(0, floor - layer.y - bottom);
    const apart = (top === 0 ? -ahead : ahead) * APART_PX;
    return {
      ...layer,
      x: layer.x + Math.round(apart * fallen),
      // It falls faster the longer it falls.
      y: layer.y + Math.round(drop * fallen * fallen),
      part: { left: 0, top, width, height: half },
    };
  });
}

/**
 * The hand and the pieces of a step of the character in which the weapon breaks, `ms` into it: at the
 * end of the blow the hand is empty and the halves drop, down by the end of the movement. Under reduced
 * motion the one still picture shows them down, or the break would not be seen at all.
 */
function broken(
  character: FightCharacter,
  ms: number | null,
  sides: FightSides,
): { held: HeldThings; pieces: FightPiece[] } {
  const { movement, held } = character;
  const whole = { held, pieces: [] };
  if (movement.kind !== "described") return whole;
  const from = blowEnds(movement);
  if (ms !== null && ms < from) return whole;
  const lasts = movementLength(movement) - from;
  const fallen =
    ms === null || lasts <= 0 ? 1 : Math.min(1, (ms - from) / lasts);
  return { held: {}, pieces: halves(movement, held, fallen, sides) };
}

const breaks = (step: TurnStep): step is CharacterStep =>
  step.side === "character" && step.broke;

/** The pieces that lie where they fell, after the step in which the weapon broke. */
function lying(steps: readonly TurnStep[], sides: FightSides): FightPiece[] {
  const step = steps.find(breaks);
  if (step === undefined) return [];
  const character = characterMovement(characterDoing(step), null, sides);
  return broken(character, null, sides).pieces;
}

function effect<Place>(
  { picture, anchor }: EffectPicture<Place>,
  image: EffectPicture<Place>["images"][number],
): FightEffect<Place> {
  return { picture, anchor, cell: image.cell, place: image.place };
}

/** A picture that plays once: gone after its last image, its still one under reduced motion. */
function once<Place>(
  picture: EffectPicture<Place>,
  ms: number | null,
): FightEffect<Place> | null {
  if (ms !== null && (ms < 0 || ms >= movementLength(picture))) return null;
  return effect(picture, movementImage(picture, ms));
}

/** A flash shows only where the plan kept it, and never under reduced motion (D-317). */
function spellAt(
  action: ActionId,
  { flashAtMs, flashFrom }: PlannedStep,
  ms: number | null,
): FightSpell | null {
  const pictures = SPELL_PICTURES[action];
  if (pictures === undefined) return null;
  const flashes = ms !== null && flashFrom !== null && flashAtMs !== null;
  return {
    castFrom: pictures.castFrom,
    steady: once(pictures.steady, ms),
    flash: flashes ? once(pictures.flash, ms - flashAtMs) : null,
  };
}

/** The signs `ms` into a step: that of the power of a weapon comes only when its blow lands (D-833). */
function stepSigns(
  step: TurnStep,
  ms: number | null,
  sides: FightSides,
): LastingEffect["kind"][] {
  if (step.side !== "character" || !step.power || ms === null)
    return step.signs;
  const { movement } = characterMovement(characterDoing(step), ms, sides);
  const swings =
    movement.kind === "described" && ms < blowLands(step, movement);
  return swings ? step.power.signsBefore : step.signs;
}

/** The signs at an instant; before the steps of a turn stand those it begins with. */
function signsAt(
  turns: readonly PlannedTurn[],
  instant: FightInstant,
  at: number,
  reducedMotion: boolean,
  sides: FightSides,
): FightFrame["signs"] {
  if (instant.kind === "runIn" || instant.kind === "stands") return [];
  const { turn } = instant;
  // All signs end with the fight.
  if (turn === null || at >= turns[turns.length - 1].ends) return [];
  const { look, steps, shown, stillsShown } = turns[turn];
  const last = look.steps[look.steps.length - 1].signs;
  let kinds = last;
  if (instant.kind === "step")
    kinds = stepSigns(look.steps[instant.step], instant.ms, sides);
  else if ((reducedMotion ? stillsShown : shown) && at < steps[0].begins)
    kinds = look.startsWith;
  return kinds.map((kind) => {
    const picture = EFFECT_SIGNS[kind];
    const image = movementImage(picture, reducedMotion ? null : at);
    return { kind, ...effect(picture, image) };
  });
}

/**
 * What the character wears and wields after the step or, at false, what it wore before it, `ms` into the
 * step: the change comes at the end of the character's movement, after „Załóż”, or of the blow in its
 * answer, where a bite breaks the shield, and at the end of the step where the figure lacks that movement.
 * The still picture of reduced motion shows what the step leaves.
 */
function changedBy(
  step: TurnStep,
  ms: number | null,
  lengthMs: number,
  sides: FightSides,
): boolean {
  if (ms === null) return true;
  const { movement } = characterMovement(characterDoing(step), ms, sides);
  if (movement.kind !== "described") return ms >= lengthMs;
  return step.side === "character"
    ? ms >= movementLength(movement)
    : ms >= blowEnds(movement);
}

/**
 * What the character wears and wields at an instant (D-540, D-831): before the steps of a turn, and through
 * a turn passed over, what the turn begins with; from its steps on what they have left.
 */
function wornAt(
  turns: readonly PlannedTurn[],
  instant: FightInstant,
  at: number,
  reducedMotion: boolean,
  sides: FightSides,
): Worn | null {
  if (instant.kind === "runIn" || instant.kind === "stands") return null;
  if (instant.turn === null) return null;
  const { look, steps, shown, stillsShown } = turns[instant.turn];
  if (instant.kind === "step") {
    const now = look.steps[instant.step];
    const before = instant.step === 0 ? look : look.steps[instant.step - 1];
    const { lengthMs } = steps[instant.step];
    const changed = changedBy(now, instant.ms, lengthMs, sides);
    return (changed ? now : before).worn ?? null;
  }
  const after = (reducedMotion ? stillsShown : shown) && at >= steps[0].begins;
  return (after ? look.steps[look.steps.length - 1] : look).worn ?? null;
}

/**
 * What the creature does `ms` into a step and how far it is in it. Before the hit it stands, or goes on
 * losing the turn, and its answer then takes what the step has left, no slower than its own length.
 */
function creatureIn(
  now: TurnStep,
  { answersFromMs, lengthMs, hit }: PlannedStep,
  { ms, losingMs }: StepInstant,
): { doing: CreatureDoing | null; ms: number | null } {
  const doing = creatureDoing(now, losingMs);
  // A lost turn goes on under the steps at its own time.
  if (doing === "lostTurn") return { doing, ms: losingMs ?? ms };
  if (ms === null || hit === null || answersFromMs === null)
    return { doing, ms };
  if (ms < answersFromMs)
    return { doing: losingMs === null ? null : "lostTurn", ms: losingMs };
  const faster = Math.max(1, hit.answerMs / (lengthMs - answersFromMs));
  return { doing, ms: (ms - answersFromMs) * faster };
}

function stepFrame(
  { look, steps }: PlannedTurn,
  instant: StepInstant,
  sides: FightSides,
): Omit<FightFrame, "runIn" | "signs" | "worn"> {
  const { step, ms } = instant;
  const now = look.steps[step];
  const answer = creatureIn(now, steps[step], instant);
  const creature = creatureImage(sides.creature, answer.doing, answer.ms);
  const character = characterMovement(characterDoing(now), ms, sides);
  const spell =
    now.side === "character" ? spellAt(now.action, steps[step], ms) : null;
  if (!breaks(now)) {
    const pieces = [
      ...lying(look.steps.slice(0, step), sides),
      ...(throws(now) ? flying(character, ms, sides) : []),
    ];
    return { creature, character, spell, pieces };
  }
  const { held, pieces } = broken(character, ms, sides);
  return { creature, character: { ...character, held }, spell, pieces };
}

/** Both sides threaten: the creature with its threat, the character ready. */
function threatFrame(
  ms: number | null,
  pieces: FightPiece[],
  sides: FightSides,
): Omit<FightFrame, "runIn" | "signs" | "worn"> {
  return {
    creature: creatureImage(sides.creature, "threat", ms),
    character: characterMovement(
      { kind: "readiness", target: null },
      ms,
      sides,
    ),
    spell: null,
    pieces,
  };
}

/**
 * The free time of a lost turn: the creature goes on losing it or, before the spell or the blow that
 * takes it, stands, and the character is ready where it has an action in the turn.
 */
function waitFrame(
  { look }: PlannedTurn,
  { ms, losingMs }: Extract<FightInstant, { kind: "wait" }>,
  pieces: FightPiece[],
  sides: FightSides,
): Omit<FightFrame, "runIn" | "signs" | "worn"> {
  const acts = look.steps.some((step) => step.side === "character");
  const doing: Doing | null = acts ? { kind: "readiness", target: null } : null;
  return {
    creature: creatureImage(
      sides.creature,
      losingMs === null ? null : "lostTurn",
      losingMs,
    ),
    character: characterMovement(doing, ms, sides),
    spell: null,
    pieces,
  };
}

/** What stands in the scene of both sides at the scene time `at` of a plan. */
export function fightFrame(
  plan: FightPlan,
  at: number,
  reducedMotion: boolean,
  sides: FightSides,
): FightFrame {
  const instant = fightAt(plan, at, reducedMotion);
  const signs = signsAt(plan.turns, instant, at, reducedMotion, sides);
  const worn = wornAt(plan.turns, instant, at, reducedMotion, sides);
  if (instant.kind === "runIn" || instant.kind === "stands") {
    const running = instant.kind === "runIn";
    const ran = running ? Math.max(0, at - (plan.runIn?.begins ?? at)) : 0;
    return {
      creature: creatureImage(sides.creature, running ? "runIn" : null, ran),
      runIn: running ? instant.share : null,
      character: characterMovement(null, reducedMotion ? null : at, sides),
      worn,
      signs,
      spell: null,
      pieces: [],
    };
  }
  const planned = instant.turn === null ? undefined : plan.turns[instant.turn];
  if (instant.kind === "step")
    return {
      ...stepFrame(plan.turns[instant.turn], instant, sides),
      runIn: null,
      worn,
      signs,
    };
  // Pieces lie only after the steps of a turn whose blows have shown.
  const after = planned?.shown && at >= planned.steps[0].begins;
  const pieces = after ? lying(planned.look.steps, sides) : [];
  const frame =
    instant.kind === "wait"
      ? waitFrame(plan.turns[instant.turn], instant, pieces, sides)
      : threatFrame(instant.ms, pieces, sides);
  return { ...frame, runIn: null, worn, signs };
}
