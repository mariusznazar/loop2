// The actions of the character on the furnace of the map (D-992): why the state of the furnace
// refuses one and what the furnace is once it takes hold. What an action takes from the backpack is
// paid where the other actions pay theirs, in `landing.ts`.
import { FURNACE } from "./data/furnace.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { sameHex } from "./hex.js";
import { skillBonus } from "./skills.js";
import type { CharacterSkills, Furnace, MapRun } from "./types.js";

/** The part of a map run that says where the furnace and the character stand. */
type AtFurnace = Pick<MapRun, "furnace" | "character">;

/** The furnace on the character's tile; undefined away from it and on a map without one. */
export function furnaceHere({
  furnace,
  character,
}: AtFurnace): Furnace | undefined {
  return furnace && sameHex(furnace.at, character.at) ? furnace : undefined;
}

/** Why „Rozpal — piec” cannot light the furnace, the pieces it takes aside (D-380). */
export function lightFurnaceRefusal(run: AtFurnace): string | null {
  const furnace = furnaceHere(run);
  if (furnace === undefined) return "nie ma tu pieca";
  return furnace.minutesLeft > 0 ? "piec już się pali" : null;
}

/** Why „Rozdmuchaj — piec” cannot start, the pieces and the branch aside (D-380). */
export function rekindleFurnaceRefusal(run: AtFurnace): string | null {
  const refusal = lightFurnaceRefusal(run);
  if (refusal !== null) return refusal;
  return furnaceHere(run)!.emberMinutesLeft > 0 ? null : "piec nie trzyma żaru";
}

/** Why „Dołóż do pieca” cannot feed the furnace, the fuel aside (D-380). */
export function feedFurnaceRefusal(run: AtFurnace): string | null {
  const furnace = furnaceHere(run);
  if (furnace === undefined) return "nie ma tu pieca";
  return furnace.minutesLeft > 0 ? null : "piec jest zimny";
}

/**
 * Why a work of `minutes` at the furnace cannot start (D-992, D-380): the reasons of a feeding, and
 * then a furnace with fewer minutes left than the work lasts. A work that ends in the very minute the
 * furnace goes out is done.
 */
export function furnaceWorkRefusal(
  run: AtFurnace,
  minutes: number,
): string | null {
  const refusal = feedFurnaceRefusal(run);
  if (refusal !== null) return refusal;
  return furnaceHere(run)!.minutesLeft < minutes
    ? "piec zgaśnie za wcześnie"
    : null;
}

/**
 * The furnace a finished „Rozpal — piec” leaves: burning, with no embers beside the fire. Null where
 * it cannot be lit.
 */
export function litFurnace(run: AtFurnace): Furnace | null {
  const furnace = furnaceHere(run);
  if (furnace === undefined || lightFurnaceRefusal(run) !== null) return null;
  return { ...furnace, minutesLeft: FURNACE.burnMinutes, emberMinutesLeft: 0 };
}

/**
 * The furnace a finished „Rozdmuchaj — piec” leaves, as a lighting leaves it. The embers are asked at
 * the start alone, since they may end while the action lasts (D-993). Null where it cannot be lit.
 */
export function rekindledFurnace(run: AtFurnace): Furnace | null {
  return litFurnace(run);
}

/**
 * The furnace a finished „Dołóż do pieca” of a piece of `item` leaves: the minutes of the piece
 * and those the ranks of „Oszczędny ogień” in `skills` give, added with no upper bound; no branch
 * of the campfire acts on them. Null where it cannot be fed with it.
 */
export function fedFurnace(
  run: AtFurnace,
  item: ItemId,
  skills: CharacterSkills,
): Furnace | null {
  const furnace = furnaceHere(run);
  const fuel = ITEMS[item].fuel;
  if (furnace === undefined || !fuel || feedFurnaceRefusal(run) !== null)
    return null;
  const minutes = fuel.burnMinutes + skillBonus(skills, "furnaceFuel");
  return { ...furnace, minutesLeft: furnace.minutesLeft + minutes };
}
