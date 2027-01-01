import type { ItemId } from "./items.js";
import type { Gender } from "./resources.js";

/** Who one of those fed on a map is (D-1090), in the forms the sentences about them take. */
export type FedPersonDef = {
  /** The name in the nominative. */
  name: string;
  /** The grammatical gender of the name, which a verb that agrees with it takes. */
  gender: Gender;
  /** „zjadł”, „zjadła” or „zjadło”, as the gender asks. */
  ate: string;
  /** „głodny”, „głodna” or „głodne”, as the gender asks. */
  hungry: string;
  /** The group it is one of; a map holds those of one group alone. */
  group: FedGroupId;
};

export const FED_PEOPLE = {
  oldMan: {
    name: "Starzec",
    gender: "masculine",
    ate: "zjadł",
    hungry: "głodny",
    group: "wanderers",
  },
  girl: {
    name: "Dziewczynka",
    gender: "feminine",
    ate: "zjadła",
    hungry: "głodna",
    group: "wanderers",
  },
  lynx: {
    name: "Rysica",
    gender: "feminine",
    ate: "zjadła",
    hungry: "głodna",
    group: "lynxes",
  },
  lynxKitten: {
    name: "Rysiątko",
    gender: "neuter",
    ate: "zjadło",
    hungry: "głodne",
    group: "lynxes",
  },
  grandfather: {
    name: "Dziadek",
    gender: "masculine",
    ate: "zjadł",
    hungry: "głodny",
    group: "residents",
  },
  mother: {
    name: "Matka",
    gender: "feminine",
    ate: "zjadła",
    hungry: "głodna",
    group: "residents",
  },
  daughter: {
    name: "Córka",
    gender: "feminine",
    ate: "zjadła",
    hungry: "głodna",
    group: "residents",
  },
  standingTrader: {
    name: "Handlarz stojący",
    gender: "masculine",
    ate: "zjadł",
    hungry: "głodny",
    group: "traders",
  },
  sittingTrader: {
    name: "Handlarz siedzący",
    gender: "masculine",
    ate: "zjadł",
    hungry: "głodny",
    group: "traders",
  },
} as const satisfies Record<string, FedPersonDef>;

export type FedPersonId = keyof typeof FED_PEOPLE;

/** The words and the picture for those fed on one map together. */
export type FedGroupDef = {
  name: string;
  /** The file name in `assets/icons` of their picture on the drawing of the map (D-19). */
  icon: string;
  /** The noun after a count of them, as `countedName` picks it. */
  counted: { one: string; few: string; many: string };
  /** The word of being fed, in the gender the name asks. */
  wellFed: string;
  /** The fed of them in the genitive, as a sentence about their time needs it. */
  wellFedOf: string;
  /**
   * What they eat (D-1091): "asTheCharacter" for every food of a character, with the satiety it gives
   * the character, or else the things alone that stand here, each with the satiety a portion gives.
   */
  eats: "asTheCharacter" | Partial<Record<ItemId, number>>;
};

/** The words, the picture and the food of each group of those fed, by the group (D-1090, D-1093). */
export const FED_GROUPS = {
  wanderers: {
    name: "wędrowcy",
    icon: "wanderers",
    counted: { one: "wędrowiec", few: "wędrowców", many: "wędrowców" },
    wellFed: "najedzeni",
    wellFedOf: "najedzonych wędrowców",
    eats: "asTheCharacter",
  },
  lynxes: {
    name: "rysie",
    icon: "lynx",
    counted: { one: "ryś", few: "rysie", many: "rysiów" },
    wellFed: "najedzone",
    wellFedOf: "najedzonych rysiów",
    eats: { meat: 50, driedMeat: 50 },
  },
  residents: {
    name: "mieszkańcy",
    icon: "residents",
    counted: { one: "mieszkaniec", few: "mieszkańców", many: "mieszkańców" },
    wellFed: "najedzeni",
    wellFedOf: "najedzonych mieszkańców",
    eats: "asTheCharacter",
  },
  traders: {
    name: "handlarze",
    icon: "wanderers",
    counted: { one: "handlarz", few: "handlarzy", many: "handlarzy" },
    wellFed: "najedzeni",
    wellFedOf: "najedzonych handlarzy",
    eats: "asTheCharacter",
  },
} as const satisfies Record<string, FedGroupDef>;

export type FedGroupId = keyof typeof FED_GROUPS;

/** Why the walk to those fed or their feeding cannot start, the same on every map (D-380). */
export const FED_REASONS = {
  absent: "nie ma tu podopiecznych",
  atThem: "już przy podopiecznych",
  uneaten: "tego tu nie jedzą",
} as const;
