/**
 * The controls that throw the thing of the chest's open details out (D-983, D-984), which stand under the
 * content of those details (`chest-grid.tsx`); the card of Wiedza, which shares that content, takes none.
 * A counted item has a number field, „Wszystkie”, which only writes the whole stock into the field, and
 * „Wyrzuć {n}”; a piece of a kind kept piece by piece has „Wyrzuć”, which asks first. The controls hold
 * no state of their own: what the field holds and whether the question stands come from the grid, which
 * draws the block around the details anew with each change, so the block is placed by its new height.
 * Nothing runs when the module is imported.
 */
import { useEffect, useRef } from "react";
import { ReactButton } from "./controls/react-button.js";
import {
  ReactNumberField,
  type NumberRule,
} from "./controls/react-number-field.js";

const DISCARD = "Wyrzuć";

/** The number of pieces the text of the field gives, or null for an empty field, a zero, a fraction or a negative number. */
export function discardNumber(text: string): number | null {
  const value = text.trim() === "" ? 0 : Number(text);
  return Number.isInteger(value) && value >= 1 ? value : null;
}

/**
 * The field's rule: a number it takes stays as typed, also above the stock, which the button lowers; a
 * text it rejects stays in the field. The field commits nothing, since every keystroke reaches the grid.
 */
const readNumber: NumberRule = (text) => {
  const value = discardNumber(text);
  return value === null ? null : { value, commit: false };
};

/** The field with „Wszystkie” and the destructive button of a counted item (D-983). */
export function CountedDiscard({
  stock,
  text,
  round,
  onType,
  onAll,
  onDiscard,
}: {
  /** The pieces of the item the chest holds now. */
  stock: number;
  /** The text the field holds. */
  text: string;
  /** Raised where the text is set from outside the field, which then drops what it held itself. */
  round: number;
  onType: (text: string) => void;
  onAll: () => void;
  onDiscard: (count: number) => void;
}) {
  const typed = discardNumber(text);
  const count = typed === null ? null : Math.min(typed, stock);
  return (
    <div className="chest-discard chest-discard-counted">
      <ReactNumberField
        key={round}
        label="Ile sztuk wyrzucić"
        number={{ defaultValue: 1, min: 1, max: stock, step: 1 }}
        value={typed ?? 1}
        rule={readNumber}
        onType={onType}
      />
      <ReactButton text="Wszystkie" onClick={onAll} />
      <ReactButton
        kind="destructive"
        text={count === null ? DISCARD : `${DISCARD} ${count}`}
        disabled={count === null}
        onClick={() => {
          if (count !== null) onDiscard(count);
        }}
      />
    </div>
  );
}

/**
 * The destructive button of a piece and, after a click on it, the question in its place (D-984). The focus
 * follows: to „Wróć” where the question opens, and back to „Wyrzuć” where it is withdrawn, so it never
 * falls to the page and a second press of a key throws nothing out.
 */
export function PieceDiscard({
  asking,
  onAsk,
  onWithdraw,
  onDiscard,
}: {
  asking: boolean;
  onAsk: () => void;
  onWithdraw: () => void;
  onDiscard: () => void;
}) {
  const ask = useRef<HTMLButtonElement>(null);
  const withdraw = useRef<HTMLButtonElement>(null);
  const asked = useRef(asking);
  useEffect(() => {
    if (asked.current === asking) return;
    asked.current = asking;
    (asking ? withdraw : ask).current?.focus();
  }, [asking]);
  if (!asking)
    return (
      <div className="chest-discard">
        <ReactButton
          kind="destructive"
          text={DISCARD}
          buttonRef={ask}
          onClick={onAsk}
        />
      </div>
    );
  return (
    <div className="chest-discard confirm-row">
      <p className="confirm-row-text">Ta sztuka przepadnie na zawsze.</p>
      <ReactButton kind="destructive" text="Tak, wyrzuć" onClick={onDiscard} />
      <ReactButton text="Wróć" buttonRef={withdraw} onClick={onWithdraw} />
    </div>
  );
}
