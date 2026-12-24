// The character the mode `progression` of the balance instrument builds for a reference program: the
// ranks bought from a practice, of the branches that open an action the program's rules use and of the
// passive branches it names, and the gear it names, put on from the stock brought out for it (D-438,
// D-477). The craftsman's things the program names are made from that stock first, on the maps where
// they stand (`balance/craftwork.mjs`), and a worn one the program names an enchantment for is
// enchanted with a fang of the stock (D-794). What a program names stands in `REFERENCE_PROGRAM_NEEDS` of
// the reference programs file, by the program's identifier. The ranks are bought with the game's `buyBranch` and the gear is put on
// with `putOnPiece`, the game's act of the screen Postać, so the character holds what a player's
// would after the same acts, and its map runs end as they end in the game (invariant
// instrument-game-agreement). Nothing here writes a file or reads the clock.

import { fitsSlot } from "../dist/browser/sim/character.js";
import { CREATED_ARCHETYPE } from "../dist/browser/sim/data/archetypes.js";
import { GEAR_SLOTS } from "../dist/browser/sim/data/gear.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { ENCHANTING_PIECE } from "../dist/browser/sim/data/enchanting.js";
import { BRANCHES } from "../dist/browser/sim/data/skills.js";
import { putOnPiece } from "../dist/browser/sim/gear.js";
import { buyBranch } from "../dist/browser/sim/skills.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_NEEDS,
} from "../tests/sim/reference-programs.mjs";
import {
  canEnchant,
  enchantWith,
  existsOnMap,
  isWorkOfAnother,
  makeFromStock,
  rawListOf,
} from "./craftwork.mjs";
import { buildSkills, makeState } from "./engine.mjs";

/**
 * What the reference program `programId` names beside its rules and its trip plan: `branches`, the
 * passive branches it needs, `gear`, the items it wears, and `enchanted`, the power put into each
 * item of the gear it names one for, by item; each empty where it names none.
 */
export function needsOf(programId) {
  const {
    branches = [],
    gear = [],
    enchanted = {},
  } = REFERENCE_PROGRAM_NEEDS[programId] ?? {};
  return { branches, gear, enchanted };
}

/** The slots of the gear `item` fits, in the order of the data. */
function slotsOf(item) {
  return Object.keys(GEAR_SLOTS).filter((slot) => fitsSlot(item, slot));
}

/** Refuses an item of `gear`, the gear `programId` names, that the data lack or that no slot is left for. */
function checkGear(programId, gear) {
  const filled = new Set();
  for (const item of gear) {
    if (!Object.hasOwn(ITEMS, item))
      throw new Error(`progression: no item ${item}`);
    const slot = slotsOf(item).find((each) => !filled.has(each));
    if (slot === undefined)
      throw new Error(
        `progression: no slot of the gear of ${programId} is left for ${item}`,
      );
    filled.add(slot);
  }
}

/**
 * Refuses an enchantment of `programId` of an item outside its `gear`, and one that a mage at the
 * first level cannot put into the item (D-794).
 */
function checkEnchanted(programId, gear, enchanted) {
  for (const [item, power] of Object.entries(enchanted)) {
    if (!gear.includes(item))
      throw new Error(
        `progression: ${programId} enchants ${item}, which is not in its gear`,
      );
    if (!canEnchant(item, power))
      throw new Error(
        `progression: a mage at the first level cannot put ${power} into ${item}, which ${programId} names`,
      );
  }
}

/**
 * Refuses needs named for what is no reference program, a branch or an item the data lack, gear that
 * the slots of a character cannot hold at once, an item that fits no slot among it, and what
 * `checkEnchanted` refuses of its enchantments.
 */
export function checkNeeds() {
  for (const programId of Object.keys(REFERENCE_PROGRAM_NEEDS)) {
    if (!Object.hasOwn(REFERENCE_PROGRAMS, programId))
      throw new Error(`progression: no reference program ${programId}`);
    const { branches, gear, enchanted } = needsOf(programId);
    for (const branchId of branches)
      if (!Object.hasOwn(BRANCHES, branchId))
        throw new Error(`progression: no branch ${branchId}`);
    checkGear(programId, gear);
    checkEnchanted(programId, gear, enchanted);
  }
}

