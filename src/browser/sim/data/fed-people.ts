import type { Gender } from "./resources.js";

/** Who one of those fed on a map is (D-1090), in the forms the sentences about them take. */
export type FedPersonDef = {
  /** The name in the nominative. */
  name: string;
  /** The grammatical gender of the name, which a verb that agrees with it takes. */
  gender: Gender;
  /** „zjadł” or „zjadła”, as the gender asks. */
  ate: string;
  /** „głodny” or „głodna”, as the gender asks. */
  hungry: string;
};

export const FED_PEOPLE = {
  oldMan: {
    name: "Starzec",
    gender: "masculine",
    ate: "zjadł",
    hungry: "głodny",
  },
  girl: {
    name: "Dziewczynka",
    gender: "feminine",
    ate: "zjadła",
    hungry: "głodna",
  },
} as const satisfies Record<string, FedPersonDef>;

export type FedPersonId = keyof typeof FED_PEOPLE;

/** The words and the picture for all of those fed on a map together. */
export const FED_GROUP = {
  name: "wędrowcy",
  /** The file name in `assets/icons` of their picture on the drawing of the map (D-19). */
  icon: "wanderers",
  /** The noun after a count of them, as `countedName` picks it. */
  counted: { one: "wędrowiec", few: "wędrowców", many: "wędrowców" },
  absent: "nie ma tu wędrowców",
  atThem: "już przy wędrowcach",
} as const;
