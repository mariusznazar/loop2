import type { ActionGroupId, ActionId } from "./actions.js";
import type { ItemId, TargetProperty } from "./items.js";
import type { Revelation } from "./revelations.js";

export type ConditionDef = {
  label: string;
  /** Present only for a condition that holds in either of two directions (D-376, D-459). */
  directions?: ConditionDirections;
  /**
   * What the condition suggests for the action of a rule just added (D-988), for each of its directions;
   * a direction left out suggests nothing.
   */
  suggests?: { plain?: ActionSuggestion; opposite?: ActionSuggestion };
  /**
   * One short sentence of when the condition holds, which holds no number that another field of the
   * data holds (D-487); the pick of the editing of a rule shows it under the name of its cell (D-486).
   */
  description: string;
  /**
   * Its place among the conditions of its group, counted up from 1; the pick orders a group by it, and
   * a tie keeps the order of the data.
   */
  place: number;
  /** The group of the pick the condition stands in; a new condition names one. */
  group: ConditionGroupId;
  /** What the condition points at, read through `conditionTarget` in action-targets.ts. */
  target: ConditionTarget;
  unit?: string;
  /**
   * Present only for a condition that takes a number: the number a new condition starts with,
   * and the range and step of the numbers it takes, counted from `min`.
   */
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  /**
   * Present only for a condition that names an item of the backpack: the item a new condition starts
   * with where the character knows it, beside its default number. Where it does not, a new condition
   * takes the first item the character knows, in the order of the items' data.
   */
  defaultItem?: ItemId;
  /**
   * The events that reveal the condition, the first that happens revealing it (D-128); absent for a
   * condition known from the start of a new game, and for one the journeys teach (`journey-opening.ts`).
   */
  revealedBy?: RevealedBy;
};

/** One revealing event, or a list of them of which any one is enough. */
export type RevealedBy = Revelation | readonly Revelation[];

/** The revealing events of an entry of the data in either form; none where it has none. */
export function revelationsOf(
  revealedBy: RevealedBy | undefined,
): readonly Revelation[] {
  if (revealedBy === undefined) return [];
  return "kind" in revealedBy ? [revealedBy] : revealedBy;
}

/** The words of the two directions of a condition, as its switch and its name write them. */
export type ConditionDirections = {
  /** The word of the direction of a condition without `opposite`. */
  plain: string;
  /** The word of the direction of a condition with `opposite`. */
  opposite: string;
  /** The direction the switch shows first. */
  first: "plain" | "opposite";
  /** The mark that joins the word to the name before it, where one does. */
  joint?: ":";
};

/**
 * What one direction of a condition suggests: the first of the actions `writes` that takes the thing the
 * condition names is written into the rule, and where none takes it the group of the pick of an action
 * opens that the first fitting row of `opens` names. A row with `holds` fits a thing whose row of the
 * items holds that property, and a row without it fits every thing and a condition that names none.
 */
export type ActionSuggestion = {
  writes?: readonly ActionId[];
  opens?: readonly {
    holds?: TargetProperty;
    group: ActionGroupId;
  }[];
};

const opens = <Group extends ActionGroupId>(group: Group) =>
  ({ opens: [{ group }] }) as const;

/** The actions that take a thing from its tile: the gathering, and the extraction of a material of its own. */
const TAKEN_FROM_TILE = ["gather", "chip"] as const;

const BELOW = {
  plain: "poniżej",
  opposite: "co najmniej",
  first: "plain",
} as const satisfies ConditionDirections;

/**
 * The groups the program editor's pick sets the conditions in, in the order it shows them (D-290);
 * a line of the pick parts them by name.
 */
export const CONDITION_GROUPS = {
  body: { label: "Ciało" },
  backpack: { label: "Plecak" },
  terrain: { label: "Teren" },
  other: { label: "Inne" },
} as const satisfies Record<string, { label: string }>;

export type ConditionGroupId = keyof typeof CONDITION_GROUPS;

/**
 * What a condition points at: a resource of the map, an item of the backpack, a place of the gear
 * the player picks, a kind of a creature's move, a land of the journeys, or nothing.
 */
export type ConditionTarget =
  | "resource"
  | "item"
  | "gear"
  | "move"
  | "land"
  | "none";

export type ConnectiveDef = {
  /** The label of its half of the switch of a list of conditions. */
  label: string;
  /** The word at the start of a line of a row of the list. */
  word: string;
};

/**
 * The two connectives of a list of conditions (D-491): „wszystkie” is AND, „którykolwiek” is OR.
 * They are no conditions, so they stand beside the closed list and not in it.
 */
export const CONNECTIVES = {
  all: { label: "wszystkie", word: "i" },
  any: { label: "którykolwiek", word: "lub" },
} as const satisfies Record<string, ConnectiveDef>;

export type ConnectiveId = keyof typeof CONNECTIVES;

/**
 * The closed list of conditions. „Tu leży” names a resource of the map, „Zapas” an item of the
 * backpack, „Miejsce wyposażenia” a place of the gear; the conditions on the campfire and on the
 * furnace name none — the simulation reads the nearest campfire or the one on the character's tile,
 * and the one furnace of the map. „Przeciwnik szykuje” names a kind of a creature's move, and
 * „Jestem w” a land.
 */
