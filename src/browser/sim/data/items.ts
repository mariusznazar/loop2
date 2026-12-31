import type { ActionId } from "./actions.js";
import type { FURNACE } from "./furnace.js";
import type { GearPlace } from "./gear.js";
import type { ItemGroupId } from "./item-groups.js";
import { CLOTHING_ROWS } from "./item-rows-clothing.js";
import { DISH_ROWS } from "./item-rows-dishes.js";
import { MEAT_ROWS } from "./item-rows-meat.js";
import type { RevealedBy } from "./conditions.js";
import { RESOURCES, type Gender, type ResourceId } from "./resources.js";

/**
 * How a number of a piece is drawn (D-472): the number the row gives its kind is the centre of an
 * interval `width` wide, so the interval runs from half the width below the centre to half of it
 * above, and the number of the piece is a whole number of it. `width` is an even whole number.
 * `bonus` is how far each level above the first, up to the fourth, of the skill that the making
 * grows moves the interval up (D-472).
 */
export type NumberDraw = {
  width: number;
  bonus: number;
};

/**
 * What a row says of a number of its kind: how it is drawn, or that it is fixed (D-472). A fixed
 * number is the one the row gives: no chance draws it, and neither the maker's level nor a branch
 * moves it.
 */
export type NumberRule = NumberDraw | "fixed";

/** What a dish slows: the fall of satiety, or the cooling of the body (D-1023). */
export type DishNeed = "satiety" | "cooling";

/**
 * The one effect of a dish (D-1023), for the game minutes it works: it slows a need by `percent`, it
 * hastens the return of nature energy by `percent`, so 100 doubles it (D-377), or it adds `damage` to
 * each blow of one action of combat (D-144). A dish holds exactly one of the three.
 */
type DishEffect<Verb> =
  | {
      slows: { need: DishNeed; percent: number; minutes: number };
      hastens?: never;
      strengthens?: never;
    }
  | {
      hastens: { what: "natureEnergy"; percent: number; minutes: number };
      slows?: never;
      strengthens?: never;
    }
  | {
      strengthens: { action: Verb; damage: number; minutes: number };
      slows?: never;
      hastens?: never;
    };

/** The `dish` of a row, its pieces named by `Item` and the action it strengthens by `Verb`. */
type Dish<Item, Verb> = DishEffect<Verb> & {
  /**
   * The pieces one cooking of one portion takes, at least one entry, in the order of the reasons for
   * lacking them.
   */
  of: readonly { item: Item; count: number }[];
  /** The short word of the note that names the dish. */
  note: string;
};

/**
 * The names of the numbers a row can give a kind kept piece by piece: those of `weapon`, of
 * `clothing`, of `shield`, of `armour` and of `tool`. A piece of a kind carries each number
 * its own row names (D-471). `shortening` and `uses` are the two numbers of a tool; `minutes` is the
 * clothing's.
 */
export type PieceNumberName =
  | "damage"
  | "blows"
  | "insulation"
  | "minutes"
  | "reduction"
  | "shortening"
  | "uses";

