/**
 * The movements of a character, described apart from any drawing (D-710), the kinds of a doing and
 * the plays, which give a kind of doing its movement (D-18). A doing is what the character does now
 * as the scene sees it: an action, or a state that is no action.
 */
import { ACTIONS, type ActionId } from "./actions.js";
import {
  FIGURE_PARTS,
  type FigurePart,
  type PartDrawing,
  type QuarterTurns,
} from "./figure-parts.js";
import type { ItemId } from "./items.js";
import { BRANCH_MOVEMENTS, BRANCH_PLAYS } from "./movements-branches.js";
import { COOKING_MOVEMENTS, COOKING_PLAYS } from "./movements-cooking.js";
import { DOING_MOVEMENTS, DOING_PLAYS } from "./movements-doings.js";
import { FIGHT_MOVEMENTS, FIGHT_PLAYS } from "./movements-fight.js";
import {
  GATHERING_MOVEMENTS,
  GATHERING_TARGETS,
} from "./movements-gathering.js";
import type { ResourceId } from "./resources.js";

/** The hand of the near arm and the hand of the far one. */
export type Hand = "near" | "far";

/** A held thing by its identifier in the table of things, which the view is given. */
export type ThingId = string;

export type PartPose<Part extends FigurePart> = {
  drawing: PartDrawing<(typeof FIGURE_PARTS)[Part]["kind"]>;
  /** 0 where not given. */
  turns?: QuarterTurns;
};

/** Which of the two drawings of a held thing shows, and its quarter turns, 0 where not given. */
export type ThingPose = {
  drawing: "straight" | "slanted";
  turns?: QuarterTurns;
};

/** How the weapon the character wields lies in the near hand (D-540). */
export type WeaponPose = ThingPose & {
  /**
   * Whole pixels, the way the figure faces and up, by which its grip stands off the point of the hand
   * where the weapon would else cover the face, reach into the ground or hide behind the hand. The hand
   * still lies on the weapon: it holds it a pixel aside or elsewhere along its length.
   */
  shift?: { forward: number; up: number };
};

/**
 * The frame of a described movement, shared by a character's and an animal's (D-710, D-834): the
 * images, of which each may say how long it lasts, the rhythm and the picture it stands on.
 */
export type TimedMovement<Step extends { beats?: number }> = {
  images: readonly [Step, ...Step[]];
  /** Milliseconds of one beat. */
  beatMs: number;
  /** Whether it starts again after its last image. */
  repeats: boolean;
  /** The place in `images` of the one it stands on under reduced motion (D-317). */
  still: number;
};

/** One step of a described movement of a character: one posture and how long it lasts. */
export type MovementImage = {
  parts: { [Part in FigurePart]: PartPose<Part> };
  /** Whole pixels, the way the figure faces and up, by which the whole figure stands off its place. */
  shift?: { forward: number; up: number };
  /** The parts from back to front, where the order of `FIGURE_PARTS` does not serve. */
  order?: readonly FigurePart[];
  /** Beats of the movement the image lasts; 1 where not given. */
  beats?: number;
  /**
   * The thing of each holding hand; a holding hand not named here has nothing in it in this image,
   * as after throwing the thing away.
   */
  things?: Partial<Record<Hand, ThingPose>>;
  /**
   * How the weapon lies in the near hand; every image of a movement that leaves that hand free gives
   * it, and no other.
   */
  weapon?: WeaponPose;
  /** The poses of the weapons that need one of their own in this image, as a wide head does near the ground. */
  own?: Readonly<Partial<Record<ThingId, WeaponPose>>>;
};

/**
 * Whether a movement leaves the near hand, the one that strikes, free for the weapon the character
 * wields, or the pickaxe of its main hand (D-540). A hand that only rests is free, and one that casts a spell in a fight is too, since it
 * holds nothing. A hand is busy that gathers, works or holds a thing, the weapon of a blow or a throw
 * among them, and so is one that steadies or works at the thing of the other hand, which `holds` does
 * not say.
 */
export type WeaponHand = "free" | "busy";