export const CONDITIONS = {
  always: {
    label: "Zawsze",
    group: "other",
    target: "none",
    description: "Spełniony zawsze.",
    place: 1,
  },
  hereBelow: {
    label: "Tu leży",
    directions: { ...BELOW, plain: "mniej niż" },
    suggests: {
      plain: { writes: ["walkTo"] },
      opposite: { writes: TAKEN_FROM_TILE },
    },
    group: "terrain",
    target: "resource",
    description: "Porównuje liczbę sztuk zasobu na kafelku postaci z liczbą.",
    place: 3,
    revealedBy: { kind: "explored" },
    unit: "szt.",
    defaultValue: 1,
    min: 0,
    max: 50,
    step: 1,
  },
  temperatureBelow: {
    label: "Temperatura",
    directions: BELOW,
    suggests: { plain: opens("fire") },
    group: "body",
    target: "none",
    description: "Porównuje temperaturę ciała postaci z liczbą.",
    place: 1,
    revealedBy: { kind: "chilled" },
    unit: "°C",
    defaultValue: 36.5,
    min: 30.0,
    max: 37.0,
    step: 0.1,
  },
  satietyBelow: {
    label: "Sytość",
    directions: BELOW,
    suggests: { plain: opens("food") },
    group: "body",
    target: "none",
    description: "Porównuje sytość postaci z liczbą.",
    place: 2,
    revealedBy: { kind: "gathered", item: "berry" },
    unit: "%",
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
  },
  // It shares the place of „Sytość”, and the tie keeps the order of the data: right after it (D-290).
  fedSatietyBelow: {
    label: "Sytość podopiecznych",
    directions: BELOW,
    suggests: { plain: opens("food") },
    group: "body",
    target: "none",
    description: "Porównuje najniższą sytość podopiecznych z liczbą.",
    place: 2,
    revealedBy: { kind: "fedEntered" },
    unit: "%",
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
  },
  natureEnergyBelow: {
    label: "Energia natury",
    directions: BELOW,
    suggests: { opposite: opens("spells") },
    group: "body",
    target: "none",
    description: "Porównuje energię natury postaci z liczbą.",
    place: 4,
    revealedBy: { kind: "lit" },
    unit: "pkt",
    defaultValue: 30,
    min: 0,
    max: 100,
    step: 1,
  },
  // It shares the place of „Energia natury”, and the tie keeps the order of the data: right after it
  // (D-290).
  staminaBelow: {
    label: "Wytrzymałość",
    directions: BELOW,
    group: "body",
    target: "none",
    description: "Porównuje w walce wytrzymałość postaci z liczbą.",
    place: 4,
    revealedBy: { kind: "attackedByAny" },
    unit: "pkt",
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
  },
  itemBelow: {
    label: "Zapas",
    directions: BELOW,
    // A thing with no recipe that lies on no tile comes from a beaten creature. No use of a thing is
    // written, since it would use the stock up before the player has finished the rule (D-989).
    suggests: {
      plain: {
        writes: TAKEN_FROM_TILE,
        // A dish that runs out is cooked again, so the cooking stands first (D-988).
        opens: [
          { holds: "dish", group: "food" },
          { holds: "recipe", group: "crafting" },
          { group: "combat" },
        ],
      },
      opposite: {
        opens: [
          { holds: "food", group: "food" },
          { holds: "fuel", group: "fire" },
          { holds: "lightable", group: "fire" },
          { holds: "fits", group: "combat" },
          { group: "crafting" },
        ],
      },
    },
    group: "backpack",
    target: "item",
    description: "Porównuje liczbę sztuk przedmiotu w plecaku z liczbą.",
    place: 1,
    revealedBy: { kind: "explored" },
    unit: "szt.",
    defaultValue: 8,
    defaultItem: "stick",
    min: 0,
    max: 50,
    step: 1,
  },
  backpackRoomBelow: {
    label: "Wolne miejsca w plecaku",
    directions: BELOW,
    suggests: { plain: opens("gather"), opposite: opens("gather") },
    group: "backpack",
    target: "none",
    description:
      "Porównuje liczbę wolnych miejsc w plecaku z liczbą, a poniżej 1 znaczy, że plecak jest pełny.",
    place: 2,
    revealedBy: { kind: "backpackFull" },
    defaultValue: 1,
    min: 0,
    max: 50,
    step: 1,
  },
  campfireLeftBelow: {
    label: "Czas palenia ogniska",
    directions: BELOW,
    suggests: { plain: opens("fire") },
    group: "terrain",
    target: "none",
    description:
      "Porównuje z liczbą, ile minut popali się jeszcze najbliższe ognisko.",
    place: 4,
    revealedBy: { kind: "campfireCrafted" },
    unit: "min",
    defaultValue: 20,
    min: 0,
    max: 120,
    step: 1,
  },
  healthBelow: {
    label: "Zdrowie",
    directions: BELOW,
    suggests: { plain: opens("combat") },
    group: "body",
    target: "none",
    description: "Porównuje zdrowie postaci z liczbą.",
    place: 3,
    revealedBy: [{ kind: "gathered", item: "moss" }, { kind: "attackedByAny" }],
    unit: "pkt",
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
  },
  opponentHealthBelow: {
    label: "Zdrowie przeciwnika",
    directions: BELOW,
    suggests: { plain: opens("combat"), opposite: opens("combat") },
    group: "other",
    target: "none",
    description: "Porównuje w walce zdrowie stworzenia z liczbą.",
    place: 1,
    revealedBy: { kind: "attackedByAny" },
    unit: "pkt",
    defaultValue: 10,
    min: 0,
    max: 100,
    step: 1,
  },
  // It shares the place of „Zdrowie przeciwnika”, and the tie keeps the order of the data: right
  // after it.
  opponentPrepares: {
    label: "Przeciwnik szykuje",
    suggests: { plain: opens("combat") },
    group: "other",
    target: "move",
    description:
      "Sprawdza w walce, jaki cios stworzenie zapowiedziało w tej turze albo czy może się bronić; „obronę” obejmuje unik i kontratak.",
    place: 1,
    revealedBy: { kind: "attackedByAny" },
  },
  awayFromCampfire: {
    label: "Ognisko tutaj",
    directions: {
      plain: "nie ma",
      opposite: "jest",
      first: "opposite",
      joint: ":",
    },
    suggests: { plain: opens("fire"), opposite: opens("fire") },
    group: "terrain",
    target: "none",
    description: "Sprawdza, czy ognisko stoi na kafelku postaci.",
    place: 5,
    revealedBy: { kind: "campfireCrafted" },
  },
  furnaceLeftBelow: {
    label: "Czas palenia pieca",
    directions: BELOW,
    suggests: { plain: opens("fire") },
    group: "terrain",
    target: "none",
    description:
      "Porównuje z liczbą, ile minut popali się jeszcze piec na mapie.",
    place: 6,
    revealedBy: { kind: "furnaceEntered" },
    unit: "min",
    defaultValue: 20,
    min: 0,
    max: 120,
    step: 1,
  },
  awayFromFurnace: {
    label: "Piec tutaj",
    directions: {
      plain: "nie ma",
      opposite: "jest",
      first: "opposite",
      joint: ":",
    },
    suggests: { plain: opens("fire"), opposite: opens("fire") },
    group: "terrain",
    target: "none",
    description: "Sprawdza, czy piec stoi na kafelku postaci.",
    place: 7,
    revealedBy: { kind: "furnaceEntered" },
  },
  campDistanceBelow: {
    label: "Odległość od obozu",
    directions: BELOW,
    suggests: { plain: opens("move"), opposite: opens("move") },
    group: "terrain",
    target: "none",
    description:
      "Porównuje z liczbą, ile kafelków dzieli w podróży postać od obozu; na mapie nigdy nie jest spełniony.",
    place: 8,
    defaultValue: 10,
    min: 0,
    max: 200,
    step: 1,
  },
  farthestBelow: {
    label: "Najdalej w tej podróży",
    directions: BELOW,
    suggests: { plain: opens("move"), opposite: opens("move") },
    group: "terrain",
    target: "none",
    description:
      "Porównuje z liczbą, jak daleko od obozu postać doszła w tej podróży; na mapie nigdy nie jest spełniony.",
    place: 9,
    defaultValue: 10,
    min: 0,
    max: 200,
    step: 1,
  },
  inLand: {
    label: "Jestem w",
    group: "terrain",
    target: "land",
    description:
      "Sprawdza, czy postać jest w wybranej krainie; zna tylko trzy krainy podróży, bez Zbocza.",
    place: 10,
  },
  emptyPlace: {
    label: "Miejsce wyposażenia",
    directions: { plain: "puste", opposite: "zajęte", first: "plain" },
    suggests: { plain: opens("combat") },
    group: "body",
    target: "gear",
    description:
      "Sprawdza, czy wybrane miejsce wyposażenia jest puste, czy zajęte.",
    place: 5,
    revealedBy: { kind: "attackedByAny" },
  },
  dishBelow: {
    label: "Działanie potrawy",
    directions: BELOW,
    suggests: { plain: opens("food") },
    group: "body",
    target: "none",
    description:
      "Porównuje z liczbą minuty, które zostały działającej potrawie; gdy żadna nie działa, jest to zero minut.",
    place: 6,
    revealedBy: { kind: "met", archetype: "cook" },
    unit: "min",
    defaultValue: 1,
    min: 0,
    max: 240,
    step: 1,
  },
  attackPossibleWithin: {
    label: "Czas do możliwej napaści",
    directions: BELOW,
    suggests: { plain: opens("combat") },
    group: "other",
    target: "none",
    description:
      "Porównuje z liczbą, za ile minut stworzenie będzie mogło napaść.",
    place: 2,
    revealedBy: { kind: "treeDiscovered", skill: "dodging" },
    unit: "min",
    defaultValue: 40,
    min: 1,
    max: 240,
    step: 1,
  },
} as const satisfies Record<string, ConditionDef>;
