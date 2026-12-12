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
 * change, the focus goes to the tab, not to the page. Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { BALANCE } from "../sim/data/balance.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { keptPieceByPiece, samePiece, type Piece } from "../sim/pieces.js";
import { pieceCount } from "../sim/trip.js";
import type { Chest } from "../sim/types.js";
import { capitalized } from "./capitalized.js";
import { chestTiles, type ChestTile } from "./chest-lines.js";
import { ReactButton } from "./controls/react-button.js";
import { useClosesWithTab } from "./headquarters.js";
import { ItemDetails } from "./item-details.js";
import { OverScreen } from "./over-screen.js";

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
  const piece = open.piece;
  const equals = (listed: Piece | undefined): boolean =>
    listed !== undefined && samePiece(listed, piece);
  const at =
    open.place !== null && equals(pieces[open.place])
      ? open.place
      : pieces.findIndex(equals);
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
 * focus to the chosen tab of the screen, where the tile that holds the focus goes.
 */
export function ChestGrid({
  chest,
  pieces,
  focusTab,
}: {
  chest: Chest;
  pieces: readonly Piece[];
  focusTab: () => void;
}) {
  const [open, setOpen] = useState<Shown | null>(null);
  const openTile = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const focused = useRef<Element | null>(null);
  useClosesWithTab(() => {
    setOpen(null);
  });

  // The chest changed under the details: they follow, and the place that follows is what is kept.
  const shown = open === null ? null : followed(open, chest, pieces);
  if (!sameSpot(shown, open)) setOpen(shown);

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
  // The counts of the chest already hold the pieces of the kinds kept piece by piece (one count for each
  // piece the list holds), so the pieces of all items are the sum of the counts, as the counter under the
  // name of the tab reads them (D-184).
  const fillShare = pieceCount(chest.pieces) / BALANCE.chestCapacity;
  return (
    <>
      <ChestBar share={fillShare} />
      {empty ? (
        <p className="headquarters-empty">Skrzynka jest pusta.</p>
      ) : (
        <ul className="chest-grid" ref={grid}>
          {tiles.map((tile, index) => {
            const place = places[index];
            const isOpen =
              shown !== null &&
              shown.item === tile.item &&
              shown.place === place;
            return (
              <li key={place === null ? tile.item : `${tile.item}-${place}`}>
                <ReactButton
                  kind="item-tile"
                  icon={ITEMS[tile.item].icon}
                  title={tile.title}
                  label={tile.label}
                  count={tile.count === null ? undefined : String(tile.count)}
                  expanded={isOpen}
                  buttonRef={isOpen ? openTile : undefined}
                  onClick={() => {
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
        </OverScreen>
      )}
    </>
  );
}
