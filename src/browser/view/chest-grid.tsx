/**
 * The content of the tab „Skrzynka” of Siedziba (D-503, D-184, D-475, D-474, D-499, D-461): at its top the
 * bar of how full the chest is, under it the grid of the item tiles (`chestTiles`) — one for each counted
 * item and one for each piece — or, for an empty chest, the sentence „Skrzynka jest pusta.” under the track
 * of the bar alone, and, while a tile's details stand open, the details in the block over the screen
 * (`over-screen.tsx`) with the content of `item-details.tsx`.
 *
 * A tile never toggles its details: a click or a touch on it shows them, so a second click on the open
 * tile leaves them open; where the block asks, a click outside closes them and acts where it landed, and in
 * the phone layout a layer under the sheet takes every touch outside it (D-503). The block treats the open
 * tile as its opener, so the focus stays on the tile at the opening and goes back to it after „✕”, Escape
 * or a touch on the layer. The details close at a change of tab and at a leaving of Siedziba, by the way
 * the boundary of the screen gives (`useClosesWithTab`). While they stand open the chest may change under
 * them: the details of a counted item follow its kind, those of a piece follow that piece, at its place
 * where it stands there and otherwise as the first equal piece, as the act of a pick of the gear finds it
 * (D-461), and they close where nothing equal is left. Where the tile that holds the focus goes with such a
 * change, the focus goes to the tab, not to the page.
 *
 * Under the content stands „Zostaw co najmniej” of the kind (`chest-leave.tsx`, D-1008), one number for the
 * pieces of the kind too, and under it the controls that throw the thing out (`chest-discard.tsx`, D-983,
 * D-984). After a part of a counted item is thrown out the details stay and the field of those controls
 * holds 1 again; after its last piece, or a piece of a kind kept piece by piece, they close, even where an
 * equal piece lies in the chest. Where
 * the details close by a throwing out or by a change of the chest and leave the focus on the page, it goes
 * to the tile of their kind standing in the place of the one that opened them, or to the tab where none
 * does. Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { placeOfEqualPiece, type Piece } from "../sim/pieces.js";
import { keptPieceByPiece } from "../sim/piece-keeping.js";
import type { PieceChoice } from "../sim/gear.js";
import type { Camp, Chest } from "../sim/types.js";
import { capitalized } from "./capitalized.js";
import { CountedDiscard, PieceDiscard } from "./chest-discard.js";
import { ChestLeave } from "./chest-leave.js";
import { chestShare, chestTiles, type ChestTile } from "./chest-lines.js";
import { ReactButton } from "./controls/react-button.js";
import { ItemDetails } from "./item-details.js";
import { OverScreen } from "./over-screen.js";
import { useClosesWithTab } from "./tab-closers.js";

/**
 * What the details show: the item, and for a piece the piece and its place among the pieces of the chest
 * (`place`, `null` for a counted item, whose details follow its kind).
 */
type Shown = { item: ItemId; piece: Piece | null; place: number | null };

/**
 * What the details of `open` show against the chest as it is now: a counted item stays while the chest holds
 * some of it; a piece is found at its place where an equal piece stands there and otherwise as the first
 * equal piece (D-461); `null` where the chest holds none. Pure.
 */
function followed(
  open: Shown,
  chest: Chest,
  pieces: readonly Piece[],
): Shown | null {
  if (open.piece === null)
    return (chest.pieces[open.item] ?? 0) > 0 ? open : null;
  const at = placeOfEqualPiece(pieces, open.piece, open.place ?? -1);
  return at < 0 ? null : { item: open.item, piece: pieces[at], place: at };
}

/** How many pieces of `item` the chest holds: its count, or for a kind kept piece by piece the pieces of that kind (D-503). */
function inChest(item: ItemId, chest: Chest, pieces: readonly Piece[]): number {
  return keptPieceByPiece(item)
    ? pieces.filter((piece) => piece.kind === item).length
    : (chest.pieces[item] ?? 0);
}

