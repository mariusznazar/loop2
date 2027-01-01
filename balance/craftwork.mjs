// The craftsman's things of the balance instrument (D-477): which things are the work of an archetype
// other than a given one, on which maps they stand for the measured character (D-438, D-982,
// D-1001), what a list needs raw for them, their making from a stock, the enchanting of a worn one as a mage at the
// first level does it (D-794), and what a character is given: the stone of a craftsman's flint (D-438)
// and the first lantern of a cook (D-1098). A dish is made from the stock beside them, one portion for
// the pieces its row names, with no branch, no chance and no campfire, on the maps that stand after the
// one where the player meets the cook (D-1292). The meat a list asks for is gathered as carcasses and
// dressed from them, with no branch and no chance (D-1352). Each thing is
// read from the data: it is the work of another archetype where no skill of the given archetype grows
// its making and a skill of another one does, and a craftsman's thing where some archetype cannot make
// it, which the instrument makes itself whoever is measured. Nothing here writes a file, reads the
// clock or draws a number, and the values given are not changed.

import { ACTIONS } from "../dist/browser/sim/data/actions.js";
import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
} from "../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../dist/browser/sim/data/skills.js";
import { enchanted } from "../dist/browser/sim/enchanting.js";
import { leftOnMap } from "../dist/browser/sim/map-loot.js";
import { movedToBackpack, pieceOfKind } from "../dist/browser/sim/pieces.js";
import { keptPieceByPiece } from "../dist/browser/sim/piece-keeping.js";
import { skillsGrowing } from "../dist/browser/sim/skills.js";
import { couldEverDo } from "../dist/browser/sim/understanding.js";
import { isOfOre, leavesOutOre } from "./ore-things.mjs";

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
 * Whether `item` is a craftsman's thing: one that some archetype cannot make, which in the data is
 * each thing the craftsman alone makes, and the lantern, which the mage alone makes (D-479) and the
 * reference programs of the cook take. The instrument makes it from a stock whoever is measured
 * (D-477, D-982).
 */
export function isCraftsmanThing(item) {
  return Object.keys(ARCHETYPES).some((name) => isWorkOfAnother(item, name));
}

/**
 * Whether the making of `item` is within reach of the map `mapId` (D-1001): a thing whose recipe names
 * a place of work is made only for a map that stands, in the order of the rows of `maps`, after the
 * first one that has that place; on that map the player is still to make it. Any other thing is within
 * reach of every map.
 */
export function withinReachOfWork(item, mapId, maps = MAPS) {
  const place = ITEMS[item].recipe?.workplace;
  if (place === undefined) return true;
  const order = Object.keys(maps);
  const first = order.findIndex((id) => maps[id][place] !== undefined);
  return first !== -1 && order.indexOf(mapId) > first;
}

/**
 * The first map of `maps`, in the order of its rows, on which the player has met the archetype `maker`:
 * the one whose own row places its figure, or -1 for the archetype a new account starts with, met before
 * any map.
 */
function meetingIndex(maker, maps) {
  if (maker === CREATED_ARCHETYPE) return -1;
  const meeting = Object.keys(maps).findIndex(
    (id) => maps[id].figure?.archetype === maker,
  );
  if (meeting === -1)
    throw new Error(
      `craftwork: no map of the data meets the archetype ${maker}`,
    );
  return meeting;
}

/**
 * Whether `item` stands on the map `mapId` for a character of `archetype` (D-438). A thing of ore stands
 * on no map whose data say that such things do not count there, whoever measures it (D-982). A thing of another
 * archetype stands only on a map that follows the meeting map in the order of the rows of `maps`, the
 * map whose own row places the figure of the archetype that makes the thing; a thing made at a place of
 * work stands only where `withinReachOfWork` says so, whoever measures it (D-1001); a dish that stays
 * uncooked for the map stands there for the archetype that cooks it alone (D-1292); any other thing
 * stands on every map. The archetype a new account starts with is always met, so its things follow no
 * meeting map.
 */
export function existsOnMap(item, mapId, archetype, maps = MAPS) {
  if (leavesOutOre(maps[mapId]) && isOfOre(item)) return false;
  if (!withinReachOfWork(item, mapId, maps)) return false;
  if (staysUncooked(item, mapId, maps)) return archetype === cookOf(item);
  if (!isWorkOfAnother(item, archetype)) return true;
  const meeting = meetingIndex(makerOf(item, archetype), maps);
  return Object.keys(maps).indexOf(mapId) > meeting;
}