export type ItemDef = {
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
  /**
   * The plural forms of the name, for a count; as `plural` of a resource row gives them. `one` is the
   * word for a single piece where it is not the name itself, as with a portion of a dish; `oneAccusative`
   * is that word in the accusative, where a sentence asks for it after „na”, when it differs.
   */
  plural: { one?: string; oneAccusative?: string; few: string; many: string };
  /** Present for a mass noun, which keeps its name where the things made are named, whatever their number. */
  mass?: true;
  /** File name in assets/icons, without the extension. */
  icon: string;
  /**
   * One short sentence of what the item is and what it is for, one of its words (D-444), which holds no
   * number and no origin that another field of the data holds (D-487).
   */
  description: string;
  /** The one kind of thing it is, under which the rule panel's pick of a thing sets it (D-1018). */
  group: ItemGroupId;
  /** The event that reveals the item to the player. */
  revealedBy: RevealedBy;
  /**
   * How the game keeps the kind, the mark every row carries (D-469): "counted" is a count of pieces
   * alike, "piece-by-piece" is each piece with numbers of its own. Nothing else of a row, and no name,
   * tells the two apart.
   */
  keeping: "counted" | "piece-by-piece";
  /**
   * Present for a kind kept piece by piece: for each number its row gives the kind, how it is drawn
   * for a piece or that it is fixed, by the name of the number (D-472, D-18). The number the row gives
   * in `weapon`, `clothing`, `shield`, `armour` or `tool` is the centre of the draw, or the fixed number
   * itself.
   */
  drawn?: Partial<Record<PieceNumberName, NumberRule>>;
  /**
   * The places one piece takes in the backpack and in the chest, where it takes more than one (D-64).
   * A row without it takes 1.
   */
  places?: number;
  /** Present for an item that can be fed to a burning campfire. */
  fuel?: {
    /** Minutes of burning one piece adds to the campfire. */
    burnMinutes: number;
  };
  /** Present for an item that can be eaten. */
  food?: {
    /** Satiety one piece gives. */
    satiety: number;
    /** Game minutes eating one piece takes, before bought branches (D-387). */
    minutes: number;
  };
  /**
   * Present for a thing those fed may eat though no character does (D-1310): „Nakarm” alone reads it,
   * for its targets. Who eats the thing stands in the data of those fed.
   */
  animalFood?: true;
  /**
   * Present for a dish (D-1023): what one piece is cooked of, its one effect with the game minutes it
   * works, and the short word of its note. `dish` stands beside `recipe` and is not one, so „Wytwórz”
   * does not offer a dish (D-1025).
   */
  dish?: Dish<ItemId, ActionId>;
  /**
   * Present for a material taken by extraction alone, its mark (D-953): the game minutes one attempt
   * takes, the chance that it hits, the uses it takes from the pickaxe, the pieces „Rozłup” brings and
   * the fewest uses the pickaxe has left for it. It stands on the item and not on the resource, since
   * the trial data of the balance instrument replace items alone.
   */
  extraction?: {
    minutes: number;
    chance: number;
    uses: number;
    splitPieces: number;
    splitUsesLeft: number;
  };
  /** Present for an item that „Zapal” and „Skrzesaj” light, to burn on its own (D-443, D-560). */
  lightable?: {
    /** Minutes the lit piece burns. */
    burnMinutes: number;
    /** Degrees Celsius a minute it warms the character standing on its tile. */
    warmth: number;
  };
  /**
   * Present for an item that is made with „Wytwórz”: the pieces one making uses up and the game
   * minutes it takes. One making gives one piece of the item. It uses at least one piece, so a
   * making never raises the number of pieces in the backpack.
   */
  recipe?: {
    /** The pieces used, at least one entry, in the order of the reasons a rule gives for lacking them. */
    uses: readonly { item: ItemId; count: number }[];
    /** Game minutes one making takes. */
    minutes: number;
    /** The place of work at which alone the making is done (D-994), absent where it is done anywhere. */
    workplace?: typeof FURNACE.id;
    /**
     * The nature energy one making takes beside its pieces (D-1016), as a spell takes its price;
     * absent where it takes none.
     */
    natureEnergy?: number;
    /** Present for a making that hunger at the camp does not stop. */
    despiteHunger?: true;
  };
  /**
   * Present for a carcass: the meat its dressing gives and the number of its pieces (D-1311), the mark
   * of a thing that is dressed.
   */
  dressing?: { item: ItemId; count: number };
  /** Present for an item that can be used with „Opatrz”. */
  healing?: {
    /** Health one piece restores. */
    health: number;
  };
  /** Present for an item a slot of the gear can hold: the one place of the gear it fits (D-456). */
  fits?: GearPlace;
  /**
   * Present for an item that raises the backpack's height while it is worn on „Plecy”: the places by
   * which it raises it (D-64). The raise is fixed, drawn at no making, and such an item does not wear
   * (D-481).
   */
  carries?: {
    pieces: number;
  };
  /**
   * Present for an item that is a weapon: the damage one strike with it deals, before bought ranks
   * (D-144), and the blows of wear it withstands before it breaks, before bought ranks (D-145).
   */
  weapon?: {
    damage: number;
    blows: number;
  };
  /**
   * Present for a weapon a mage can enchant (D-792), a kind kept piece by piece.
   */
  enchantable?: true;
  /**
   * Present for a piece of clothing: its insulation, a whole percent from 0 to 100 (D-58), and the
   * minutes of wearing it withstands before it breaks.
   */
  clothing?: {
    insulation: number;
    minutes: number;
  };
  /**
   * Present for a shield: by how much it lowers the damage of each blow of a creature (D-144), and
   * the blows it withstands before it breaks.
   */
  shield?: {
    reduction: number;
    blows: number;
  };
  /**
   * Present for a piece of armour, which is neither clothing nor a shield (D-1021): by how much it
   * lowers the damage of each blow of a creature, its insulation, a whole percent from 0 to 100 (D-58),
   * and the blows it withstands before it breaks.
   */
  armour?: {
    reduction: number;
    insulation: number;
    blows: number;
  };
  /**
   * Present for a tool kept piece by piece (D-469): the minutes by which one piece of it shortens the
   * action it serves, and the uses it withstands before it breaks, which the wear of the piece reaches
   * when it breaks (D-471). The verb and the target of that action stand apart, in `serves`. A tool
   * that shortens no action gives no `shortening` (D-469), so its pieces hold none.
   */
  tool?: {
    shortening?: number;
    uses: number;
  };
  /**
   * The one number a piece of the kind held in saved games of older versions, where today's numbers
   * took its place: the reader of those saves carries such a piece as a new one (D-1016).
   */
  renewedFrom?: PieceNumberName;
  /**
   * Present for a tool: the verb or verbs of the actions its `tool` shortens, named apart from the two
   * numbers of the tool (D-469). `target` is the item those actions take, absent where any target and
   * an action with none are served. The piece serving is the one in a pocket of the belt, or with
   * `from` the one that came first to the backpack (D-451).
   */
  serves?: {
    verb: ActionId | readonly ActionId[];
    target?: ItemId;
    from?: "backpack";
  };
  /**
   * The genitive of the name. A tool whose use stands in a price holds it, to stand after „użycie”
   * (D-363).
   */
  genitive?: string;
  /**
   * Present for an item held together by binding: the blows a weapon so marked withstands rise with
   * the bought ranks of „Mocne wiązanie” (D-562), and no other item's do.
   */
  binding?: true;
  /**
   * Present for an item mended with „Napraw” (D-145): the piece one repair uses up and the blows of
   * wear it gives back, which the item must have lost, at least, for the repair to be carried out.
   */
  repair?: {
    uses: { item: ItemId; count: number };
    blows: number;
  };
  /**
   * Present for a tool kept piece by piece that „Naostrz” sharpens (D-561): the piece one sharpening
   * uses up, and the uses of wear it gives back, which the piece must have borne, at least, for the
   * sharpening to be carried out.
   */
  sharpen?: {
    uses: { item: ItemId; count: number };
    wear: number;
  };
  /**
   * Present for a tool kept in the backpack that stands in for the piece „Naostrz” would use up (D-955):
   * where the backpack holds no piece of the item named here, a sharpening takes one use of it instead.
   */
  standsInFor?: ItemId;
  /**
   * Present for a thing made at the furnace that „Przekuj” turns back there: the pieces one reforging
   * gives back (D-995).
   */
  reforge?: {
    returns: { item: ItemId; count: number };
  };
  /**
   * Present for a piece of clothing that „Załataj” patches (D-561): the piece one patching uses up, and
   * the minutes of wear it gives back, which the piece must have borne, at least, for the patching to be
   * carried out.
   */
  patch?: {
    uses: { item: ItemId; count: number };
    minutes: number;
  };
};

