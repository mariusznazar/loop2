/**
 * The content of an item's details (D-503, D-475, D-467, D-416, D-487), the shared part that the screen of
 * the chest and, later, the screen Wiedza take: the icon in its square, the name, the count of the item in
 * the chest, the description from the data, the numbers of a piece in the words of its kind, and the pairs of
 * the facts (`itemFacts`). It draws the content only; the window or the sheet around it, its close control
 * and its place stand with the screen that shows it. Its stylesheet is `src/browser/item-details.css`.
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

/** The content of the details of an item: its icon, name, count in the chest, description, numbers and facts. */
export function ItemDetails({ item, piece, inChest }: ItemDetailsProps) {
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
          <div className="item-details-name">{capitalized(row.name)}</div>
          <div className="item-details-count">{`w skrzynce: ${inChest}`}</div>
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
    </div>
  );
}
