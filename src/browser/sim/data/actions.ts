import type { EnchantmentKind } from "./enchanting.js";
import type { GearPlace } from "./gear.js";
import type { Revelation } from "./revelations.js";
import type { ItemId, TargetProperty } from "./items.js";

/**
 * Where the game minutes of an action come from when it is no fixed number: `null` is the step of
 * the tile the character moves onto, for the movements alone; `{ fromTarget }` is the property of
 * the item the action's target names that holds them, as the recipe of the item does for „Wytwórz”,
 * the food row of the item does for „Zjedz” (D-387) and the mark of extraction of a material does for
 * „Odłup” and „Rozłup” (D-953).
 */
export type ActionMinutes =
  number | null | { fromTarget: "recipe" | "food" | "extraction" };

/**
 * How an action adds an item to the backpack (see `ActionDef.addsToBackpack`): a gathering, a making,
 * the putting back of the piece a gear place held, the giving back of material from a thing taken
 * apart, the bringing of an item from another tile, or none of them.
 */
export type BackpackSource =
  "gathers" | "makes" | "putsBack" | "returns" | "brings" | "none";

/**
 * What an action of combat does in its turn: damage of its own, with no item; a strike with its item
 * target, whose piece the main hand holds (D-456) and whose damage the item's data give (D-144); a
 * reduction of the next damaging strike; or the healing of its item target, whose piece it takes from
 * a slot of the place named and uses up (D-144, D-457); a spell that ends the encounter in flight
 * (D-146); a throw of its item target, whose piece the main hand holds, for the damage of that piece
 * times `multiplier`, the piece lost (D-774). Beside that, or alone, `leaves` is the lasting
 * effect the action leaves on the creature; an action whose combat holds `leaves` alone deals no damage.
 */
export type CombatEffect = (
  | { damage: number }
  | { strikes: "target" }
  | { throws: "target"; multiplier: number }
  | { reducesNextDamageBy: number }
  | { heals: "target"; place: GearPlace }
  | { endsInFlight: true }
  | { leaves: LastingEffect }
) & { leaves?: LastingEffect };

/**
 * An effect that stays on the creature (D-140). For `turns` of its turns a stun takes them, a burn
 * takes `damage` health in each and a slow takes every other one. A cut of its blows has no number of
 * turns and lasts to the end of the fight: each blow loses the strength the creature's data give it
 * divided by `divisor`, rounded down (D-771). `recast` says what a second cast does while the effect
 * lasts: it sets the effect anew, or it cannot be carried out.
 */
export type LastingEffect = { recast: "refreshes" | "refused" } & (
  | { kind: "stun"; turns: number }
  | { kind: "burn"; turns: number; damage: number }
  | { kind: "slow"; turns: number }
  | { kind: "blowCut"; divisor: number }
);