/** Whether two states of the details stand at the same spot: both closed, or the same item at the same place. */
function sameSpot(one: Shown | null, other: Shown | null): boolean {
  if (one === null || other === null) return one === other;
  return one.item === other.item && one.place === other.place;
}

/**
 * The place in `pieces` of the piece each tile shows, `null` for a counted item: the pieces of one kind stand
 * in the chest in the order the tiles of that kind do, so the tile that is the n-th of its kind is the n-th
 * piece of that kind in the list, whatever the other kinds put between them. Pure.
 */
function tilePlaces(
  tiles: readonly ChestTile[],
  pieces: readonly Piece[],
): (number | null)[] {
  const unused = new Map<ItemId, number[]>();
  pieces.forEach((piece, at) => {
    unused.set(piece.kind, [...(unused.get(piece.kind) ?? []), at]);
  });
  return tiles.map((tile) =>
    tile.piece === null ? null : (unused.get(tile.item)?.shift() ?? null),
  );
}

/**
 * What the controls under the details hold: the text of the number field, whether the question of a piece
 * stands, and the count of the times the field was set from outside it.
 */
type Controls = { text: string; asking: boolean; round: number };

/** The controls of details that have just opened, or whose thing was in part thrown out. */
function freshControls(round: number): Controls {
  return { text: "1", asking: false, round };
}

/** The bar of how full the chest is: the track, and over it the fill over the share of the cap, none for an empty chest. */
function ChestBar({ share }: { share: number }) {
  return (
    <div className="chest-bar" aria-hidden="true">
      {share > 0 ? (
        <div
          className="chest-bar-fill"
          style={{ "--share": share } as CSSProperties}
        />
      ) : null}
    </div>
  );
}

/**
 * The tab's content: the bar, then the grid of tiles or the note of an empty chest. `focusTab` gives the
 * focus to the chosen tab of the screen, where the tile that holds the focus goes. `onDiscardCounted` and
 * `onDiscardPiece` ask the page to throw things out of the chest, `onLeave` to set the number the camp
 * leaves of a kind, which `leaveAtLeast` holds.
 */
