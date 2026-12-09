export type ResourceDef = {
  /** Name shown to the player: the nominative singular, as it follows "1" in a price. */
  name: string;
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
    plural: { few: "patyki", many: "patyków" },
    icon: "wood-stick",
    iconTitle: "Wood stick icon",
    description: "Sucha gałązka: paliwo do ognia i najprostsza broń.",
  },
  berry: {
    name: "jagoda",
    plural: { few: "jagody", many: "jagód" },
    icon: "berry-bush",
    iconTitle: "Berry bush icon",
    description: "Leśny owoc, który postać może zjeść, gdy jest głodna.",
  },
  moss: {
    name: "mech",
    plural: { few: "mchy", many: "mchów" },
    icon: "fern",
    iconTitle: "Fern icon",
    description: "Miękki leśny mech, materiał do opatrywania ran.",
  },
  fiber: {
    name: "włókno",
    plural: { few: "włókna", many: "włókien" },
    icon: "flax",
    iconTitle: "Flax icon",
    description: "Włókna roślin, materiał do wiązania i do ubrań.",
  },
  stone: {
    name: "kamień",
    plural: { few: "kamienie", many: "kamieni" },
    icon: "rock",
    iconTitle: "Rock icon",
    description: "Twardy kamień, materiał do narzędzi i broni.",
  },
  mushroom: {
    name: "grzyb",
    plural: { few: "grzyby", many: "grzybów" },
    icon: "mushrooms",
    iconTitle: "Mushrooms icon",
    description: "Jadalny leśny grzyb na szybki posiłek.",
  },
  herb: {
    name: "zioło",
    plural: { few: "zioła", many: "ziół" },
    icon: "herbs-bundle",
    iconTitle: "Herbs bundle icon",
    description: "Lecznicze zioło, materiał do okładów na rany.",
  },
} as const satisfies Record<string, ResourceDef>;

export type ResourceId = keyof typeof RESOURCES;
