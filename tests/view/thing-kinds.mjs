// What a case of another part of the rule panel does with the pick of a thing that shows one kind at a
// time (D-1018): show the kind of a thing before it presses or reads its cell, or walk every kind. A
// pick of a thing that stands as one list is left as it is.
import { press } from "./page-document.mjs";
import { ITEM_GROUPS } from "../../dist/browser/sim/data/item-groups.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";

const pillsIn = (root) => [
  ...root.querySelectorAll(".rule-panel-thing .rule-panel-groups button"),
];

/** Shows the kind of the thing named `name`, its price in brackets or not, in the pick open in `root`. */
export async function showKindOf(root, name) {
  const bare = name.replace(/ \(.*\)$/, "").toLowerCase();
  const pills = pillsIn(root);
  if (pills.length === 0) return;
  const item = Object.values(ITEMS).find((each) => each.name === bare);
  if (item === undefined) return;
  const label = ITEM_GROUPS[item.group].label;
  const pill = pills.find((button) => button.textContent === label);
  if (pill !== undefined) await press(pill);
}

/** Runs `visit` with each kind of the pick open in `root` shown in turn, or once where it is one list. */
export async function inEveryKind(root, visit) {
  const labels = pillsIn(root).map((button) => button.textContent);
  if (labels.length === 0) return visit();
  for (const label of labels) {
    await press(pillsIn(root).find((button) => button.textContent === label));
    await visit();
  }
}
