/**
 * The trip plan of a program in React (D-180, D-181): the section the program panel holds between
 * the program's name and its rules. Its row holds a collapser and the section's heading, „Plan
 * wyprawy”, or „Plan wyprawy: pusty” when both lists are empty; folded, the row holds besides the
 * words „Zabierz” and „Wynieś” with each position's item icon and count, and „czeka na komplet” where
 * the plan waits (D-179). Unfolded, the switch „Wchodź z tym, co jest” / „Czekaj na komplet” stands
 * above the lists, and each list shows its positions, each with an item select list, a count field,
 * „↑”, „↓” and „Usuń”, and „Dodaj przedmiot” below it. Every edit hands the page a whole new program through `onCommit`. The folding
 * is the component's own state, folded at the start; a click on the row opens and closes it, and so
 * does Enter on its collapser, which is a click there.
 *
 * The program panel draws the section as `TripPlanView`. A program of another identity is a new
 * section: the panel makes a new one, so a count rejected in one program's field is not shown in
 * another's. Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { isGonePart } from "../sim/gone-parts.js";
import type { ConditionNumber } from "../sim/program.js";
import type { Program, TripPlan } from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactJoinedSwitch } from "./controls/react-joined-switch.js";
import { ReactNumberField } from "./controls/react-number-field.js";
import { ReactSelectList } from "./controls/react-select-list.js";
import { goneWords } from "../sim/gone-parts.js";
import {
  positionChoices,
  readTripCount,
  rowKey,
  tripChoices,
} from "./trip-editor.js";

/** The two lists of the plan; named here, not as `keyof TripPlan`, so a key of the plan that is no list stays out. */
type Side = "take" | "bring";
/** The positions of one list: an item with its count, or a gone thing (D-547). */
type Positions = TripPlan[Side];

/** The two lists in their order, with the words the player reads for each. */
const LISTS: readonly { side: Side; label: string }[] = [
  { side: "take", label: "Zabierz" },
  { side: "bring", label: "Wynieś" },
];

/** A position's count: a safe integer from 1 up (D-181). The count field commits by `readTripCount`. */
const COUNT: ConditionNumber = {
  defaultValue: 1,
  min: 1,
  max: Number.MAX_SAFE_INTEGER,
  step: 1,
};

const EMPTY_LINE = "Plan wyprawy: pusty";
const COUNT_MESSAGE = "Wpisz liczbę całkowitą od 1.";

/** The two settings of the switch (D-179): whether a map run waits for the whole set. */
const WAIT_OPTIONS = [
  { value: false, text: "Wchodź z tym, co jest" },
  { value: true, text: "Czekaj na komplet" },
];

export type TripPlanViewProps = {
  /** The program whose plan is shown: the saved program or the copy. */
  program: Program;
  /** The items the player has found, in the order the lists offer them (D-181). */
  items: readonly ItemId[];
  /** Called with the whole new program after each edit. */
  onCommit: (program: Program) => void;
};

/** The key of a position's count field: a list and the row, which is the item or, for a gone thing, its place. */
function rejectKey(side: Side, row: string): string {
  return `${side}/${row}`;
}

/** The name of a control in the list: its side, its row or „add”, and its part. */
function slot(side: Side, row: number | "add", part: string): string {
  return `${side}/${row}/${part}`;
}

/** A copy of `keys` with `key` in it or out of it; the same set when nothing changes. */
function withKey(
  keys: ReadonlySet<string>,
  key: string,
  on: boolean,
): ReadonlySet<string> {
  if (keys.has(key) === on) return keys;
  const next = new Set(keys);
  if (on) next.add(key);
  else next.delete(key);
  return next;
}

/**
 * The row of the section, which a click anywhere on it opens and closes (D-500): the collapser, where
 * the keyboard stops, the heading and, while the section is folded, the icons of both lists and the
 * words of a plan that waits.
 */
