// The actions that a branch which is no number opens (D-770): their refusals and their effects. It
// imports only the data, the hex grid, the pieces, the wear and the backpack helpers, so the program
// can take its refusals and effects in without a cycle of imports.
import { backpackRoom, unknownPlace } from "./character.js";
import { ACTIONS } from "./data/actions.js";
import { WIELDING_SLOT, type GearSlot } from "./data/gear.js";
import { ITEMS } from "./data/items.js";
import { RESOURCES, type ResourceId } from "./data/resources.js";
import { hexDistance, sameHex } from "./hex.js";
import { piecesFitting } from "./places.js";
import { wearLimit, type Piece } from "./pieces.js";
import { suppressedHere } from "./surroundings.js";
import type { Campfire, MapRun, RunCharacter, Tile } from "./types.js";
import { isWeapon, lessWorn } from "./wear.js";

/** The part of a map run these actions read and change. */
type ActionState = Pick<MapRun, "mapId" | "campfires" | "character">;

/** The campfire on the character's tile, burning or not; a tile holds at most one. */
export function campfireHere(run: ActionState): Campfire | undefined {
  return run.campfires.find((campfire) =>
    sameHex(campfire.at, run.character.at),
  );
}

/**
 * Why „Rozbierz — ognisko” cannot take a campfire apart now (D-68, D-380): null where it can. The
 * reasons come in this order: no campfire on the character's tile, „tu nie stoi ognisko”; the
 * campfire burns, „ognisko jeszcze płonie”; the backpack has no free place, „plecak pełny”.
 */
export function dismantleRefusal(run: ActionState): string | null {
  const here = campfireHere(run);
  if (here === undefined) return "tu nie stoi ognisko";
  if (here.minutesLeft > 0) return "ognisko jeszcze płonie";
  const { item } = ACTIONS.dismantleCampfire.returns;
  const room = backpackRoom(run.character, suppressedHere(run));
  return piecesFitting(item, room) > 0 ? null : "plecak pełny";
}

/**
 * The campfires and the character after „Rozbierz — ognisko” took the campfire of the character's
 * tile apart (D-68): the campfire gone and the sticks the action's row names in the backpack, those
 * with no room lost; null where it cannot be carried out, in the cases `dismantleRefusal` names. The
 * inputs are not changed.
 */
export function dismantled(
  run: ActionState,
): Omit<ActionState, "mapId"> | null {
  if (dismantleRefusal(run) !== null) return null;
  const { item, count } = ACTIONS.dismantleCampfire.returns;
  const { backpack } = run.character;
  const room = backpackRoom(run.character, suppressedHere(run));
  const taken = Math.min(count, piecesFitting(item, room));
  const here = campfireHere(run);
  return {
    campfires: run.campfires.filter((campfire) => campfire !== here),
    character: {
      ...run.character,
      backpack: { ...backpack, [item]: backpack[item] + taken },
    },
  };
}

/**
 * The pieces in the hands „Wielka odnowa” can mend (D-773): the weapon kept piece by piece in the main
 * hand and the shield in the second hand, each with its slot.
 */
function mendable(
  character: Pick<RunCharacter, "gearPieces">,
): { slot: GearSlot; piece: Piece }[] {
  const weapon = character.gearPieces[WIELDING_SLOT];
  const shield = character.gearPieces.secondHand;
  const held: { slot: GearSlot; piece: Piece }[] = [];
  if (weapon !== null && isWeapon(weapon.kind))
    held.push({ slot: WIELDING_SLOT, piece: weapon });
  if (shield !== null && ITEMS[shield.kind].shield !== undefined)
    held.push({ slot: "secondHand", piece: shield });
  return held;
}

/** The blows of wear „Wielka odnowa” leaves in a piece: half of the blows it withstands, rounded down. */
function halfOfWear(piece: Piece): number {
  return Math.floor(wearLimit(piece) / 2);
}

/**
 * Why „Wielka odnowa” cannot mend anything now (D-773, D-380): null where it can. The reasons come in
 * this order: neither a weapon kept piece by piece in the main hand nor a shield in the second hand,
 * „nic do naprawy”; neither has borne more than half of its blows, „zużycie poniżej połowy”.
 */