/** Whether `item` is a dish, which a character cooks and does not craft (D-1023). */
export function isDish(item) {
  return ITEMS[item].dish !== undefined;
}

/** The archetype whose skills grow the cooking of the dish `item`. */
function cookOf(item) {
  const growers = Object.keys(ACTIONS)
    .filter((kind) => ACTIONS[kind].cooks !== undefined)
    .flatMap((kind) => skillsGrowing(kind, item));
  const cook = Object.keys(ARCHETYPES).find((name) =>
    ARCHETYPES[name].predispositions.some((skill) => growers.includes(skill)),
  );
  if (cook === undefined)
    throw new Error(`craftwork: no archetype of the data cooks ${item}`);
  return cook;
}

/**
 * Whether `item` is a dish that is not cooked from the stock for the map `mapId`: the map does not stand,
 * in the order of the rows of `maps`, after the one where the player meets the archetype that cooks it
 * (D-1292).
 */
export function staysUncooked(item, mapId, maps = MAPS) {
  if (!isDish(item)) return false;
  return Object.keys(maps).indexOf(mapId) <= meetingIndex(cookOf(item), maps);
}

/** Whether a character of `archetype` lights a fire with a flint, as its skills grow that action (D-560). */
function lightsWithFlint(archetype) {
  return skillsGrowing("flintCampfire").some((skill) =>
    ARCHETYPES[archetype].predispositions.includes(skill),
  );
}

/**
 * What a character of `archetype` is given for the map `mapId`, the only things given to a character.
 * One that lights with a flint is given one stone for it where no map before `mapId` in the order of the
 * rows of `maps` lays stone at a density above 0 (D-438). Any other is given the first tool its
 * archetype leaves in the chest as the player meets it, which for the cook is a lantern, as the game
 * does (D-541, D-1098). Else nothing.
 */
export function givenTo(mapId, archetype, maps = MAPS) {
  if (!lightsWithFlint(archetype)) {
    const { firstTool } = ARCHETYPES[archetype];
    return firstTool === undefined ? [] : [{ item: firstTool, count: 1 }];
  }
  const order = Object.keys(maps);
  const laid = order
    .slice(0, order.indexOf(mapId))
    .some((id) =>
      maps[id].resources.some(
        (resource) => resource.id === "stone" && resource.density > 0,
      ),
    );
  return laid ? [] : [{ item: "stone", count: 1 }];
}

/** The pieces one making of `item` takes: those of its recipe, or those a portion of a dish is cooked of. */
function ingredientsOf(item) {
  return ITEMS[item].recipe?.uses ?? ITEMS[item].dish.of;
}

/** Whether the instrument can make `item`: a craftsman's thing that has a recipe, or a dish. */
function canBeMade(item) {
  return (
    isDish(item) || (ITEMS[item].recipe !== undefined && isCraftsmanThing(item))
  );
}

/** The carcasses `item` is dressed from, the one that gives the fewest pieces first; none for no meat. */
function carcassesOf(item) {
  return Object.keys(ITEMS)
    .filter((carcass) => ITEMS[carcass].dressing?.item === item)
    .sort((a, b) => ITEMS[a].dressing.count - ITEMS[b].dressing.count);
}

/** Whether `item` is dressed from a carcass, as the meat is (D-1311). */
export function isDressed(item) {
  return carcassesOf(item).length > 0;
}

/**
 * Whether the runs of a character of `archetype` on the map `mapId` can win `carcass` to dress: a
 * creature of the map leaves it, and the rules of the game let the archetype dress it there, the skills
 * the map suppresses left out (D-1352, D-120).
 */
export function winsCarcass(carcass, mapId, archetype) {
  return (
    leftOnMap(mapId, carcass) &&
    couldEverDo({ kind: "dress", item: carcass }, archetype, mapId)
  );
}

/**
 * The counts of a list with its meat counted as the carcass that gives the fewest pieces of it, so that
 * the carcasses give enough, rounded up (D-1352). Such an entry is marked `forMeat`: the runs of a stock
 * bring out more than their program names for it alone, and not for a carcass a list names itself.
 */