function TripPlanLine({
  plan,
  open,
  onToggle,
}: {
  plan: TripPlan;
  open: boolean;
  onToggle: () => void;
}) {
  const empty = plan.take.length === 0 && plan.bring.length === 0;
  const heading = empty ? EMPTY_LINE : "Plan wyprawy";
  return (
    <div className="trip-plan-line collapser-row" onClick={onToggle}>
      <ReactButton kind="collapser" label={heading} expanded={open} />
      <h3 className="section-heading">{heading}</h3>
      {open || empty ? null : (
        <span className="trip-plan-icons">
          {LISTS.map(({ side, label }) => (
            <span className="trip-plan-side" key={side}>
              <span className="group-heading">{label}</span>
              {plan[side].map((entry, index) => (
                <span className="trip-plan-position" key={rowKey(entry, index)}>
                  {isGonePart(entry) ? (
                    <span className="trip-gone">{goneWords(entry.gone)}</span>
                  ) : (
                    <span
                      className="icon-mask"
                      role="img"
                      aria-label={ITEMS[entry.item].name}
                      style={
                        {
                          "--icon": `url("/icons/${ITEMS[entry.item].icon}.svg")`,
                        } as CSSProperties
                      }
                    />
                  )}
                  {entry.count}
                </span>
              ))}
            </span>
          ))}
        </span>
      )}
      {!open && plan.waitForAll ? (
        <span className="trip-plan-waiting">czeka na komplet</span>
      ) : null}
    </div>
  );
}

/** The switch of the plan, „Czekaj na komplet” standing as the key `waitForAll` of it (D-179). */
function TripWaitSwitch({
  plan,
  onChange,
}: {
  plan: TripPlan;
  onChange: (plan: TripPlan) => void;
}) {
  return (
    <ReactJoinedSwitch
      label="Wejście na mapę"
      options={WAIT_OPTIONS}
      value={plan.waitForAll === true}
      onChoose={(wait) => {
        // A click on the value in force is no change of the program.
        if (wait === (plan.waitForAll === true)) return;
        const { take, bring } = plan;
        onChange(wait ? { take, bring, waitForAll: true } : { take, bring });
      }}
    />
  );
}

