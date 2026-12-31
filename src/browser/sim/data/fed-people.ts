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
};

/** The words and the picture of each group of those fed, by the group (D-1090, D-1093). */
export const FED_GROUPS = {
  wanderers: {
    name: "wędrowcy",
    icon: "wanderers",
    counted: { one: "wędrowiec", few: "wędrowców", many: "wędrowców" },
    wellFed: "najedzeni",
    wellFedOf: "najedzonych wędrowców",
  },
  lynxes: {
    name: "rysie",
    icon: "lynx",
    counted: { one: "ryś", few: "rysie", many: "rysiów" },
    wellFed: "najedzone",
    wellFedOf: "najedzonych rysiów",
  },
} as const satisfies Record<string, FedGroupDef>;

/** Another name of the wanderers, for the view, which knows one group. */
export const FED_GROUP = FED_GROUPS.wanderers;

/** Why the walk to those fed or their feeding cannot start, the same on every map (D-380). */
export const FED_REASONS = {
  absent: "nie ma tu podopiecznych",
  atThem: "już przy podopiecznych",
} as const;
