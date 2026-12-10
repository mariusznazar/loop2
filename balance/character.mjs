// The character the mode `progression` of the balance instrument builds for a reference program: the
// ranks bought from a practice, of the branches that open an action the program's rules use and of the
// passive branches it names, and the gear it names, put on from the stock brought out for it (D-438,
// D-477). What a program names stands in `REFERENCE_PROGRAM_NEEDS` of the reference programs file,
// by the program's identifier. The ranks are bought with the game's `buyBranch` and the gear is put on
// with `putOnPiece`, the game's act of the screen Postać, so the character holds what a player's
// would after the same acts, and its map runs end as they end in the game (invariant
// instrument-game-agreement). Nothing here writes a file or reads the clock.

import { fitsSlot } from "../dist/browser/sim/character.js";
import { GEAR_SLOTS } from "../dist/browser/sim/data/gear.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { BRANCHES } from "../dist/browser/sim/data/skills.js";
import { putOnPiece } from "../dist/browser/sim/gear.js";
import { buyBranch } from "../dist/browser/sim/skills.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_NEEDS,
} from "../tests/sim/reference-programs.mjs";
import { buildSkills, makeState } from "./engine.mjs";

/**
 * What the reference program `programId` names beside its rules and its trip plan: `branches`, the
 * passive branches it needs, and `gear`, the items it wears, each list empty where it names none.
 */
export function needsOf(programId) {
  const { branches = [], gear = [] } = REFERENCE_PROGRAM_NEEDS[programId] ?? {};
  return { branches, gear };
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
 * Refuses needs named for what is no reference program, a branch or an item the data lack, and gear
 * that the slots of a character cannot hold at once, an item that fits no slot among it.
 */
export function checkNeeds() {
  for (const programId of Object.keys(REFERENCE_PROGRAM_NEEDS)) {
    if (!Object.hasOwn(REFERENCE_PROGRAMS, programId))
      throw new Error(`progression: no reference program ${programId}`);
    const { branches, gear } = needsOf(programId);
    for (const branchId of branches)
      if (!Object.hasOwn(BRANCHES, branchId))
        throw new Error(`progression: no branch ${branchId}`);
    checkGear(programId, gear);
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

/**
 * What a map run starts with once the items of `worn`, the gear a program names, are put on from
 * `stock` over `gear`, the gear the caller gives ({ slot: item }): the `gear` of the character with its
 * `gearPieces`, and the `chest` counts with their `chestPieces` that stay. Each item goes on with the
 * game's `putOnPiece` in the order of the list, so the piece that came first into the chest is worn
 * (D-474), with its numbers and wear, and a piece the slot held goes back to the chest. An item the
 * chest lacks leaves its slot as it was, and so does an item of a pocket where no pocket is empty.
 * With no gear named, the caller's gear and the whole stock.
 */
export function wornFromStock(stock, worn, gear) {
  if (worn.length === 0)
    return { gear, chest: stock.chest, chestPieces: stock.chestPieces };
  let state = makeState({
    gear,
    chest: stock.chest,
    chestPieces: stock.chestPieces,
  });
  const characterId = state.team.characters[0].id;
  for (const item of worn) {
    const slot = slotFor(state, item);
    if (slot !== undefined)
      state = putOnPiece(state, characterId, slot, item).state;
  }
  const [character] = state.team.characters;
  return {
    gear: character.gear,
    gearPieces: character.gearPieces,
    chest: state.team.chest.pieces,
    chestPieces: state.team.chestPieces,
  };
}
