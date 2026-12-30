/**
 * What stands in the scene of both sides of a fight at an instant of its plan (D-831): the image of the
 * creature, the movement of the character with what it holds and wears, the signs on the creature and of
 * what it announces, the picture of a spell and the pieces of a weapon that broke or was thrown. It says
 * nothing of where the sides stand in the scene.
 * It names no creature, action or thing: they come from the plan, the sides and the data (D-18). Pure:
 * no page and no clock, so a plan and an instant always give the same answer.
 */
import type { ActionId, LastingEffect } from "../sim/data/actions.js";
import {
  CREATURE_BACKS,
  CREATURE_MOVEMENTS,
  CREATURE_POSES,
  CREATURE_SIGN_SHIFTS,
  type CreatureDoing,
  type CreatureImage,
  type SignShifts,
} from "../sim/data/creature-movements.js";
import {
  CREATURES,
  type CreatureDef,
  type CreatureId,
} from "../sim/data/creatures.js";
import {
  EFFECT_SIGNS,
  roundSigns,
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
  type PlannedStep,
  type PlannedTurn,
} from "./scene-fight-plan.js";
import {
  biteLands,
  blowLands,
  characterDoing,
  characterNext,
  creatureDoing,
  creatureNext,
  FLIGHT_MS,
  letsGo,
  throws,
} from "./scene-fight-steps.js";
import { figureLayers } from "./scene-figure.js";
import type { FigureLayer } from "./scene-figure.js";
import type { Facing } from "./scene-memory.js";
import {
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
  Announcement,
  CharacterStep,
  TurnStep,
  Worn,
} from "./scene-turn-looks.js";

/** How far each half of a broken weapon drifts from where it broke, in the scene's pixels. */
const APART_PX = 3;

/** How far a thrown weapon flies from the hand to the creature, in the scene's pixels. */
const FLIGHT_PX = 14;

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
  /** The signs of the announced blow and, where it can still come, of the defence (D-1243). */
  announcement: FightEffect<SignPlace>[];
  spell: FightSpell | null;
  /** The pieces of the weapon that broke in the turn, or the whole weapon in the flight of a throw. */
  pieces: FightPiece[];
};

type StepInstant = Extract<FightInstant, { kind: "step" }>;

function imageOf(id: CreatureId, image: CreatureImage): FightCreature {
  const { sheet, frame } = image;
  const picture =
    sheet === "poses" ? CREATURE_POSES[id] : SCENE_CREATURES[id][sheet];
  const shift = image.shift ?? { forward: 0, up: 0 };
  const sunk = CREATURE_BACKS[id][sheet]?.[frame] ?? 0;
  const signShifts = CREATURE_SIGN_SHIFTS[id]?.[sheet]?.[frame] ?? {};
  return { picture: spriteOf(picture), frame, shift, sunk, signShifts };
}

export function creatureImage(
  id: CreatureId,
  doing: CreatureDoing | null,
  ms: number | null,
): FightCreature {
  return imageOf(
    id,
    doing === null
      ? { sheet: "idle", frame: 0 }
      : movementImage(CREATURE_MOVEMENTS[id][doing], ms),
  );
}

/**
 * The creature where it does nothing: in the pose of the move it announces, and where it announces none,
 * as `otherwise` says.
 */
function standingImage(
  id: CreatureId,
  announced: Announcement | null | undefined,
  otherwise: CreatureDoing | null = null,
  ms: number | null = null,
): FightCreature {
  if (!announced) return creatureImage(id, otherwise, ms);
  const { frame } = CREATURES[id].moves[announced.move];
  return imageOf(id, { sheet: "poses", frame });
}

/**
 * What is announced in a turn; with no turn counted yet, the first move of the creature's sequence, with
 * its defence.
 */
function announcedIn(
  turns: readonly PlannedTurn[],
  turn: number | null,
  id: CreatureId,
): Announcement | null {
  if (turn !== null) return turns[turn].look.announced;
  const { defence }: CreatureDef = CREATURES[id];
  return { move: 0, defends: defence !== undefined };
}

/** The turn of the instant `stands`, before any has begun: the first, where one is counted. */
const firstTurn = (turns: readonly PlannedTurn[]): number | null =>
  turns.length === 0 ? null : 0;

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
 * The signs over the head at an instant (D-1243): from the start of the round, that of the blow until the
 * bite that carries it out lands, and that of the defence until the creature reacts or falls.
 */