export type ActionDef = {
  label: string;
  /**
   * One short sentence of what the action does, which holds no number and no origin that another field
   * of the data holds (D-487); the pick of the editing of a rule shows it under the name of its cell (D-486).
   */
  description: string;
  /** The group of the program editor's pick the action stands in; a new action names one. */
  group: ActionGroupId;
  /** Status text; for walkTo the resource name follows it. */
  status: string;
  /** Fixed duration in game minutes; null = taken from the target tile; see `ActionMinutes`. */
  minutes: ActionMinutes;
  /**
   * How the action adds an item to the backpack: `gathers` takes pieces from the character's tile,
   * `makes` makes its item target, `putsBack` puts back the piece that lay in the place of its target,
   * `returns` puts in the pieces of the field `returns`, or for „Przekuj” those of the property
   * `reforge` of its item target, `brings` brings its resource target from a tile,
   * and `none` is every other action. Required, so a new kind says it here.
   */
  addsToBackpack: BackpackSource;
  /**
   * Present for an action that takes an item as its target: the property of the items' rows that
   * gives it its targets, so the targets are the items whose row holds it. Absent for an action
   * that takes no item.
   */
  itemTargets?: {
    property: TargetProperty;
    /** Where present, narrows the targets to the items kept piece by piece (D-469). */
    keptPieceByPiece?: true;
  };
  /**
   * Present for an action that takes a resource as its target: the resources that lie on a map of the
   * data. `food`, where present, narrows them to the resources that are food (D-443); `extraction`,
   * where present, to the materials taken by extraction where true and to every other resource where
   * false (D-953). An action that takes a resource and has no row here takes every one.
   */
  resourceTargets?: { food?: true; extraction?: boolean };
  /**
   * Present for an action that takes a target, an item or a resource: the question step 2 of the pick
   * puts above its cells, such as „Co zebrać?”. Absent for an action that takes no target.
   */
  question?: string;
  /**
   * The event that reveals the action to the player; absent for an action the Understanding holds
   * from the start of a new game.
   */
  revealedBy?: Revelation;
  /**
   * The nature energy the action costs: a spell. The character can start it with at least this much
   * energy, and the energy is taken when the action finishes, together with the pieces it uses.
   * Absent for an action that costs none.
   */
  natureEnergy?: number;
  /**
   * Present for an action that only an archetype with no nature energy can do, though another has the
   * skill the action grows too (D-120).
   */
  onlyWithoutNatureEnergy?: true;
  /**
   * Present for an action that asks for a piece of the item in the backpack as it starts; on a map it
   * takes nothing of it, neither then nor at its end (D-451, D-560).
   */
  needsInBackpack?: ItemId;
  /**
   * Present for an action that lights a campfire, or an item that then burns on its own: the actions
   * of one mark light the same thing with the means of different archetypes, so the card „Wyślij na
   * wyprawę” gives one for another a character does not do (D-1020). The lighting of a furnace has
   * none, since every archetype that uses a furnace lights it alike.
   */
  lights?: "campfire" | "item";
  /** The pieces of an item the action puts into the backpack when it ends (D-68). */
  returns?: { item: ItemId; count: number };
  /**
   * The numbers of a spell's own effect that later code reads (D-18): the game minutes Otulina lasts
   * and the degrees Celsius it warms the body a game minute, the steps of radius and the tiles of
   * `Wyczuj`, the blows `Odnów` gives back. Absent for an action that has none of them.
   */
  spell?: {
    lastingMinutes?: number;
    warmth?: number;
    radius?: number;
    tiles?: number;
    blows?: number;
  };
  /**
   * Present for a cooking of a dish: the portions one finished cooking makes, which multiply the pieces
   * the dish's row names as its price (D-1022). Absent for an action that cooks nothing.
   */
  cooks?: { portions: number };
  /** The power the action puts into its target (D-792); absent for an action that enchants nothing. */
  enchants?: EnchantmentKind;
  /** Combat-only effect; absent actions belong to ordinary map time. See `CombatEffect`. */
  combat?: CombatEffect;
  /**
   * Present for an ordinary action that can also be carried out in combat, taking a turn there as it
   * takes its minutes outside it (D-140): it is no action of combat, so it has no combat effect, and
   * its time is what `minutes` says wherever it is carried out.
   */
  alsoInCombat?: true;
  /** File name in assets/icons, without the extension: the icon the action shows wherever it stands. */
  icon: string;
  /**
   * Title of the icon, as its page on game-icons.net gives it, which the section of credits names; null
   * for a drawing of the product's own, which takes no credit (D-27).
   */
  iconTitle: string | null;
};

/**
 * The name of the nature energy that a spell costs, or a making whose recipe names it (D-1016), in the
 * forms its count takes in a price: „1 energia natury”, „2 energie natury”, „10 energii natury”. The
 * form after 2 to 4 (and 22 to 24, not 12 to 14) is `few`, after 0, 5 and more `many`.
 */
export const NATURE_ENERGY_NAME = {
  one: "energia natury",
  few: "energie natury",
  many: "energii natury",
} as const;

export type ActionId = keyof typeof ACTIONS;

/**
 * The groups the program editor's pick sets the actions in, in the order it shows them; within a
 * group the actions stand in the order of `ACTIONS`.
 */
export const ACTION_GROUPS = {
  move: { label: "Ruch" },
  gather: { label: "Zbieranie" },
  fire: { label: "Ogień" },
  food: { label: "Żywność" },
  combat: { label: "Walka" },
  crafting: { label: "Wytwarzanie" },
  spells: { label: "Czary" },
} as const satisfies Record<string, { label: string }>;

export type ActionGroupId = keyof typeof ACTION_GROUPS;

/**
 * The closed list of actions of the character. What an action uses and gives — which item is
 * fuel, food or can be lit, how many pieces crafting and lighting a campfire use — stands in
 * items.ts and campfire.ts; the program names the item as the target of an action that takes one.
 */
