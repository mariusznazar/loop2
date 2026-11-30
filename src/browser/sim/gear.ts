// The player's two acts on a character's gear (D-452, D-453): putting a piece on from the chest and
// taking a piece off into it, and what the screen Postać shows for a slot's pick (D-456, D-460);
// and the gear a map run gives back to its character at its end (D-183, D-190, D-460).
// Each function returns a new state and changes nothing passed to it.
import { copyPiece, fitsSlot, gearSlots } from "./character.js";
import { GEAR_SLOTS, type GearSlot } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { BALANCE } from "./data/balance.js";
import { keptPieceByPiece, samePiece } from "./pieces.js";
import { mapRunEnded } from "./run.js";
import { pieceCount } from "./trip.js";
import { newWear, sameWear } from "./wear.js";
import type { GameResult } from "./game.js";
import type {
  Character,
  CharacterId,
  GameState,
  RunCharacter,
  Team,
} from "./types.js";

/** Why the player's act on a gear slot was refused. */
export type GearRefusal =
  | "noCharacter"
  | "noSlot"
  | "manualRun"
  | "notInChest"
  | "wrongPlace"
  | "emptySlot"
  | "chestFull";

/** The words the screen shows for a refusal; the reason „skrzynka pełna” is the chest's one. */
export const GEAR_REFUSAL_WORDS: Record<GearRefusal, string> = {
  noCharacter: "Nie ma takiej postaci.",
  noSlot: "Nie ma takiego miejsca.",
  manualRun:
    "Przejście na mapie jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.",
  notInChest: "Skrzynki nie ma tej sztuki.",
  wrongPlace: "Ta sztuka nie pasuje do tego miejsca.",
  emptySlot: "Nie ma czego zdjąć.",
  chestFull: "skrzynka pełna",
};

/** What an act returns: the usual result and the refusal, null where the act was made. */
export type GearResult = GameResult & { refusal: GearRefusal | null };

/** What the pick of a slot on the screen Postać shows: the pieces of the chest that fit, and whether „Zdejmij” acts. */
export type GearPick = {
  options: { item: ItemId; count: number }[];
  takeOff: GearRefusal | null;
};

function characterOf(
  state: GameState,
  characterId: CharacterId,
): Character | undefined {
  return state.team.characters.find((listed) => listed.id === characterId);
}

function refused(state: GameState, refusal: GearRefusal): GearResult {
  return { state, events: [], refusal };
}

/** The refusal every act shares: an unknown character, an unknown slot, or the character of a manual map run. */
function sharedRefusal(
  state: GameState,
  characterId: CharacterId,
  slot: GearSlot,
): GearRefusal | null {
  if (!characterOf(state, characterId)) return "noCharacter";
  if (!Object.hasOwn(GEAR_SLOTS, slot)) return "noSlot";
  if (state.run?.character.id === characterId) return "manualRun";
  return null;
}

/**
 * Whether the piece `slot` of the character holds is the piece the map run going on of its earning loop
 * holds as well: at a character in an earning loop, a slot the player has not changed since that map run
 * started holds the piece the map run entered with (D-453). That piece reaches the chest only through the
 * merge at the end of the map run (D-460), so an act on the slot puts it into the chest neither at once
 * nor later by itself, and needs no room of the chest for it.
 */
function heldByLoopRun(
  state: GameState,
  character: Character,
  slot: GearSlot,
): boolean {
  return (
    state.loops[character.id] !== undefined &&
    !character.changedSlots.includes(slot)
  );
}

/**
 * The state after an act on `before`'s gear: the gear and the chest as given, the slot marked as
 * changed by the player at a character in an earning loop (D-453, D-460) and the count of the gear
 * changes raised by one (D-463). The character's place in the team's list stays.
 */