function announcementAt(
  turns: readonly PlannedTurn[],
  instant: FightInstant,
  at: number,
  reducedMotion: boolean,
  { creature }: FightSides,
): FightFrame["announcement"] {
  if (instant.kind === "runIn") return [];
  const turn = instant.kind === "stands" ? firstTurn(turns) : instant.turn;
  // All signs end with the fight.
  if (turn !== null && at >= turns[turns.length - 1].ends) return [];
  const announced = announcedIn(turns, turn, creature);
  if (!announced) return [];
  const { carried, spent, fallen } =
    turn === null || instant.kind === "stands"
      ? { carried: false, spent: false, fallen: false }
      : shownBy(turns, turn, instant, at, reducedMotion, creature);
  if (carried) return [];
  const { moves, defence }: CreatureDef = CREATURES[creature];
  const defends = announced.defends && !spent && !fallen;
  const kind = moves[announced.move].kind;
  return roundSigns(kind, defends ? defence?.kind : undefined).map((row) =>
    effect(row, row.images[row.still]),
  );
}

/**
 * What a turn has shown by an instant of it: the announced blow carried out, the creature's stamina for a
 * defence spent at its reaction, and the creature falling.
 */
function shownBy(
  turns: readonly PlannedTurn[],
  turn: number,
  instant: Exclude<FightInstant, { kind: "runIn" | "stands" }>,
  at: number,
  reducedMotion: boolean,
  creature: CreatureId,
): { carried: boolean; spent: boolean; fallen: boolean } {
  const { look, steps, shown, stillsShown } = turns[turn];
  const after =
    (reducedMotion ? stillsShown : shown) &&
    steps.length > 0 &&
    at >= steps[steps.length - 1].ends;
  const now = instant.kind === "step" ? look.steps[instant.step] : null;
  const strikes = (step: TurnStep) =>
    step.side === "creature" && step.action === "strike";
  const carried =
    instant.kind === "step"
      ? strikes(look.steps[instant.step]) &&
        (instant.ms === null || instant.ms >= biteLands(now!, creature))
      : after && look.steps.some(strikes);
  // The record says so by what the creature can afford in the turn that follows.
  const reacts =
    look.steps.some((step) => step.side === "character") &&
    turns.at(turn + 1)?.look.announced?.defends === false;
  const reached =
    instant.kind === "step"
      ? instant.ms === null ||
        answerTime(steps[instant.step], instant.ms) !== null
      : after;
  return { carried, spent: reacts && reached, fallen: now?.side === "fall" };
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
  const taken =
    step.side === "creature" ? characterNext(step, sides.creature) : null;
  const doing = taken ? taken.does : characterDoing(step);
  const { movement } = characterMovement(doing, ms, sides);
  if (movement.kind !== "described") return ms >= lengthMs;
  return step.side === "character"
    ? ms >= movementLength(movement)
    : ms - (taken?.atMs ?? 0) >= blowEnds(movement);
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
 * How far the answer to the hit of a step is `ms` into it, no slower than its own length; null before the
 * hit. In a step with no hit to wait for, it is the step's own time.
 */
function answerTime(
  { answersFromMs, lengthMs, hit }: PlannedStep,
  ms: number,
): number | null {
  if (hit === null || answersFromMs === null) return ms;
  if (ms < answersFromMs) return null;
  const faster = Math.max(1, hit.answerMs / (lengthMs - answersFromMs));
  return (ms - answersFromMs) * faster;
}

/**
 * What the creature does `ms` into a step and how far it is in it. Before the hit it stands, or goes on
 * losing the turn, and its answer then takes what the step has left.
 */
function creatureIn(
  now: TurnStep,
  planned: PlannedStep,
  { ms, losingMs }: StepInstant,
  creature: CreatureId,
): { doing: CreatureDoing | null; ms: number | null } {
  const doing = creatureDoing(now, losingMs);
  // A lost turn goes on under the steps at its own time.
  if (doing === "lostTurn") return { doing, ms: losingMs ?? ms };
  const clock = ms === null ? null : answerTime(planned, ms);
  if (ms !== null && clock === null)
    return { doing: losingMs === null ? null : "lostTurn", ms: losingMs };
  const next = creatureNext(now, creature);
  if (next === null || (clock !== null && clock < next.atMs))
    return { doing, ms: clock };
  return { doing: next.does, ms: clock === null ? null : clock - next.atMs };
}

/**
 * The movement of the character `ms` into a step. Under reduced motion the creature's turn shows what
 * the character takes of the bite, and its own turn its action.
 */
function characterIn(
  now: TurnStep,
  planned: PlannedStep,
  ms: number | null,
  sides: FightSides,
): FightCharacter {
  const next = characterNext(now, sides.creature);
  if (next && ms === null && now.side === "creature")
    return characterMovement(next.does, null, sides);
  const clock = ms === null ? null : answerTime(planned, ms);
  return next && clock !== null && clock >= next.atMs
    ? characterMovement(next.does, clock - next.atMs, sides)
    : characterMovement(characterDoing(now), ms, sides);
}

function stepFrame(
  { look, steps }: PlannedTurn,
  instant: StepInstant,
  sides: FightSides,
): SidesFrame {
  const { step, ms } = instant;
  const now = look.steps[step];
  const answer = creatureIn(now, steps[step], instant, sides.creature);
  const creature =
    answer.doing === null
      ? standingImage(sides.creature, look.announced)
      : creatureImage(sides.creature, answer.doing, answer.ms);
  const character = characterIn(now, steps[step], ms, sides);
  const spell =
    now.side === "character" ? spellAt(now.action, steps[step], ms) : null;
  if (!breaks(now)) {
    const pieces = [
      ...lying(look.steps.slice(0, step), sides),
      ...(throws(now) ? flying(character, ms, sides) : []),
    ];
    return { creature, character, spell, pieces };
  }
  // The weapon breaks by the blow, also where the character has gone on to take a counterattack.
  const swing = characterMovement(characterDoing(now), ms, sides);
  const over = broken(swing, ms, sides);
  const held = over.held === swing.held ? character.held : over.held;
  const { pieces } = over;
  return { creature, character: { ...character, held }, spell, pieces };
}

/** What a frame holds of the two sides themselves. */
type SidesFrame = Pick<
  FightFrame,
  "creature" | "character" | "spell" | "pieces"
>;

/**
 * Both sides threaten: the creature in the pose of the blow it announces, or with its threat where it
 * announces none, the character ready.
 */
function threatFrame(
  ms: number | null,
  announced: Announcement | null,
  pieces: FightPiece[],
  sides: FightSides,
): SidesFrame {
  return {
    creature: standingImage(sides.creature, announced, "threat", ms),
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
): SidesFrame {
  const acts = look.steps.some((step) => step.side === "character");
  const doing: Doing | null = acts ? { kind: "readiness", target: null } : null;
  return {
    creature:
      losingMs === null
        ? standingImage(sides.creature, look.announced)
        : creatureImage(sides.creature, "lostTurn", losingMs),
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
  const announcement = announcementAt(
    plan.turns,
    instant,
    at,
    reducedMotion,
    sides,
  );
  if (instant.kind === "runIn" || instant.kind === "stands") {
    const running = instant.kind === "runIn";
    const ran = running ? Math.max(0, at - (plan.runIn?.begins ?? at)) : 0;
    const announced = announcedIn(
      plan.turns,
      firstTurn(plan.turns),
      sides.creature,
    );
    return {
      creature: running
        ? creatureImage(sides.creature, "runIn", ran)
        : standingImage(sides.creature, announced),
      runIn: running ? instant.share : null,
      character: characterMovement(null, reducedMotion ? null : at, sides),
      worn,
      signs,
      announcement,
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
      announcement,
    };
  // Pieces lie only after the steps of a turn whose blows have shown.
  const after = planned?.shown && at >= planned.steps[0].begins;
  const pieces = after ? lying(planned.look.steps, sides) : [];
  const frame =
    instant.kind === "wait"
      ? waitFrame(plan.turns[instant.turn], instant, pieces, sides)
      : threatFrame(
          instant.ms,
          announcedIn(plan.turns, instant.turn, sides.creature),
          pieces,
          sides,
        );
  return { ...frame, runIn: null, worn, signs, announcement };
}
