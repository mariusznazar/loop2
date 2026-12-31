// The end of an action of a character at the camp (D-1003, D-1004): what it takes and gives, or the
// reason it ends in nothing. All it needs is checked again and taken only now. It changes nothing
// given.
import {
  campView,
  cookingMaterialsRefusal,
  dressingRefusalAt,
  lackOf,
  lightingRefusal,
  materialsRefusal,
  type CampStore,
  type Refusal,
} from "./camp-pick.js";
import { campMayHold, type CampAction } from "./camp-programs.js";
import { cookingLanded } from "./cooking.js";
import { CAMP } from "./data/camp.js";
import type { ItemId } from "./data/items.js";
import { madeBy } from "./action-products.js";
import { dressingLanded } from "./dressing.js";
import { finishUse, type Landing } from "./landing.js";
import { paidPractice, practiced, targetItem } from "./skills.js";
import { chestRoom } from "./trip.js";
import type {
  Backpack,
  CampCharacter,
  CampStop,
  Character,
  Chest,
  Practice,
} from "./types.js";

/**
 * The camp's shared things, the character and its entry after the end of its action, the thing it
 * made, the pieces of it that entered the chest and the practice it got. `reason` says why the action ended in nothing; it is null where the
 * action took hold, and where ending in nothing is no stop of the work.
 */
export type CampLanded = {
  store: CampStore;
  character: Character;
  camp: CampCharacter;
  made: ItemId | null;
  pieces: number;
  practice: Practice;
  reason: CampStop | null;
};

/** Why the action cannot take hold now, by the checks of its start. */
function endRefusal(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
  action: CampAction,
): Refusal {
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
    case "cookDish":
    case "cookPot":
      return cookingMaterialsRefusal(store, character, action);
    case "dress":
      return dressingRefusalAt(store, character, action);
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
    dish: camp.dish,
    burningItems: [],
    pieceRandom: camp.pieceRandom,
    flintRandom: camp.flintRandom,
    cookingRandom: camp.cookingRandom,
    dressingRandom: camp.dressingRandom,
  };
}

/** What the end of an action leaves of the camp, and how long the campfire of the camp burns then. */
type CampUse = { landed: Landing; campfireMinutes: number };

/**
 * The end of the action on the camp as `finishUse` gives it for a map run, with the burning time of the
 * campfire by the camp's numbers (D-1007). A cooking and a dressing are landed here, since the room for
 * their portions and meat is that of the chest, not of a backpack (D-1312).
 */
function landedUse(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
  action: CampAction,
): CampUse {
  const landing = campLanding(store, character, camp);
  const { campfireMinutes } = store;
  const asOnMap = () => finishUse(landing, action, character.skills, []);
  switch (action.kind) {
    case "eat":
    case "craft":
      return {
        landed: asOnMap(),
        campfireMinutes,
      };
    case "cookDish":
    case "cookPot":
      return {
        // The refusal at the end has found the pieces, so the cooking gives its landing.
        landed: cookingLanded(
          landing,
          action,
          character.skills,
          ({ backpack }) => chestRoom({ pieces: backpack }),
        )!,
        campfireMinutes,
      };
    case "dress":
      return {
        // As for a cooking, the refusal at the end has found the carcass.
        landed: dressingLanded(
          landing,
          action.item,
          character.skills,
          ({ backpack }) => chestRoom({ pieces: backpack }),
        )!,
        campfireMinutes,
      };
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire":
      return {
        landed: asOnMap(),
        campfireMinutes: CAMP.lightMinutes,
      };
    case "feedCampfire": {
      const landed = asOnMap();
      const added = landed.campfires[0].minutesLeft - campfireMinutes;
      return {
        landed,
        campfireMinutes: campfireMinutes + CAMP.fuelFactor * added,
      };
    }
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
  const nothing = (reason: CampStop | null): CampLanded => ({
    store,
    character,
    camp: ended,
    made: null,
    pieces: 0,
    practice: {},
    reason,
  });
  // A loaded save may hold any action as the one under way, the making of a sword too (D-213).
  if (!campMayHold(action)) return nothing(null);
  const refusal = endRefusal(store, character, camp, action);
  if (refusal !== null) return nothing(refusal === "passed" ? null : refusal);
  const { landed, campfireMinutes } = landedUse(store, character, camp, action);
  const { backpack, backpackPieces } = landed.character;
  const [fire] = landed.campfires;
  // Only a skill the character has grows: it may feed the campfire without that of the campfire (D-560).
  const practice = Object.fromEntries(
    Object.entries(practiced({}, action.kind, targetItem(action))).filter(
      ([skill]) => Object.hasOwn(character.skills, skill),
    ),
  );
  const made = madeBy(action)?.item ?? null;
  return {
    store: {
      ...store,
      chest: chestHolding(store.chest, backpack),
      chestPieces: backpackPieces,
      // A lighting and a feeding leave no embers, and a lighting renews the try on them, as at a campfire
      // of a map (D-1024).
      campfireMinutes,
      emberMinutesLeft: fire.emberMinutesLeft,
      embersUsed: fire.embersUsed,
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
      dressingRandom: landed.dressingRandom,
      dish: landed.dish,
    },
    made,
    pieces:
      made === null ? 0 : backpack[made] - (store.chest.pieces[made] ?? 0),
    practice,
    reason: null,
  };
}