function acted(
  state: GameState,
  before: Character,
  slot: GearSlot,
  gear: Character["gear"],
  pieces: Partial<Record<ItemId, number>>,
): GearResult {
  const inLoop = state.loops[before.id] !== undefined;
  const changedSlots =
    inLoop && !before.changedSlots.includes(slot)
      ? [...before.changedSlots, slot]
      : before.changedSlots;
  const after: Character = {
    ...before,
    gear,
    changedSlots,
    gearChanges: before.gearChanges + 1,
  };
  return {
    state: {
      ...state,
      team: {
        ...state.team,
        chest: { pieces },
        characters: state.team.characters.map((listed) =>
          listed === before ? after : listed,
        ),
      },
    },
    events: [],
    refusal: null,
  };
}

/**
 * Puts `item` from the chest on `slot` of the character's gear. The piece the slot held goes back to
 * the chest, but for a piece the map run going on of the character's earning loop holds, which reaches
 * the chest at the end of that map run (`heldByLoopRun`). Refused where the chest lacks the item, where
 * the item does not fit the slot, and for the character of a manual map run (D-287, D-453); the chest is
 * read before the act.
 */
export function putOnPiece(
  state: GameState,
  characterId: CharacterId,
  slot: GearSlot,
  item: ItemId,
): GearResult {
  const refusal = sharedRefusal(state, characterId, slot);
  if (refusal) return refused(state, refusal);
  const character = characterOf(state, characterId)!;
  if ((state.team.chest.pieces[item] ?? 0) < 1)
    return refused(state, "notInChest");
  if (!fitsSlot(item, slot)) return refused(state, "wrongPlace");
  const pieces = { ...state.team.chest.pieces };
  const held = character.gear[slot];
  if (held !== null && !heldByLoopRun(state, character, slot))
    pieces[held] = (pieces[held] ?? 0) + 1;
  const left = (pieces[item] ?? 0) - 1;
  if (left > 0) pieces[item] = left;
  else delete pieces[item];
  return acted(
    state,
    character,
    slot,
    { ...character.gear, [slot]: item },
    pieces,
  );
}

/** Whether the chest has no room for one more piece. */
function chestFull(state: GameState): boolean {
  return pieceCount(state.team.chest.pieces) + 1 > BALANCE.chestCapacity;
}

/**
 * Takes the piece of `slot` off the character's gear into the chest; a piece the map run going on of the
 * character's earning loop holds goes into none and needs no room there, since it reaches the chest at
 * the end of that map run (`heldByLoopRun`). Refused on an empty slot, where the chest has no room for
 * the piece (the reason „skrzynka pełna”), and for the character of a manual map run.
 */
export function takeOffPiece(
  state: GameState,
  characterId: CharacterId,
  slot: GearSlot,
): GearResult {
  const refusal = sharedRefusal(state, characterId, slot);
  if (refusal) return refused(state, refusal);
  const character = characterOf(state, characterId)!;
  const held = character.gear[slot];
  if (held === null) return refused(state, "emptySlot");
  const runs = heldByLoopRun(state, character, slot);
  if (!runs && chestFull(state)) return refused(state, "chestFull");
  const pieces = runs
    ? { ...state.team.chest.pieces }
    : {
        ...state.team.chest.pieces,
        [held]: (state.team.chest.pieces[held] ?? 0) + 1,
      };
  return acted(
    state,
    character,
    slot,
    { ...character.gear, [slot]: null },
    pieces,
  );
}

/**
 * What the pick of `slot` on the screen Postać shows (D-456): the items of the chest that fit the
 * slot, in the order of the data, each with the pieces the chest holds of it, and whether „Zdejmij”
 * acts, with its reason where it does not, as `takeOffPiece` refuses it. Null for an unknown character
 * or slot.
 */
