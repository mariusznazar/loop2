import type { FightResource } from "./archetypes.js";
import type { EnchantmentKind } from "./enchanting.js";
import type { GearPlace } from "./gear.js";
import type { Revelation } from "./revelations.js";
import type { ItemId, TargetProperty } from "./items.js";
import { FURNACE_ACTION_ROWS } from "./action-rows-furnace.js";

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
 * apart, the bringing of an item from another tile, the dressing of a carcass into meat, or none of
 * them.
 */
export type BackpackSource =
  "gathers" | "makes" | "putsBack" | "returns" | "brings" | "dresses" | "none";

/**
 * What an action of combat does in its turn: damage of its own, with no item; a strike with its item
 * target, whose piece the main hand holds (D-456) and whose damage the item's data give (D-144); a
 * dodge, which `avoids` the blow of the creature's turn (D-1263); or the healing of its item target, whose
 * piece it takes from a slot of the place named and uses up (D-144, D-457); a spell that ends the
 * encounter in flight (D-146); a throw of its item target, whose piece the main hand holds, for the
 * damage of that piece times `multiplier`, the piece lost (D-774). Beside that, or alone, `leaves` is
 * the lasting effect the action leaves on the creature; an action whose combat holds `leaves` alone
 * deals no damage.
 */
export type CombatEffect = (
  | { damage: number }
  | { strikes: "target" }
  | { throws: "target"; multiplier: number }
  | { avoids: true }
  | { heals: "target"; place: GearPlace }
  | { endsInFlight: true }
  | { leaves: LastingEffect }
) & { leaves?: LastingEffect };

/**
 * An effect that stays on the creature (D-140). A stun is the one effect of lost turns, whatever brings
 * it: it takes `turns` turns of the creature, from the one after it was left. A burn takes `damage`
 * health in each of `turns` turns, from the one it was left in. `recast` says what a second cast does
 * while the effect lasts: it sets the effect anew, or it cannot be carried out.
 */
export type LastingEffect = { recast: "refreshes" | "refused" } & (
  | { kind: "stun"; turns: number }
  | { kind: "burn"; turns: number; damage: number }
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
  /** Status text; for walkTo the names of its resources follow it. */
  status: string;
  /** Fixed duration in game minutes; null = taken from the target tile; see `ActionMinutes`. */
  minutes: ActionMinutes;
  /**
   * How the action adds an item to the backpack: `gathers` takes pieces from the character's tile,
   * `makes` makes its item target, `putsBack` puts back the piece that lay in the place of its target,
   * `returns` puts in the pieces of the field `returns`, or for „Przekuj” those of the property
   * `reforge` of its item target, `brings` brings its resource target from a tile, `dresses` puts in
   * the meat of the property `dressing` of its item target,
   * and `none` is every other action. Required, so a new kind says it here.
   */
  addsToBackpack: BackpackSource;
  /**
   * Present for an action that takes an item as its target: the property of the items' rows that
   * gives it its targets, so the targets are the items whose row holds it, and those `fedLists`
   * adds. Absent for an action that takes no item.
   */
  itemTargets?: {
    property: TargetProperty;
    /** Where present, what stands on the list of food of a group of those fed is a target too (D-1091). */
    fedLists?: true;
    /** Where present, narrows the targets to the items kept piece by piece (D-469). */
    keptPieceByPiece?: true;
  };
  /**
   * Present for an action that takes a resource as its target: the resources that lie on a map of the
   * data. `food`, where present, narrows them to the resources that are food (D-443); `extraction`,
   * where present, to the materials taken by extraction where true and to every other resource where
   * false (D-953). With no row here, a resource action that `checkResource` checks takes every one,
   * and one that `checkTargetResource` checks takes none.
   */
  resourceTargets?: { food?: true; extraction?: boolean };
  /**
   * Present for an action that takes a target, an item or a resource: the question step 2 of the pick
   * puts above its cells, such as „Co zebrać?”. Absent for an action that takes no target.
   */
  question?: string;
  /**
   * The event that reveals the action to the player; absent for an action the Understanding holds
   * from the start of a new game, and for one with `notRevealedYet`.
   */
  revealedBy?: Revelation;
  /**
   * Present for an action that no revealing event of the data brings, so a new game does not hold it;
   * the game gives „Idź — obóz” otherwise (`journey-opening.ts`). While the Understanding does not
   * hold such an action, no pick offers it and a rule with it is passed over (D-126).
   */
  notRevealedYet?: true;
  /**
   * The nature energy the action costs: a spell. The character can start it with at least this much
   * energy, and the energy is taken when the action finishes, together with the pieces it uses.
   * Absent for an action that costs none.
   */
  natureEnergy?: number;
  /**
   * What an action of a fight costs a character in each resource (D-1260). Its own field, since a
   * price in `natureEnergy` tells a spell; a spell of combat has none and costs that price.
   */
  fightCost?: Record<FightResource, number>;
  /** The chance in percent that the dodge of the action succeeds (D-1261). */
  dodgeChance?: number;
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
   * the dish's row names as its price (D-1023). Absent for an action that cooks nothing.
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
  /** The kind of the action, whose colour the plate under its icon has (D-291, D-40). */
  plate: ActionPlateId;
};

