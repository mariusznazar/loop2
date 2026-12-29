// The end of an action of a character at the camp (D-1003, D-1004): what it takes and gives, or the
// reason it ends in nothing. All it needs is checked again and taken only now. It changes nothing
// given.
import {
  campView,
  lackOf,
  lightingRefusal,
  materialsRefusal,
  type CampStore,
  type Refusal,
} from "./camp-pick.js";
import { programMayHold } from "./camp-programs.js";
import { CAMP } from "./data/camp.js";
import type { ItemId } from "./data/items.js";
import { finishUse, type Landing } from "./landing.js";
import { burnedFirstLantern } from "./burning-pieces.js";
import { paidPractice, practiced, targetItem } from "./skills.js";
import type {
  Action,
  Backpack,
  CampCharacter,
  CampStop,
  Character,
  Chest,
  Practice,
} from "./types.js";

/**
 * The camp's shared things, the character and its entry after the end of its action, the thing it
 * made and the practice it got. `reason` says why the action ended in nothing; it is null where the
 * action took hold, and where ending in nothing is no stop of the work.
 */
export type CampLanded = {
  store: CampStore;
  character: Character;
  camp: CampCharacter;
  made: ItemId | null;
  practice: Practice;
  reason: CampStop | null;
};

/**
 * Why the action cannot take hold now, by the checks of its start; "passed" also for an action no
 * camp program holds.
 */
function endRefusal(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
  action: Action,
): Refusal {
  // A loaded save may hold any action as the one under way, the making of a sword too (D-213).
  if (!programMayHold("camp", action)) return "passed";
  switch (action.kind) {
    case "eat":
    case "feedCampfire":
      // A campfire that went out during the feeding burns again (D-69).
      return lackOf(store, action.item, 1);
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire":
      return lightingRefusal(store, character, camp, action);
    case "craft":
      return materialsRefusal(store, character, camp, action);
    default:
      return "passed";
  }
}

/**
 * The camp as the end of an action on a map reads a map run, so that the pieces taken, the flint's
 * use, the satiety of a meal and the numbers of a piece follow the rules of a map.
 */
function campLanding(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
): Landing {
  return {
    ...campView(store, character, camp),
    madeHereCounts: {},
    warmMeal: null,
    dish: null,
    burningItems: [],
    pieceRandom: camp.pieceRandom,
    flintRandom: camp.flintRandom,
    cookingRandom: camp.cookingRandom,
  };
}

/** The burning time of the campfire of the camp after the action, by the camp's numbers (D-1007). */
function campfireAfter(
  before: number,
  action: Action,
  landed: Landing,
): number {
  switch (action.kind) {
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire":
      return CAMP.lightMinutes;
    case "feedCampfire":
      return (
        before + CAMP.fuelFactor * (landed.campfires[0].minutesLeft - before)
      );
    default:
      return before;
  }
}

/** The chest with the counts of `backpack`; the very chest given where no count differs. */
function chestHolding(chest: Chest, backpack: Backpack): Chest {
  const pieces = { ...chest.pieces };
  let changed = false;
  for (const [item, count] of Object.entries(backpack) as [ItemId, number][]) {
    if (count === (pieces[item] ?? 0)) continue;
    changed = true;
    if (count > 0) pieces[item] = count;
    else delete pieces[item];
  }
  return changed ? { pieces } : chest;
}

/** The end of the action under way of `camp`, which must hold one. */
export function campLanded(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
): CampLanded {
  const { action } = camp.current!;
  const ended = { ...camp, current: null };
  const refusal = endRefusal(store, character, camp, action);
  if (refusal !== null)
    return {
      store,
      character,
      camp: ended,
      made: null,
      practice: {},
      reason: refusal === "passed" ? null : refusal,
    };
  const landed = finishUse(
    campLanding(store, character, camp),
    action,
    character.skills,
    [],
  );
  // The end of the lighting on a map takes no lantern; at the camp it wears the one of the chest.
  const carrier =
    action.kind === "lanternCampfire"
      ? burnedFirstLantern(landed.character, CAMP.lanternMinutes)
      : landed.character;
  // Only a skill the character has grows: it may feed the campfire without that of the campfire (D-560).
  const practice = Object.fromEntries(
    Object.entries(practiced({}, action.kind, targetItem(action))).filter(
      ([skill]) => Object.hasOwn(character.skills, skill),
    ),
  );
  return {
    store: {
      ...store,
      chest: chestHolding(store.chest, carrier.backpack),
      chestPieces: carrier.backpackPieces,
      campfireMinutes: campfireAfter(store.campfireMinutes, action, landed),
    },
    character: {
      ...character,
      skills: paidPractice(character.skills, practice),
    },
    camp: {
      ...ended,
      satiety: landed.body.satiety,
      natureEnergy: landed.natureEnergy,
      pieceRandom: landed.pieceRandom,
      flintRandom: landed.flintRandom,
      cookingRandom: landed.cookingRandom,
    },
    made: action.kind === "craft" ? action.item : null,
    practice,
    reason: null,
  };
}
