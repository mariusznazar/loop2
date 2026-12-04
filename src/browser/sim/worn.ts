// What the gear of a character does in a map run by being worn, with no action of the character:
// clothing takes a share of the cooling of the body away (D-58) and wears by the game minutes it is
// worn (D-481). Each function reads what it is given and changes nothing passed to it.
import { gearSlots, newGear, newGearPieces } from "./character.js";
import { BALANCE } from "./data/balance.js";
import type { GearSlot } from "./data/gear.js";
import { ITEMS } from "./data/items.js";
import type { Piece } from "./pieces.js";
import type { GearPieces, RunCharacter } from "./types.js";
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
    (total, { piece }) => total + piece.numbers.insulation,
    0,
  );
  return Math.min(BALANCE.body.insulationCap, sum);
}

/**
 * What is left of the `cooling` of a game minute where the clothing takes `insulation` percent of it
 * away (D-58); the caller keeps the result at the decimal places of the body.
 */
export function insulatedCooling(cooling: number, insulation: number): number {
  return (cooling * (100 - insulation)) / 100;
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