export const ACTIONS = {
  explore: {
    label: "Eksploruj",
    group: "move",
    status: "Eksploruje",
    minutes: 20,
    addsToBackpack: "none",
    icon: "binoculars",
    iconTitle: "Binoculars icon",
    description:
      "Odkrywa kafelek, na którym stoi postać, i to, co na nim leży.",
  },
  wander: {
    label: "Wędruj",
    group: "move",
    status: "Wędruje",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "chilled" },
    icon: "hiking",
    iconTitle: "Hiking icon",
    description:
      "Przechodzi na sąsiedni kafelek, najchętniej jeszcze nieodkryty.",
  },
  walkTo: {
    label: "Idź",
    question: "Dokąd iść?",
    group: "move",
    status: "Idzie po",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "explored" },
    icon: "direction-sign",
    iconTitle: "Direction sign icon",
    description:
      "Idzie do najbliższego znanego kafelka, na którym leży wybrany zasób.",
  },
  walkToCampfire: {
    label: "Idź — ognisko",
    group: "move",
    status: "Idzie do ogniska",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "campfireCrafted" },
    icon: "direction-sign",
    iconTitle: "Direction sign icon",
    description: "Idzie do najbliższego ogniska.",
  },
  walkToFurnace: {
    label: "Idź — piec",
    group: "move",
    status: "Idzie do pieca",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "furnaceEntered" },
    icon: "direction-sign",
    iconTitle: "Direction sign icon",
    description: "Idzie do pieca na mapie.",
  },
  gather: {
    label: "Zbierz",
    question: "Co zebrać?",
    group: "gather",
    status: "Zbiera",
    minutes: 10,
    addsToBackpack: "gathers",
    resourceTargets: { extraction: false },
    revealedBy: { kind: "explored" },
    icon: "grab",
    iconTitle: "Grab icon",
    description:
      "Zbiera z kafelka postaci wybrany zasób do plecaka, czasem chybiając.",
  },
  patrol: {
    label: "Obchód",
    question: "Co zebrać obchodem?",
    group: "gather",
    status: "Robi obchód po",
    minutes: 40,
    addsToBackpack: "gathers",
    resourceTargets: { extraction: false },
    revealedBy: { kind: "treeDiscovered", skill: "smallItemGathering" },
    icon: "grab",
    iconTitle: "Grab icon",
    description:
      "Zbiera z kafelka postaci kilka sztuk wybranego zasobu naraz, bez chybień.",
  },
  // „Odłup” and „Rozłup” take the materials taken by extraction alone (D-953).
  chip: {
    label: "Odłup",
    question: "Co odłupać?",
    group: "gather",
    status: "Odłupuje",
    minutes: { fromTarget: "extraction" },
    addsToBackpack: "gathers",
    resourceTargets: { extraction: true },
    revealedBy: { kind: "tileHolds", item: "ore" },
    icon: "edge-crack",
    iconTitle: "Edge crack icon",
    description:
      "Odłupuje kilofem z kafelka postaci wybrany materiał do plecaka, czasem chybiając.",
  },
  split: {
    label: "Rozłup",
    question: "Co rozłupać?",
    group: "gather",
    status: "Rozłupuje",
    minutes: { fromTarget: "extraction" },
    addsToBackpack: "gathers",
    resourceTargets: { extraction: true },
    revealedBy: { kind: "treeDiscovered", skill: "extraction" },
    icon: "split-rock",
    iconTitle: null,
    description:
      "Rozłupuje kilofem z kafelka postaci wybrany materiał na więcej sztuk naraz; kilof przy tym pęka.",
  },
  // „Wyrzuć” takes every item as its target, by the mark of keeping that each row carries, and takes one
  // piece of its target out of the backpack, which is lost (D-484).
  drop: {
    label: "Wyrzuć",
    question: "Co wyrzucić?",
    group: "gather",
    status: "Wyrzuca",
    minutes: 1,
    addsToBackpack: "none",
    itemTargets: { property: "keeping" },
    revealedBy: { kind: "backpackFull" },
    icon: "trash-can",
    iconTitle: "Trash can icon",
    description: "Wyrzuca sztukę przedmiotu z plecaka; wyrzucona przepada.",
  },
  craftCampfire: {
    label: "Wytwórz — ognisko",
    group: "fire",
    status: "Wytwarza ognisko",
    minutes: 20,
    addsToBackpack: "none",
    revealedBy: { kind: "gathered", item: "stick" },
    icon: "claw-hammer",
    iconTitle: "Claw hammer icon",
    description: "Stawia ognisko na kafelku postaci.",
  },
  // „Zapal — ognisko” and „Zapal” with a thing as its target are the spell Płomyk, paid with nature
  // energy besides their pieces.
  lightCampfire: {
    label: "Zapal — ognisko",
    group: "fire",
    status: "Zapala ognisko",
    minutes: 5,
    lights: "campfire",
    addsToBackpack: "none",
    revealedBy: { kind: "gathered", item: "stick" },
    natureEnergy: 10,
    icon: "match-tip",
    iconTitle: "Match tip icon",
    description: "Zapala ognisko na kafelku postaci czarem Płomyk.",
  },
  // „Zapal” takes the targets of the items that can be lit, and uses up a piece of its target.
  lightItem: {
    label: "Zapal",
    question: "Co zapalić?",
    group: "fire",
    status: "Zapala",
    minutes: 5,
    lights: "item",
    addsToBackpack: "none",
    itemTargets: { property: "lightable" },
    revealedBy: { kind: "gathered", item: "stick" },
    natureEnergy: 10,
    icon: "match-tip",
    iconTitle: "Match tip icon",
    description:
      "Zapala czarem Płomyk przedmiot, który potem pali się sam i grzeje postać.",
  },
  // „Skrzesaj” lights with a use of a flint, of the backpack and at the camp of the chest, in place of
  // nature energy, for a character that has none (D-560); the rows of the items name the flint as the
  // tool of both.
  flintCampfire: {
    label: "Skrzesaj — ognisko",
    group: "fire",
    status: "Zapala ognisko",
    minutes: 5,
    lights: "campfire",
    addsToBackpack: "none",
    revealedBy: { kind: "crafted", item: "flint" },
    icon: "sparkles",
    iconTitle: "Sparkles icon",
    description: "Zapala ognisko na kafelku postaci krzesiwem.",
  },
  flintItem: {
    label: "Skrzesaj",
    question: "Co zapalić?",
    group: "fire",
    status: "Zapala",
    minutes: 5,
    lights: "item",
    addsToBackpack: "none",
    itemTargets: { property: "lightable" },
    revealedBy: { kind: "crafted", item: "flint" },
    icon: "sparkles",
    iconTitle: "Sparkles icon",
    description:
      "Zapala krzesiwem przedmiot, który potem pali się sam i grzeje postać.",
  },
  // The lighting with the lantern of the mage, for an archetype with no nature energy (D-560). It takes
  // no use of a tool: on a map the lantern is only asked for, and at the camp it loses minutes (D-1004).
  lanternCampfire: {
    label: "Rozpal latarenką — ognisko",
    group: "fire",
    status: "Zapala ognisko",
    minutes: 5,
    lights: "campfire",
    addsToBackpack: "none",
    revealedBy: { kind: "met", archetype: "cook" },
    onlyWithoutNatureEnergy: true,
    needsInBackpack: "lantern",
    icon: "lantern-flame",
    iconTitle: "Lantern flame icon",
    description: "Zapala ognisko na kafelku postaci latarenką.",
  },
  // „Zasil” takes the targets of the items that are fuel, and feeds a piece of its target to a fire.
  feedCampfire: {
    label: "Zasil",
    question: "Czym zasilić?",
    group: "fire",
    status: "Zasila",
    minutes: 5,
    addsToBackpack: "none",
    itemTargets: { property: "fuel" },
    revealedBy: { kind: "kindled" },
    icon: "logging",
    iconTitle: "Logging icon",
    description:
      "Dokłada do płonącego ogniska paliwo, które przedłuża jego palenie.",
  },
  // The actions of the furnace beside those of the campfire they resemble (D-290). „Dołóż do pieca”
  // takes the targets of the items that are fuel, as „Zasil” does, and takes its minutes.
  lightFurnace: {
    label: "Rozpal — piec",
    group: "fire",
    status: "Rozpala piec",
    minutes: 5,
    addsToBackpack: "none",
    revealedBy: { kind: "furnaceEntered" },
    icon: "sparkles",
    iconTitle: "Sparkles icon",
    description:
      "Rozpala krzesiwem piec na kafelku postaci; gałęzie „Krzesania ognia” i „Wytwarzania ogniska” przy nim nie działają.",
  },
  feedFurnace: {
    label: "Dołóż do pieca",
    question: "Co dołożyć?",
    group: "fire",
    status: "Dokłada do pieca",
    minutes: 5,
    addsToBackpack: "none",
    itemTargets: { property: "fuel" },
    revealedBy: { kind: "furnaceLit" },
    icon: "logging",
    iconTitle: "Logging icon",
    description:
      "Dokłada do płonącego pieca paliwo, które przedłuża jego palenie; gałęzie „Krzesania ognia” i „Wytwarzania ogniska” przy nim nie działają.",
  },
  rekindleFurnace: {
    label: "Rozdmuchaj — piec",
    group: "fire",
    status: "Rozdmuchuje piec",
    minutes: 5,
    addsToBackpack: "none",
    revealedBy: { kind: "treeDiscovered", skill: "furnaceWork" },
    icon: "match-tip",
    iconTitle: "Match tip icon",
    description:
      "Rozpala bez krzesiwa piec, który po wygaśnięciu trzyma jeszcze żar.",
  },
  // „Rozbierz — ognisko”, which the branch „Rozbiórka” opens, takes a campfire that does not burn
  // apart and gives some of its sticks back (D-68).
  dismantleCampfire: {
    label: "Rozbierz — ognisko",
    group: "fire",
    status: "Rozbiera ognisko",
    minutes: 10,
    addsToBackpack: "returns",
    returns: { item: "stick", count: 3 },
    revealedBy: { kind: "treeDiscovered", skill: "campfireCrafting" },
    icon: "crowbar",
    iconTitle: "Crowbar icon",
    description:
      "Rozbiera na kafelku postaci ognisko, które się nie pali, i odzyskuje część patyków.",
  },
  // „Zjedz” takes the targets of the items that are food, uses up a piece of its target, and takes its
  // minutes from the food row of that target (D-387).
  eat: {
    label: "Zjedz",
    question: "Co zjeść?",
    group: "food",
    status: "Je",
    minutes: { fromTarget: "food" },
    addsToBackpack: "none",
    itemTargets: { property: "food" },
    revealedBy: { kind: "gathered", item: "berry" },
    icon: "meal",
    iconTitle: "Meal icon",
    description: "Zjada przedmiot, który syci postać.",
  },
  // „Ugotuj” and „Ugotuj garnek” take a dish as their target and make its portions from the pieces the
  // dish's row names, on a burning campfire of the tile (D-1023); the pot makes three times the portions
  // of the bare cooking, and its price is three times that of the dish (D-1022).
  cookDish: {
    label: "Ugotuj",
    question: "Co ugotować?",
    group: "food",
    status: "Gotuje",
    minutes: 15,
    addsToBackpack: "makes",
    itemTargets: { property: "dish" },
    cooks: { portions: 1 },
    revealedBy: { kind: "met", archetype: "cook" },
    icon: "camp-cooking-pot",
    iconTitle: "Camp cooking pot icon",
    description: "Gotuje na płonącym ognisku porcję potrawy, bez garnka.",
  },
  cookPot: {
    label: "Ugotuj garnek",
    question: "Co ugotować?",
    group: "food",
    status: "Gotuje w garnku",
    minutes: 25,
    addsToBackpack: "makes",
    itemTargets: { property: "dish" },
    cooks: { portions: 3 },
    revealedBy: { kind: "met", archetype: "cook" },
    icon: "camp-cooking-pot",
    iconTitle: "Camp cooking pot icon",
    description:
      "Gotuje w dużym garnku kilka porcji potrawy na płonącym ognisku.",
  },
  // „Uderz” takes the targets of the items that hold a weapon property, and in a turn of combat strikes
  // with the piece of its target that the main hand holds, for the damage that property gives.
  strike: {
    label: "Uderz",
    question: "Czym uderzyć?",
    group: "combat",
    status: "Uderza",
    minutes: null,
    addsToBackpack: "none",
    itemTargets: { property: "weapon" },
    revealedBy: { kind: "attackedByAny" },
    combat: { strikes: "target" },
    icon: "deadly-strike",
    iconTitle: "Deadly strike icon",
    description: "W walce uderza stworzenie bronią trzymaną w ręce głównej.",
  },
  // „Rzuć”, which the branch „Rzut bronią” opens, throws a weapon kept piece by piece for the damage
  // of that piece times the multiplier, and the piece is lost (D-774).
  throwWeapon: {
    label: "Rzuć",
    question: "Czym rzucić?",
    group: "combat",
    status: "Rzuca",
    minutes: null,
    addsToBackpack: "none",
    itemTargets: { property: "weapon", keptPieceByPiece: true },
    revealedBy: { kind: "treeDiscovered", skill: "oneHandedCombat" },
    combat: { throws: "target", multiplier: 3 },
    icon: "thrown-knife",
    iconTitle: "Thrown knife icon",
    description:
      "W walce rzuca w stworzenie zrobioną bronią, która rani dużo mocniej niż cios i przepada.",
  },
  kick: {
    label: "Kopnij",
    group: "combat",
    status: "Kopie",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "attackedByAny" },
    combat: { damage: 3 },
    icon: "boot-kick",
    iconTitle: "Boot kick icon",
    description: "W walce kopie stworzenie, bez żadnej broni.",
  },
  // „Kopnij w łapę”, which the branch „Kop w łapę” opens, deals no damage and leaves the creature
  // striking weaker by a third of its blow to the end of the fight (D-771).
  kickPaw: {
    label: "Kopnij w łapę",
    group: "combat",
    status: "Kopie w łapę",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "treeDiscovered", skill: "kicking" },
    combat: {
      leaves: { kind: "blowCut", divisor: 3, recast: "refused" },
    },
    icon: "foot-trip",
    iconTitle: "Foot trip icon",
    description:
      "W walce kopie stworzenie w łapę, bez obrażeń, tak że do końca walki bije ono słabiej.",
  },
  dodge: {
    label: "Odskocz",
    group: "combat",
    status: "Odskakuje",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "attackedByAny" },
    combat: { reducesNextDamageBy: 5 },
    icon: "dodge",
    iconTitle: "Dodge icon",
    description: "W walce odskakuje, osłabiając następny cios stworzenia.",
  },
  // The spells of combat (D-144): „Iskra” deals its own damage; „Podmuch” ends the encounter in flight
  // (D-146); „Zawierucha” takes the creature's next two turns (D-140). Each takes no target.
  spark: {
    label: "Iskra",
    group: "combat",
    status: "Rzuca iskrę",
    minutes: null,
    addsToBackpack: "none",
    natureEnergy: 10,
    revealedBy: { kind: "attackedByAny" },
    combat: { damage: 6 },
    icon: "spark-spirit",
    iconTitle: "Spark spirit icon",
    description: "Czar walki, który rani stworzenie iskrą.",
  },
  gust: {
    label: "Podmuch",
    group: "combat",
    status: "Rzuca podmuch",
    minutes: null,
    addsToBackpack: "none",
    natureEnergy: 20,
    revealedBy: { kind: "attackedByAny" },
    combat: { endsInFlight: true },
    icon: "wind-slap",
    iconTitle: "Wind slap icon",
    description:
      "Czar walki, który kończy starcie ucieczką, bez pokonania stworzenia.",
  },
  gale: {
    label: "Zawierucha",
    group: "combat",
    status: "Rzuca zawieruchę",
    minutes: null,
    addsToBackpack: "none",
    natureEnergy: 30,
    revealedBy: { kind: "treeDiscovered", skill: "gustSpell" },
    combat: { leaves: { kind: "stun", turns: 2, recast: "refreshes" } },
    icon: "whirlwind",
    iconTitle: "Whirlwind icon",
    description:
      "Czar walki, który na chwilę odbiera stworzeniu ruch, a rzucony znowu, zanim stworzenie się pozbiera, odbiera mu go od nowa.",
  },
  // „Żar” burns and „Szron” slows the creature; neither is cast again while its effect lasts (D-582).
  ember: {
    label: "Żar",
    group: "combat",
    status: "Rzuca żar",
    minutes: null,
    addsToBackpack: "none",
    natureEnergy: 15,
    revealedBy: { kind: "attacked", creature: "bear" },
    combat: {
      leaves: { kind: "burn", turns: 4, damage: 3, recast: "refused" },
    },
    icon: "burning-embers",
    iconTitle: "Burning embers icon",
    description:
      "Czar walki, który podpala stworzenie, tak że przez kilka jego tur traci zdrowie, a póki płonie, żaru nie da się rzucić znowu.",
  },
  frost: {
    label: "Szron",
    group: "combat",
    status: "Rzuca szron",
    minutes: null,
    addsToBackpack: "none",
    natureEnergy: 25,
    revealedBy: { kind: "attacked", creature: "bear" },
    combat: { leaves: { kind: "slow", turns: 2, recast: "refused" } },
    icon: "frozen-orb",
    iconTitle: "Frozen orb icon",
    description:
      "Czar walki, który spowalnia stworzenie, tak że przez kilka jego tur traci co drugą, a póki szron trzyma, nie da się go rzucić znowu.",
  },
  // „Ucisk” takes the targets of the items that hold a healing property, as „Opatrz” does, and in a
  // turn of combat uses up a piece of its target from a pocket of the belt.
  pressure: {
    label: "Ucisk",
    question: "Czym ucisnąć ranę?",
    group: "combat",
    status: "Uciska ranę",
    minutes: null,
    addsToBackpack: "none",
    itemTargets: { property: "healing" },
    revealedBy: { kind: "treeDiscovered", skill: "tending" },
    combat: { heals: "target", place: "pocket" },
    icon: "bandage-roll",
    iconTitle: "Bandage roll icon",
    description:
      "W walce uciska ranę przedmiotem z kieszeni pasa, przywracając zdrowie.",
  },
  // „Opatrz” takes the targets of the items that hold a healing property and its own minutes.
  tend: {
    label: "Opatrz",
    question: "Czym opatrzyć?",
    group: "combat",
    status: "Opatruje",
    minutes: 10,
    addsToBackpack: "none",
    itemTargets: { property: "healing" },
    revealedBy: { kind: "crafted", item: "bandage" },
    icon: "bandage-roll",
    iconTitle: "Bandage roll icon",
    description:
      "Poza walką opatruje rany przedmiotem, który przywraca zdrowie.",
  },
  // „Załóż” takes the targets of the items whose row names a place of the gear, and uses nothing up.
  equip: {
    label: "Załóż",
    question: "Co założyć?",
    group: "combat",
    status: "Zakłada",
    minutes: 1,
    addsToBackpack: "putsBack",
    itemTargets: { property: "fits" },
    revealedBy: { kind: "attackedByAny" },
    alsoInCombat: true,
    icon: "gloves",
    iconTitle: "Gloves icon",
    description:
      "Zakłada przedmiot z plecaka na jego miejsce wyposażenia, także w walce.",
  },
  // „Wytwórz” takes the targets of the items that hold a recipe, and its minutes from that recipe; it
  // is revealed by the first piece of an item a recipe uses to enter the backpack.
  craft: {
    label: "Wytwórz",
    question: "Co wytworzyć?",
    group: "crafting",
    status: "Wytwarza",
    minutes: { fromTarget: "recipe" },
    addsToBackpack: "makes",
    itemTargets: { property: "recipe" },
    revealedBy: { kind: "ingredientCollected" },
    icon: "claw-hammer",
    iconTitle: "Claw hammer icon",
    description: "Wytwarza przedmiot z rzeczy w plecaku według jego przepisu.",
  },
  // „Napraw” takes the targets of the items that carry the mark of repair, and in the main hand gives
  // back the blows that mark names, using up the piece it names (D-145).
  repair: {
    label: "Napraw",
    question: "Co naprawić?",
    group: "crafting",
    status: "Naprawia",
    minutes: 10,
    addsToBackpack: "none",
    itemTargets: { property: "repair" },
    revealedBy: { kind: "treeDiscovered", skill: "weaponCrafting" },
    icon: "auto-repair",
    iconTitle: "Auto repair icon",
    description: "Naprawia broń w ręce głównej, oddając jej część zużycia.",
  },
  // „Naostrz” takes the targets of the items that carry the mark of sharpening, and outside combat
  // sharpens the piece of one that the gear holds in the place its item fits, giving back the uses the
  // mark names (D-561). Its icon is a stone wheel.
  sharpen: {
    label: "Naostrz",
    question: "Co naostrzyć?",
    group: "crafting",
    status: "Ostrzy",
    minutes: 10,
    addsToBackpack: "none",
    itemTargets: { property: "sharpen" },
    revealedBy: { kind: "treeDiscovered", skill: "toolCrafting" },
    icon: "stone-wheel",
    iconTitle: "Stone wheel icon",
    description:
      "Ostrzy toporek w kieszeni pasa albo kilof w ręce, kamieniem lub osełką, oddając część zużycia.",
  },
  // „Załataj” takes the targets of the clothing that carries the mark of patching, and outside combat
  // patches the piece of one that the character wears in its place, giving back the minutes the mark
  // names (D-561). Its icon is a sewing needle.
  patch: {
    label: "Załataj",
    question: "Co załatać?",
    group: "crafting",
    status: "Łata",
    minutes: 10,
    addsToBackpack: "none",
    itemTargets: { property: "patch" },
    revealedBy: { kind: "treeDiscovered", skill: "clothingCrafting" },
    icon: "sewing-needle",
    iconTitle: "Sewing needle icon",
    description: "Łata noszone ubranie, oddając mu część zużycia.",
  },
  // „Przekuj” takes the targets of the items whose row holds what reforging gives back.
  reforge: {
    label: "Przekuj",
    question: "Co przekuć?",
    group: "crafting",
    status: "Przekuwa",
    minutes: 20,
    addsToBackpack: "returns",
    itemTargets: { property: "reforge" },
    revealedBy: { kind: "treeDiscovered", skill: "furnaceWork" },
    icon: "claw-hammer",
    iconTitle: "Claw hammer icon",
    description:
      "Przy płonącym piecu przekuwa mocno zużyty miecz, żelazny kilof albo napierśnik z plecaka z powrotem w materiał, a jego zaklęcie przepada.",
  },
  // The ordinary spells of the group Czary (D-290). „Otul” is a spell with no target; „Wyczuj” takes
  // any resource of the maps, and „Odnów” the targets of the mark of repair, as „Napraw” does.
  wrap: {
    label: "Otul",
    group: "spells",
    status: "Otula",
    minutes: 5,
    addsToBackpack: "none",
    natureEnergy: 25,
    spell: { lastingMinutes: 60, warmth: 0.1 },
    revealedBy: { kind: "chilled" },
    icon: "heat-haze",
    iconTitle: "Heat haze icon",
    description: "Czar, który na pewien czas otula ciało ciepłem.",
  },
  sense: {
    label: "Wyczuj",
    question: "Co wyczuć?",
    group: "spells",
    status: "Wyczuwa",
    minutes: 5,
    addsToBackpack: "none",
    natureEnergy: 10,
    spell: { radius: 2, tiles: 1 },
    revealedBy: { kind: "explored" },
    icon: "radar-sweep",
    iconTitle: "Radar sweep icon",
    description: "Czar, który odkrywa w pobliżu kafelek z wybraną rzeczą.",
  },
  // „Przywołaj”, which the branch „Przywołanie” opens, takes a food of the maps and brings a piece of
  // it from a tile within the reach of „Wyczuj” (D-775).
  summon: {
    label: "Przywołaj",
    question: "Co przywołać?",
    group: "spells",
    status: "Przywołuje jedzenie",
    minutes: 5,
    addsToBackpack: "brings",
    natureEnergy: 35,
    resourceTargets: { food: true },
    revealedBy: { kind: "treeDiscovered", skill: "senseSpell" },
    icon: "magnet",
    iconTitle: "Magnet icon",
    description:
      "Czar, który sprowadza do plecaka jedzenie ze znanego kafelka w pobliżu.",
  },
  renew: {
    label: "Odnów",
    question: "Co odnowić?",
    group: "spells",
    status: "Odnawia",
    minutes: 10,
    addsToBackpack: "none",
    itemTargets: { property: "repair" },
    natureEnergy: 15,
    spell: { blows: 4 },
    revealedBy: { kind: "crafted", item: "club" },
    icon: "glowing-hands",
    iconTitle: "Glowing hands icon",
    description: "Czar, który oddaje broni w ręce głównej część zużycia.",
  },
  // „Wielka odnowa”, which the branch of the same name opens, takes nothing and names nothing (D-773).
  greatRenewal: {
    label: "Wielka odnowa",
    group: "spells",
    status: "Odnawia broń i tarczę",
    minutes: 40,
    addsToBackpack: "none",
    natureEnergy: 30,
    revealedBy: { kind: "treeDiscovered", skill: "renewSpell" },
    icon: "anvil-impact",
    iconTitle: "Anvil impact icon",
    description:
      "Długi czar, który naprawia naraz broń i tarczę w rękach postaci, ale tylko do połowy zużycia.",
  },
  // The four „Zaklnij” put a power into their target (D-792). „Zaklnij żarem” and „Zaklnij szronem”
  // come with the tree of the skill that the four grow (D-195).
  enchantFlame: {
    label: "Zaklnij płomykiem",
    question: "Co zakląć?",
    group: "spells",
    status: "Zaklina",
    minutes: 60,
    addsToBackpack: "none",
    itemTargets: { property: "enchantable" },
    natureEnergy: 40,
    enchants: "flame",
    revealedBy: { kind: "craftedAny", property: "enchantable" },
    icon: "candle-flame",
    iconTitle: "Candle flame icon",
    description:
      "Długi czar, który wkłada w broń płomyk: raz na walkę oślepia on stworzenie i osłabia jego cios.",
  },
  enchantEmber: {
    label: "Zaklnij żarem",
    question: "Co zakląć?",
    group: "spells",
    status: "Zaklina",
    minutes: 60,
    addsToBackpack: "none",
    itemTargets: { property: "enchantable" },
    natureEnergy: 40,
    enchants: "ember",
    revealedBy: { kind: "treeDiscovered", skill: "enchanting" },
    icon: "flaming-arrow",
    iconTitle: "Flaming arrow icon",
    description:
      "Długi czar, który wkłada w broń żar: raz na walkę podpala on stworzenie.",
  },
  enchantFrost: {
    label: "Zaklnij szronem",
    question: "Co zakląć?",
    group: "spells",
    status: "Zaklina",
    minutes: 60,
    addsToBackpack: "none",
    itemTargets: { property: "enchantable" },
    natureEnergy: 40,
    enchants: "frost",
    revealedBy: { kind: "treeDiscovered", skill: "enchanting" },
    icon: "ice-spear",
    iconTitle: "Ice spear icon",
    description:
      "Długi czar, który wkłada w broń szron: raz na walkę zabiera on stworzeniu turę.",
  },
  enchantWarmth: {
    label: "Zaklnij ciepłem",
    question: "Co zakląć?",
    group: "spells",
    status: "Zaklina",
    minutes: 60,
    addsToBackpack: "none",
    itemTargets: { property: "clothing" },
    natureEnergy: 40,
    enchants: "warmth",
    revealedBy: { kind: "craftedAny", property: "clothing" },
    icon: "sun",
    iconTitle: "Sun icon",
    description:
      "Długi czar, który wkłada w ubranie ciepło: grzeje ono na początku wyprawy.",
  },
} as const satisfies Record<string, ActionDef>;
