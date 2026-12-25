// What the gear of a character does in a map run by being worn, with no action of the character:
// clothing takes a share of the cooling of the body away (D-58) and wears by the game minutes it is
// worn (D-481). A warm meal takes its share of the same cooling under the same cap, so it stands here
// with the minutes it lasts. Each function reads what it is given and changes nothing passed to it.
import { gearSlots, newGear, newGearPieces } from "./character.js";
import { BALANCE } from "./data/balance.js";
import type { GearSlot } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { BRANCHES } from "./data/skills.js";
import type { Piece } from "./pieces.js";
import type { GearPieces, RunCharacter, WarmMeal } from "./types.js";
import { wornOnce } from "./wear.js";

/** What a character has on: the slots of its gear and the pieces they hold. */
export type Worn = Pick<RunCharacter, "gear" | "gearPieces">;

/** The gear of a character with nothing on. */
export function nothingWorn(): Worn {
  return { gear: newGear(), gearPieces: newGearPieces() };
}

/** The pieces of clothing the slots of the gear hold, each with its slot. */
function clothingOn(pieces: GearPieces): { slot: GearSlot; piece: Piece }[] {
  return gearSlots().flatMap((slot) => {
    const piece = pieces[slot];
    return piece !== null && ITEMS[piece.kind].clothing !== undefined
      ? [{ slot, piece }]
      : [];
  });
}

/**
 * The share of the cooling of the body, in whole percents, that what is worn takes away: the
 * insulations of the pieces of clothing on, added, up to the cap of the body's data (D-58). 0 with no
 * clothing on.
 */
export function wornInsulation(worn: Worn): number {
  const sum = clothingOn(worn.gearPieces).reduce(
    (total, { piece }) => total + piece.numbers.insulation!,
    0,
  );
  return Math.min(BALANCE.body.insulationCap, sum);
}

/**
 * The share of the cooling of the body, in whole percents, that what is worn and a warm meal that
 * lasts take away together, up to the one cap of the body's data (D-58).
 */
export function coolingTakenAway(worn: Worn, meal: WarmMeal | null): number {
  const ofMeal = meal === null ? 0 : BRANCHES.warmMeal.effect.percent;
  return Math.min(BALANCE.body.insulationCap, wornInsulation(worn) + ofMeal);
}

/** The warm meal after a game minute in which the step of the body runs; none once its last passed. */
export function mealMinute(meal: WarmMeal | null): WarmMeal | null {
  if (meal === null || meal.minutesLeft <= 1) return null;
  return { minutesLeft: meal.minutesLeft - 1 };
}

/**
 * What is left of the `cooling` of a game minute where `insulation` percent of it is taken
 * away (D-58); the caller keeps the result at the decimal places of the body.
 */
export function insulatedCooling(cooling: number, insulation: number): number {
  return (cooling * (100 - insulation)) / 100;
}

/**
 * The reduction of the damage of each blow of a creature that the shield in the second hand gives
 * (D-144): the reduction of its piece, and 0 where the hand holds no shield. A shield in the backpack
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
 * The character after a blow of a creature reached the shield in its second hand with damage above 0
 * after any waiting reduction (D-481): the shield one blow more worn at its piece, and broken out of its
 * slot and the game where that blow reaches its blows, with no event and no mark of the break (D-481). The
 * very character where the hand holds no shield. The character passed is not changed.
 */
export function shieldBlow<C extends Pick<RunCharacter, "gear" | "gearPieces">>(
  character: C,
): C {
  const piece = character.gearPieces.secondHand;
  if (piece === null || ITEMS[piece.kind].shield === undefined)
    return character;
  const worn = wornOnce(piece);
  if (worn === null)
    return {
      ...character,
      gear: { ...character.gear, secondHand: null },
      gearPieces: { ...character.gearPieces, secondHand: null },
    };
  return {
    ...character,
    gearPieces: { ...character.gearPieces, secondHand: worn },
  };
}

/**
 * What is worn after a game minute in which the step of the body runs: each piece of clothing on is
 * one minute more worn at the piece, and one whose minutes that reaches breaks, leaving its slot and
 * the game (D-481). The very value given where no clothing is on, and every other field of it as it
 * was.
 */
export function wornMinute<C extends Worn>(worn: C): C {
  return clothingOn(worn.gearPieces).reduce((after, { slot, piece }) => {
    const left = wornOnce(piece);
    return {
      ...after,
      gear: left === null ? { ...after.gear, [slot]: null } : after.gear,
      gearPieces: { ...after.gearPieces, [slot]: left },
    };
  }, worn);
}

/** The pieces of clothing that break in the game minute `wornMinute` counts, in the order of the gear slots. */
export function breakingClothing(worn: Worn): ItemId[] {
  return clothingOn(worn.gearPieces).flatMap(({ piece }) =>
    wornOnce(piece) === null ? [piece.kind] : [],
  );
}
