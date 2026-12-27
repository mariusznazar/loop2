// The things of ore of the balance instrument: which items are a material taken by extraction alone or
// are made of one, on which maps the data say that they do not count, and what is left of a program and
// of a stock without them (D-438, D-982). Both are read from the marks of the data, so a new material, a
// new thing made of it and a new marked map need no change here. Nothing here writes a file, reads the
// clock or draws a number, and the values given are not changed.

import { ITEMS } from "../dist/browser/sim/data/items.js";

/** Whether `item` is a material taken by extraction or a thing whose recipe holds one, directly or through other pieces. */
export function isOfOre(item) {
  const { extraction, recipe } = ITEMS[item];
  return (
    extraction !== undefined ||
    (recipe?.uses ?? []).some((use) => isOfOre(use.item))
  );
}

/** Whether the data of `map` say that things of ore do not count on it. */
export function leavesOutOre(map) {
  return map.withoutOreThings === true;
}

/** The entries of `list`, each naming its `item`, that are no thing of ore. */
export function listWithoutOre(list) {
  return list.filter(({ item }) => !isOfOre(item));
}

/** The `stock` with no thing of ore in its chest, neither among the counts nor among the pieces. */
export function stockWithoutOre(stock) {
  return {
    ...stock,
    chest: Object.fromEntries(
      Object.entries(stock.chest).filter(([item]) => !isOfOre(item)),
    ),
    chestPieces: stock.chestPieces.filter(({ kind }) => !isOfOre(kind)),
  };
}

/** The `program` taking no thing of ore from the chest. */
export function programWithoutOre(program) {
  const { tripPlan } = program;
  return {
    ...program,
    tripPlan: { ...tripPlan, take: listWithoutOre(tripPlan.take) },
  };
}
