/**
 * The pictures of the spells of a fight, the signs of the effects that last over turns or to the end of
 * the fight (D-833) and the signs of a round, of the announced blow and of the creature's defence
 * (D-1243), by the identifiers of the data. A place is told as a share of the way to the creature and of its body, so that one row serves a
 * creature of any size and a new one needs no line here (D-18). Every row is drawn with the caster on
 * the left; with the caster on the right it is mirrored.
 */
import type { WeaponPower } from "../types.js";
import type { ActionId, LastingEffect } from "./actions.js";
import type { BlowKind, CreatureDefence } from "./creatures.js";
import type { CellPixel } from "./figures.js";
import type { TimedMovement } from "./movements.js";
import type { ScenePicture } from "./scene.js";

/**
 * A point between the caster and the creature: `way` is 0 at the row's `castFrom` and 1 at the middle of
 * the creature, more than 1 beyond it; `up` is the height at the creature's end, as a share of the
 * creature's height standing, 0 at its feet. A point on the way lies on the line between the two ends.
 */
export type SpellPlace = { way: number; up: number };

/** A point of the creature standing, as shares of its length from the nose and of its height from the feet. */
export type SignPlace = { along: number; up: number };

/** One cell of the picture, its anchor on the place. */
export type EffectImage<Place> = {
  /** Counted from 0 at the left edge of the picture. */
  cell: number;
  place: Place;
  /** Beats the image lasts; 1 where not given. */
  beats?: number;
};

/** A picture in motion, timed as a movement is (D-710); one that does not repeat is gone after its last image. */
export type EffectPicture<Place> = TimedMovement<EffectImage<Place>> & {
  picture: ScenePicture;
  /** The pixel of each cell that stands on the place. */
  anchor: CellPixel;
};

export type SpellPictures = {
  /** Where the way begins, in the scene's pixels ahead of the middle of the caster and above its line. */
  castFrom: { forward: number; up: number };
  /** Plays at every cast, from the start of the spell's movement, and tells the spell by itself. */
  steady: EffectPicture<SpellPlace>;
  /** Plays over the steady one, only where the limit of flashes leaves room (D-317). */
  flash: EffectPicture<SpellPlace> & {
    /**
     * Milliseconds from the start of the spell's movement to the start of the flash, counted in the
     * movement's own length, so in a shortened turn they shrink by one share with it (D-831).
     */
    startsAtMs: number;
  };
};

const SPELLS = {
  file: "fight-spells.png",
  width: 48,
  height: 40,
  frames: 31,
} as const satisfies ScenePicture;

const SIGNS = {
  file: "fight-signs.png",
  width: 28,
  height: 16,
  frames: 17,
} as const satisfies ScenePicture;

const MIDDLE: CellPixel = { x: 24, y: 20 };
/** The lowest row of the funnel, and of the ice. */
const FUNNEL_FOOT: CellPixel = { x: 24, y: 36 };
const ICE_FOOT: CellPixel = { x: 24, y: 38 };

/** The beat of the characters' movements of a fight, so that a picture keeps step with its cast. */
const BEAT_MS = 50;

const at = (
  cell: number,
  way: number,
  up: number,
  beats = 1,
): EffectImage<SpellPlace> => ({ cell, place: { way, up }, beats });

/** A picture of a spell, which plays once; `still` is the place of its image under reduced motion. */
const once = (
  anchor: CellPixel,
  still: number,
  ...images: EffectPicture<SpellPlace>["images"]
): EffectPicture<SpellPlace> => ({
  picture: SPELLS,
  anchor,
  images,
  beatMs: BEAT_MS,
  repeats: false,
  still,
});

/** A flash is not shown under reduced motion, so its `still` is never read. */
const flash = (
  startsAtMs: number,
  ...images: EffectPicture<SpellPlace>["images"]
): SpellPictures["flash"] => ({ ...once(MIDDLE, 0, ...images), startsAtMs });

/** The pictures of each spell of a fight. A test names a spell that has no row here. */
export const SPELL_PICTURES: Readonly<
  Partial<Record<ActionId, SpellPictures>>
