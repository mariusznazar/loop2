/**
 * „Zostaw co najmniej” in the open details of a thing of the chest (D-1008, D-503): how many pieces of
 * its kind the work at the camp leaves. It stands under the content of those details and above the
 * controls that throw the thing out (`chest-grid.tsx`); the card of Wiedza, which shares that content,
 * takes none. It holds no state of its own: the number that stands and whether the last entry was wrong
 * come from the grid, which draws the block around the details anew with each change, so the block is
 * placed by its new height. Nothing runs when the module is imported.
 */
import { BALANCE } from "../sim/data/balance.js";
import {
  ReactNumberField,
  type NumberRule,
} from "./controls/react-number-field.js";

const LABEL = "Zostaw co najmniej";

const RANGE = {
  defaultValue: 0,
  min: 0,
  max: BALANCE.chestCapacity,
  step: 1,
};

const WRONG_MESSAGE = `Wpisz liczbę całkowitą od ${RANGE.min} do ${RANGE.max}.`;

/** The field's rule: a whole number of the range is taken; any other text, an empty one too, is wrong. */
const readLeave: NumberRule = (text) => {
  const value = text.trim() === "" ? NaN : Number(text);
  return Number.isInteger(value) && value >= RANGE.min && value <= RANGE.max
    ? { value, commit: true }
    : null;
};

/**
 * The number field of the kind with the sentence of what it binds. `onTake` is called with a number the
 * field takes, `onWrong` with whether the message of a wrong entry is to stand.
 */
export function ChestLeave({
  count,
  wrong,
  onTake,
  onWrong,
}: {
  /** The number that stands for the kind; a loaded game's number above the capacity reads as full. */
  count: number;
  wrong: boolean;
  onTake: (count: number) => void;
  onWrong: (wrong: boolean) => void;
}) {
  return (
    <div className="chest-leave">
      <div className="input-field-label" aria-hidden="true">
        {LABEL}
      </div>
      <ReactNumberField
        label={LABEL}
        number={RANGE}
        value={Math.min(count, RANGE.max)}
        rule={readLeave}
        error={wrong ? WRONG_MESSAGE : null}
        onType={() => {
          onWrong(false);
        }}
        onReject={() => {
          onWrong(true);
        }}
        onCommit={onTake}
      />
      <p className="chest-leave-note">
        Praca w obozie nie weźmie ostatnich sztuk. Wyprawy biorą bez tego
        ograniczenia.
      </p>
    </div>
  );
}
