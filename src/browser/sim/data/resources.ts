/** The grammatical gender of a name in Polish, „plural” for a name with no singular. */
export type Gender = "masculine" | "feminine" | "neuter" | "plural";

export type ResourceDef = {
  /** Name shown to the player: the nominative singular, as it follows "1" in a price. */
  name: string;
  /** The grammatical gender of the name, which a verb that agrees with it takes. */
  gender: Gender;
  /** The accusative of the name, as it follows „bierze” and „zakłada”. */
  accusative: string;
  /**
   * The instrumental of the name; the paragraph of a fight names the weapon of a blow or a throw by
   * it.
   */
  instrumental: string;
  /** The genitive of the name, as it follows „za mało”. */
  genitive: string;
  /**
   * The plural forms of the name, for a count: `few` follows 2 to 4 (and 22 to 24, and so on, but
   * not 12 to 14), `many` follows 0, 5 and more, 12 to 14 and every count not covered by `few`.
   */
  plural: { few: string; many: string };
  /** File name in assets/icons, without the extension. */
  icon: string;
  /**
   * Title of the icon, as its page on game-icons.net gives it; the section of credits names it.
   * Icon titles are game content, so they stand here in the data, not in the view's credits.ts:
   * content-identifiers keeps the names of resources out of the view, and a title such as
   * "Wood stick icon" holds the resource identifier `stick` as a word.
   */
  iconTitle: string;
  /**
   * One short sentence of what the thing is and what it is for, one of its words, so the item of this
   * resource takes it from here as it takes its name (D-444). It holds no number and no origin that
   * another field of the data holds (D-487).
   */
  description: string;
};

export const RESOURCES = {
  stick: {
    name: "patyk",
    gender: "masculine",
    accusative: "patyk",
    instrumental: "patykiem",
    genitive: "patyka",
    plural: { few: "patyki", many: "patyków" },
    icon: "wood-stick",
    iconTitle: "Wood stick icon",
    description: "Sucha gałązka: paliwo do ognia i najprostsza broń.",
  },
  berry: {
    name: "jagoda",
    gender: "feminine",
    accusative: "jagodę",
    instrumental: "jagodą",
    genitive: "jagody",
    plural: { few: "jagody", many: "jagód" },
    icon: "berry-bush",
    iconTitle: "Berry bush icon",
    description: "Leśny owoc, który postać może zjeść, gdy jest głodna.",
  },
  moss: {
    name: "mech",
    gender: "masculine",
    accusative: "mech",
    instrumental: "mchem",
    genitive: "mchu",
    plural: { few: "mchy", many: "mchów" },
    icon: "fern",
    iconTitle: "Fern icon",
    description: "Miękki leśny mech, materiał do opatrywania ran.",
  },
  fiber: {
    name: "włókno",
    gender: "neuter",
    accusative: "włókno",
    instrumental: "włóknem",
    genitive: "włókna",
    plural: { few: "włókna", many: "włókien" },
    icon: "flax",
    iconTitle: "Flax icon",
    description: "Włókna roślin, materiał do wiązania i do ubrań.",
  },
  stone: {
    name: "kamień",
    gender: "masculine",
    accusative: "kamień",
    instrumental: "kamieniem",
    genitive: "kamienia",
    plural: { few: "kamienie", many: "kamieni" },
    icon: "rock",
    iconTitle: "Rock icon",
    description: "Twardy kamień, materiał do narzędzi i broni.",
  },
  mushroom: {
    name: "grzyb",
    gender: "masculine",
    accusative: "grzyba",
    instrumental: "grzybem",
    genitive: "grzyba",
    plural: { few: "grzyby", many: "grzybów" },
    icon: "mushrooms",
    iconTitle: "Mushrooms icon",
    description: "Jadalny leśny grzyb na szybki posiłek.",
  },
  herb: {
    name: "zioło",
    gender: "neuter",
    accusative: "zioło",
    instrumental: "ziołem",
    genitive: "zioła",
    plural: { few: "zioła", many: "ziół" },
    icon: "herbs-bundle",
    iconTitle: "Herbs bundle icon",
    description: "Lecznicze zioło, materiał do okładów na rany.",
  },
  ore: {
    name: "ruda",
    gender: "feminine",
    accusative: "rudę",
    instrumental: "rudą",
    genitive: "rudy",
    plural: { few: "rudy", many: "rud" },
    icon: "ore-lump",
    iconTitle: "Ore icon",
    description: "Twarda ruda, którą ze skały odłupuje tylko kilof.",
  },
} as const satisfies Record<string, ResourceDef>;

export type ResourceId = keyof typeof RESOURCES;
