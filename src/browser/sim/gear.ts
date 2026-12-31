// The player's two acts on a character's gear (D-452, D-453): putting a piece on from the chest and
// taking a piece off into it, and what the screen Postać shows for a slot's pick (D-456, D-460);
// and the gear a map run gives back to its character at its end (D-183, D-190, D-460).
// Each function returns a new state and changes nothing passed to it.
import { copyPiece, fitsSlot, gearSlots } from "./character.js";
import { GEAR_SLOTS, type GearSlot } from "./data/gear.js";
import { ITEMS, type ItemId, type PieceKind } from "./data/items.js";
import {
  placeOfEqualPiece,
  samePiece,
  withoutMadeMark,
  type Piece,
} from "./pieces.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import { isOnJourney, runOfLoop } from "./loop-state.js";
import { mapRunEnded } from "./run-end.js";
import { chestRoom, withoutCounted } from "./trip.js";
import { newWear, sameWear } from "./wear.js";
import type { GameResult } from "./game.js";
import type {
  Character,
  CharacterId,
  GameState,
  MapRun,
  RunCharacter,
  Team,
} from "./types.js";

/** Why the player's act on a gear slot was refused. */
export type GearRefusal =
  | "noCharacter"
  | "noSlot"
  | "manualRun"
  | "journey"
  | "notInChest"
  | "wrongPlace"
  | "emptySlot"
  | "chestFull"
  | "chestPromised";

/** The words the screen shows for a refusal; the reason „skrzynka pełna” is the chest's one. */
export const GEAR_REFUSAL_WORDS: Record<GearRefusal, string> = {
  noCharacter: "Nie ma takiej postaci.",
  noSlot: "Nie ma takiego miejsca.",
  manualRun:
    "Przejście na mapie jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.",
  journey:
    "Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.",
  notInChest: "Skrzynki nie ma tej sztuki.",
  wrongPlace: "Ta sztuka nie pasuje do tego miejsca.",
  emptySlot: "Nie ma czego zdjąć.",
  chestFull: "skrzynka pełna",
  chestPromised: "wolne miejsce w skrzynce zajmą rzeczy już zdjęte",
};

/** What an act returns: the usual result and the refusal, null where the act was made. */
export type GearResult = GameResult & { refusal: GearRefusal | null };

/**
 * One option of the pick of a slot: a counted kind with its count in the chest, or one piece of a kind
 * kept piece by piece with the piece itself and its place in `team.chestPieces` (D-461).
 */
export type GearOption =
  | { item: ItemId; count: number }
  | { item: PieceKind; count: 1; piece: Piece; place: number };

/**
 * The piece a player chose in the pick of a slot, as the cell showed it: the piece itself and its place in
 * `team.chestPieces` at the render of the pick (D-461, D-474).
 */
export type PieceChoice = { piece: Piece; place: number };