function withCarcasses(counts) {
  const list = [];
  for (const [item, count] of counts) {
    const [carcass] = carcassesOf(item);
    if (carcass === undefined) {
      list.push({ item, count });
      continue;
    }
    const pieces = Math.ceil(count / ITEMS[carcass].dressing.count);
    list.push({
      item: carcass,
      count: pieces + (counts.get(carcass) ?? 0),
      forMeat: true,
    });
  }
  return list.filter(
    (entry) =>
      entry.forMeat ||
      !list.some((each) => each.forMeat && each.item === entry.item),
  );
}

/**
 * The list with each craftsman's thing and each dish replaced by its ingredients, opened until no such
 * thing is left, the counts of one thing added, and the meat as its carcasses (D-477, D-1292, D-1352).
 * The other entries stay.
 */
export function rawListOf(list) {
  const counts = new Map();
  const open = (item, count) => {
    if (!canBeMade(item)) {
      counts.set(item, (counts.get(item) ?? 0) + count);
      return;
    }
    for (const use of ingredientsOf(item)) open(use.item, use.count * count);
  };
  for (const { item, count } of list) open(item, count);
  return withCarcasses(counts);
}

/** The stock after one carcass it holds is dressed into `item`, or null where it holds none (D-1352). */
function dressOne({ chest, chestPieces }, item) {
  const carcass = carcassesOf(item).find((each) => (chest[each] ?? 0) > 0);
  if (carcass === undefined) return null;
  return {
    chest: {
      ...chest,
      [carcass]: chest[carcass] - 1,
      [item]: (chest[item] ?? 0) + ITEMS[carcass].dressing.count,
    },
    chestPieces,
  };
}

/**
 * The stock after one piece of `item` is made, or null where an ingredient lacks. An ingredient that
 * can itself be made and that the stock lacks is made first from its own ingredients (intermediate
 * things included), and meat it lacks is dressed from a carcass. A piece kept piece by piece stands last
 * in the chest with the numbers of the middle of its kind (`pieceOfKind`), so no chance and no branch
 * takes part.
 */
function makeOne(stock, item) {
  let state = stock;
  for (const use of ingredientsOf(item)) {
    while ((state.chest[use.item] ?? 0) < use.count) {
      const made = canBeMade(use.item)
        ? makeOne(state, use.item)
        : dressOne(state, use.item);
      if (made === null) return null;
      state = made;
    }
  }
  const chest = { ...state.chest };
  let chestPieces = state.chestPieces;
  for (const use of ingredientsOf(item)) {
    chest[use.item] -= use.count;
    chestPieces = movedToBackpack(chestPieces, [use]).chestPieces;
  }
  chest[item] = (chest[item] ?? 0) + 1;
  if (keptPieceByPiece(item)) chestPieces = [...chestPieces, pieceOfKind(item)];
  return { chest, chestPieces: [...chestPieces] };
}

/** Whether the making of `item` takes `part`, directly or through other things that can be made. */
function takesPart(item, part) {
  return (
    canBeMade(item) &&
    ingredientsOf(item).some(
      (use) => use.item === part || takesPart(use.item, part),
    )
  );
}

/**
 * The entries of `list` in the order of their making: that of the list, but a thing that goes into
 * another thing of the list after it, since the making of the other would use it up.
 */
function inMakingOrder(list) {
  const isPart = ({ item: part }) =>
    list.some(({ item }) => takesPart(item, part));
  const parts = list.filter(isPart);
  if (parts.length === 0) return list;
  return [...list.filter((entry) => !isPart(entry)), ...inMakingOrder(parts)];
}

/**
 * The stock after the craftsman's things and the dishes that the list names are made from it, in the
 * order `inMakingOrder` gives, up to each entry's count (D-477, D-1292). A thing is made while the
 * stock holds its ingredients; one short of an ingredient it is not made, and the stock keeps what it
 * holds. The meat that the list names is dressed until the stock holds its count beside the pieces the
 * given stock held (D-1352). Any other entry is not made here, and a caller leaves out a dish that
 * `staysUncooked` for its map. The stock given is not changed.
 */
export function makeFromStock(stock, list) {
  let state = {
    chest: { ...stock.chest },
    chestPieces: [...stock.chestPieces],
  };
  for (const { item, count } of inMakingOrder(list)) {
    const dressed = (stock.chest[item] ?? 0) + count;
    while (isDressed(item) && (state.chest[item] ?? 0) < dressed) {
      const next = dressOne(state, item);
      if (next === null) break;
      state = next;
    }
    if (!canBeMade(item)) continue;
    for (let made = 0; made < count; made += 1) {
      const next = makeOne(state, item);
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
