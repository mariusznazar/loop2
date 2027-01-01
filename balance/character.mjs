// The character the mode `progression` of the balance instrument builds for a reference program: the
// ranks bought from a practice, of the branches that open an action the program's rules use and of the
// passive branches it names, and the gear it names, put on from the stock brought out for it (D-438,
// D-477). The functions take the archetype of the measured character, the mage where none is given:
// a craftsman holds no practice of a skill it lacks and is given the stone for its flint where D-438
// gives it, and a cook its first lantern (D-1098). The craftsman's things the program names are made
// from that stock first, on the maps where they stand for that archetype, which for the craftsman are
// all of them save for a thing made at a place of work (`balance/craftwork.mjs`, D-982, D-1001), the
// dishes it names are cooked from that stock on the maps after the one where the cook is met (D-1292), the
// meat it takes is dressed from the carcasses of that stock (D-1352), and
// a worn one the program names an enchantment for is enchanted with a fang of the stock (D-794). What
// a program names is read by
// `balance/program-needs.mjs`. The ranks are bought with the game's `buyBranch` and the gear is put on
// with `putOnPiece`, the game's act of the screen Postać, so the character holds what a player's
// would after the same acts, and its map runs end as they end in the game (invariant
// instrument-game-agreement). Nothing here writes a file or reads the clock.

import { fitsSlot } from "../dist/browser/sim/character.js";
import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
} from "../dist/browser/sim/data/archetypes.js";
import { GEAR_SLOTS } from "../dist/browser/sim/data/gear.js";
import { ENCHANTING_PIECE } from "../dist/browser/sim/data/enchanting.js";
import { BRANCHES } from "../dist/browser/sim/data/skills.js";
import { putOnPiece } from "../dist/browser/sim/gear.js";
import { keptPieceByPiece } from "../dist/browser/sim/piece-keeping.js";
import { pieceOfKind } from "../dist/browser/sim/pieces.js";
import { buyBranch } from "../dist/browser/sim/branch-ranks.js";
import {
  enchantWith,
  existsOnMap,
  givenTo,
  isCraftsmanThing,
  isDish,
  isDressed,
  makeFromStock,
  rawListOf,
  staysUncooked,
  withinReachOfWork,
} from "./craftwork.mjs";
import { buildSkills, makeState } from "./engine.mjs";
import { isOfOre, listWithoutOre, stockWithoutOre } from "./ore-things.mjs";

