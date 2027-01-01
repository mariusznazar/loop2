/**
 * The content of the tab „Wyposażenie” of the screen Postać (D-461, D-454, D-462, D-287, D-445, D-446): the
 * sentence of the character's situation, where one stands, at its top, and under it the figure of the
 * character with the tiles of the nine slots of its gear around it — on its left „Głowa”, „Tułów” and
 * „Nogi”, on its right „Ręka główna”, „Druga ręka” and, under „Druga ręka”, „Plecy” (D-456), under the figure a
 * row of the three pockets. The tab's name is the heading of the section, so no heading of a section stands
 * here and no card: the screen stands the content directly under the bar of tabs (D-287, D-276). Each tile is a tile of
 * the shared button (D-44): the icon of the piece its slot holds, or the pale name of its place where
 * the slot holds nothing, and a tile with an icon is named for a reader of the screen „{miejsce}: {rzecz}”
 * as the heading of its pick is, the pockets by their numbers; every slot stands, empty or not (D-454).
 * Where the main hand holds a weapon, or another slot a piece kept piece by piece, the words of its wear
 * stand in a line beside the tiles in the computer layout and under them in the phone layout, one line for
 * each such slot — „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi”, then the pockets in their order —
 * with the item's icon, the slot's name and the item's words; they stand also in the heading of the pick of
 * the slot and in the name of its tile, and never on the tile, which keeps its icon alone (D-461, D-467).
 *
 * The tiles show the gear the game keeps at the character outside a map run (D-452): for a character on the
 * map run of an earning loop that is the gear of its next map run, with „Postać jest w pętli. Zmiana działa od
 * następnego przejścia.” at the top of the tab, over the tiles, and for one whose earning loop waits it is the
 * gear the character has, with no such sentence (D-462); for the character of the manual map
 * run the game state holds, going, paused or ended until „Restart” or „Zakończ”, it is the gear the
 * character entered with, its tiles cannot be chosen, and „Przejście na mapie {mapa} jest niezakończone.
 * Wyposażenie zmienisz po jego zakończeniu.” stands at the top of the tab, right under its name (D-287). The
 * character of the journey, ended or not, is held the same way, with „Podróż jest niezakończona.
 * Wyposażenie zmienisz po jej zakończeniu.” (D-287). The tiles of another character stay open. The counter under the name of the tab, „{n} z {m} miejsc”, is
 * `gearCounter` (D-446).
 *
 * At most one tile is chosen, by a touch; a touch of another tile moves the choice and a second touch of
 * the chosen one takes it away. Which tile is chosen is this section's own state, and it stays through a
 * change of tab, where the screen keeps this content in the page; each entering of the screen, which builds
 * it anew, starts with none chosen, as the trees of „Umiejętności” start folded.
 * Beside the tiles, under them in the phone layout, stands the pick of the chosen tile (D-461), in the
 * pick cells of the rule panel: what
 * it offers is `gearPick` of the simulation, and a cell sends its act out of the section and closes the
 * pick. Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef, useState } from "react";
import {
  GEAR_PLACES,
  GEAR_SLOTS,
  type GearPlace,
  type GearSlot,
} from "../sim/data/gear.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { MAPS } from "../sim/data/maps.js";
import {
  GEAR_REFUSAL_WORDS,
  gearPick,
  type GearOption,
  type GearPick,
  type PieceChoice,
} from "../sim/gear.js";
import { isOnJourney } from "../sim/loop-state.js";
import { mapRun } from "../sim/outing.js";
import type { Character, GameState } from "../sim/types.js";
import { CharacterFigure } from "./character-figure.js";
import { ReactButton, type TileFace } from "./controls/react-button.js";
import { ReactPickCell } from "./controls/react-pick-cell.js";
import { mainHandWords, pieceWords } from "./gear-lines.js";
import { GameIcon } from "./controls/react-game-icon.js";

export type CharacterGearProps = {
  character: Character;
  /**
   * The game state: its manual map run and its journey each lock the tiles of their own character
   * (D-287), and the
   * chest of its team is what the pick of a tile offers (D-461).
   */
  state: GameState;
  /** Whether the character is on the map run of an earning loop, which its tiles then say (D-462). */
  onLoopRun: boolean;
  /**
   * Called when the player picks an item of the chest for a slot; for a piece of a kind kept piece by
   * piece the piece the cell showed is given with its place in the chest's pieces (D-461, D-474).
   */
  onPutOn: (slot: GearSlot, item: ItemId, chosen?: PieceChoice) => void;
  /** Called when the player takes the piece of a slot off. */
  onTakeOff: (slot: GearSlot) => void;
};

