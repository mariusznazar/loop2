// The craftsman's things of the balance instrument (D-477): which things are the work of an archetype
// other than the measured one, on which maps they stand (D-438), what a list needs raw for them, and
// their making from a stock, and the enchanting of a worn one as a mage at the first level does it
// (D-794). Each thing is read from the data: it is the work of another archetype where no skill of the
// measured archetype grows its making and a skill of another one does. Nothing here writes a file,
// reads the clock or draws a number, and the values given are not changed.

import { ACTIONS } from "../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../dist/browser/sim/data/skills.js";
import { enchanted } from "../dist/browser/sim/enchanting.js";
import {
  keptPieceByPiece,
  movedToBackpack,
  pieceOfKind,
} from "../dist/browser/sim/pieces.js";
import { skillsGrowing } from "../dist/browser/sim/skills.js";

/** The archetype other than `archetype` whose skills grow the making of `item`, or undefined. */
function makerOf(item, archetype) {
  const growers = skillsGrowing("craft", item);
  return Object.keys(ARCHETYPES).find(
    (name) =>
      name !== archetype &&
      ARCHETYPES[name].predispositions.some((skill) => growers.includes(skill)),
  );
}

/** Whether `item` is the work of another archetype than `archetype` (D-477). */
export function isWorkOfAnother(item, archetype) {
  const growers = skillsGrowing("craft", item);
  const mine = ARCHETYPES[archetype].predispositions;
  if (growers.some((skill) => mine.includes(skill))) return false;
  return makerOf(item, archetype) !== undefined;
}

/**
 * Whether `item` stands on the map `mapId` (D-438). A thing of another archetype stands only on a map
 * that follows the meeting map in the order of the rows of `maps`, the map whose own row places the
 * figure of the archetype that makes the thing; any other thing stands on every map.
 */
export function existsOnMap(item, mapId, archetype, maps = MAPS) {
  if (!isWorkOfAnother(item, archetype)) return true;
  const maker = makerOf(item, archetype);
  const order = Object.keys(maps);
  const meeting = order.find((id) => maps[id].figure?.archetype === maker);
  if (meeting === undefined)
    throw new Error(
      `craftwork: no map of the data meets the archetype ${maker}`,
    );
  return order.indexOf(mapId) > order.indexOf(meeting);
}

/**
 * The list with each thing of another archetype replaced by its ingredients by its recipe, opened
 * until no such thing is left, and the counts of one thing added (D-477). The other entries stay.
 */
export function rawListOf(list, archetype) {
  const counts = new Map();
  const open = (item, count) => {
    const recipe = ITEMS[item].recipe;
    if (recipe === undefined || !isWorkOfAnother(item, archetype)) {
      counts.set(item, (counts.get(item) ?? 0) + count);
      return;
    }
    for (const use of recipe.uses) open(use.item, use.count * count);
  };
  for (const { item, count } of list) open(item, count);
  return [...counts].map(([item, count]) => ({ item, count }));
}

/** Whether `item` is a thing of another archetype that has a recipe, so that the making can make it. */
function canBeMade(item, archetype) {
  return ITEMS[item].recipe !== undefined && isWorkOfAnother(item, archetype);
}

/**
 * The stock after one piece of `item` is made, or null where an ingredient lacks. An ingredient of
 * another archetype that the stock lacks is made first from its own ingredients (intermediate things
 * included). A piece kept piece by piece stands last in the chest with the numbers of the middle of
 * its kind (`pieceOfKind`), so no chance and no branch takes part.
 */
function makeOne(stock, item, archetype) {
  let state = stock;
  for (const use of ITEMS[item].recipe.uses) {
    while ((state.chest[use.item] ?? 0) < use.count) {
      const made = canBeMade(use.item, archetype)
        ? makeOne(state, use.item, archetype)
        : null;
      if (made === null) return null;
      state = made;
    }
  }
  const chest = { ...state.chest };
  let chestPieces = state.chestPieces;
  for (const use of ITEMS[item].recipe.uses) {
    chest[use.item] -= use.count;
    chestPieces = movedToBackpack(chestPieces, [use]).chestPieces;
  }
  chest[item] = (chest[item] ?? 0) + 1;
  if (keptPieceByPiece(item)) chestPieces = [...chestPieces, pieceOfKind(item)];
  return { chest, chestPieces: [...chestPieces] };
}

/**
 * The stock after the things of another archetype that the list names are made from it, in the order
 * of the list, up to each entry's count (D-477). A thing is made while the stock holds its ingredients;
 * one short of an ingredient it is not made, and the stock keeps what it holds. An entry that is no
 * thing of another archetype with a recipe is not made here. The stock given is not changed.
 */
export function makeFromStock(stock, list, archetype) {
  let state = {
    chest: { ...stock.chest },
    chestPieces: [...stock.chestPieces],
  };
  for (const { item, count } of list) {
    if (!canBeMade(item, archetype)) continue;
    for (let made = 0; made < count; made += 1) {
      const next = makeOne(state, item, archetype);
      if (next === null) break;
      state = next;
    }
  }
  return state;
}

/** The action „Zaklnij” that puts in `power` and that no branch opens, or undefined (D-794). */
function firstLevelAction(power) {
  const opened = Object.values(BRANCHES).map(({ effect }) =>
    effect.kind === "action" ? effect.action : undefined,
  );
  return Object.keys(ACTIONS).find(
    (kind) => ACTIONS[kind].enchants === power && !opened.includes(kind),
  );
}

/** Whether a mage at the first level can put `power` into a piece of `item` (D-794). */
export function canEnchant(item, power) {
  const kind = firstLevelAction(power);
  return (
    kind !== undefined &&
    ITEMS[item][ACTIONS[kind].itemTargets.property] !== undefined
  );
}

/**
 * The `gearPieces` of a character and the `chest` counts once `power` is put into its worn piece of
 * `item` with the fang of the chest, by the game's own `enchanted`, as a mage with no branch does it;
 * null where the chest lacks the fang or the piece is not worn or takes no power. `power` is one
 * `canEnchant` allows.
 */
export function enchantWith({ gear, gearPieces }, chest, item, power) {
  const made = enchanted(
    { gear, gearPieces, backpack: chest, skills: {} },
    { kind: firstLevelAction(power), item },
  );
  return made && { gearPieces: made.gearPieces, chest: made.backpack };
}
