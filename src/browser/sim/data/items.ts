import type { ActionId } from "./actions.js";
import type { FURNACE } from "./furnace.js";
import type { GearPlace } from "./gear.js";
import type { ItemGroupId } from "./item-groups.js";
import type { Revelation } from "./revelations.js";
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

/**
 * The names of the numbers a row can give a kind kept piece by piece: those of `weapon`, of
 * `clothing`, of `shield`, of `tool` and of `lamp`. A piece of a kind carries each number its own row names
 * (D-471). `shortening` and `uses` are the two numbers of a tool; `minutes` is the clothing's and the
 * one number of a lamp.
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
  /** The plural forms of the name, for a count; as `plural` of a resource row gives them. */
  plural: { few: string; many: string };
  /** File name in assets/icons, without the extension. */
  icon: string;
  /**
   * Title of the icon, as its page on game-icons.net gives it, which the section of credits names; null
   * for a drawing of the product's own, which takes no credit (D-27).
   */
  iconTitle: string | null;
  /**
   * One short sentence of what the item is and what it is for, one of its words (D-444), which holds no
   * number and no origin that another field of the data holds (D-487).
   */
  description: string;
  /** The one kind of thing it is, under which the rule panel's pick of a thing sets it (D-1018). */
  group: ItemGroupId;
  /** The event that reveals the item to the player. */
  revealedBy: Revelation;
  /**
   * How the game keeps the kind, the mark every row carries (D-469): "counted" is a count of pieces
   * alike, "piece-by-piece" is each piece with numbers of its own. Nothing else of a row, and no name,
   * tells the two apart.
   */
  keeping: "counted" | "piece-by-piece";
  /**
   * Present for a kind kept piece by piece: for each number its row gives the kind, how it is drawn
   * for a piece or that it is fixed, by the name of the number (D-472, D-18). The number the row gives
   * in `weapon`, `clothing`, `shield` or `tool` is the centre of the draw, or the fixed number itself.
   */
  drawn?: Partial<Record<PieceNumberName, NumberRule>>;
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
   * making never raises the count of the backpack.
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
  };
  /** Present for an item that can be used with „Opatrz”. */
  healing?: {
    /** Health one piece restores. */
    health: number;
  };
  /** Present for an item a slot of the gear can hold: the one place of the gear it fits (D-456). */
  fits?: GearPlace;
  /**
   * Present for an item that raises the backpack's height while it is worn on „Plecy”: the pieces by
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
   * Present for a lamp kept piece by piece that is no tool (D-469): the minutes one piece of it
   * starts with, which the wear of the piece reaches when it is gone (D-1016).
   */
  lamp?: {
    minutes: number;
  };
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
   * Present for a weapon that „Przekuj” turns back at the furnace: the pieces one reforging gives
   * back (D-995).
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
 * targets (D-561), and `reforge` gives „Przekuj” its targets (D-995). `food`, `fuel`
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
  | "food"
  | "fuel"
  | "lightable";

/**
 * The words of an item that is a resource, its description among them, taken from its resource row, so
 * no word stands twice (D-444).
 */