export function gearPick(
  state: GameState,
  characterId: CharacterId,
  slot: GearSlot,
): GearPick | null {
  const character = characterOf(state, characterId);
  if (!character || !Object.hasOwn(GEAR_SLOTS, slot)) return null;
  const options = (Object.keys(ITEMS) as ItemId[])
    .filter(
      (item) =>
        fitsSlot(item, slot) && (state.team.chest.pieces[item] ?? 0) > 0,
    )
    .map((item) => ({ item, count: state.team.chest.pieces[item]! }));
  let takeOff: GearRefusal | null = null;
  if (state.run?.character.id === characterId) takeOff = "manualRun";
  else if (character.gear[slot] === null) takeOff = "emptySlot";
  else if (!heldByLoopRun(state, character, slot) && chestFull(state))
    takeOff = "chestFull";
  return { options, takeOff };
}

/**
 * The team after the end of a map run of the character `characterId`, whose gear, the pieces the gear
 * holds and counts of blows stood at `runCharacter`'s at that end (D-183, D-190, D-460), the gear merged
 * slot by slot. A slot the player changed since that map run started keeps the player's choice, and
 * the piece the map run left in it goes to the chest, in the order of the slots of the data, as the
 * last of its pieces where it is of a kind kept piece by piece (D-474), or is lost where the chest has
 * no room, as loot beyond the free room of the chest is; any other slot takes what the map run left,
 * the piece it holds as it stands, wear included. A kind kept piece by piece in a slot with no piece
 * is a fault of the caller. The
 * character takes the counts of blows the map run left, whichever piece then stands in a slot, since
 * the count is the character's for a kind of weapon (D-145). Where the death that ended the map run
 * takes the gear (`taken`), the gear of the map run is lost: a changed slot keeps the player's choice,
 * any other is emptied with its piece, nothing goes to the chest, and every count of blows is 0, the
 * pieces of the chest keeping their wear (D-145, D-190). The
 * changed slots are cleared. The very team where nothing changes, and for a character the team does
 * not list.
 */
export function teamAtRunEnd(
  team: Team,
  characterId: CharacterId,
  runCharacter: Pick<RunCharacter, "gear" | "gearPieces" | "wear">,
  taken: boolean,
): Team {
  const before = team.characters.find((listed) => listed.id === characterId);
  if (!before) return team;
  const gear = { ...before.gear };
  const gearPieces = { ...before.gearPieces };
  const wear = taken ? newWear() : { ...runCharacter.wear };
  const pieces = { ...team.chest.pieces };
  const chestPieces = [...team.chestPieces];
  let room = BALANCE.chestCapacity - pieceCount(pieces);
  let changed = before.changedSlots.length > 0 || !sameWear(before.wear, wear);
  for (const slot of gearSlots()) {
    const left = taken ? null : runCharacter.gear[slot];
    const leftPiece = taken ? null : runCharacter.gearPieces[slot];
    if (left !== null && keptPieceByPiece(left) && leftPiece === null)
      throw new Error(`pieces: ${slot} holds no piece of ${left}`);
    if (!before.changedSlots.includes(slot)) {
      changed ||=
        gear[slot] !== left || !samePiece(gearPieces[slot], leftPiece);
      gear[slot] = left;
      gearPieces[slot] = leftPiece && copyPiece(leftPiece);
    } else if (left !== null && room > 0) {
      pieces[left] = (pieces[left] ?? 0) + 1;
      if (leftPiece !== null) chestPieces.push(copyPiece(leftPiece));
      room -= 1;
      changed = true;
    }
  }
  if (!changed) return team;
  const after: Character = {
    ...before,
    gear,
    gearPieces,
    wear,
    changedSlots: [],
  };
  return {
    ...team,
    chest: { pieces },
    chestPieces,
    characters: team.characters.map((listed) =>
      listed === before ? after : listed,
    ),
  };
}

/**
 * The team after „Zakończ” or „Restart” ends the manual map run of `state` (D-183, D-145): before a
 * completion and a death the map run's gear and counts of blows become its character's; after either,
 * the team as it stands, since the completion and the settled death have given them already. The very
 * team with no map run.
 */
export function teamAtRunStop(state: GameState): Team {
  const run = state.run;
  if (!run || mapRunEnded(run)) return state.team;
  return teamAtRunEnd(state.team, run.character.id, run.character, false);
}
