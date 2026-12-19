/**
 * The content of an item's details (D-503, D-475, D-467, D-416, D-487), the shared part that the screen of
 * the chest and, later, the card of Wiedza take (`ThingDetails`): the icon in its square, the name with its
 * plaque „nowe” where the thing is new, the count of the item in the chest where the card gives one, the
 * description from the data, the numbers of a piece in the words of its kind, the pairs of the facts
 * (`itemFacts`) and a closing sentence where it is given. It draws the content only; the window or the sheet
 * around it, its close control and its place stand with the screen that shows it. Its stylesheet is
 * `src/browser/item-details.css`.
 * Nothing runs when the module is imported.
 */
import { type CSSProperties, Fragment } from "react";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import type { Piece } from "../sim/pieces.js";
import { itemFacts } from "./chest-lines.js";
import { capitalized } from "./capitalized.js";
import { pieceNumbers } from "./gear-lines.js";

export type ItemDetailsProps = {
  item: ItemId;
  /** The piece of a kind kept piece by piece that the details show, `null` for a counted item. */
  piece: Piece | null;
  /** The pieces of the item in the chest, the piece's own too (D-503). */
  inChest: number;
};

export type ThingDetailsProps = {
  item: ItemId;
  /** The piece of a kind kept piece by piece that the content shows, `null` for a counted item. */
  piece: Piece | null;
  /** The pieces of the item in the chest, or `null` where the card gives no count (the card of Wiedza). */
  inChest: number | null;
  /** Whether the thing is new: its plaque stands beside the name (D-535). */
  isNew?: boolean;
  /** The closing sentence under the facts, in `text-secondary`, where the card gives one. */
  closing?: string;
};

/** The word of the plaque that marks a thing new (D-535), the same word the tile of a thing draws. */
const NEW_PLAQUE_WORD = "nowe";

/**
 * The shared content of a card of a thing (D-503): the icon in its square, the name with its plaque, the count
 * in the chest where it is given, the description, the numbers of a piece, the pairs of the facts and the closing
 * sentence. It draws the content only; the window or the sheet around it stands with the screen that shows it.
 */
export function ThingDetails({
  item,
  piece,
  inChest,
  isNew = false,
  closing,
}: ThingDetailsProps) {
  const row = ITEMS[item];
  const facts = itemFacts(item);
  return (
    <div className="item-details">
      <div className="item-details-head">
        <span className="item-details-icon">
          <span
            className="item-details-picture"
            aria-hidden="true"
            style={
              { "--icon": `url("/icons/${row.icon}.svg")` } as CSSProperties
            }
          />
        </span>
        <div>
          <div className="item-details-title">
            <div className="item-details-name">{capitalized(row.name)}</div>
            {isNew && <span className="plaque-new">{NEW_PLAQUE_WORD}</span>}
          </div>
          {inChest === null ? null : (
            <div className="item-details-count">{`w skrzynce: ${inChest}`}</div>
          )}
        </div>
      </div>
      <p className="item-details-description">{row.description}</p>
      {piece !== null && (
        <p className="item-details-piece">{pieceNumbers(piece)}</p>
      )}
      {facts.length > 0 && (
        <dl className="item-details-facts">
          {facts.map(({ name, value }, index) => (
            <Fragment key={`${index}-${name}`}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </Fragment>
          ))}
        </dl>
      )}
      {closing ? <p className="item-details-closing">{closing}</p> : null}
    </div>
  );
}

/** The content of the details of an item of the chest: its icon, name, count in the chest, description, numbers and facts. */
export function ItemDetails({ item, piece, inChest }: ItemDetailsProps) {
  return <ThingDetails item={item} piece={piece} inChest={inChest} />;
}