function wordsOf(resource: ResourceId) {
  const {
    name,
    gender,
    accusative,
    instrumental,
    plural,
    icon,
    iconTitle,
    description,
  } = RESOURCES[resource];
  return {
    name,
    gender,
    accusative,
    instrumental,
    plural,
    icon,
    iconTitle,
    description,
  };
}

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
> & {
  standsInFor?: string;
  reforge?: { returns: { item: string; count: number } };
  revealedBy: {
    kind: string;
    item?: string;
    creature?: string;
    archetype?: string;
  };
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
    icon: "rope-coil",
    iconTitle: "Rope coil icon",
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
    icon: "wood-club",
    iconTitle: "Wood club icon",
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
    icon: "first-aid-kit",
    iconTitle: "First aid kit icon",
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
    icon: "berries-bowl",
    iconTitle: "Berries bowl icon",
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
  firewood: {
    group: "materials",
    name: "szczapa",
    gender: "feminine",
    accusative: "szczapę",
    instrumental: "szczapą",
    plural: { few: "szczapy", many: "szczap" },
    icon: "log",
    iconTitle: "Log icon",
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
    icon: "primitive-torch",
    iconTitle: "Primitive torch icon",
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
    icon: "arm-bandage",
    iconTitle: "Arm bandage icon",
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
    icon: "animal-hide",
    iconTitle: "Animal hide icon",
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
    icon: "saber-tooth",
    iconTitle: "Saber tooth icon",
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
    icon: "paw",
    iconTitle: "Paw icon",
    description: "Gęste futro, materiał na ciepłe ubranie.",
    revealedBy: { kind: "beaten", creature: "bear" },
    keeping: "counted",
  },
  stoneKnife: {
    group: "weapons",
    name: "kamienny nóż",
    gender: "masculine",
    accusative: "kamienny nóż",
    instrumental: "kamiennym nożem",
    plural: { few: "kamienne noże", many: "kamiennych noży" },
    icon: "plain-dagger",
    iconTitle: "Plain dagger icon",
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
    icon: "stone-spear",
    iconTitle: "Stone spear icon",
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
    icon: "bone-knife",
    iconTitle: "Bone knife icon",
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
    icon: "broadsword",
    iconTitle: "Broadsword icon",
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
  fiberCap: {
    group: "clothing",
    name: "czapka z włókna",
    gender: "feminine",
    accusative: "czapkę z włókna",
    instrumental: "czapką z włókna",
    plural: { few: "czapki z włókna", many: "czapek z włókna" },
    icon: "winter-hat",
    iconTitle: "Winter hat icon",
    description: "Czapka, która chroni głowę przed chłodem.",
    revealedBy: { kind: "gathered", item: "fiber" },
    keeping: "piece-by-piece",
    recipe: { uses: [{ item: "fiber", count: 4 }], minutes: 10 },
    fits: "head",
    clothing: { insulation: 8, minutes: 480 },
    patch: { uses: { item: "fiber", count: 2 }, minutes: 120 },
    // The widths and the bonuses of the draw, the same for each piece of clothing (D-472, D-18).
    drawn: {
      insulation: { width: 4, bonus: 1 },
      minutes: { width: 120, bonus: 40 },
    },
  },
  fiberTunic: {
    group: "clothing",
    name: "kaftan z włókna",
    gender: "masculine",
    accusative: "kaftan z włókna",
    instrumental: "kaftanem z włókna",
    plural: { few: "kaftany z włókna", many: "kaftanów z włókna" },
    icon: "poncho",
    iconTitle: "Poncho icon",
    description: "Kaftan, który chroni tułów przed chłodem.",
    revealedBy: { kind: "gathered", item: "fiber" },
    keeping: "piece-by-piece",
    recipe: { uses: [{ item: "fiber", count: 8 }], minutes: 20 },
    fits: "torso",
    clothing: { insulation: 16, minutes: 600 },
    patch: { uses: { item: "fiber", count: 2 }, minutes: 120 },
    drawn: {
      insulation: { width: 4, bonus: 1 },
      minutes: { width: 120, bonus: 40 },
    },
  },
  fiberLeggings: {
    group: "clothing",
    name: "nogawice z włókna",
    gender: "plural",
    accusative: "nogawice z włókna",
    instrumental: "nogawicami z włókna",
    plural: { few: "nogawice z włókna", many: "nogawic z włókna" },
    icon: "trousers",
    iconTitle: "Trousers icon",
    description: "Nogawice, które chronią nogi przed chłodem.",
    revealedBy: { kind: "gathered", item: "fiber" },
    keeping: "piece-by-piece",
    recipe: { uses: [{ item: "fiber", count: 6 }], minutes: 15 },
    fits: "legs",
    clothing: { insulation: 12, minutes: 600 },
    patch: { uses: { item: "fiber", count: 2 }, minutes: 120 },
    drawn: {
      insulation: { width: 4, bonus: 1 },
      minutes: { width: 120, bonus: 40 },
    },
  },
  leatherTunic: {
    group: "clothing",
    name: "kaftan ze skóry",
    gender: "masculine",
    accusative: "kaftan ze skóry",
    instrumental: "kaftanem ze skóry",
    plural: { few: "kaftany ze skóry", many: "kaftanów ze skóry" },
    icon: "leather-vest",
    iconTitle: "Leather vest icon",
    description: "Skórzany kaftan, który chroni tułów przed chłodem.",
    revealedBy: { kind: "beaten", creature: "wolf" },
    keeping: "piece-by-piece",
    recipe: { uses: [{ item: "wolfHide", count: 2 }], minutes: 20 },
    fits: "torso",
    clothing: { insulation: 26, minutes: 900 },
    patch: { uses: { item: "fiber", count: 2 }, minutes: 120 },
    drawn: {
      insulation: { width: 4, bonus: 1 },
      minutes: { width: 120, bonus: 40 },
    },
  },
  furTunic: {
    group: "clothing",
    name: "kaftan z futra",
    gender: "masculine",
    accusative: "kaftan z futra",
    instrumental: "kaftanem z futra",
    plural: { few: "kaftany z futra", many: "kaftanów z futra" },
    icon: "fur-shirt",
    iconTitle: "Fur shirt icon",
    description: "Futrzany kaftan, który chroni tułów przed chłodem.",
    revealedBy: { kind: "beaten", creature: "bear" },
    keeping: "piece-by-piece",
    recipe: { uses: [{ item: "bearFur", count: 1 }], minutes: 25 },
    fits: "torso",
    clothing: { insulation: 40, minutes: 1200 },
    patch: { uses: { item: "fiber", count: 2 }, minutes: 120 },
    drawn: {
      insulation: { width: 4, bonus: 1 },
      minutes: { width: 120, bonus: 40 },
    },
  },
  hideShield: {
    group: "clothing",
    name: "tarcza ze skóry",
    gender: "feminine",
    accusative: "tarczę ze skóry",
    instrumental: "tarczą ze skóry",
    plural: { few: "tarcze ze skóry", many: "tarcz ze skóry" },
    icon: "tribal-shield",
    iconTitle: "Tribal shield icon",
    description: "Tarcza, która osłabia ciosy stworzenia.",
    revealedBy: { kind: "beaten", creature: "wolf" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "stick", count: 3 },
        { item: "wolfHide", count: 1 },
      ],
      minutes: 15,
    },
    fits: "secondHand",
    shield: { reduction: 2, blows: 20 },
    // The widths and the bonuses of the draw, which a change of data tunes (D-472, D-18).
    drawn: {
      reduction: { width: 2, bonus: 1 },
      blows: { width: 6, bonus: 2 },
    },
  },
  stoneHatchet: {
    group: "tools",
    name: "toporek",
    gender: "masculine",
    accusative: "toporek",
    instrumental: "toporkiem",
    plural: { few: "toporki", many: "toporków" },
    icon: "hatchet",
    iconTitle: "Hatchet icon",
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
    icon: "flint-spark",
    iconTitle: "Flint spark icon",
    description: "Krzesiwo, którym postać bez energii natury rozpala ogień.",
    revealedBy: { kind: "gathered", item: "stone" },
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
  // The lantern of the mage (D-1016): no tool and no mark of repair, and its minutes are fixed
  // (D-469, D-471).
  lantern: {
    name: "latarenka",
    gender: "feminine",
    accusative: "latarenkę",
    instrumental: "latarenką",
    plural: { few: "latarenki", many: "latarenek" },
    icon: "lantern-flame",
    iconTitle: "Lantern flame icon",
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
    lamp: { minutes: 360 },
    drawn: { minutes: "fixed" },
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
    iconTitle: "Mining icon",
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
  whetstone: {
    group: "tools",
    name: "osełka",
    gender: "feminine",
    accusative: "osełkę",
    instrumental: "osełką",
    plural: { few: "osełki", many: "osełek" },
    icon: "whetstone",
    iconTitle: null,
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
    icon: "knapsack",
    iconTitle: "Knapsack icon",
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
