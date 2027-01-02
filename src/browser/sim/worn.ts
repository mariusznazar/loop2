// What the gear of a character does in a map run by being worn, with no action of the character:
// clothing and armour take a share of the cooling of the body away (D-58), clothing wears by the game
// minutes it is worn (D-481), and a shield and armour take damage off the blows of a creature and wear
// by them (D-144, D-1021). A warm meal takes its share of the same cooling under the same cap, so it
// stands here with the minutes it lasts. Each function reads what it is given and changes nothing
// passed to it.
import { gearSlots, newGear, newGearPieces } from "./character.js";
import { dishSlowing } from "./cooking.js";
import { BALANCE } from "./data/balance.js";
import type { GearSlot } from "./data/gear.js";
import { type DishNeed, ITEMS, type ItemId } from "./data/items.js";
import { BRANCHES } from "./data/skills.js";
import type { Piece } from "./pieces.js";
import type {
  GearPieces,
  RunCharacter,
  WarmMeal,
  WorkingDish,
} from "./types.js";
import { wornOnce } from "./wear.js";

/** What a character has on: the slots of its gear and the pieces they hold. */
export type Worn = Pick<RunCharacter, "gear" | "gearPieces">;

/** The gear of a character with nothing on. */
export function nothingWorn(): Worn {
  return { gear: newGear(), gearPieces: newGearPieces() };
}

/** The pieces of clothing, or of armour, the slots of the gear hold, each with its slot. */
function piecesOn(
  pieces: GearPieces,
  of: "clothing" | "armour",
): { slot: GearSlot; piece: Piece }[] {
  const on: { slot: GearSlot; piece: Piece }[] = [];
  for (const slot of gearSlots()) {
    const piece = pieces[slot];
    if (piece !== null && ITEMS[piece.kind][of] !== undefined)
      on.push({ slot, piece });
  }
  return on;
}

/** What is worn with `left` in `slot`; a piece that broke leaves none, and its slot is emptied. */
function withWorn<C extends Worn>(
  worn: C,
  slot: GearSlot,
  left: Piece | null,
): C {
  return {
    ...worn,
    gear: left === null ? { ...worn.gear, [slot]: null } : worn.gear,
    gearPieces: { ...worn.gearPieces, [slot]: left },
  };
}

/**
 * The share of the cooling of the body, in whole percents, that what is worn takes away: the
 * insulations of the pieces of clothing and of armour on, added, up to the cap of the body's data
 * (D-58). 0 with neither on.
 */
export function wornInsulation(worn: Worn): number {
  const sum = [
    ...piecesOn(worn.gearPieces, "clothing"),
    ...piecesOn(worn.gearPieces, "armour"),
  ].reduce((total, { piece }) => total + piece.numbers.insulation!, 0);
  return Math.min(BALANCE.body.insulationCap, sum);
}

/**
 * The percent that a working dish slows `need` by, 0 where none works or it slows the other need
 * (D-1023): the brew slows the cooling, the soup the fall of satiety.
 */
export function dishSlows(dish: WorkingDish | null, need: DishNeed): number {
  const slowing = dish === null ? null : dishSlowing(dish.item);
  return slowing?.need === need ? slowing.percent : 0;
}

/**
 * The share of the cooling of the body, in whole percents, that what is worn, a warm meal that
 * lasts and a working dish take away together, up to the one cap of the body's data (D-58, D-1023).
 */
export function coolingTakenAway(
  worn: Worn,
  meal: WarmMeal | null,
  dish: WorkingDish | null = null,
): number {
  const ofMeal = meal === null ? 0 : BRANCHES.warmMeal.effect.percent;
  return Math.min(
    BALANCE.body.insulationCap,
    wornInsulation(worn) + ofMeal + dishSlows(dish, "cooling"),
  );
}