/** When a movement plays: on the way, at the place of the doing, or both. */
export type MovementWhen = "way" | "place" | "both";

export type DescribedMovement = TimedMovement<MovementImage> & {
  kind: "described";
  /** At the place where not given. */
  when?: MovementWhen;
  weaponHand: WeaponHand;
  /**
   * The hands that hold a thing, each with the thing it holds unless a play gives another, or with
   * null where only a play fills it.
   */
  holds: Partial<Record<Hand, ThingId | null>>;
};

/**
 * A movement drawn as a sheet of the character: it has the beat of the scene's frames, repeats and
 * stands on its first frame. How the weapon lies in the ready frames stands in `ready-hands.ts`.
 */
export type SheetMovement = {
  kind: "sheet";
  sheet: "idle" | "run";
  weaponHand: WeaponHand;
  /** At the place where not given. */
  when?: MovementWhen;
};

export type Movement = DescribedMovement | SheetMovement;

/**
 * Movements by their identifiers. `stand` and `run` are what the character does at the place and on
 * the way where no play gives it another movement.
 */
export type Movements = Readonly<Record<string, Movement>> & {
  readonly stand: SheetMovement;
  readonly run: SheetMovement;
};

export const MOVEMENTS = {
  stand: { kind: "sheet", sheet: "idle", weaponHand: "free" },
  run: { kind: "sheet", sheet: "run", when: "way", weaponHand: "free" },
  ...GATHERING_MOVEMENTS,
  ...DOING_MOVEMENTS,
  ...FIGHT_MOVEMENTS,
  ...BRANCH_MOVEMENTS,
  ...COOKING_MOVEMENTS,
} as const satisfies Movements;

/** The states of a doing that are no action. */
const STATES = {
  hitTaken: { name: "Przyjęty cios" },
  hitHeldOff: { name: "Zatrzymany cios" },
  readiness: { name: "Gotowość" },
} as const;

export type DoingKind = ActionId | keyof typeof STATES;

/** Every kind of a doing with its name for people: the actions, then the states. */
export const DOING_KINDS = {
  ...Object.fromEntries(
    Object.entries(ACTIONS).map(([id, { label }]) => [id, { name: label }]),
  ),
  ...STATES,
} as Readonly<Record<DoingKind, { name: string }>>;

/** What a doing is done to or with. */
export type DoingTarget = ResourceId | ItemId;

export type PlayRow<Id extends string = string> = {
  /** One movement, which plays when it says, or one for the way and one for the place. */
  movements: Id | { way: Id; place: Id };
  /** The thing in a hand, where it differs from the movement's own. */
  things?: Partial<Record<Hand, ThingId>>;
  /** Whether the character turns to the prop of its target while the movement plays at the place. */
  turnsToProp?: boolean;
  /**
   * Whether the character, after each repeat of the movement at the place, walks across the prop of its
   * target and repeats it there. The movement is a described one that repeats.
   */
  walksAcross?: boolean;
  /**
   * The hand that holds the thing the action is done with, the thing of the target's identifier, in
   * place of the movement's own thing and the row's; the movement holds that hand. A target with no
   * held thing leaves the hand empty (D-832).
   */
  targetInHand?: Hand;
};

/** The row of a kind of doing for any target, and the rows that change it for single targets. */
export type Play<Id extends string = string> = PlayRow<Id> & {
  targets?: Partial<Record<DoingTarget, Partial<PlayRow<Id>>>>;
};

export type Plays<Id extends string = string> = Partial<
  Record<DoingKind, Play<Id>>
>;

export const PLAYS: Plays<keyof typeof MOVEMENTS> = {
  gather: {
    movements: "stand",
    turnsToProp: true,
    targets: GATHERING_TARGETS,
  },
  patrol: {
    movements: "stand",
    turnsToProp: true,
    walksAcross: true,
    targets: GATHERING_TARGETS,
  },
  ...DOING_PLAYS,
  ...FIGHT_PLAYS,
  ...BRANCH_PLAYS,
  ...COOKING_PLAYS,
};
