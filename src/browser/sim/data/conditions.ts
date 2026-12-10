import type { ItemId } from "./items.js";
import type { Revelation } from "./revelations.js";

export type ConditionDef = {
  label: string;
  /**
   * One short sentence of when the condition holds, which holds no number that another field of the
   * data holds (D-487); the window of a rule shows it under the name of its cell (D-486).
   */
  description: string;
  /** The section of the program editor's pick the condition stands in; a new condition names one. */
  section: ConditionSectionId;
  /** Its place in that section, counted up from 1; the pick sets the section's conditions by it. */
  place: number;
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
  /** The event that reveals the condition; absent for a condition known from the start of a new game. */
  revealedBy?: Revelation;
};

/**
 * The sections the program editor's pick sets the conditions in, in the order it shows them; they
 * bear no names and a line parts them.
 */
export const CONDITION_SECTIONS = [
  "start",
  "body",
  "world",
  "opponent",
] as const;

export type ConditionSectionId = (typeof CONDITION_SECTIONS)[number];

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
 * The closed list of conditions. „Tu leży mniej niż” names a resource of the map, „Zapas poniżej” and
 * „Mam co najmniej” an item of the backpack, „Puste” a place of the gear; the conditions on the
 * campfire name none — the simulation reads the nearest campfire, or the one on the character's tile.
 */
export const CONDITIONS = {
  always: {
    label: "Zawsze",
    description: "Spełniony zawsze.",
    section: "start",
    place: 1,
  },
  hereBelow: {
    label: "Tu leży mniej niż",
    description:
      "Spełniony, gdy na kafelku postaci leży mniej sztuk zasobu, niż podano.",
    section: "world",
    place: 3,
    revealedBy: { kind: "explored" },
    unit: "szt.",
    defaultValue: 1,
    min: 0,
    max: 50,
    step: 1,
  },
  temperatureBelow: {
    label: "Temperatura poniżej",
    description: "Spełniony, gdy ciało postaci jest chłodniejsze, niż podano.",
    section: "body",
    place: 1,
    revealedBy: { kind: "chilled" },
    unit: "°C",
    defaultValue: 36.5,
    min: 30.0,
    max: 37.0,
    step: 0.1,
  },
  satietyBelow: {
    label: "Sytość poniżej",
    description: "Spełniony, gdy sytość postaci spadła poniżej podanej.",
    section: "body",
    place: 2,
    revealedBy: { kind: "gathered", item: "berry" },
    unit: "%",
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
  },
  natureEnergyBelow: {
    label: "Energia natury poniżej",
    description: "Spełniony, gdy postać ma mniej energii natury, niż podano.",
    section: "body",
    place: 4,
    revealedBy: { kind: "lit" },
    unit: "pkt",
    defaultValue: 30,
    min: 0,
    max: 100,
    step: 1,
  },
  itemBelow: {
    label: "Zapas poniżej",
    description:
      "Spełniony, gdy w plecaku jest mniej sztuk przedmiotu, niż podano.",
    section: "world",
    place: 1,
    revealedBy: { kind: "explored" },
    unit: "szt.",
    defaultValue: 8,
    defaultItem: "stick",
    min: 0,
    max: 50,
    step: 1,
  },
  itemAtLeast: {
    label: "Mam co najmniej",
    description:
      "Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.",
    section: "world",
    place: 2,
    revealedBy: { kind: "ingredientCollected" },
    unit: "szt.",
    defaultValue: 1,
    defaultItem: "stick",
    min: 1,
    max: 50,
    step: 1,
  },
  campfireLeftBelow: {
    label: "Zostało mniej niż — ognisko",
    description:
      "Spełniony, gdy najbliższemu ognisku zostało mniej minut palenia, niż podano.",
    section: "world",
    place: 4,
    revealedBy: { kind: "campfireCrafted" },
    unit: "min",
    defaultValue: 20,
    min: 0,
    max: 120,
    step: 1,
  },
  healthBelow: {
    label: "Zdrowie poniżej",
    description: "Spełniony, gdy postać ma mniej zdrowia, niż podano.",
    section: "body",
    place: 3,
    revealedBy: { kind: "attacked", creature: "wolf" },
    unit: "pkt",
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
  },
  opponentHealthBelow: {
    label: "Przeciwnik ma poniżej",
    description:
      "Spełniony w walce, gdy stworzenie ma mniej zdrowia, niż podano.",
    section: "opponent",
    place: 1,
    revealedBy: { kind: "attacked", creature: "wolf" },
    unit: "pkt",
    defaultValue: 10,
    min: 0,
    max: 100,
    step: 1,
  },
  awayFromCampfire: {
    label: "Z dala od — ognisko",
    description: "Spełniony, gdy na kafelku postaci nie stoi ognisko.",
    section: "world",
    place: 5,
    revealedBy: { kind: "campfireCrafted" },
  },
  emptyPlace: {
    label: "Puste",
    description: "Spełniony, gdy wybrane miejsce wyposażenia jest puste.",
    section: "body",
    place: 5,
    revealedBy: { kind: "attacked", creature: "wolf" },
  },
} as const satisfies Record<string, ConditionDef>;
