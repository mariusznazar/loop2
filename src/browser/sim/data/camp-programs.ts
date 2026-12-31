import type { ActionId, ActionDef } from "./actions.js";
import { BALANCE } from "./balance.js";
import type {
  CONDITIONS,
  ConditionDef,
  ConditionGroupId,
} from "./conditions.js";
import type { ItemId } from "./items.js";

/**
 * What a condition or an action of a camp program has otherwise than on a map: the character has no
 * backpack at the camp and stands on no tile, so the words name the chest and the camp.
 */
type CampCondition = Partial<
  Pick<ConditionDef, "label" | "description" | "max">
>;
type CampAction = Partial<Pick<ActionDef, "description">>;

/** The name a new camp program takes, a number after it from the second on. */
export const CAMP_PROGRAM_NAME = "Obóz";

/**
 * The closed list of actions of a camp program, in the order in which „+ reguła” looks for the first
 * discovered one; what a row leaves out stands as `ACTIONS` gives it.
 */
export const CAMP_ACTIONS = {
  eat: {},
  lightCampfire: { description: "Zapala ognisko w obozie czarem Płomyk." },
  flintCampfire: { description: "Zapala ognisko w obozie krzesiwem." },
  lanternCampfire: { description: "Zapala ognisko w obozie latarenką." },
  feedCampfire: {
    description:
      "Dokłada opał do ogniska w obozie. Czas palenia nie ma górnej granicy, więc reguła „Zawsze → Zasil” włoży w ognisko cały opał, którego nie zostawisz w skrzynce.",
  },
  craft: {
    description: "Wytwarza przedmiot z rzeczy w skrzynce według jego przepisu.",
  },
  cookDish: {
    description:
      "Gotuje jedną porcję potrawy przy ognisku w obozie ze składników ze skrzynki; potrawa trafia do skrzynki.",
  },
  cookPot: {
    description:
      "Gotuje trzy porcje potrawy w dużym garnku przy ognisku w obozie ze składników ze skrzynki; porcje trafiają do skrzynki.",
  },
  dress: {
    description:
      "Oprawia tuszę ze skrzynki na mięso, które trafia do skrzynki.",
  },
} as const satisfies Partial<Record<ActionId, CampAction>>;

/**
 * The closed list of conditions of a camp program; what a row leaves out stands as `CONDITIONS` gives
 * it. A stock is that of the chest, so its number goes up to the pieces the chest holds.
 */
export const CAMP_CONDITIONS = {
  always: {},
  satietyBelow: {},
  natureEnergyBelow: {},
  itemBelow: {
    label: "Zapas w skrzynce",
    description: "Porównuje liczbę sztuk przedmiotu w skrzynce z liczbą.",
    max: BALANCE.chestCapacity,
  },
  campfireLeftBelow: {
    description:
      "Porównuje z liczbą, ile minut popali się jeszcze ognisko w obozie.",
    max: 1440,
  },
  dishBelow: {},
} as const satisfies Partial<Record<keyof typeof CONDITIONS, CampCondition>>;

/** The label of a group of conditions of a camp program, where it is another than on a map. */
export const CAMP_CONDITION_GROUPS = {
  backpack: { label: "Skrzynka" },
} as const satisfies Partial<Record<ConditionGroupId, { label: string }>>;

/** The rule a new camp program holds once the player has discovered all it names. */
export const CAMP_FIRST_RULE: {
  condition: { kind: "satietyBelow"; value: number };
  action: { kind: "eat"; item: ItemId };
} = {
  condition: { kind: "satietyBelow", value: 30 },
  action: { kind: "eat", item: "berry" },
};