/**
 * The branches a program needs to act: those whose effect opens an action the program's rules use. A
 * program that uses such an action does nothing with it before the character has bought the branch.
 */
export function neededBranches(program) {
  const used = new Set(
    program.groups.flatMap((group) =>
      group.rules.map((rule) => rule.action.kind),
    ),
  );
  return Object.entries(BRANCHES)
    .filter(
      ([, branch]) =>
        branch.effect.kind === "action" && used.has(branch.effect.action),
    )
    .map(([branchId]) => branchId);
}

/**
 * The skills of a character with `practice` ({ skillId: n }) who has bought, with the game's
 * `buyBranch`, every rank of each branch `program` needs to act and of each branch of `named`, the
 * passive branches it names, as far as the practice reaches, in its points and in the tiers its levels
 * open (D-494), and no other. The branches are
 * taken in the order of their data, each rank in turn, so an earlier one takes the points first.
 */
export function skillsFor(program, practice, named = []) {
  const wanted = new Set([...neededBranches(program), ...named]);
  let state = makeState({ skills: buildSkills({ practice }) });
  const [character] = state.team.characters;
  for (const branchId of Object.keys(BRANCHES).filter((id) => wanted.has(id))) {
    for (;;) {
      const bought = buyBranch(state, character.id, branchId).state;
      if (bought === state) break;
      state = bought;
    }
  }
  return state.team.characters[0].skills;
}

/** The take list `take` with one piece of each item of `gear` added, an item the list names counted once more. */
export function stockList(take, gear) {
  const list = take.map((entry) => ({ ...entry }));
  for (const item of gear) {
    const entry = list.find((each) => each.item === item);
    if (entry) entry.count += 1;
    else list.push({ item, count: 1 });
  }
  return list;
}

/**
 * The slot `item` of a program's gear goes to on the character of `state`: the one slot it fits, or
 * where it fits several, as an item of a pocket does, the first of them that is empty; undefined where
 * none of those is.
 */
function slotFor(state, item) {
  const slots = slotsOf(item);
  const [character] = state.team.characters;
  return slots.length === 1
    ? slots[0]
    : slots.find((slot) => character.gear[slot] === null);
}

/** The state once the items of `worn` are put on from its chest, in their order, with the game's `putOnPiece`. */
function putOnAll(state, worn) {
  const characterId = state.team.characters[0].id;
  let next = state;
  for (const item of worn) {
    const slot = slotFor(next, item);
    if (slot !== undefined)
      next = putOnPiece(next, characterId, slot, item).state;
  }
  return next;
}

/** Whether `item` is a craftsman's thing: the work of another archetype than the measured character's. */
function isThing(item) {
  return isWorkOfAnother(item, CREATED_ARCHETYPE);
}

/** Whether `item` stands on the map `mapId` for the measured character (D-438). */
function standsOn(item, mapId) {
  return existsOnMap(item, mapId, CREATED_ARCHETYPE);
}

/** Of the items of `gear`, those that stand on the map `mapId`. */
export function gearOnMap(gear, mapId) {
  return gear.filter((item) => standsOn(item, mapId));
}

/**
 * The list a program names for the map `mapId`: its take list with one piece of each item of `gear`,
 * the craftsman's things left out where they do not stand on the map (D-477).
 */
export function namedList(take, gear, mapId) {
  return stockList(take, gear).filter(({ item }) => standsOn(item, mapId));
}

/**
 * The list the stock of `namedList` is gathered for: each craftsman's thing replaced by its raw
 * ingredients (D-477), and for each item of `enchanted` that stands on the map, the fang its
 * enchantment uses up, beside any fang a recipe asks (D-794).
 */
export function rawNamedList(take, gear, mapId, enchanted = {}) {
  const { item, count } = ENCHANTING_PIECE;
  const fangs = gearOnMap(Object.keys(enchanted), mapId).map(() => ({
    item,
    count,
  }));
  return rawListOf(
    [...namedList(take, gear, mapId), ...fangs],
    CREATED_ARCHETYPE,
  );
}

