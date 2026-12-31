// The actions of the character on the furnace of the map (D-994): why the state of the furnace
// refuses one and what the furnace is once it takes hold. What an action takes from the backpack is
// paid where the other actions pay theirs, in `landing.ts`; only „Przekuj” (D-995), which takes a
// piece by its wear and gives pieces back, says here what it leaves in the backpack.
import { backpackRoom, shortOfOne } from "./character.js";
import { piecesFitting } from "./places.js";
import { ACTIONS } from "./data/actions.js";
import { FURNACE } from "./data/furnace.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { SkillId } from "./data/skills.js";
import { sameHex } from "./hex.js";
import { wearLimit, type Piece } from "./pieces.js";
import { actionMinutes, skillBonus } from "./skills.js";
import { skillsHere, suppressedHere, type Standing } from "./surroundings.js";
import type {
  Action,
  CharacterSkills,
  Furnace,
  MapRun,
  RunCharacter,
} from "./types.js";

/** The part of a map run that says where the furnace and the character stand. */
type AtFurnace = Standing & Pick<MapRun, "furnace" | "character">;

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
 * Why a work of `kind` on `item` at the furnace cannot start (D-994, D-380): the reasons of a feeding,
 * and then a furnace with fewer minutes left than the work lasts, `minutes` shortened by the
 * character's branches and tool as they shorten the action. A work that ends in the very minute the
 * furnace goes out is done.
 */
export function furnaceWorkRefusal(
  run: AtFurnace,
  minutes: number,
  kind: Action["kind"],
  item: ItemId,
): string | null {
  const refusal = feedFurnaceRefusal(run);
  if (refusal !== null) return refusal;
  const skills = skillsHere(run);
  const lasting = actionMinutes(minutes, kind, skills, item, run.character);
  return furnaceHere(run)!.minutesLeft < lasting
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
 * the start alone, since they may end while the action lasts (D-995). Null where it cannot be lit.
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

/** What „Przekuj” reads of a character and changes in it. */
type Reforging = Pick<
  RunCharacter,
  "traits" | "gear" | "skills" | "backpack" | "backpackPieces"
>;

/** The wear a piece must have to be reforged: half of what it withstands, a half counted whole. */
function wearToReforge(piece: Piece): number {
  return Math.ceil(wearLimit(piece) / 2);
}

/**
 * The backpack and its pieces after „Przekuj” turned the first piece of `item` worn enough into what
 * its row gives back, its enchantment gone with it (D-995). The main hand is never taken from. Null
 * where no piece of the backpack is worn enough. The character passed is not changed.
 */
function turnedBack(
  character: Reforging,
  item: ItemId,
): Pick<RunCharacter, "backpack" | "backpackPieces"> | null {
  const at = character.backpackPieces.findIndex(
    (piece) => piece.kind === item && piece.wear >= wearToReforge(piece),
  );
  if (at < 0) return null;
  const { returns } = ITEMS[item].reforge!;
  const left = { ...character.backpack, [item]: character.backpack[item] - 1 };
  return {
    backpack: { ...left, [returns.item]: left[returns.item] + returns.count },
    backpackPieces: character.backpackPieces.filter((_, index) => index !== at),
  };
}

/**
 * Why „Przekuj — {rzecz}” cannot take a piece of the backpack, the furnace aside (D-380): none there,
 * none worn enough, told of the most worn one, or no room, counted with that piece gone, for all that
 * comes back. Null where it can.
 */
function reforgePieceRefusal(
  character: Reforging,
  suppressed: readonly SkillId[],
  item: ItemId,
): string | null {
  const missing = shortOfOne(character.backpack, item);
  if (missing !== null) return missing;
  if (turnedBack(character, item) === null) {
    const [worst] = character.backpackPieces
      .filter((piece) => piece.kind === item)
      .sort((left, right) => right.wear - left.wear);
    const unit = ITEMS[item].tool === undefined ? "ciosów" : "użyć";
    return `za małe zużycie: ${worst.wear} z ${wearToReforge(worst)} ${unit}`;
  }
  const { item: returned, count } = ITEMS[item].reforge!.returns;
  const free = backpackRoom(
    {
      ...character,
      backpack: { ...character.backpack, [item]: character.backpack[item] - 1 },
    },
    suppressed,
  );
  const room = piecesFitting(returned, free);
  return room < count ? `za mało miejsca w plecaku: ${room} z ${count}` : null;
}

/** Why „Przekuj — {rzecz}” cannot start: the reasons of the furnace, then those of the piece. */
export function reforgeRefusal(run: AtFurnace, item: ItemId): string | null {
  return (
    furnaceWorkRefusal(run, ACTIONS.reforge.minutes, "reforge", item) ??
    reforgePieceRefusal(run.character, suppressedHere(run), item)
  );
}

/**
 * The character a finished „Przekuj — {rzecz}” leaves. The minutes of the furnace are asked at the
 * start alone, since it may go out in this very minute. Null where the character no longer stands at
 * the furnace or the backpack no longer lets the work take hold.
 */
export function reforged(run: AtFurnace, item: ItemId): RunCharacter | null {
  const { character } = run;
  if (furnaceHere(run) === undefined) return null;
  if (reforgePieceRefusal(character, suppressedHere(run), item) !== null)
    return null;
  return { ...character, ...turnedBack(character, item)! };
}