/**
 * The places whose tiles stand on the left of the figure, top to bottom, and on its right (D-461). The back
 * stands last on the right, under the second hand, so that three tiles stand on each side (D-456).
 */
const LEFT_PLACES: readonly GearPlace[] = ["head", "torso", "legs"];
const RIGHT_PLACES: readonly GearPlace[] = ["mainHand", "secondHand", "back"];
/** The place whose tiles stand in a row under the figure. */
const POCKETS_PLACE: GearPlace = "pocket";
/**
 * The places that can give a line of wear beside the tiles, in the order of the lines: the hands first, the
 * pockets last. The back is left out: what stands on it is counted in pieces and does not wear (D-456, D-461).
 */
const WEAR_LINE_PLACES: readonly GearPlace[] = [
  "mainHand",
  "secondHand",
  ...LEFT_PLACES,
  POCKETS_PLACE,
];

/** The slots of the places given, in the order of the data. */
function slotsOf(places: readonly GearPlace[]): GearSlot[] {
  return (Object.keys(GEAR_SLOTS) as GearSlot[])
    .filter((slot) => places.includes(GEAR_SLOTS[slot]))
    .sort(
      (first, second) =>
        places.indexOf(GEAR_SLOTS[first]) - places.indexOf(GEAR_SLOTS[second]),
    );
}

/**
 * The name of a slot as the player reads it: the name of its place, and for a place of several slots
 * the slot's number from 1 after it — „Ręka główna”, „Kieszeń 1”, „Kieszeń 2”.
 */
function slotName(slot: GearSlot): string {
  const place = GEAR_SLOTS[slot];
  const name = GEAR_PLACES[place].name;
  const siblings = (Object.keys(GEAR_SLOTS) as GearSlot[]).filter(
    (other) => GEAR_SLOTS[other] === place,
  );
  return siblings.length === 1 ? name : `${name} ${siblings.indexOf(slot) + 1}`;
}

/**
 * The words of what a slot of a character holds with its wear: in the main hand the words of its weapon
 * (D-467), in another slot the words of the piece kept piece by piece it holds (D-471). Null where the
 * slot holds nothing with words of wear: no item, or an item counted in pieces that is no weapon in the
 * main hand. The counts and the pieces are the character's, which the tiles' gear is kept with outside a
 * map run (D-452).
 */
function wearOf(character: Character, slot: GearSlot): string | null {
  if (slot === "mainHand") {
    const item = character.gear.mainHand;
    return item === null
      ? null
      : mainHandWords(item, character.gearPieces.mainHand, character.wear);
  }
  const piece = character.gearPieces[slot];
  return piece === null ? null : pieceWords(piece);
}

/**
 * What a slot holds and what it holds it as: „{miejsce}: {rzecz}” or „{miejsce}: nic”; what has words of
 * wear is named by them, „Ręka główna: Tłuk — 14/20 ciosów, 12 obrażeń” (D-461, D-467).
 */
function slotLine(character: Character, slot: GearSlot): string {
  const item = character.gear[slot];
  if (item === null) return `${slotName(slot)}: nic`;
  return `${slotName(slot)}: ${wearOf(character, slot) ?? ITEMS[item].name}`;
}