> = {
  // A glint at the hand, a jagged thread that darts to the creature, and its splinters.
  spark: {
    castFrom: { forward: 18, up: 18 },
    steady: once(
      MIDDLE,
      1,
      at(0, 0, 0.6, 2),
      at(1, 0.45, 0.6, 2),
      at(2, 0.65, 0.6, 2),
      at(3, 0.9, 0.6, 2),
    ),
    flash: flash(300, at(4, 0.9, 0.6), at(5, 0.9, 0.6)),
  },
  // Curling strokes of wind that carry torn leaves through the creature and past it.
  gust: {
    castFrom: { forward: 26, up: 14 },
    steady: once(
      MIDDLE,
      1,
      at(6, 0, 0.5, 3),
      at(7, 0.5, 0.5, 2),
      at(8, 1, 0.5, 2),
      at(9, 1.5, 0.5),
    ),
    flash: flash(150, at(10, 0.4, 0.5), at(11, 0.8, 0.5, 2)),
  },
  // A funnel of wind that turns round the creature.
  gale: {
    castFrom: { forward: 12, up: 24 },
    steady: once(
      FUNNEL_FOOT,
      0,
      at(12, 1, 0, 2),
      at(13, 1, 0, 2),
      at(14, 1, 0, 2),
      at(15, 1, 0, 2),
    ),
    flash: flash(100, at(16, 1, 0.5), at(17, 1, 0.5, 2)),
  },
  // A ball of fire that grows over the caster's head, falls on the creature and bursts into flames.
  ember: {
    castFrom: { forward: 0, up: 44 },
    steady: once(
      MIDDLE,
      3,
      at(18, 0, 0.45, 2),
      at(19, 0, 0.45, 2),
      at(20, 0.7, 0.45),
      at(21, 1, 0.45, 2),
      at(22, 1, 0.45),
    ),
    flash: flash(250, at(23, 1, 0.45), at(24, 1, 0.45, 2)),
  },
  // Spikes of ice that run along the ground from the hand and close round the creature's legs.
  frost: {
    castFrom: { forward: 4, up: 3 },
    steady: once(
      ICE_FOOT,
      2,
      at(25, 0.3, 0, 2),
      at(26, 0.65, 0),
      at(27, 1, 0, 3),
      at(28, 1, 0, 2),
    ),
    flash: flash(150, at(29, 1, 0.5), at(30, 1, 0.5, 2)),
  },
};

/** A sign, which stands on one place and repeats for as long as its effect lasts. */
const sign = (
  place: SignPlace,
  beatMs: number,
  first: number,
  ...rest: readonly number[]
): EffectPicture<SignPlace> => ({
  picture: SIGNS,
  anchor: { x: 14, y: 14 },
  images: [{ cell: first, place }, ...rest.map((cell) => ({ cell, place }))],
  beatMs,
  repeats: true,
  still: 0,
});

/**
 * The sign of each effect that lasts on a creature: stars round its head, fire on its back, ice at its
 * feet, and short strokes round a hurt fore paw where its blows are cut.
 */
export const EFFECT_SIGNS: Readonly<
  Record<LastingEffect["kind"], EffectPicture<SignPlace>>
> = {
  stun: sign({ along: 0.2, up: 1 }, 150, 0, 1, 2, 3),
  burn: sign({ along: 0.6, up: 0.75 }, 150, 4, 5, 6),
  slow: sign({ along: 0.5, up: 0 }, 300, 7, 8, 9),
  blowCut: sign({ along: 0.33, up: 0 }, 300, 10, 11),
};

/**
 * Over the head, above the stars of a lost turn: the sign says whose move it is, and signs on a
 * creature do not cover each other (D-833). The stars span the whole head, so there is no room beside
 * them over it.
 */
const OVER_THE_HEAD: SignPlace = { along: 0.2, up: 1.55 };

/**
 * A sign of a round. Its `columns` are those of its cell that the drawing fills with its outline, by
 * which two signs are set side by side.
 */
export type RoundSign = EffectPicture<SignPlace> & {
  columns: { from: number; count: number };
};

/** A sign over the head; it stands still, so its beat is never seen. */
const overTheHead = (cell: number, from: number, count: number): RoundSign => ({
  ...sign(OVER_THE_HEAD, 300, cell),
  columns: { from, count },
});

/** The sign of each kind of an announced blow, the same drawing as the icon the kind names (D-1243). */
export const MOVE_SIGNS: Readonly<Record<BlowKind, RoundSign>> = {
  blow: overTheHead(12, 10, 7),
  strongBlow: overTheHead(13, 6, 15),
};

/** The sign of each kind of a creature's defence: a hop for a dodge, a blow thrown back for a counterattack. */
export const DEFENCE_SIGNS: Readonly<
  Record<CreatureDefence["kind"], RoundSign>
> = {
  dodge: overTheHead(15, 5, 17),
  counterattack: overTheHead(16, 6, 16),
};

/** Pixels between the two signs of a round. */
const GAP = 2;

/** The sign with the first column of its drawing `left` pixels from its place. */
const beside = (row: RoundSign, left: number): RoundSign => ({
  ...row,
  anchor: { x: row.columns.from - left, y: row.anchor.y },
});

/**
 * The signs over the head in a round: that of the blow and, where the creature can afford its defence,
 * that of the defence after it, the two centred together on the place a lone sign has.
 */
export const roundSigns = (
  blow: BlowKind,
  defence?: CreatureDefence["kind"],
): readonly RoundSign[] => {
  const first = MOVE_SIGNS[blow];
  if (defence === undefined) return [first];
  const second = DEFENCE_SIGNS[defence];
  const step = first.columns.count + GAP;
  const left = -Math.floor((step + second.columns.count) / 2);
  return [beside(first, left), beside(second, left + step)];
};

/**
 * The sign each power of a weapon leaves on the creature from its blow on (D-833): that of the spell
 * with the same effect, for as long as the effect `lasts`. „Płomyk” leaves none over turns and has no
 * spell, so its little flame shows as the fire, in the turn it acts in alone.
 */
export const POWER_SIGNS: Readonly<
  Record<WeaponPower, { sign: LastingEffect["kind"]; lasts: boolean }>
> = {
  flame: { sign: "burn", lasts: false },
  ember: { sign: "burn", lasts: true },
  frost: { sign: "slow", lasts: true },
};