/**
 * The properties of an item's row that give an action its item targets: the items an action takes
 * as its target are those whose row holds the property its row in actions.ts names. `fits`, the
 * place of the gear an item fits, gives „Załóż” its targets (D-458), and `weapon` gives „Uderz” its
 * targets (D-144) and „Rzuć” those of them kept piece by piece (D-774), and `repair`, the mark of a
 * repair with a piece, gives „Napraw” its targets (D-145), and `sharpen`, the mark of a sharpening,
 * gives „Naostrz” its targets (D-561), and `patch`, the mark of a patching, gives „Załataj” its
 * targets (D-561), and `reforge` gives „Przekuj” its targets (D-995), and `dressing`, the mark of a
 * carcass, gives the dressing its targets, and `animalFood` gives „Nakarm” targets beside those of
 * `food`. `food`, `fuel`
 * and `lightable` give „Zjedz”, „Zasil” and „Zapal” theirs (D-443), `fuel` „Dołóż do pieca” too, and `keeping`, the mark every row
 * carries (D-469), gives „Wyrzuć” every item (D-484). `enchantable`, the mark of a weapon that can be
 * enchanted, and `clothing` name the two lists of things an enchantment goes into (D-792), by which an
 * event of revelations.ts can name any of their items.
 */
export type TargetProperty =
  | "keeping"
  | "recipe"
  | "healing"
  | "fits"
  | "weapon"
  | "enchantable"
  | "clothing"
  | "repair"
  | "sharpen"
  | "patch"
  | "reforge"
  | "dressing"
  | "food"
  | "animalFood"
  | "fuel"
  | "lightable"
  | "dish";