export function greatRenewalRefusal(
  character: Pick<RunCharacter, "gearPieces">,
): string | null {
  const held = mendable(character);
  if (held.length === 0) return "nic do naprawy";
  return held.some(({ piece }) => piece.wear > halfOfWear(piece))
    ? null
    : "zużycie poniżej połowy";
}

/**
 * The character after „Wielka odnowa” mended what its hands hold (D-773): each of the weapon and the
 * shield that has borne more than half of its blows brought down to that half, the other as it was;
 * null where it cannot be carried out, in the cases `greatRenewalRefusal` names. The input is not
 * changed.
 */
export function greatRenewed<C extends Pick<RunCharacter, "gearPieces">>(
  character: C,
): C | null {
  if (greatRenewalRefusal(character) !== null) return null;
  const gearPieces = { ...character.gearPieces };
  for (const { slot, piece } of mendable(character)) {
    const half = halfOfWear(piece);
    if (piece.wear > half)
      gearPieces[slot] = lessWorn(piece, piece.wear - half);
  }
  return { ...character, gearPieces };
}

/**
 * The character after „Rzuć” threw the weapon of `slot`: the slot empty and the piece nowhere, in no
 * backpack and on no tile (D-774). The input is not changed.
 */
export function thrownAway(
  character: RunCharacter,
  slot: GearSlot,
): RunCharacter {
  return {
    ...character,
    gear: { ...character.gear, [slot]: null },
    gearPieces: { ...character.gearPieces, [slot]: null },
  };
}

/** The part of a map run „Przywołaj” reads and changes. */
type SummonState = Pick<MapRun, "mapId" | "tiles" | "character">;

/**
 * The revealed tile „Przywołaj” takes a piece of `resource` from, however far: the nearest by steps of
 * the grid from the character's tile, its own included, of equally near ones the earlier in the list of
 * the map's tiles (D-775); undefined where no revealed tile holds a piece.
 */
function summonSource(
  run: SummonState,
  resource: ResourceId,
): { tile: Tile; steps: number } | undefined {
  let source: { tile: Tile; steps: number } | undefined;
  for (const tile of run.tiles) {
    if (!tile.revealed || (tile.stock[resource] ?? 0) <= 0) continue;
    const steps = hexDistance(tile.at, run.character.at);
    if (source === undefined || steps < source.steps) source = { tile, steps };
  }
  return source;
}

/**
 * Why „Przywołaj — {jedzenie}” cannot bring a piece of `resource` now (D-775, D-380): null where it
 * can. The reasons come in this order: no revealed tile holds the thing, „nie znasz miejsca, gdzie
 * leży {rzecz}”; the nearest one lies beyond `reach` steps, „{rzecz} leży za daleko”; the backpack has
 * no free place, „plecak pełny”. The caller gives the reach of „Wyczuj” (`senseRadius`) and refuses
 * a shortage of nature energy.
 */
export function summonRefusal(
  run: SummonState,
  resource: ResourceId,
  reach: number,
): string | null {
  const { name } = RESOURCES[resource];
  const source = summonSource(run, resource);
  if (source === undefined) return unknownPlace([resource]);
  if (source.steps > reach) return `${name} leży za daleko`;
  const room = backpackRoom(run.character, suppressedHere(run));
  return piecesFitting(resource, room) > 0 ? null : "plecak pełny";
}

/**
 * The tiles and the character after „Przywołaj” brought one piece of `resource` from its source
 * into the backpack, with no draw, the stock of the tile one lower, to renew as after a gathering
 * (D-67, D-775); null where it cannot be carried out, in the cases `summonRefusal` names. The inputs
 * are not changed.
 */
export function summoned(
  run: SummonState,
  resource: ResourceId,
  reach: number,
): Omit<SummonState, "mapId"> | null {
  if (summonRefusal(run, resource, reach) !== null) return null;
  const { tile } = summonSource(run, resource)!;
  const { backpack } = run.character;
  return {
    tiles: run.tiles.map((each) =>
      each === tile
        ? {
            ...each,
            stock: { ...each.stock, [resource]: each.stock[resource]! - 1 },
          }
        : each,
    ),
    character: {
      ...run.character,
      backpack: { ...backpack, [resource]: backpack[resource] + 1 },
    },
  };
}