/** The trip plan section, folded or unfolded; the page gives it the program and the items found. */
export function TripPlanView({ program, items, onCommit }: TripPlanViewProps) {
  // Folded at the start; a click on the row opens and closes the lists.
  const [open, setOpen] = useState(false);
  // The keys of the count fields whose text is no valid count: their message stands under them.
  const [rejected, setRejected] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  // The controls that take the focus after the next edit, the second one where the first is off.
  const focusNext = useRef<[string, string] | null>(null);
  const controls = useRef(
    new Map<string, HTMLButtonElement | HTMLSelectElement>(),
  );

  // An edit that moves or removes a control leaves the focus on the body unless the focus moves to
  // the control the edit leaves in its place, as a browser's disabled button would lose it.
  useLayoutEffect(() => {
    const wanted = focusNext.current;
    if (wanted === null) return;
    focusNext.current = null;
    const [first, second] = wanted;
    const element = controls.current.get(first);
    const target =
      element !== undefined && !element.disabled
        ? element
        : controls.current.get(second);
    target?.focus();
  });

  /** Registers a control under `name` for the focus; a control that leaves the page is removed. */
  function register(name: string) {
    return (element: HTMLButtonElement | HTMLSelectElement | null) => {
      if (element === null) controls.current.delete(name);
      else controls.current.set(name, element);
    };
  }

  function focusOn(first: string, second: string = first): void {
    focusNext.current = [first, second];
  }

  function commitList(side: Side, list: Positions): void {
    onCommit({ ...program, tripPlan: { ...program.tripPlan, [side]: list } });
  }

  // The count fields of gone things are keyed by place, so an edit that moves or removes a place
  // drops their messages rather than leave one under another thing.
  function clearGoneRejects(side: Side): void {
    setRejected(
      (keys) =>
        new Set([...keys].filter((key) => !key.startsWith(`${side}/gone/`))),
    );
  }

  function addItem(side: Side): void {
    const list = program.tripPlan[side];
    const item = tripChoices(items, list)[0];
    if (item === undefined) return;
    focusOn(slot(side, list.length, "select"));
    commitList(side, [...list, { item, count: 1 }]);
  }

  function chooseItem(side: Side, index: number, chosen: ItemId): void {
    const list = program.tripPlan[side];
    // The select is drawn anew for the new thing, so its count field loses its message with it.
    const row = rowKey(list[index], index);
    setRejected((keys) => withKey(keys, rejectKey(side, row), false));
    focusOn(slot(side, index, "select"));
    commitList(
      side,
      list.map((entry, at) =>
        at === index ? { item: chosen, count: entry.count } : entry,
      ),
    );
  }

  function changeCount(side: Side, index: number, count: number): void {
    const list = program.tripPlan[side];
    const row = rowKey(list[index], index);
    setRejected((keys) => withKey(keys, rejectKey(side, row), false));
    if (list[index].count === count) return;
    commitList(
      side,
      list.map((entry, at) => (at === index ? { ...entry, count } : entry)),
    );
  }

  function rejectCount(side: Side, row: string): void {
    setRejected((keys) => withKey(keys, rejectKey(side, row), true));
  }

  function move(side: Side, index: number, offset: number): void {
    const list = [...program.tripPlan[side]];
    const other = index + offset;
    if (other < 0 || other >= list.length) return;
    [list[index], list[other]] = [list[other], list[index]];
    clearGoneRejects(side);
    focusOn(
      slot(side, other, offset < 0 ? "up" : "down"),
      slot(side, other, "select"),
    );
    commitList(side, list);
  }

  function remove(side: Side, index: number): void {
    const list = program.tripPlan[side];
    const row = rowKey(list[index], index);
    clearGoneRejects(side);
    setRejected((keys) => withKey(keys, rejectKey(side, row), false));
    const rest = list.filter((_, at) => at !== index);
    // The focus goes to the remove button of the row that takes this one's place, or the last row's,
    // or to the add button of the list when no row is left.
    if (rest.length === 0) focusOn(slot(side, "add", "add"));
    else focusOn(slot(side, Math.min(index, rest.length - 1), "remove"));
    commitList(side, rest);
  }

  return (
    <section className="trip-plan" aria-label="Plan wyprawy">
      <TripPlanLine
        plan={program.tripPlan}
        open={open}
        onToggle={() => setOpen((on) => !on)}
      />
      {open ? (
        <TripWaitSwitch
          plan={program.tripPlan}
          onChange={(tripPlan) => onCommit({ ...program, tripPlan })}
        />
      ) : null}
      {open
        ? LISTS.map(({ side, label }) => {
            const list = program.tripPlan[side];
            return (
              <section className="trip-plan-list" key={side}>
                <h4 className="trip-plan-heading group-heading">{label}</h4>
                <ol className="trip-list">
                  {list.map((entry, index) => (
                    <li className="trip-entry" key={rowKey(entry, index)}>
                      <ReactSelectList
                        dense
                        label={`${label}: przedmiot`}
                        options={positionChoices(
                          items,
                          list,
                          entry,
                          rowKey(entry, index),
                        )}
                        value={rowKey(entry, index)}
                        selectRef={register(slot(side, index, "select"))}
                        onChange={(event) =>
                          chooseItem(side, index, event.target.value as ItemId)
                        }
                      />
                      <ReactNumberField
                        label={`${label}: liczba`}
                        number={COUNT}
                        value={entry.count}
                        rule={readTripCount}
                        error={
                          rejected.has(rejectKey(side, rowKey(entry, index)))
                            ? COUNT_MESSAGE
                            : null
                        }
                        onReject={() => rejectCount(side, rowKey(entry, index))}
                        onCommit={(count) => changeCount(side, index, count)}
                      />
                      <ReactButton
                        text="↑"
                        label={`${label}: w górę`}
                        variant="square"
                        disabled={index === 0}
                        buttonRef={register(slot(side, index, "up"))}
                        onClick={() => move(side, index, -1)}
                      />
                      <ReactButton
                        text="↓"
                        label={`${label}: w dół`}
                        variant="square"
                        disabled={index === list.length - 1}
                        buttonRef={register(slot(side, index, "down"))}
                        onClick={() => move(side, index, 1)}
                      />
                      <ReactButton
                        text="Usuń"
                        kind="destructive"
                        variant="small"
                        label={`${label}: usuń przedmiot`}
                        buttonRef={register(slot(side, index, "remove"))}
                        onClick={() => remove(side, index)}
                      />
                    </li>
                  ))}
                </ol>
                <ReactButton
                  text="Dodaj przedmiot"
                  variant="small"
                  label={`${label}: dodaj przedmiot`}
                  disabled={tripChoices(items, list).length === 0}
                  buttonRef={register(slot(side, "add", "add"))}
                  onClick={() => addItem(side)}
                />
              </section>
            );
          })
        : null}
    </section>
  );
}
