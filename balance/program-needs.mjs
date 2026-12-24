// What a reference program names for the mode `progression` of the balance instrument beside its
// rules and its trip plan, the entry of its identifier in `REFERENCE_PROGRAM_NEEDS` of the reference
// programs file, and the refusal of what the data or a character cannot hold of it. The file stands
// apart from `balance/character.mjs` so that the functions that count the chunks of a measurement load
// no reference program: a program reaches them as their argument. Nothing here writes a file or reads
// the clock.

import { ITEMS } from "../dist/browser/sim/data/items.js";
import { BRANCHES } from "../dist/browser/sim/data/skills.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_NEEDS,
} from "../tests/sim/reference-programs.mjs";
import { slotsOf } from "./character.mjs";
import { canEnchant } from "./craftwork.mjs";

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
