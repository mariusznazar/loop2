/**
 * The content of an item's details (D-503, D-475, D-467, D-416, D-487), the shared part that the screen of
 * the chest and the card of Wiedza take (`ThingDetails`): the icon in its square, the name with its
 * plaque „nowe” where the thing is new, the count of the item in the chest where the card gives one, the
 * description from the data, the numbers of a piece in the words of its kind, the pairs of the facts
 * (`itemFacts` of `knowledge-card-facts.ts`, the one the card of Wiedza takes too) and a closing sentence where it is given. It draws the content only; the window or the sheet
 * around it, its close control and its place stand with the screen that shows it. Its stylesheet is
 * `src/browser/item-details.css`.
 * Nothing runs when the module is imported.
 */
import { Fragment } from "react";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import type { Piece } from "../sim/pieces.js";
import { capitalized } from "./capitalized.js";
import { itemFacts, type Fact } from "./knowledge-card-facts.js";
import { pieceNumbers } from "./gear-lines.js";
import { NEW_PLAQUE_WORD } from "./controls/react-button.js";
import { GameIcon } from "./controls/react-game-icon.js";
import type { IconLook } from "./icon-look.js";

export type ItemDetailsProps = {
  item: ItemId;
  /** The piece of a kind kept piece by piece that the details show, `null` for a counted item. */
  piece: Piece | null;
  /** The pieces of the item in the chest, the piece's own too (D-503). */
  inChest: number;
};

/** The values the shared content of a thing draws; its caller takes them from the thing's data (D-416, D-503). */
export type ThingDetailsProps = {
  /** File name in `assets/icons`, without the extension: the icon in the square. */
  icon: string;
  /** The kind of the action the content names, whose plate its icon stands on; left out for a thing. */
  plate?: IconLook["plate"];
  /** The name as the content shows it, its first letter capital. */
  name: string;
  /** The description from the game's data. */
  description: string;
  /** The piece of a kind kept piece by piece that the content shows, `null` for a counted thing. */
  piece: Piece | null;
  /** The pairs of name and value under the description, in their order; none where the list is empty. */
  facts: readonly Fact[];
  /** The pieces of the item in the chest, or `null` where the card gives no count (the card of Wiedza). */
  inChest: number | null;
  /** Whether the thing is new: its plaque stands beside the name (D-535). */
  isNew?: boolean;
  /** The closing sentence under the facts, in `text-secondary`, where the card gives one. */
  closing?: string;
};

/**
 * The shared content of a card of a thing (D-503): the icon in its square, the name with its plaque, the count
 * in the chest where it is given, the description, the numbers of a piece, the pairs of the facts and the closing
 * sentence. It takes the values it draws, so an item, an action, the campfire and a creature share it (D-416).
 * It draws the content only; the window or the sheet around it stands with the screen that shows it.
 */
export function ThingDetails({
  icon,
  plate,
  name,
  description,
  piece,
  facts,
  inChest,
  isNew = false,
  closing,
}: ThingDetailsProps) {
  return (
    <div className="item-details">
      <div className="item-details-head">
        <span className="item-details-icon">
          <GameIcon icon={icon} plate={plate} large />
        </span>
        <div>
          <div className="item-details-title">
            <div className="item-details-name">{name}</div>
            {isNew && <span className="plaque-new">{NEW_PLAQUE_WORD}</span>}
          </div>
          {inChest === null ? null : (
            <div className="item-details-count">{`w skrzynce: ${inChest}`}</div>
          )}
        </div>
      </div>
      <p className="item-details-description">{description}</p>
      {piece !== null && (
        <p className="item-details-piece">{pieceNumbers(piece)}</p>
      )}
      {facts.length > 0 && (
        <dl className="item-details-facts">
          {facts.map(({ name: factName, value }, index) => (
            <Fragment key={`${index}-${factName}`}>
              <dt>{factName}</dt>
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
  const row = ITEMS[item];
  return (
    <ThingDetails
      icon={row.icon}
      name={capitalized(row.name)}
      description={row.description}
      piece={piece}
      facts={itemFacts(item).facts}
      inChest={inChest}
    />
  );
}