/**
 * The words of an item that is a resource, its description among them, taken from its resource row, so
 * no word stands twice (D-444).
 */
function wordsOf(resource: ResourceId) {
  const { name, gender, accusative, instrumental, plural, icon, description } =
    RESOURCES[resource];
  return {
    name,
    gender,
    accusative,
    instrumental,
    plural,
    icon,
    description,
  };
}

/**
 * `T` with `never` in place of each value under a key that `Shape` does not have. A spread hides such a key
 * from `satisfies`, so the rows spread from item-rows-clothing.ts are checked against this.
 */
type KnownKeys<T, Shape> = T extends readonly (infer Entry)[]
  ? readonly KnownKeys<
      Entry,
      Shape extends readonly (infer Wanted)[] ? Wanted : never
    >[]
  : T extends object
    ? {
        [Key in keyof T]: Key extends keyof Shape
          ? KnownKeys<T[Key], Extract<NonNullable<Shape[Key]>, object>>
          : never;
      }
    : T;

/** A revealing event as a row writes it, before `ItemId` is known. */
type RevealedByRow = {
  kind: string;
  item?: string;
  creature?: string;
  archetype?: string;
};

/**
 * What a row of `ITEM_ROWS` is checked against, which cannot be `ItemDef` itself: `ItemId` is read
 * from the keys of the rows, and the revelation of `ItemDef` names an `ItemId`.
 */
type ItemRow = Omit<
  ItemDef,
  | "revealedBy"
  | "recipe"
  | "repair"
  | "sharpen"
  | "patch"
  | "serves"
  | "standsInFor"
  | "reforge"
  | "dish"
  | "dressing"
> & {
  dish?: Dish<string, string>;
  dressing?: { item: string; count: number };
  standsInFor?: string;
  reforge?: { returns: { item: string; count: number } };
  revealedBy: RevealedByRow | readonly RevealedByRow[];
  serves?: {
    verb: string | readonly string[];
    target?: string;
    from?: "backpack";
  };
  recipe?: {
    uses: readonly { item: string; count: number }[];
    minutes: number;
    workplace?: string;
    natureEnergy?: number;
    despiteHunger?: true;
  };
  repair?: {
    uses: { item: string; count: number };
    blows: number;
  };
  sharpen?: {
    uses: { item: string; count: number };
    wear: number;
  };
  patch?: {
    uses: { item: string; count: number };
    minutes: number;
  };
};

/**
 * The rows of the items; the type checker holds that every resource has one. The rope, the club and
 * the bandage are items no map holds, so they have no resource row and carry their own words.
 */