/**
 * The kinds of action the plate under an icon tells apart by its colour (D-40): going and gathering,
 * fire and food, fighting and healing, making, and spells.
 */
export const ACTION_PLATES = [
  "move",
  "fire",
  "combat",
  "crafting",
  "spells",
] as const;

export type ActionPlateId = (typeof ACTION_PLATES)[number];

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

/** The chance of „Odskocz” in percent: the fight draws with it and its description names it (D-487). */
const DODGE_CHANCE = 70;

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
    icon: "explore",
    plate: "move",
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
    icon: "wander",
    plate: "move",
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
    icon: "walk-to",
    plate: "move",
    description:
      "Idzie do najbliższego znanego kafelka, na którym leżą wszystkie wybrane rzeczy.",
  },
  walkToCampfire: {
    label: "Idź — ognisko",
    group: "move",
    status: "Idzie do ogniska",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "campfireCrafted" },
    icon: "walk-to",
    plate: "move",
    description: "Idzie do najbliższego ogniska.",
  },
  walkToFurnace: {
    label: "Idź — piec",
    group: "move",
    status: "Idzie do pieca",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "furnaceEntered" },
    icon: "walk-to",
    plate: "move",
    description: "Idzie do pieca na mapie.",
  },
  walkToWanderers: {
    label: "Idź — podopieczni",
    group: "move",
    status: "Idzie do podopiecznych",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "fedEntered" },
    icon: "walk-to-wanderers",
    plate: "move",
    description: "Idzie do podopiecznych na mapie.",
  },
  walkToCamp: {
    label: "Idź — obóz",
    group: "move",
    status: "Idzie do obozu",
    minutes: null,
    addsToBackpack: "none",
    notRevealedYet: true,
    icon: "walk-to",
    plate: "move",
    description: "Idzie do obozu, z którego postać wyruszyła w podróż.",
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
    icon: "gather",
    plate: "move",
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
    icon: "patrol",
    plate: "move",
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
    icon: "chip",
    plate: "move",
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
    icon: "split",
    plate: "move",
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
    icon: "drop",
    plate: "move",
    description: "Wyrzuca sztukę przedmiotu z plecaka; wyrzucona przepada.",
  },
  craftCampfire: {
    label: "Wytwórz — ognisko",
    group: "fire",
    status: "Wytwarza ognisko",
    minutes: 20,
    addsToBackpack: "none",
    revealedBy: { kind: "gathered", item: "stick" },
    icon: "craft",
    plate: "crafting",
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
    icon: "light-item",
    plate: "fire",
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
    icon: "light-item",
    plate: "fire",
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
    revealedBy: { kind: "met", archetype: "craftsman" },
    icon: "flint-item",
    plate: "fire",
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
    revealedBy: { kind: "met", archetype: "craftsman" },
    icon: "flint-item",
    plate: "fire",
    description:
      "Zapala krzesiwem przedmiot, który potem pali się sam i grzeje postać.",
  },
  // The lighting with the lantern of the mage, for an archetype with no nature energy (D-560). It takes
  // a use of the lantern at its end, on a map and at the camp alike (D-1004).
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
    icon: "lantern-campfire",
    plate: "fire",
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
    icon: "feed-campfire",
    plate: "fire",
    description:
      "Dokłada do płonącego ogniska paliwo, które przedłuża jego palenie.",
  },
  // The actions of the furnace, beside those of the campfire they resemble (D-290); their rows stand in
  // action-rows-furnace.ts.
  ...FURNACE_ACTION_ROWS,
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
    icon: "dismantle-campfire",
    plate: "fire",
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
    icon: "eat",
    plate: "fire",
    description: "Zjada przedmiot, który syci postać.",
  },
  // „Ugotuj” and „Ugotuj w garnku” take a dish as their target and make its portions from the pieces the
  // dish's row names, on a burning campfire of the tile (D-1024); the pot makes three times the portions
  // of the bare cooking, and its price is three times that of the dish (D-1026).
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
    icon: "cook-dish",
    plate: "fire",
    description: "Gotuje na płonącym ognisku porcję potrawy, bez garnka.",
  },
  cookPot: {
    label: "Ugotuj w garnku",
    question: "Co ugotować?",
    group: "food",
    status: "Gotuje w garnku",
    minutes: 25,
    addsToBackpack: "makes",
    itemTargets: { property: "dish" },
    cooks: { portions: 3 },
    revealedBy: { kind: "met", archetype: "cook" },
    icon: "cook-pot",
    plate: "fire",
    description:
      "Gotuje w dużym garnku kilka porcji potrawy na płonącym ognisku.",
  },
  // „Opraw” takes the targets of the carcasses, uses up a piece of its target and puts its meat into
  // the backpack (D-1311, D-1313); it asks for no fire and no tool.
  dress: {
    label: "Opraw",
    question: "Co oprawić?",
    group: "food",
    status: "Oprawia",
    minutes: 20,
    addsToBackpack: "dresses",
    itemTargets: { property: "dressing" },
    revealedBy: { kind: "met", archetype: "cook" },
    icon: "cleaver",
    plate: "fire",
    description:
      "Dzieli tuszę na mięso; tuszę trzeba najpierw wpisać na listę „Wynieś”.",
  },
  // „Nakarm” takes the targets of the items that are food, the dishes among them, and of what a group of
  // those fed lists as its food, and uses up a piece of its target (D-1091).
  feed: {
    label: "Nakarm",
    question: "Czym nakarmić?",
    group: "food",
    status: "Karmi",
    minutes: 5,
    addsToBackpack: "none",
    itemTargets: { property: "food", fedLists: true },
    revealedBy: { kind: "fedEntered" },
    icon: "feed",
    plate: "fire",
    description:
      "Podaje porcję jedzenia temu z podopiecznych, kto ma najniższą sytość.",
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
    fightCost: { stamina: 40, natureEnergy: 4 },
    icon: "strike",
    plate: "combat",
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
    combat: { throws: "target", multiplier: 2 },
    fightCost: { stamina: 40, natureEnergy: 4 },
    icon: "throw-weapon",
    plate: "combat",
    description:
      "W walce rzuca w stworzenie zrobioną bronią, która rani mocniej niż cios i zawsze przepada.",
  },
  kick: {
    label: "Kopnij",
    group: "combat",
    status: "Kopie",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "attackedByAny" },
    combat: { damage: 3 },
    fightCost: { stamina: 0, natureEnergy: 0 },
    icon: "kick",
    plate: "combat",
    description:
      "W walce kopie stworzenie, bez żadnej broni, i zabiera mu siły na obronę.",
  },
  dodge: {
    label: "Odskocz",
    group: "combat",
    status: "Odskakuje",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "attackedByAny" },
    combat: { avoids: true },
    fightCost: { stamina: 10, natureEnergy: 5 },
    dodgeChance: DODGE_CHANCE,
    icon: "dodge",
    plate: "combat",
    description: `W walce odskakuje w turze stworzenia i z szansą ${DODGE_CHANCE} % unika ciosu, ale najpierw płaci twoja tura, więc na odskok może zabraknąć sił.`,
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
    combat: { damage: 12 },
    icon: "spark",
    plate: "spells",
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
    icon: "gust",
    plate: "spells",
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
    combat: { leaves: { kind: "stun", turns: 2, recast: "refused" } },
    icon: "gale",
    plate: "spells",
    description:
      "Czar walki, który na chwilę odbiera stworzeniu ruch, a póki stworzenie traci tury, zawieruchy nie da się rzucić.",
  },
  // „Żar” burns the creature and „Szron” takes its turns; neither is cast while its effect lasts (D-582).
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
    icon: "ember",
    plate: "spells",
    description:
      "Czar walki, który podpala stworzenie, tak że przez kilka tur traci ono zdrowie, a póki płonie, żaru nie da się rzucić znowu.",
  },
  frost: {
    label: "Szron",
    group: "combat",
    status: "Rzuca szron",
    minutes: null,
    addsToBackpack: "none",
    natureEnergy: 25,
    revealedBy: { kind: "attacked", creature: "bear" },
    combat: { leaves: { kind: "stun", turns: 1, recast: "refused" } },
    icon: "frost",
    plate: "spells",
    description:
      "Czar walki, który odbiera stworzeniu następny ruch, a póki stworzenie traci tury, szronu nie da się rzucić.",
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
    fightCost: { stamina: 0, natureEnergy: 0 },
    icon: "pressure",
    plate: "combat",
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
    icon: "tend",
    plate: "combat",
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
    fightCost: { stamina: 0, natureEnergy: 0 },
    icon: "equip",
    plate: "combat",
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
    icon: "craft",
    plate: "crafting",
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
    icon: "repair",
    plate: "crafting",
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
    icon: "sharpen",
    plate: "crafting",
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
    icon: "patch",
    plate: "crafting",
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
    icon: "reforge",
    plate: "crafting",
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
    icon: "wrap",
    plate: "spells",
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
    icon: "sense",
    plate: "spells",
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
    icon: "summon",
    plate: "spells",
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
    icon: "renew",
    plate: "spells",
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
    icon: "great-renewal",
    plate: "spells",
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
    icon: "enchant-flame",
    plate: "spells",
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
    icon: "enchant-ember",
    plate: "spells",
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
    icon: "enchant-frost",
    plate: "spells",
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
    icon: "enchant-warmth",
    plate: "spells",
    description:
      "Długi czar, który wkłada w ubranie ciepło: grzeje ono na początku wyprawy.",
  },
} as const satisfies Record<string, ActionDef>;