/**
 * What the tile of a slot shows: the icon of its piece, named for a reader of the screen by the slot
 * and the piece, as the heading of the pick reads, or the name of its place, which names the tile. The
 * wear of what it holds stands in that name and not on the tile, which keeps its icon alone (D-467).
 */
function faceOf(character: Character, slot: GearSlot): TileFace {
  const piece = character.gear[slot];
  return piece === null
    ? { slotName: GEAR_PLACES[GEAR_SLOTS[slot]].name }
    : { icon: ITEMS[piece].icon, name: slotLine(character, slot) };
}

/**
 * The counter under the name of the tab „Wyposażenie” (D-446): „{n} z {m} miejsc”, {n} the slots of the
 * gear of the character that hold something and {m} all its slots, as the data of the gear list them.
 */
export function gearCounter(character: Character): string {
  const slots = Object.keys(GEAR_SLOTS) as GearSlot[];
  const held = slots.filter((slot) => character.gear[slot] !== null).length;
  return `${held} z ${slots.length} miejsc`;
}

/** The two acts of the section, which the screen sends out as it sends its others (D-461). */
type GearActs = {
  onPutOn: (slot: GearSlot, item: ItemId, chosen?: PieceChoice) => void;
  onTakeOff: (slot: GearSlot) => void;
};

/**
 * The pick of the chosen tile (D-461): the heading with the slot's place and its piece, and under it the
 * cells of the pick — one for each item of the chest that fits the slot, with its icon and its name and
 * pieces, then „Zdejmij” with no icon where the slot holds a piece — or, where the chest holds nothing
 * that fits, the one sentence of it. What the pick holds is `gearPick` of the simulation: which items fit
 * and whether „Zdejmij” can act, with its reason where it cannot, which greys the cell.
 */
function GearPickCells({
  character,
  slot,
  pick,
  onPick,
  onTake,
}: {
  character: Character;
  slot: GearSlot;
  pick: GearPick;
  onPick: (option: GearOption) => void;
  onTake: () => void;
}) {
  const held = character.gear[slot];
  const heading = slotLine(character, slot);
  return (
    <div className="character-gear-pick" role="group" aria-label={heading}>
      <h4 className="character-gear-pick-heading">{heading}</h4>
      {pick.options.length === 0 ? (
        <p className="character-gear-pick-empty">
          W skrzynce nie ma nic, co tu pasuje.
        </p>
      ) : null}
      {pick.options.length === 0 && held === null ? null : (
        <div className="character-gear-pick-cells gear-pick-place">
          {pick.options.map((option) =>
            "piece" in option ? (
              <ReactPickCell
                key={`piece-${option.place}`}
                text={pieceWords(option.piece)}
                icon={ITEMS[option.item].icon}
                onPick={() => onPick(option)}
              />
            ) : (
              <ReactPickCell
                key={option.item}
                text={`${option.count} × ${ITEMS[option.item].name}`}
                icon={ITEMS[option.item].icon}
                onPick={() => onPick(option)}
              />
            ),
          )}
          {held === null ? null : (
            <ReactPickCell
              text="Zdejmij"
              greyed={pick.takeOff !== null}
              reason={
                pick.takeOff === null ? null : GEAR_REFUSAL_WORDS[pick.takeOff]
              }
              onPick={onTake}
            />
          )}
        </div>
      )}
    </div>
  );
}

/**
 * The body of the section: the figure with the tiles around it, which tile is chosen, beside the tiles the
 * lines of the wear of what the character holds (`wearOf`), and under them the pick of the chosen tile. A
 * pick or „Zdejmij” sends its act and closes the pick, and the focus goes to the tile of the slot, since
 * the cell that held it has left the screen with the pick.
 */
