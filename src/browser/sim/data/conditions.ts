import type { ItemId } from "./items.js";
import type { Revelation } from "./revelations.js";

export type ConditionDef = {
  label: string;
  /** Present only for a condition that holds in either of two directions (D-376, D-459). */
  directions?: ConditionDirections;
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
   * with where the character knows it, beside its default number. Where it does not, the program
   * editor takes the first item the character knows, in the order of the items' data.
   */
  defaultItem?: ItemId;
  /**
   * The events that reveal the condition, the first that happens revealing it (D-128); absent for a
   * condition known from the start of a new game.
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
 * the player picks, or nothing.
 */
export type ConditionTarget = "resource" | "item" | "gear" | "none";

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
 * backpack, „Miejsce wyposażenia” a place of the gear; the conditions on the campfire name none —
 * the simulation reads the nearest campfire, or the one on the character's tile.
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
  natureEnergyBelow: {
    label: "Energia natury",
    directions: BELOW,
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
  itemBelow: {
    label: "Zapas",
    directions: BELOW,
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
  awayFromCampfire: {
    label: "Ognisko tutaj",
    directions: {
      plain: "nie ma",
      opposite: "jest",
      first: "opposite",
      joint: ":",
    },
    group: "terrain",
    target: "none",
    description: "Sprawdza, czy ognisko stoi na kafelku postaci.",
    place: 5,
    revealedBy: { kind: "campfireCrafted" },
  },
  emptyPlace: {
    label: "Miejsce wyposażenia",
    directions: { plain: "puste", opposite: "zajęte", first: "plain" },
    group: "body",
    target: "gear",
    description:
      "Sprawdza, czy wybrane miejsce wyposażenia jest puste, czy zajęte.",
    place: 5,
    revealedBy: { kind: "attackedByAny" },
  },
  attackPossibleWithin: {
    label: "Czas do możliwej napaści",
    directions: BELOW,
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