/** The slots of the gear `item` fits, in the order of the data. */
export function slotsOf(item) {
  return Object.keys(GEAR_SLOTS).filter((slot) => fitsSlot(item, slot));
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
 * The skills of a character of `archetype` with `practice` ({ skillId: n }) who has bought, with the
 * game's `buyBranch`, every rank of each branch `program` needs to act and of each branch of `named`, the
 * passive branches it names, as far as the practice reaches, in its points and in the tiers its levels
 * open (D-494), and no other. The branches are
 * taken in the order of their data, each rank in turn, so an earlier one takes the points first.
 * Another archetype than the mage leaves out the practice of a skill it lacks; the practice given to a
 * mage is its own, and one of a skill it lacks is refused by name.
 */
export function skillsFor(
  program,
  practice,
  named = [],
  archetype = CREATED_ARCHETYPE,
) {
  const wanted = new Set([...neededBranches(program), ...named]);
  const held =
    archetype === CREATED_ARCHETYPE
      ? practice
      : Object.fromEntries(
          Object.entries(practice).filter(([id]) =>
            ARCHETYPES[archetype].predispositions.includes(id),
          ),
        );
  const skills = buildSkills({ practice: held }, archetype);
  let state = makeState({ skills, archetype });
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

/** Of the items of `gear`, those that stand on the map `mapId` for a character of `archetype` (D-438). */
export function gearOnMap(gear, mapId, archetype = CREATED_ARCHETYPE) {
  return gear.filter((item) => existsOnMap(item, mapId, archetype));
}

/**
 * The list a program names for the map `mapId`: its take list with one piece of each item of `gear`,
 * what does not stand on the map for a character of `archetype` left out (D-477, D-982).
 */
export function namedList(take, gear, mapId, archetype = CREATED_ARCHETYPE) {
  return stockList(take, gear).filter(({ item }) =>
    existsOnMap(item, mapId, archetype),
  );
}

/**
 * Of the things a program names, in its take list `take` or its `gear`, those that cannot be made for
 * the map `mapId`, since it does not stand after the first map with their place of work (D-1001).
 */
export function outOfReachThings(take, gear, mapId) {
  return stockList(take, gear)
    .map(({ item }) => item)
    .filter((item) => !withinReachOfWork(item, mapId));
}

/**
 * `list` without the pieces of `given`, entry by entry, and as `rest` what of `given` the list did not
 * ask for. The values given are not changed.
 */
function lessGiven(list, given) {
  const rest = new Map(given.map(({ item, count }) => [item, count]));
  const left = list.map((entry) => {
    const taken = Math.min(entry.count, rest.get(entry.item) ?? 0);
    if (taken === 0) return entry;
    rest.set(entry.item, rest.get(entry.item) - taken);
    return { ...entry, count: entry.count - taken };
  });
  return {
    list: left.filter((entry) => entry.count > 0),
    rest: [...rest].map(([item, count]) => ({ item, count })),
  };
}

/**
 * The list the stock of `namedList` is gathered for: each craftsman's thing and each dish replaced by
 * its raw ingredients, a dish that stays uncooked for the map standing as it is (D-477, D-1292), meat as
 * the carcasses it is dressed from (D-1352), and
 * for each item of `enchanted` that stands on the map, the fang its enchantment uses up, beside any
 * fang a recipe asks (D-794). What the character is given for the map (`givenTo`) the stock is not
 * asked for: a thing the list names leaves it before it is opened into its ingredients, and what is
 * left of the gift leaves the ingredients.
 */
export function rawNamedList(
  take,
  gear,
  mapId,
  enchanted = {},
  archetype = CREATED_ARCHETYPE,
) {
  const { item, count } = ENCHANTING_PIECE;
  const fangs = gearOnMap(Object.keys(enchanted), mapId, archetype).map(() => ({
    item,
    count,
  }));
  const asked = lessGiven(
    namedList(take, gear, mapId, archetype),
    givenTo(mapId, archetype),
  );
  const uncooked = asked.list.filter((each) => staysUncooked(each.item, mapId));
  const made = asked.list.filter((each) => !uncooked.includes(each));
  const raw = [...rawListOf([...made, ...fangs]), ...uncooked];
  return lessGiven(raw, asked.rest).list;
}

/** Of the items of `gear`, the craftsman's things. */
export function thingsAmong(gear) {
  return gear.filter(isCraftsmanThing);
}

/**
 * The stock with the craftsman's things and the dishes of `list` made from it, each entry up to its
 * count less the pieces `held` says the character already has (D-477).
 */
function withMade(stock, list, held) {
  const missing = list.map(({ item, count }) => ({
    item,
    count: count - held(item),
  }));
  return makeFromStock(stock, missing);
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
 * The things the instrument makes for the map `mapId` and a character of `archetype` (D-438), of those
 * a candidate on that map names in its `gear` and in the take list of its `program`: the craftsman's
 * things that stand there, the dishes cooked from the stock and the meat dressed from it.
 */
export function standingThings({ mapId, program, gear = [], archetype }) {
  return namedList(program.tripPlan.take, gear, mapId, archetype)
    .map(({ item }) => item)
    .filter(
      (item) =>
        isCraftsmanThing(item) ||
        isDressed(item) ||
        (isDish(item) && !staysUncooked(item, mapId)),
    );
}

/**
 * The state in which the character of a candidate of a fed attempt goes with its `standing` things, the
 * craftsman's things and the dishes its program names that are made for its map, as `standingThings`
 * gives them, none where it is not given (D-477): the ones it lacks, worn or in the chest, are made
 * from the chest, those of the `gear` it does not wear yet are put on, and each worn one it names an
 * enchantment for takes it (`enchantAll`). With no standing thing, the state as given.
 */
export function withThings(
  state,
  { program, gear = [], enchanted = {}, standing = [] },
) {
  const stands = (item) => standing.includes(item);
  const list = stockList(program.tripPlan.take, gear).filter(({ item }) =>
    stands(item),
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
    gear.filter((item) => stands(item) && !worn.includes(item)),
  );
  return enchantAll(dressed, enchanted);
}

/**
 * The stock with each entry of `given` added to its chest, a kind kept piece by piece also as that many
 * pieces with no wear, the last of the chest. The stock given is not changed.
 */
export function withGiven(stock, given) {
  const chest = { ...stock.chest };
  const chestPieces = [...stock.chestPieces];
  for (const { item, count } of given) {
    chest[item] = (chest[item] ?? 0) + count;
    if (!keptPieceByPiece(item)) continue;
    for (let added = 0; added < count; added += 1)
      chestPieces.push(pieceOfKind(item));
  }
  return { chest, chestPieces };
}

/**
 * What a map run of a character of `archetype` on the map `mapId` starts with. What it is given for
 * the map (`givenTo`) is put into the chest of `stock` first. Then the craftsman's things of `list`
 * and its dishes, save for one that stays uncooked for the map,
 * the list a program names for the map its stock was brought out for, are made from that stock and the
 * items of `worn`, the gear it names there, are put on from it over `gear`, the gear the caller gives
 * ({ slot: item }): the `gear` of the character with its `gearPieces`, and the `chest` counts with their
 * `chestPieces` that stay. Each item
 * goes on with the game's `putOnPiece` in the order of the list, so the piece that came first into the
 * chest is worn (D-474), with its numbers and wear, and a piece the slot held goes back to the chest.
 * An item the chest lacks leaves its slot as it was, and so does an item of a pocket where no pocket is
 * empty. Each item of `enchanted`, by item its power, that the stock put on takes it for a fang of
 * what stays (`enchantAll`). With no gear to put on, the caller's gear and the whole stock with the
 * things made. With `withoutOre`, the things of ore leave the list, the gear named and the stock first: a
 * map before may have brought one out, so the list alone would not keep them away (D-982).
 */
export function wornFromStock(
  stock,
  {
    list: named,
    gear: namedGear,
    enchanted = {},
    mapId,
    archetype = CREATED_ARCHETYPE,
    withoutOre = false,
  },
  gear,
) {
  const list = withoutOre ? listWithoutOre(named) : named;
  const worn = withoutOre
    ? namedGear.filter((item) => !isOfOre(item))
    : namedGear;
  const supplied = withGiven(
    withoutOre ? stockWithoutOre(stock) : stock,
    givenTo(mapId, archetype),
  );
  const made = withMade(
    supplied,
    list.filter(({ item }) => !staysUncooked(item, mapId)),
    (item) => supplied.chest[item] ?? 0,
  );
  if (worn.length === 0)
    return { gear, chest: made.chest, chestPieces: made.chestPieces };
  const dressed = putOnAll(
    makeState({
      gear,
      chest: made.chest,
      chestPieces: made.chestPieces,
      archetype,
    }),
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