function GearBody({
  character,
  state,
  locked,
  onPutOn,
  onTakeOff,
}: GearActs & {
  character: Character;
  state: GameState;
  locked: boolean;
}) {
  const [chosen, setChosen] = useState<GearSlot | null>(null);
  const tiles = useRef<Partial<Record<GearSlot, HTMLButtonElement | null>>>({});
  const refocus = useRef<GearSlot | null>(null);
  // After each commit, a pick that has just closed hands the focus to its tile, which stands in its place.
  useLayoutEffect(() => {
    const slot = refocus.current;
    if (slot === null) return;
    refocus.current = null;
    tiles.current[slot]?.focus();
  });
  const act = (slot: GearSlot, send: () => void) => {
    refocus.current = slot;
    setChosen(null);
    send();
  };
  const tile = (slot: GearSlot) => (
    <ReactButton
      key={slot}
      kind="tile"
      variant="slot"
      tile={faceOf(character, slot)}
      selected={chosen === slot}
      disabled={locked}
      buttonRef={(element) => {
        tiles.current[slot] = element;
      }}
      onClick={() => setChosen(chosen === slot ? null : slot)}
    />
  );
  const pick = chosen === null ? null : gearPick(state, character.id, chosen);
  const wearLines = slotsOf(WEAR_LINE_PLACES).flatMap((slot) => {
    const words = wearOf(character, slot);
    const item = character.gear[slot];
    return words === null || item === null
      ? []
      : [
          <div key={slot} className="character-gear-wear">
            <GameIcon icon={ITEMS[item].icon} />
            <span className="character-gear-wear-slot">{slotName(slot)}</span>
            <span className="character-gear-wear-words">{words}</span>
          </div>,
        ];
  });
  return (
    <>
      <div className="character-gear-body">
        <div className="character-gear-left">
          {slotsOf(LEFT_PLACES).map(tile)}
        </div>
        <CharacterFigure
          archetypeId={character.archetypeId}
          gear={character.gear}
        />
        <div className="character-gear-right">
          {slotsOf(RIGHT_PLACES).map(tile)}
        </div>
        <div className="character-gear-pockets">
          {slotsOf([POCKETS_PLACE]).map(tile)}
        </div>
      </div>
      <div className="character-gear-side">
        {locked ? null : (
          <p className="character-gear-explain">
            Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć.
          </p>
        )}
        {wearLines}
        {chosen === null || pick === null ? null : (
          <GearPickCells
            character={character}
            slot={chosen}
            pick={pick}
            onPick={(option) =>
              act(chosen, () =>
                "piece" in option
                  ? onPutOn(chosen, option.item, {
                      piece: option.piece,
                      place: option.place,
                    })
                  : onPutOn(chosen, option.item),
              )
            }
            onTake={() => act(chosen, () => onTakeOff(chosen))}
          />
        )}
      </div>
    </>
  );
}

/** The content of the tab: the sentence, and the body with the tiles around the figure and the pick of the chosen one. */
export function CharacterGear({
  character,
  state,
  onLoopRun,
  onPutOn,
  onTakeOff,
}: CharacterGearProps) {
  const run = mapRun(state);
  const away = isOnJourney(state, character.id)
    ? GEAR_REFUSAL_WORDS.journey
    : run !== null && run.character.id === character.id
      ? `Przejście na mapie ${MAPS[run.mapId].name} jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.`
      : null;
  const locked = away !== null;
  const sentence =
    away ??
    (onLoopRun
      ? "Postać jest w pętli. Zmiana działa od następnego przejścia."
      : null);
  return (
    <div className="character-screen-gear">
      {sentence === null ? null : (
        <p className="character-gear-note">{sentence}</p>
      )}
      {/* Keyed by the lock: a map run or a journey that starts or ends builds the body anew, with no tile chosen,
          so a tile that cannot be chosen is never the chosen one. */}
      <GearBody
        key={locked ? "locked" : "open"}
        character={character}
        state={state}
        locked={locked}
        onPutOn={onPutOn}
        onTakeOff={onTakeOff}
      />
    </div>
  );
}