/** Of the items of `gear`, the craftsman's things. */
export function thingsAmong(gear) {
  return gear.filter(isThing);
}

/**
 * The stock with the craftsman's things of `list` made from it, each entry up to its count less the
 * pieces `held` says the character already has (D-477).
 */
function withMade(stock, list, held) {
  const missing = list.map(({ item, count }) => ({
    item,
    count: count - held(item),
  }));
  return makeFromStock(stock, missing, CREATED_ARCHETYPE);
}

/**
 * The state once each power of `enchanted`, by item, is put into the worn piece of its item with a fang
 * of the chest, in their order; an item not worn, or with no fang left for it, stays as it was (D-794).
 */
function enchantAll(state, enchanted) {
  return Object.entries(enchanted).reduce((next, [item, power]) => {
    const { chest, characters } = next.team;
    const made = enchantWith(characters[0], chest.pieces, item, power);
    if (made === null) return next;
    const team = {
      ...next.team,
      chest: { ...chest, pieces: made.chest },
      characters: [{ ...characters[0], gearPieces: made.gearPieces }],
    };
    return { ...next, team };
  }, state);
}

/**
 * The state in which the character of a candidate of a fed attempt goes with the craftsman's things
 * its program names, those of its `gear` and of its take list (D-477): the ones it lacks, worn or in
 * the chest, are made from the chest, those of the gear it does not wear yet are put on, and each
 * worn one it names an enchantment for takes it (`enchantAll`). On the meeting map and before it, and
 * for a program that names none, the state as given.
 */
export function withThings(
  state,
  { mapId, program, gear = [], enchanted = {} },
) {
  const things = thingsAmong(gear);
  const list = namedList(program.tripPlan.take, things, mapId).filter(
    ({ item }) => isThing(item),
  );
  if (list.length === 0) return state;
  const worn = Object.values(state.team.characters[0].gear);
  const { chest } = state.team;
  const made = withMade(
    { chest: chest.pieces, chestPieces: state.team.chestPieces },
    list,
    (item) =>
      (chest.pieces[item] ?? 0) + worn.filter((each) => each === item).length,
  );
  const team = {
    ...state.team,
    chest: { ...chest, pieces: made.chest },
    chestPieces: made.chestPieces,
  };
  const dressed = putOnAll(
    { ...state, team },
    gearOnMap(things, mapId).filter((item) => !worn.includes(item)),
  );
  return enchantAll(dressed, enchanted);
}

/**
 * What a map run starts with once the craftsman's things of `list`, the list a program names for the
 * map its stock was brought out for, are made from `stock` and the items of `worn`, the gear it names
 * there, are put on from it over `gear`, the gear the caller gives ({ slot: item }): the `gear` of the
 * character with its `gearPieces`, and the `chest` counts with their `chestPieces` that stay. Each item
 * goes on with the game's `putOnPiece` in the order of the list, so the piece that came first into the
 * chest is worn (D-474), with its numbers and wear, and a piece the slot held goes back to the chest.
 * An item the chest lacks leaves its slot as it was, and so does an item of a pocket where no pocket is
 * empty. Each item of `enchanted`, by item its power, that the stock put on takes it for a fang of
 * what stays (`enchantAll`). With no gear to put on, the caller's gear and the whole stock with the
 * things made.
 */
export function wornFromStock(
  stock,
  { list, gear: worn, enchanted = {} },
  gear,
) {
  const made = withMade(stock, list, (item) => stock.chest[item] ?? 0);
  if (worn.length === 0)
    return { gear, chest: made.chest, chestPieces: made.chestPieces };
  const dressed = putOnAll(
    makeState({ gear, chest: made.chest, chestPieces: made.chestPieces }),
    worn,
  );
  const fromStock = Object.entries(enchanted).filter(
    ([item]) => worn.includes(item) && made.chest[item] > 0,
  );
  const state = enchantAll(dressed, Object.fromEntries(fromStock));
  const [character] = state.team.characters;
  return {
    gear: character.gear,
    gearPieces: character.gearPieces,
    chest: state.team.chest.pieces,
    chestPieces: state.team.chestPieces,
  };
}