/** What the pick of a slot on the screen Postać shows: the options of the chest that fit, and whether „Zdejmij” acts. */
export type GearPick = {
  options: GearOption[];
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

/** Why the character's gear cannot change now, whatever the slot: it is away from the camp (D-453). */
function awayRefusal(
  state: GameState,
  characterId: CharacterId,
): GearRefusal | null {
  if (state.run?.character.id === characterId) return "manualRun";
  return isOnJourney(state, characterId) ? "journey" : null;
}

/** The refusal every act shares: an unknown character, an unknown slot, or a character that is away. */
function sharedRefusal(
  state: GameState,
  characterId: CharacterId,
  slot: GearSlot,
): GearRefusal | null {
  if (!characterOf(state, characterId)) return "noCharacter";
  if (!Object.hasOwn(GEAR_SLOTS, slot)) return "noSlot";
  return awayRefusal(state, characterId);
}

/**
 * The map run going on of the character's earning loop, or null with no loop and while the loop waits:
 * such a character is at the camp, so a change of its gear acts at once (D-453, D-460).
 */
function loopRunOf(state: GameState, characterId: CharacterId): MapRun | null {
  const loop = state.loops[characterId];
  return loop === undefined ? null : runOfLoop(loop);
}

/**
 * Whether the piece `slot` of the character holds is the piece the map run going on of its earning loop
 * holds as well: at a character in such a map run, a slot the player has not changed since that map run
 * started holds the piece the map run entered with (D-453). That piece reaches the chest only through the
 * merge at the end of the map run (D-460), so an act on the slot puts it into the chest neither at once
 * nor later by itself.
 */
function heldByLoopRun(
  state: GameState,
  character: Character,
  slot: GearSlot,
): boolean {
  return (
    loopRunOf(state, character.id) !== null &&
    !character.changedSlots.includes(slot)
  );
}

/**
 * The state after an act on `before`'s gear: the gear and its pieces, and the chest's counts and pieces,
 * as given; the slot marked as changed by the player at a character in a map run of an earning loop (D-453,
 * D-460) and the count of the judging resets raised by one (D-463). The character's place in the team's
 * list stays.
 */
function acted(
  state: GameState,
  before: Character,
  slot: GearSlot,
  next: Pick<Character, "gear" | "gearPieces">,
  chest: Pick<Team, "chest" | "chestPieces">,
): GearResult {
  const inLoopRun = loopRunOf(state, before.id) !== null;
  const changedSlots =
    inLoopRun && !before.changedSlots.includes(slot)
      ? [...before.changedSlots, slot]
      : before.changedSlots;
  const after: Character = {
    ...before,
    ...next,
    changedSlots,
    judgingResets: before.judgingResets + 1,
  };
  return {
    state: {
      ...state,
      team: {
        ...state.team,
        ...chest,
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
 * The index in `team.chestPieces` of the piece of a kind kept piece by piece that an act takes. Where the
 * player chose a piece, the piece of the chest that equals it (`samePiece`): the one at the place the cell
 * showed where that one equals it, since the chest may have changed since the pick was drawn, otherwise the
 * first equal piece of the chest; where no piece equals it, null. Where no piece is chosen, the first piece
 * of the kind (D-474); null where there is none.
 */
function placeOfPiece(
  state: GameState,
  item: PieceKind,
  chosen: PieceChoice | undefined,
): number | null {
  const pieces = state.team.chestPieces;
  // A chosen piece of another kind than the item is none of the item's.
  const at =
    chosen === undefined
      ? pieces.findIndex((piece) => piece.kind === item)
      : chosen.piece.kind === item
        ? placeOfEqualPiece(pieces, chosen.piece, chosen.place)
        : -1;
  return at < 0 ? null : at;
}

/**
 * Puts `item` from the chest on `slot` of the character's gear. For a kind kept piece by piece the piece
 * is the piece the player `chosen` in the pick, found in the chest as `placeOfPiece` gives (D-461), or where
 * none is given the piece that came first (D-474); a chosen piece that no piece of the chest equals is
 * refused (`notInChest`), and nothing is put on. The piece the slot held goes
 * back to the chest as its last piece, but for a piece the map run going on of the character's earning
 * loop holds, which reaches the chest at the end of that map run (`heldByLoopRun`). Refused where the
 * chest lacks the item, where the item does not fit the slot, and for the character of a manual map run
 * or a journey (D-287, D-453); the chest is read before the act.
 */
export function putOnPiece(
  state: GameState,
  characterId: CharacterId,
  slot: GearSlot,
  item: ItemId,
  chosen?: PieceChoice,
): GearResult {
  const refusal = sharedRefusal(state, characterId, slot);
  if (refusal) return refused(state, refusal);
  const character = characterOf(state, characterId)!;
  if ((state.team.chest.pieces[item] ?? 0) < 1)
    return refused(state, "notInChest");
  if (!fitsSlot(item, slot)) return refused(state, "wrongPlace");
  const chestPieces = [...state.team.chestPieces];
  let picked: Piece | null = null;
  if (keptPieceByPiece(item)) {
    const at = placeOfPiece(state, item, chosen);
    if (at === null) {
      if (chosen === undefined)
        throw new Error(`pieces: the chest holds no piece of ${item}`);
      return refused(state, "notInChest");
    }
    picked = chestPieces.splice(at, 1)[0];
  }
  const pieces = { ...state.team.chest.pieces };
  const held = character.gear[slot];
  if (held !== null && !heldByLoopRun(state, character, slot)) {
    pieces[held] = (pieces[held] ?? 0) + 1;
    if (keptPieceByPiece(held)) {
      const heldPiece = character.gearPieces[slot];
      if (heldPiece === null)
        throw new Error(`pieces: ${slot} holds no piece of ${held}`);
      chestPieces.push(copyPiece(heldPiece));
    }
  }
  return acted(
    state,
    character,
    slot,
    {
      gear: { ...character.gear, [slot]: item },
      gearPieces: {
        ...character.gearPieces,
        [slot]: picked === null ? null : copyPiece(picked),
      },
    },
    { chest: { pieces: withoutCounted(pieces, item, 1) }, chestPieces },
  );
}

/**
 * The pieces the chest is still to take from the map run of the character's earning loop: what that map
 * run holds in the slots the player has changed, which the merge at its end puts into it (D-460).
 */
function waitingPieces(state: GameState, character: Character): number {
  const gear = loopRunOf(state, character.id)?.character.gear;
  if (!gear) return 0;
  return character.changedSlots.filter((slot) => gear[slot] !== null).length;
}

/**
 * Why the chest has no room to take a piece off the character, null where it has. A piece the map run
 * going on holds needs the room too, though it reaches the chest only at the end of that map run, so
 * that the player is not let empty more slots than the chest can then take (D-460).
 */
function noRoomToTakeOff(
  state: GameState,
  character: Character,
): GearRefusal | null {
  const room = chestRoom(state.team.chest);
  if (room < 1) return "chestFull";
  return room <= waitingPieces(state, character) ? "chestPromised" : null;
}

/**
 * Takes the piece of `slot` off the character's gear into the chest, as the chest's last piece; a piece
 * the map run going on of the character's earning loop holds goes into none, since it reaches the chest
 * at the end of that map run (`heldByLoopRun`). Refused on an empty slot, where the chest has no room
 * for the piece (`noRoomToTakeOff`), and for the character of a manual map run or a
 * journey.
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
  const noRoom = noRoomToTakeOff(state, character);
  if (noRoom) return refused(state, noRoom);
  const runs = heldByLoopRun(state, character, slot);
  const pieces = runs
    ? { ...state.team.chest.pieces }
    : {
        ...state.team.chest.pieces,
        [held]: (state.team.chest.pieces[held] ?? 0) + 1,
      };
  const chestPieces = [...state.team.chestPieces];
  if (!runs && keptPieceByPiece(held)) {
    const heldPiece = character.gearPieces[slot];
    if (heldPiece === null)
      throw new Error(`pieces: ${slot} holds no piece of ${held}`);
    chestPieces.push(copyPiece(heldPiece));
  }
  return acted(
    state,
    character,
    slot,
    {
      gear: { ...character.gear, [slot]: null },
      gearPieces: { ...character.gearPieces, [slot]: null },
    },
    { chest: { pieces }, chestPieces },
  );
}

/**
 * The options of the chest that fit `slot` (D-461): each counted kind that fits once, with its count, in
 * the order of the data; each kind kept piece by piece once for every piece of the chest that fits, in
 * the order the pieces came into the chest (D-474), with the piece and its place.
 */
function chestOptions(state: GameState, slot: GearSlot): GearOption[] {
  const options: GearOption[] = [];
  for (const item of Object.keys(ITEMS) as ItemId[]) {
    if (!fitsSlot(item, slot)) continue;
    if (!keptPieceByPiece(item)) {
      const count = state.team.chest.pieces[item] ?? 0;
      if (count > 0) options.push({ item, count });
      continue;
    }
    state.team.chestPieces.forEach((piece, place) => {
      if (piece.kind === item)
        options.push({ item, count: 1, piece: copyPiece(piece), place });
    });
  }
  return options;
}

/**
 * What the pick of `slot` on the screen Postać shows (D-456, D-461): the options of the chest that fit the
 * slot (`chestOptions`), and whether „Zdejmij” acts, with its reason where it does not, as `takeOffPiece`
 * refuses it. Null for an unknown character or slot.
 */
export function gearPick(
  state: GameState,
  characterId: CharacterId,
  slot: GearSlot,
): GearPick | null {
  const character = characterOf(state, characterId);
  if (!character || !Object.hasOwn(GEAR_SLOTS, slot)) return null;
  const options = chestOptions(state, slot);
  const takeOff =
    awayRefusal(state, characterId) ??
    (character.gear[slot] === null
      ? "emptySlot"
      : noRoomToTakeOff(state, character));
  return { options, takeOff };
}

/**
 * The team after the end of a map run of the character `characterId`, whose gear, the pieces the gear
 * holds and counts of blows stood at `runCharacter`'s at that end (D-183, D-190, D-460), the gear merged
 * slot by slot. A slot the player changed since that map run started keeps the player's choice, and
 * the piece the map run left in it goes to the chest, in the order of the slots of the data, as the
 * last of its pieces where it is of a kind kept piece by piece (D-474), or is lost where the chest has
 * no room, as loot beyond the free room of the chest is; any other slot takes what the map run left,
 * the piece it holds as it stands, wear included. A piece that leaves the map run either way loses
 * the mark of a piece made here (D-136). A kind kept piece by piece in a slot with no piece is a
 * fault of the caller. The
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
  let room = chestRoom(team.chest);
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
      gearPieces[slot] = leftPiece && withoutMadeMark(copyPiece(leftPiece));
    } else if (left !== null && room > 0) {
      pieces[left] = (pieces[left] ?? 0) + 1;
      if (leftPiece !== null)
        chestPieces.push(withoutMadeMark(copyPiece(leftPiece)));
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