/** The warm meal after a game minute in which the step of the body runs; none once its last passed. */
export function mealMinute(meal: WarmMeal | null): WarmMeal | null {
  if (meal === null || meal.minutesLeft <= 1) return null;
  return { minutesLeft: meal.minutesLeft - 1 };
}

/** The working dish after a game minute in which the step of the body runs; none once its last passed (D-1023). */
export function dishMinute(dish: WorkingDish | null): WorkingDish | null {
  if (dish === null || dish.minutesLeft <= 1) return null;
  return { ...dish, minutesLeft: dish.minutesLeft - 1 };
}

/**
 * What is left of the `cooling` of a game minute where `insulation` percent of it is taken
 * away (D-58); the caller keeps the result at the decimal places of the body.
 */
export function insulatedCooling(cooling: number, insulation: number): number {
  return (cooling * (100 - insulation)) / 100;
}

/**
 * What the shield in the second hand takes off each blow of a creature (D-144): the reduction of its piece, and 0 where the hand holds no shield. A shield in the backpack
 * gives none.
 */
export function shieldReduction(
  character: Pick<RunCharacter, "gearPieces">,
): number {
  const piece = character.gearPieces.secondHand;
  if (piece === null || ITEMS[piece.kind].shield === undefined) return 0;
  return piece.numbers.reduction!;
}

/**
 * The character after a blow of a creature reached the shield in its second hand (D-481): the shield one blow more worn at its piece, and broken out of its
 * slot and the game where that blow reaches its blows, with no event and no mark of the break (D-481). The
 * very character where the hand holds no shield. The character passed is not changed.
 */
export function shieldBlow<C extends Pick<RunCharacter, "gear" | "gearPieces">>(
  character: C,
): C {
  const piece = character.gearPieces.secondHand;
  if (piece === null || ITEMS[piece.kind].shield === undefined)
    return character;
  return withWorn(character, "secondHand", wornOnce(piece));
}

/**
 * What a blow of `damage` still takes past the shield and the armour worn, whose reductions are one sum
 * (D-144, D-1021): the shield alone may stop a whole blow, and the armour never takes its last point.
 */
export function throughProtection(
  character: Pick<RunCharacter, "gearPieces">,
  damage: number,
): number {
  const shield = shieldReduction(character);
  if (shield >= damage) return 0;
  const protection = piecesOn(character.gearPieces, "armour").reduce(
    (total, { piece }) => total + piece.numbers.reduction!,
    shield,
  );
  return Math.max(1, damage - protection);
}

/**
 * The character after a blow of a creature reached the armour it wears: each piece one blow more worn,
 * one whose blows that reaches gone from its slot and the game, and `broken` naming the items of those
 * (D-481, D-1021). The very character where it wears none. The character passed is not changed.
 */
export function armourBlow<C extends Worn>(
  character: C,
): { character: C; broken: ItemId[] } {
  const broken: ItemId[] = [];
  const after = piecesOn(character.gearPieces, "armour").reduce(
    (current, { slot, piece }) => {
      const left = wornOnce(piece);
      if (left === null) broken.push(piece.kind);
      return withWorn(current, slot, left);
    },
    character,
  );
  return { character: after, broken };
}

/**
 * What is worn after a game minute in which the step of the body runs: each piece of clothing on is
 * one minute more worn at the piece, and one whose minutes that reaches breaks, leaving its slot and
 * the game (D-481). The very value given where no clothing is on, and every other field of it as it
 * was.
 */
export function wornMinute<C extends Worn>(worn: C): C {
  return piecesOn(worn.gearPieces, "clothing").reduce(
    (after, { slot, piece }) => withWorn(after, slot, wornOnce(piece)),
    worn,
  );
}

/** The pieces of clothing that break in the game minute `wornMinute` counts, in the order of the gear slots. */
export function breakingClothing(worn: Worn): ItemId[] {
  return piecesOn(worn.gearPieces, "clothing").flatMap(({ piece }) =>
    wornOnce(piece) === null ? [piece.kind] : [],
  );
}
