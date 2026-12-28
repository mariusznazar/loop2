/**
 * The pick of a thing an action or a condition of a rule takes as its target (D-1016, D-299): a pick
 * of more than eight things stands under a search field and the names of the kinds, one kind at a
 * time; a shorter one is one list. Nothing runs when the module is imported.
 */
import { useState } from "react";
import { ITEM_GROUPS, type ItemGroupId } from "../sim/data/item-groups.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { foldName, nameHolds } from "./name-search.js";
import { GroupPills, PickGrid, type Describe } from "./pick-grid.js";
import type { RulePickCell } from "./rule-picks.js";
import { SearchField } from "./search-field.js";

/** The most things a pick shows as one list, the greyed ones counted (D-1016). */
const PLAIN_PICK_SIZE = 8;

const groupOf = (cell: RulePickCell<string>): ItemGroupId =>
  ITEMS[cell.value as ItemId].group;

type ThingPickProps = {
  /** The name of the grid of the things for a reader of the screen. */
  label: string;
  /** The things of the pick, each cell's value the identifier of an item. */
  cells: RulePickCell<string>[];
  describe: Describe;
  onChoose: (value: string) => void;
};

/**
 * The pick of a thing. The caller keys it by the kind of the condition or of the action, so that a
 * change of that kind empties the field and shows the kind of the thing the rule then holds.
 */
export function ThingPick(props: ThingPickProps) {
  return props.cells.length > PLAIN_PICK_SIZE ? (
    <SearchedPick {...props} />
  ) : (
    <PickGrid {...props} />
  );
}

function SearchedPick({ label, cells, describe, onChoose }: ThingPickProps) {
  const [typed, setTyped] = useState("");
  /** The kind the player clicked; null to follow the thing the rule holds. */
  const [clicked, setClicked] = useState<ItemGroupId | null>(null);
  const searched = foldName(typed);
  const groups = (Object.keys(ITEM_GROUPS) as ItemGroupId[]).filter((id) =>
    cells.some((cell) => groupOf(cell) === id),
  );
  const held = cells.find((cell) => cell.chosen);
  const group =
    searched !== ""
      ? null
      : (clicked ?? (held === undefined ? groups[0] : groupOf(held)));
  // The search reads the name of the item: the label of a cell also holds its price.
  const shown = cells.filter((cell) =>
    group === null
      ? nameHolds(ITEMS[cell.value as ItemId].name, searched)
      : groupOf(cell) === group,
  );
  return (
    <div className="rule-panel-thing">
      <SearchField
        className="rule-panel-search"
        label="Szukaj rzeczy"
        hint="szukaj rzeczy"
        value={typed}
        onType={(value) => {
          setTyped(value);
          setClicked(null);
        }}
      />
      <GroupPills
        label="Rodzaje rzeczy"
        groups={groups.map((id) => ({ id, label: ITEM_GROUPS[id].label }))}
        shown={group}
        onShow={(id) => {
          setTyped("");
          setClicked(id as ItemGroupId);
        }}
      />
      {shown.length === 0 ? (
        <p className="rule-panel-nothing">
          Nic nie pasuje do „{typed.trim()}”.
        </p>
      ) : (
        <PickGrid
          key={group ?? "search"}
          label={label}
          cells={shown}
          describe={describe}
          onChoose={onChoose}
        />
      )}
    </div>
  );
}