export function ChestGrid({
  chest,
  pieces,
  leaveAtLeast,
  focusTab,
  onLeave,
  onDiscardCounted,
  onDiscardPiece,
}: {
  chest: Chest;
  pieces: readonly Piece[];
  leaveAtLeast: Camp["leaveAtLeast"];
  focusTab: () => void;
  onLeave: (item: ItemId, count: number) => void;
  onDiscardCounted: (item: ItemId, count: number) => void;
  onDiscardPiece: (chosen: PieceChoice) => void;
}) {
  const [open, setOpen] = useState<Shown | null>(null);
  const [controls, setControls] = useState(() => freshControls(0));
  /** Whether the message of a wrong entry stands under „Zostaw co najmniej”. */
  const [leaveWrong, setLeaveWrong] = useState(false);
  /** The tile framed for the open details, kept for the drawing in which they close. */
  const framedTile = useRef<HTMLButtonElement | null>(null);
  const openTile = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const focused = useRef<Element | null>(null);
  useClosesWithTab(() => {
    // The player leaves the tab, so the focus is not the grid's to move.
    framedTile.current = null;
    setOpen(null);
  });

  // The chest changed under the details: they follow, and the place that follows is what is kept.
  const shown = open === null ? null : followed(open, chest, pieces);
  if (!sameSpot(shown, open)) setOpen(shown);

  // Details that close by a throwing out or by a change of the chest take a focused control of theirs with
  // them; the other closings have given the focus to the tile before.
  useLayoutEffect(() => {
    if (shown !== null) {
      framedTile.current = openTile.current;
      return;
    }
    const tile = framedTile.current;
    framedTile.current = null;
    if (tile === null || document.activeElement !== document.body) return;
    if (tile.isConnected) tile.focus();
    else focusTab();
  });

  /** Writes `text` into the field from outside it, so the field drops what it held itself. */
  const setText = (text: string): void => {
    setControls((now) => ({ text, asking: false, round: now.round + 1 }));
  };

  // After each drawing: a tile that held the focus and is gone from the page leaves it on the body, so
  // the focus goes to the tab, where the keyboard goes on from.
  useLayoutEffect(() => {
    const was = focused.current;
    if (
      was !== null &&
      !was.isConnected &&
      document.activeElement === document.body
    )
      focusTab();
    const active = document.activeElement;
    focused.current = grid.current?.contains(active) ? active : null;
  });

  const tiles = chestTiles(chest, pieces);
  const places = tilePlaces(tiles, pieces);
  const empty = tiles.length === 0;
  const fillShare = chestShare(chest);
  // The piece the details show with its place, `null` for a counted item and while they are closed.
  const chosen: PieceChoice | null =
    shown === null || shown.piece === null || shown.place === null
      ? null
      : { piece: shown.piece, place: shown.place };
  return (
    <>
      <ChestBar share={fillShare} />
      {empty ? (
        <p className="headquarters-empty">Skrzynka jest pusta.</p>
      ) : (
        <ul className="chest-grid" ref={grid}>
          {tiles.map((tile, index) => {
            const place = places[index];
            // The tiles of a kind stand together, so a tile is told apart by its number among them: the
            // tile in that place of the grid stays one element, whatever order the chest holds the pieces in.
            const ofKind =
              index - tiles.findIndex((one) => one.item === tile.item);
            const isOpen =
              shown !== null &&
              shown.item === tile.item &&
              shown.place === place;
            return (
              <li key={`${tile.item}-${ofKind}`}>
                <ReactButton
                  kind="item-tile"
                  icon={ITEMS[tile.item].icon}
                  title={tile.title}
                  label={tile.label}
                  count={tile.count === null ? undefined : String(tile.count)}
                  expanded={isOpen}
                  buttonRef={isOpen ? openTile : undefined}
                  onClick={() => {
                    // A click on the open tile leaves the details and what their controls hold.
                    if (isOpen) return;
                    setText("1");
                    setLeaveWrong(false);
                    setOpen({ item: tile.item, piece: tile.piece, place });
                  }}
                />
              </li>
            );
          })}
        </ul>
      )}
      {shown === null ? null : (
        <OverScreen
          opener={openTile}
          label={`Szczegóły: ${capitalized(ITEMS[shown.item].name)}`}
          onClose={() => {
            setOpen(null);
          }}
          sheetOnPhone
          closeButton
        >
          <ItemDetails
            item={shown.item}
            piece={shown.piece}
            inChest={inChest(shown.item, chest, pieces)}
          />
          {/* Keyed by the kind, so no text typed for another kind stays in the field. */}
          <ChestLeave
            key={shown.item}
            count={leaveAtLeast[shown.item] ?? 0}
            wrong={leaveWrong}
            onTake={(count) => {
              onLeave(shown.item, count);
            }}
            onWrong={setLeaveWrong}
          />
          {chosen === null ? (
            <CountedDiscard
              stock={inChest(shown.item, chest, pieces)}
              text={controls.text}
              round={controls.round}
              onType={(text) => {
                setControls((now) => ({ ...now, text }));
              }}
              onAll={() => {
                setText(String(inChest(shown.item, chest, pieces)));
              }}
              onDiscard={(count) => {
                onDiscardCounted(shown.item, count);
                setText("1");
              }}
            />
          ) : (
            <PieceDiscard
              asking={controls.asking}
              onAsk={() => {
                setControls((now) => ({ ...now, asking: true }));
              }}
              onWithdraw={() => {
                setControls((now) => ({ ...now, asking: false }));
              }}
              onDiscard={() => {
                onDiscardPiece(chosen);
                // The details close even where an equal piece lies in the chest.
                setOpen(null);
              }}
            />
          )}
        </OverScreen>
      )}
    </>
  );
}