const ITEM_ROWS = {
  stick: {
    group: "materials",
    ...wordsOf("stick"),
    revealedBy: { kind: "tileHolds", item: "stick" },
    keeping: "counted",
    fuel: { burnMinutes: 20 },
    lightable: { burnMinutes: 3, warmth: 0.15 },
    fits: "mainHand",
    weapon: { damage: 6, blows: 8 },
  },
  berry: {
    group: "food",
    ...wordsOf("berry"),
    revealedBy: { kind: "tileHolds", item: "berry" },
    keeping: "counted",
    food: { satiety: 25, minutes: 5 },
  },
  moss: {
    group: "materials",
    ...wordsOf("moss"),
    revealedBy: { kind: "tileHolds", item: "moss" },
    keeping: "counted",
  },
  fiber: {
    group: "materials",
    ...wordsOf("fiber"),
    revealedBy: { kind: "tileHolds", item: "fiber" },
    keeping: "counted",
  },
  stone: {
    group: "materials",
    ...wordsOf("stone"),
    revealedBy: { kind: "tileHolds", item: "stone" },
    keeping: "counted",
  },
  rope: {
    group: "materials",
    name: "sznur",
    gender: "masculine",
    accusative: "sznur",
    instrumental: "sznurem",
    plural: { few: "sznury", many: "sznurów" },
    icon: "rope",
    description: "Mocny sznur do wiązania narzędzi i do napraw.",
    revealedBy: { kind: "gathered", item: "fiber" },
    keeping: "counted",
    recipe: { uses: [{ item: "fiber", count: 3 }], minutes: 10 },
  },
  club: {
    group: "weapons",
    name: "tłuk",
    gender: "masculine",
    accusative: "tłuk",
    instrumental: "tłukiem",
    plural: { few: "tłuki", many: "tłuków" },
    icon: "club",
    description: "Ciężka broń do walki wręcz.",
    revealedBy: { kind: "gathered", item: "stone" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "stone", count: 1 },
        { item: "stick", count: 1 },
        { item: "rope", count: 1 },
      ],
      minutes: 15,
    },
    fits: "mainHand",
    weapon: { damage: 12, blows: 20 },
    enchantable: true,
    // The widths and the bonuses of the draw, which a change of data tunes (D-472, D-18).
    drawn: {
      damage: { width: 4, bonus: 1 },
      blows: { width: 6, bonus: 2 },
    },
    binding: true,
    repair: { uses: { item: "rope", count: 1 }, blows: 10 },
  },
  bandage: {
    group: "healing",
    name: "opatrunek",
    gender: "masculine",
    accusative: "opatrunek",
    instrumental: "opatrunkiem",
    plural: { few: "opatrunki", many: "opatrunków" },
    icon: "bandage",
    description: "Opatrunek na rany, który przywraca zdrowie.",
    revealedBy: { kind: "gathered", item: "moss" },
    keeping: "counted",
    recipe: { uses: [{ item: "moss", count: 2 }], minutes: 10 },
    healing: { health: 25 },
    fits: "pocket",
  },
  driedBerry: {
    group: "food",
    name: "suszona jagoda",
    gender: "feminine",
    accusative: "suszoną jagodę",
    instrumental: "suszoną jagodą",
    plural: { few: "suszone jagody", many: "suszonych jagód" },
    icon: "dried-berry",
    description: "Sycąca przekąska na dłuższą wyprawę.",
    revealedBy: { kind: "gathered", item: "berry" },
    keeping: "counted",
    food: { satiety: 75, minutes: 5 },
    recipe: { uses: [{ item: "berry", count: 3 }], minutes: 5 },
  },
  mushroom: {
    group: "food",
    ...wordsOf("mushroom"),
    revealedBy: { kind: "tileHolds", item: "mushroom" },
    keeping: "counted",
    food: { satiety: 15, minutes: 3 },
  },
  ...DISH_ROWS,
  firewood: {
    group: "materials",
    name: "szczapa",
    gender: "feminine",
    accusative: "szczapę",
    instrumental: "szczapą",
    plural: { few: "szczapy", many: "szczap" },
    icon: "firewood",
    description: "Gruby kawałek drewna, który długo podtrzymuje ognisko.",
    revealedBy: { kind: "gathered", item: "stick" },
    keeping: "counted",
    fuel: { burnMinutes: 40 },
    recipe: { uses: [{ item: "stick", count: 2 }], minutes: 5 },
  },
  torch: {
    group: "tools",
    name: "pochodnia",
    gender: "feminine",
    accusative: "pochodnię",
    instrumental: "pochodnią",
    plural: { few: "pochodnie", many: "pochodni" },
    icon: "torch",
    description: "Pochodnia, która po zapaleniu pali się sama i grzeje postać.",
    revealedBy: { kind: "gathered", item: "fiber" },
    keeping: "counted",
    lightable: { burnMinutes: 6, warmth: 0.2 },
    recipe: {
      uses: [
        { item: "stick", count: 1 },
        { item: "fiber", count: 1 },
      ],
      minutes: 5,
    },
  },
  herb: {
    group: "materials",
    ...wordsOf("herb"),
    revealedBy: { kind: "tileHolds", item: "herb" },
    keeping: "counted",
  },
  poultice: {
    group: "healing",
    name: "okład z ziół",
    gender: "masculine",
    accusative: "okład z ziół",
    instrumental: "okładem z ziół",
    plural: { few: "okłady z ziół", many: "okładów z ziół" },
    icon: "poultice",
    description: "Ziołowy okład na rany, który przywraca zdrowie.",
    revealedBy: { kind: "gathered", item: "herb" },
    keeping: "counted",
    recipe: { uses: [{ item: "herb", count: 2 }], minutes: 15 },
    healing: { health: 40 },
    fits: "pocket",
  },
  wolfHide: {
    group: "materials",
    name: "skóra wilka",
    gender: "feminine",
    accusative: "skórę wilka",
    instrumental: "skórą wilka",
    plural: { few: "skóry wilka", many: "skór wilka" },
    icon: "wolf-hide",
    description: "Wyprawiona skóra, materiał do ubrań i tarcz.",
    revealedBy: { kind: "beaten", creature: "wolf" },
    keeping: "counted",
  },
  wolfFang: {
    group: "materials",
    name: "kieł wilka",
    gender: "masculine",
    accusative: "kieł wilka",
    instrumental: "kłem wilka",
    plural: { few: "kły wilka", many: "kłów wilka" },
    icon: "wolf-fang",
    description:
      "Ostry kieł, z którego robi się nóż i którym mag wiąże zaklęcie z rzeczą.",
    revealedBy: { kind: "beaten", creature: "wolf" },
    keeping: "counted",
  },
  bearFur: {
    group: "materials",
    name: "futro niedźwiedzia",
    gender: "neuter",
    accusative: "futro niedźwiedzia",
    instrumental: "futrem niedźwiedzia",
    plural: { few: "futra niedźwiedzia", many: "futer niedźwiedzia" },
    icon: "bear-fur",
    description: "Gęste futro, materiał na ciepłe ubranie.",
    revealedBy: { kind: "beaten", creature: "bear" },
    keeping: "counted",
  },
  ...MEAT_ROWS,
  stoneKnife: {
    group: "weapons",
    name: "kamienny nóż",
    gender: "masculine",
    accusative: "kamienny nóż",
    instrumental: "kamiennym nożem",
    plural: { few: "kamienne noże", many: "kamiennych noży" },
    icon: "stone-knife",
    description: "Ostry nóż do walki.",
    revealedBy: { kind: "gathered", item: "stone" },
    keeping: "piece-by-piece",
    recipe: { uses: [{ item: "stone", count: 2 }], minutes: 10 },
    fits: "mainHand",
    weapon: { damage: 8, blows: 30 },
    enchantable: true,
    // The widths and the bonuses of the draw, as those of the club (D-472, D-18).
    drawn: {
      damage: { width: 4, bonus: 1 },
      blows: { width: 6, bonus: 2 },
    },
  },
  spear: {
    group: "weapons",
    name: "włócznia",
    gender: "feminine",
    accusative: "włócznię",
    instrumental: "włócznią",
    plural: { few: "włócznie", many: "włóczni" },
    icon: "spear",
    description: "Długa broń do walki.",
    revealedBy: { kind: "gathered", item: "stone" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "stick", count: 1 },
        { item: "stone", count: 1 },
        { item: "rope", count: 1 },
      ],
      minutes: 15,
    },
    fits: "mainHand",
    weapon: { damage: 14, blows: 16 },
    enchantable: true,
    drawn: {
      damage: { width: 4, bonus: 1 },
      blows: { width: 6, bonus: 2 },
    },
    binding: true,
    repair: { uses: { item: "rope", count: 1 }, blows: 10 },
  },
  fangKnife: {
    group: "weapons",
    name: "nóż z kła",
    gender: "masculine",
    accusative: "nóż z kła",
    instrumental: "nożem z kła",
    plural: { few: "noże z kła", many: "noży z kła" },
    icon: "fang-knife",
    description: "Ostry i poręczny nóż do walki.",
    revealedBy: { kind: "beaten", creature: "wolf" },
    keeping: "piece-by-piece",
    recipe: { uses: [{ item: "wolfFang", count: 1 }], minutes: 10 },
    fits: "mainHand",
    weapon: { damage: 10, blows: 36 },
    enchantable: true,
    drawn: {
      damage: { width: 4, bonus: 1 },
      blows: { width: 6, bonus: 2 },
    },
  },
  sword: {
    group: "weapons",
    name: "miecz",
    gender: "masculine",
    accusative: "miecz",
    instrumental: "mieczem",
    genitive: "miecza",
    plural: { few: "miecze", many: "mieczy" },
    icon: "sword",
    description: "Ciężka i ostra broń do walki wręcz.",
    revealedBy: { kind: "furnaceLit" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "ore", count: 6 },
        { item: "rope", count: 1 },
      ],
      minutes: 40,
      workplace: "furnace",
    },
    fits: "mainHand",
    weapon: { damage: 18, blows: 40 },
    enchantable: true,
    // The widths and the bonuses of the draw, as those of the fang knife (D-472, D-18).
    drawn: {
      damage: { width: 4, bonus: 1 },
      blows: { width: 6, bonus: 2 },
    },
    // No mark of binding, repair or sharpening: nothing mends or improves it with rope or stone (D-996).
    reforge: { returns: { item: "ore", count: 3 } },
  },
  ...(CLOTHING_ROWS satisfies KnownKeys<
    typeof CLOTHING_ROWS,
    // Each row of clothing has one revealing event, and the check cannot read a list beside one.
    Record<
      keyof typeof CLOTHING_ROWS,
      Omit<ItemRow, "revealedBy"> & { revealedBy: RevealedByRow }
    >
  >),
  stoneHatchet: {
    group: "tools",
    name: "toporek",
    gender: "masculine",
    accusative: "toporek",
    instrumental: "toporkiem",
    plural: { few: "toporki", many: "toporków" },
    icon: "stone-hatchet",
    description: "Narzędzie, które przyspiesza zbieranie jednego zasobu.",
    revealedBy: { kind: "gathered", item: "stone" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "stone", count: 1 },
        { item: "stick", count: 1 },
        { item: "rope", count: 1 },
      ],
      minutes: 15,
    },
    fits: "pocket",
    // A tool, not a weapon: no target of „Uderz”, and the strike keeps its weapons alone.
    // The shortening and the uses are the centres of the draw of a piece (D-472, D-18); the widths
    // and bonuses of the draw below are the club's.
    tool: { shortening: 4, uses: 30 },
    // The verb and the target of the action the tool shortens (D-469).
    serves: { verb: "gather", target: "stick" },
    drawn: {
      shortening: { width: 4, bonus: 1 },
      uses: { width: 6, bonus: 2 },
    },
    // No mark of binding: „Mocne wiązanie” gives blows to a weapon alone, and a tool is none.
    // The mark of sharpening (D-561) gives back uses of wear, and a broken piece is still replaced by
    // a new one from the recipe, since no mark of repair is given.
    sharpen: { uses: { item: "stone", count: 1 }, wear: 10 },
  },
  // The flint is a tool kept piece by piece as the hatchet is (D-469); its data shorten nothing, and
  // only a branch raises its minutes (D-562).
  flint: {
    group: "tools",
    name: "krzesiwo",
    gender: "neuter",
    accusative: "krzesiwo",
    instrumental: "krzesiwem",
    plural: { few: "krzesiwa", many: "krzesiw" },
    icon: "flint",
    description: "Krzesiwo, którym postać bez energii natury rozpala ogień.",
    // The first stone brings it, and so does the meeting of the craftsman, who strikes it (D-121).
    revealedBy: [
      { kind: "gathered", item: "stone" },
      { kind: "met", archetype: "craftsman" },
    ],
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "stone", count: 1 },
        { item: "stick", count: 1 },
      ],
      minutes: 10,
    },
    tool: { shortening: 0, uses: 20 },
    // The one tool taken from the backpack (D-451), for both lightings whatever they light and for
    // the lighting of a furnace (D-560).
    serves: {
      verb: ["flintCampfire", "flintItem", "lightFurnace"],
      from: "backpack",
    },
    genitive: "krzesiwa",
    // The uses take the width and the bonus of the club's; the minutes draw nothing (D-472, D-18).
    drawn: {
      shortening: { width: 0, bonus: 0 },
      uses: { width: 6, bonus: 2 },
    },
  },
  // The lantern of the mage (D-1016): a tool that shortens nothing, with no mark of repair, and its
  // uses are fixed (D-469, D-471).
  lantern: {
    name: "latarenka",
    gender: "feminine",
    accusative: "latarenkę",
    instrumental: "latarenką",
    plural: { few: "latarenki", many: "latarenek" },
    icon: "lantern",
    group: "tools",
    description: "Latarenka, którą postać bez energii natury rozpala ognisko.",
    revealedBy: { kind: "met", archetype: "cook" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "stick", count: 6 },
        { item: "fiber", count: 2 },
      ],
      minutes: 10,
      natureEnergy: 40,
    },
    // A starting value, which a change of data tunes (D-1016, D-18).
    tool: { uses: 20 },
    serves: { verb: "lanternCampfire", from: "backpack" },
    genitive: "latarenki",
    drawn: { uses: "fixed" },
    renewedFrom: "minutes",
  },
  ore: {
    group: "materials",
    ...wordsOf("ore"),
    revealedBy: { kind: "tileHolds", item: "ore" },
    keeping: "counted",
    // Starting values, which a change of data tunes (D-953, D-18).
    extraction: {
      minutes: 15,
      chance: 0.7,
      uses: 10,
      splitPieces: 2,
      splitUsesLeft: 20,
    },
  },
  pickaxe: {
    group: "tools",
    name: "kilof",
    gender: "masculine",
    accusative: "kilof",
    instrumental: "kilofem",
    genitive: "kilofa",
    plural: { few: "kilofy", many: "kilofów" },
    icon: "pickaxe",
    description: "Narzędzie, którym odłupuje się rudę ze skały.",
    revealedBy: { kind: "gathered", item: "stone" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "stone", count: 2 },
        { item: "stick", count: 1 },
        { item: "rope", count: 1 },
      ],
      minutes: 40,
    },
    // Held where a weapon is and no weapon, so no strike or throw takes it (D-456).
    fits: "mainHand",
    // No shortening: it shortens no action (D-953). The width and the bonus are the hatchet's.
    tool: { uses: 30 },
    drawn: { uses: { width: 6, bonus: 2 } },
    sharpen: { uses: { item: "stone", count: 1 }, wear: 20 },
  },
  // The iron pickaxe takes ore and is sharpened as the pickaxe does and only lasts longer (D-953);
  // it stands after the pickaxe, which `extractionTool` takes first from the order of the items.
  ironPickaxe: {
    group: "tools",
    name: "żelazny kilof",
    gender: "masculine",
    accusative: "żelazny kilof",
    instrumental: "żelaznym kilofem",
    genitive: "żelaznego kilofa",
    plural: { few: "żelazne kilofy", many: "żelaznych kilofów" },
    icon: "iron-pickaxe",
    description: "Żelazny kilof, który odłupuje rudę i długo wytrzymuje.",
    revealedBy: { kind: "furnaceLit" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "ore", count: 4 },
        { item: "stick", count: 1 },
        { item: "rope", count: 1 },
      ],
      minutes: 40,
      workplace: "furnace",
    },
    fits: "mainHand",
    tool: { uses: 50 },
    drawn: { uses: { width: 6, bonus: 2 } },
    sharpen: { uses: { item: "stone", count: 1 }, wear: 20 },
    reforge: { returns: { item: "ore", count: 2 } },
  },
  whetstone: {
    group: "tools",
    name: "osełka",
    gender: "feminine",
    accusative: "osełkę",
    instrumental: "osełką",
    plural: { few: "osełki", many: "osełek" },
    icon: "whetstone",
    description: "Osełka, która zastępuje kamień przy ostrzeniu.",
    revealedBy: { kind: "gathered", item: "ore" },
    keeping: "piece-by-piece",
    recipe: { uses: [{ item: "ore", count: 2 }], minutes: 20 },
    tool: { uses: 6 },
    drawn: { uses: "fixed" },
    genitive: "osełki",
    standsInFor: "stone",
  },
  hideCarrier: {
    group: "clothing",
    name: "nosidło ze skóry",
    gender: "neuter",
    accusative: "nosidło ze skóry",
    instrumental: "nosidłem ze skóry",
    plural: { few: "nosidła ze skóry", many: "nosideł ze skóry" },
    icon: "hide-carrier",
    description: "Nosidło, które zwiększa pojemność plecaka.",
    revealedBy: { kind: "beaten", creature: "wolf" },
    keeping: "counted",
    recipe: {
      uses: [
        { item: "wolfHide", count: 2 },
        { item: "rope", count: 1 },
      ],
      minutes: 20,
    },
    fits: "back",
    // The raise is a starting point, which a change of data tunes (D-64, D-18).
    carries: { pieces: 5 },
  },
} as const satisfies Record<ResourceId, ItemRow> & Record<string, ItemRow>;

/** The identifier of an item: a key of `ITEMS`. */
export type ItemId = keyof typeof ITEM_ROWS;

/** The identifier of an item whose row carries a weapon (D-144): a kind of weapon. */
export type WeaponId = {
  [K in ItemId]: (typeof ITEM_ROWS)[K] extends { weapon: object } ? K : never;
}[ItemId];

/** The identifier of an item whose row marks it as kept piece by piece (D-469): a kind of piece. */
export type PieceKind = {
  [K in ItemId]: (typeof ITEM_ROWS)[K] extends { keeping: "piece-by-piece" }
    ? K
    : never;
}[ItemId];

/**
 * The identifier of an item a map's solving condition may ask to be made on the map (D-136): a kind
 * kept piece by piece, whose pieces carry the mark of having been made there, and of the counted items
 * the cord alone (D-469). A counted item that combat can take would need the lowering of its count of
 * made pieces at the combat's result before it is added here.
 */
export type MadeHereKind = PieceKind | "rope";

/**
 * The identifier of an item whose row carries a weapon and counts it in pieces (D-144, D-469): a kind of
 * weapon whose blows lost a character counts in one number for the kind (D-145). A weapon kept piece
 * by piece has none: its wear counts at each of its pieces (D-471).
 */
export type CountedWeaponId = Exclude<WeaponId, PieceKind>;

/** The items of the game: everything the backpack can hold, whether or not some map lays it on a tile. */
export const ITEMS: Record<ItemId, ItemDef> = ITEM_ROWS;
