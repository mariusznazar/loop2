import type { ActionId } from "./actions.js";
import type { ItemId, PieceNumberName } from "./items.js";
import type { Revelation } from "./revelations.js";

/**
 * A pair of verb and target that a character skill grows (D-193): an action and, for an action that
 * takes an item as its target, optionally that item. A pair with no item covers every target of its
 * verb.
 */
export type GrownPair = {
  action: ActionId;
  item?: ItemId;
};

export type SkillDef = {
  /** Name shown to the player. */
  name: string;
  /** The pairs of verb and target that the skill grows. */
  grownBy: readonly GrownPair[];
  thresholds: readonly number[];
  /**
   * The event that reveals the skill's tree where its first pair is no event of its own: present
   * only for a skill whose first action the Understanding holds from the start of a new game. A
   * tree of any other skill enters the Understanding with the first pair it grows.
   */
  revealedBy?: Revelation;
};

/**
 * The character skills. An action whose pair no skill grows stands in none and is open to every
 * character: the walks "Wędruj", "Idź" and "Idź — ognisko".
 */
const skills = {
  exploration: {
    name: "Eksploracja",
    grownBy: [{ action: "explore" }],
    thresholds: [15, 45, 100, 200, 340, 540, 820],
    revealedBy: { kind: "explored" },
  },
  smallItemGathering: {
    name: "Zbieranie małych przedmiotów",
    grownBy: [{ action: "gather" }, { action: "patrol" }],
    thresholds: [30, 80, 160, 280, 450, 680, 980],
  },
  campfireCrafting: {
    name: "Wytwarzanie ogniska",
    // The making of firewood and of the torch grows it as the campfire does (D-479).
    grownBy: [
      { action: "craftCampfire" },
      { action: "feedCampfire" },
      { action: "craft", item: "firewood" },
      { action: "craft", item: "torch" },
    ],
    thresholds: [20, 55, 110, 190, 300, 450, 650],
  },
  eating: {
    name: "Jedzenie",
    // „Zjedz” with every food, and the making of dried berries (D-479).
    grownBy: [{ action: "eat" }, { action: "craft", item: "driedBerry" }],
    thresholds: [15, 40, 80, 140, 230],
  },
  oneHandedCombat: {
    name: "Walka bronią jednoręczną",
    // „Uderz” with every target.
    grownBy: [{ action: "strike" }],
    thresholds: [15, 40, 100, 300, 550, 870],
  },
  kicking: {
    name: "Kopanie",
    grownBy: [{ action: "kick" }],
    thresholds: [10, 30, 60, 105],
  },
  dodging: {
    name: "Unik przed ciosem",
    grownBy: [{ action: "dodge" }],
    thresholds: [4, 15, 35, 65],
  },
  tending: {
    name: "Opatrywanie małych ran",
    grownBy: [
      { action: "craft", item: "bandage" },
      { action: "tend", item: "bandage" },
      { action: "craft", item: "poultice" },
      { action: "tend", item: "poultice" },
      // „Ucisk” with every target of healing.
      { action: "pressure" },
    ],
    thresholds: [10, 28, 60, 110, 180, 275, 400, 560, 760],
  },
  // The craftsman's trees of making, after the trees both archetypes hold and before the spell trees,
  // which the mage alone holds (D-479).
  weaponCrafting: {
    name: "Wytwarzanie broni",
    grownBy: [
      { action: "craft", item: "club" },
      { action: "repair", item: "club" },
      { action: "craft", item: "stoneKnife" },
      { action: "craft", item: "spear" },
      { action: "craft", item: "fangKnife" },
      { action: "repair", item: "spear" },
    ],
    thresholds: [3, 8, 15, 25, 40, 60, 85, 115],
  },
  toolCrafting: {
    name: "Wytwarzanie narzędzi",
    // The rope goes into the recipes of the other two trees as well, and it is the hide carrier's,
    // an item made of hide and rope and worn (D-495).
    grownBy: [
      { action: "craft", item: "rope" },
      { action: "craft", item: "stoneHatchet" },
      { action: "sharpen", item: "stoneHatchet" },
      { action: "craft", item: "flint" },
      { action: "craft", item: "hideCarrier" },
    ],
    thresholds: [5, 12, 22, 35, 55, 80, 110, 145, 185],
  },
  clothingCrafting: {
    name: "Wytwarzanie ubrań",
    grownBy: [
      { action: "craft", item: "fiberCap" },
      { action: "craft", item: "fiberTunic" },
      { action: "craft", item: "fiberLeggings" },
      { action: "craft", item: "leatherTunic" },
      { action: "craft", item: "furTunic" },
      { action: "craft", item: "hideShield" },
      { action: "patch", item: "fiberCap" },
      { action: "patch", item: "fiberTunic" },
      { action: "patch", item: "fiberLeggings" },
      { action: "patch", item: "leatherTunic" },
      { action: "patch", item: "furTunic" },
    ],
    thresholds: [3, 8, 15, 25, 40, 60, 85, 115, 150, 190],
  },
  // The craftsman's tree of lighting a fire with a flint, after its trees of making and before the
  // spell trees, which the mage alone holds (D-560, D-562).
  fireStriking: {
    name: "Krzesanie ognia",
    grownBy: [{ action: "flintCampfire" }, { action: "flintItem" }],
    thresholds: [2, 6, 14, 30, 60],
  },
  // The six spell trees, after the trees above, in the order of the spells' data (D-379).
  flameSpell: {
    name: "Rzucanie czaru Płomyk",
    grownBy: [{ action: "lightCampfire" }, { action: "lightItem" }],
    thresholds: [2, 6, 14, 30, 60],
  },
  wrapSpell: {
    name: "Rzucanie czaru Otulina",
    grownBy: [{ action: "wrap" }],
    thresholds: [5, 15, 35, 80, 140, 220],
  },
  sparkSpell: {
    name: "Rzucanie czaru Iskra",
    grownBy: [{ action: "spark" }],
    thresholds: [10, 30, 70, 130, 220],
  },
  gustSpell: {
    name: "Rzucanie czaru Podmuch",
    // „Zawierucha” grows the tree of „Podmuch” as well, the tree whose branch opens it (D-150).
    grownBy: [{ action: "gust" }, { action: "gale" }],
    thresholds: [5, 15, 30, 55, 90],
  },
  senseSpell: {
    name: "Rzucanie czaru Wyczucie",
    grownBy: [{ action: "sense" }],
    thresholds: [10, 30, 70, 130, 220, 340],
  },
  renewSpell: {
    name: "Rzucanie czaru Odnowa",
    grownBy: [{ action: "renew" }],
    thresholds: [5, 15, 35, 80, 140],
  },
} as const;

export type SkillId = keyof typeof skills;
export const SKILLS = skills satisfies Record<string, SkillDef>;

export type BranchEffect =
  | { kind: "duration"; actions: readonly ActionId[]; amount: number }
  /**
   * Shortens the actions named, for a target alone whose pair of verb and target the branch's own
   * skill grows (`grownBy`): the targets come from the skill's data, so an item that joins its
   * pairs is shortened with no change of the branch.
   */
  | { kind: "grownDuration"; actions: readonly ActionId[]; amount: number }
  | { kind: "damage"; actions: readonly ActionId[]; amount: number }
  /**
   * Weakens the creature's next damaging strike after the actions named carry out a blow, by `amount` for
   * each rank, as „Odskocz” sets its reduction; the strike takes it, and it gives no practice of the dodge
   * (D-144, D-498).
   */
  | { kind: "weakening"; actions: readonly ActionId[]; amount: number }
  /**
   * Lowers the nature energy the actions named cost, by `amount` for each rank, never below 0 (D-497).
   */
  | { kind: "spellEnergy"; actions: readonly ActionId[]; amount: number }
  /**
   * Adds to the satiety the actions named give from their food, by `amount` for each rank, not above
   * the starting satiety (D-379).
   */
  | { kind: "nourishment"; actions: readonly ActionId[]; amount: number }
  | {
      kind:
        | "gatherChance"
        | "gatherAmount"
        | "fuel"
        | "reduction"
        | "healing"
        | "healthRegain"
        | "bindingBlows";
      amount: number;
    }
  /**
   * Gives a finished „Skrzesaj” a chance, `amount` for each rank, that it takes no use of the flint
   * (D-562); the draw of that chance has its own generator (D-22).
   */
  | { kind: "flintSpare"; amount: number }
  /**
   * Raises the number `number` of each piece that the making of its kind grows and whose row draws that
   * number, by `amount` for each rank its maker holds at the making (D-473). A piece won has no maker and
   * gets none, and a piece keeps the raise for good.
   */
  | { kind: "pieceNumber"; number: PieceNumberName; amount: number }
  /**
   * Damage that „Odskocz” also deals to the creature at the moment of the dodge, `amount` for each rank,
   * only while the character holds no shield in the second hand (D-144, D-498).
   */
  | { kind: "dodgeDamage"; amount: number }
  | {
      kind:
        | "wrapMinutes"
        | "wrapEnergy"
        | "senseRadius"
        | "senseTiles"
        | "renewBlows";
      amount: number;
    }
  | { kind: "lastingWrap"; blows: number }
  | { kind: "cleanFlame" | "scout" | "firstStrike" }
  /** Lights the campfire of „Skrzesaj — ognisko” with no sticks, as „Czysty płomień” does for „Zapal” (D-562). */
  | { kind: "cleanFlint" }
  | { kind: "action"; action: ActionId };

/**
 * The three Polish forms of a unit that stands after a whole number and inflects with it: the form
 * after 1, after 2 to 4 (not 12 to 14) and after every other number. The view picks the form by the
 * value it shows.
 */
export type UnitForms = { one: string; few: string; many: string };

export type BranchDef = {
  skill: SkillId;
  /** The level of the skill from which the branch may be bought (D-494, D-496). */
  tier: number;
  name: string;
  description: string;
  costs: readonly number[];
  effect: BranchEffect;
  /**
   * Present for a branch that, once bought, leaves every branch of the effect `effect` adding nothing:
   * `note` is what the screen Postać writes at such a branch in place of its preview (D-199, D-379).
   */
  voids?: { effect: BranchEffect["kind"]; note: string };
  /**
   * Numeric preview: its initial value, change per rank and displayed unit. A unit that does not
   * inflect — an abbreviation („min”, „szt.”, „%”) or a genitive („energii natury”, „zdrowia”) — is
   * one string; a unit that inflects by the number is its three forms, and then every value of the
   * preview is a whole number.
   */
  preview?: {
    base: number;
    step: number;
    unit: string | UnitForms;
    minimum?: number;
    /**
     * The value is the most the branch gives, not what it gives in every case, so the view writes
     * „do ” before a value above 0. For a unit of one string alone: „do” takes the genitive.
     */
    atMost?: boolean;
  };
};

/** The unit of points of damage after a number: 1 obrażenie, 2 obrażenia, 5 obrażeń. */
const DAMAGE_UNIT: UnitForms = {
  one: "obrażenie",
  few: "obrażenia",
  many: "obrażeń",
};

/** The unit of points of damage more after a number: 1 obrażenie więcej, 5 obrażeń więcej. */
const DAMAGE_MORE_UNIT: UnitForms = {
  one: "obrażenie więcej",
  few: "obrażenia więcej",
  many: "obrażeń więcej",
};

/** The unit of points of damage less after a number: 1 obrażenie mniej, 2 obrażenia mniej, 5 obrażeń mniej. */
const DAMAGE_LESS_UNIT: UnitForms = {
  one: "obrażenie mniej",
  few: "obrażenia mniej",
  many: "obrażeń mniej",
};

/** The unit of blows after a number: 1 cios, 2 ciosy, 5 ciosów. */
const BLOW_UNIT: UnitForms = { one: "cios", few: "ciosy", many: "ciosów" };

/** The unit of blows more after a number: 1 dodatkowy cios, 5 dodatkowych ciosów. */
const EXTRA_BLOW_UNIT: UnitForms = {
  one: "dodatkowy cios",
  few: "dodatkowe ciosy",
  many: "dodatkowych ciosów",
};

export const BRANCHES = {
  keenEye: {
    skill: "smallItemGathering",
    tier: 1,
    name: "Wprawne oko",
    description: "Większa szansa zebrania przedmiotu",
    costs: [1, 1, 1],
    effect: { kind: "gatherChance", amount: 0.05 },
    preview: { base: 70, step: 5, unit: "%" },
  },
  fullHand: {
    skill: "smallItemGathering",
    tier: 4,
    name: "Pełna garść",
    description: "Więcej sztuk przy udanym zbieraniu",
    costs: [3],
    effect: { kind: "gatherAmount", amount: 1 },
    preview: { base: 1, step: 1, unit: "szt." },
  },
  patrol: {
    skill: "smallItemGathering",
    tier: 4,
    name: "Obchód",
    description: "Zbiera do 12 sztuk bez losowania przez 40 minut",
    costs: [3],
    effect: { kind: "action", action: "patrol" },
  },
  nimbleFingers: {
    skill: "smallItemGathering",
    tier: 6,
    name: "Zwinne palce",
    description: "Krótsze zbieranie",
    costs: [1, 1],
    effect: { kind: "duration", actions: ["gather"], amount: 2 },
    preview: { base: 10, step: -2, unit: "min", minimum: 1 },
  },
  carefulFeeding: {
    skill: "campfireCrafting",
    tier: 1,
    name: "Oszczędne dorzucanie",
    description: "Dłuższe palenie każdego dorzuconego opału",
    costs: [1, 1, 2],
    effect: { kind: "fuel", amount: 5 },
    preview: { base: 0, step: 5, unit: "min dodatkowego palenia" },
  },
  neatConstruction: {
    skill: "campfireCrafting",
    tier: 2,
    name: "Zgrabna konstrukcja",
    description: "Krótsze wytwarzanie ogniska",
    costs: [1, 2, 2],
    effect: { kind: "duration", actions: ["craftCampfire"], amount: 5 },
    preview: { base: 20, step: -5, unit: "min", minimum: 1 },
  },
  quickFeeding: {
    skill: "campfireCrafting",
    tier: 6,
    name: "Szybkie dorzucanie",
    description: "Krótsze dorzucanie do ogniska",
    costs: [1, 1],
    effect: { kind: "duration", actions: ["feedCampfire"], amount: 2 },
    preview: { base: 5, step: -2, unit: "min", minimum: 1 },
  },
  quickHand: {
    skill: "flameSpell",
    tier: 1,
    name: "Szybka ręka",
    description: "Krótsze rzucanie Płomyka",
    costs: [1, 1, 1],
    effect: {
      kind: "duration",
      actions: ["lightCampfire", "lightItem"],
      amount: 1,
    },
    preview: { base: 5, step: -1, unit: "min", minimum: 1 },
  },
  cleanFlame: {
    skill: "flameSpell",
    tier: 4,
    name: "Czysty płomień",
    description: "Zapala ognisko bez zużywania patyków",
    costs: [3],
    effect: { kind: "cleanFlame" },
  },
  cheaperFlame: {
    skill: "flameSpell",
    tier: 5,
    name: "Tańszy płomyk",
    description: "Zapalanie kosztuje mniej energii natury",
    costs: [1, 1],
    effect: {
      kind: "spellEnergy",
      actions: ["lightCampfire", "lightItem"],
      amount: 3,
    },
    preview: { base: 10, step: -3, unit: "energii natury" },
  },
  practicedStep: {
    skill: "exploration",
    tier: 1,
    name: "Wprawny krok",
    description: "Krótsza eksploracja",
    costs: [1, 1, 1],
    effect: { kind: "duration", actions: ["explore"], amount: 3 },
    // The change alone, as at „Długi krok”, „Mocniejszy cios” and „Dłuższa otulina”: the number the
    // game then gives depends on the map, the weapon or another branch (D-199).
    preview: { base: 0, step: 3, unit: "min skrócenia" },
  },
  longStep: {
    skill: "exploration",
    tier: 2,
    name: "Długi krok",
    description: "Krótsze przejście między polami",
    // Two ranks: a step of 5 minutes reaches the floor of one minute at the second (D-379).
    costs: [1, 2],
    effect: {
      kind: "duration",
      actions: ["wander", "walkTo", "walkToCampfire"],
      amount: 2,
    },
    preview: { base: 0, step: 2, unit: "min skrócenia" },
  },
  scout: {
    skill: "exploration",
    tier: 5,
    name: "Zwiad",
    description: "Odkrywa również sąsiednie pola",
    costs: [3],
    effect: { kind: "scout" },
  },
  waryStep: {
    skill: "exploration",
    tier: 7,
    name: "Czujny krok",
    description: "Jeszcze krótsza eksploracja",
    costs: [1],
    effect: { kind: "duration", actions: ["explore"], amount: 4 },
    preview: { base: 0, step: 4, unit: "min skrócenia" },
  },
  strongerStrike: {
    skill: "oneHandedCombat",
    tier: 1,
    name: "Mocniejszy cios",
    description: "Większe obrażenia bronią",
    costs: [1, 1, 1, 1],
    effect: { kind: "damage", actions: ["strike"], amount: 2 },
    preview: { base: 0, step: 2, unit: DAMAGE_MORE_UNIT },
  },
  parry: {
    skill: "oneHandedCombat",
    tier: 5,
    name: "Parowanie",
    description: "Cios bronią osłabia następny cios stworzenia",
    costs: [2, 3],
    effect: { kind: "weakening", actions: ["strike"], amount: 2 },
    preview: { base: 0, step: 2, unit: DAMAGE_LESS_UNIT },
  },
  heavierKick: {
    skill: "kicking",
    tier: 1,
    name: "Cięższy kop",
    description: "Większe obrażenia kopnięciem",
    costs: [1, 1],
    effect: { kind: "damage", actions: ["kick"], amount: 1 },
    preview: { base: 3, step: 1, unit: DAMAGE_UNIT },
  },
  legSweep: {
    skill: "kicking",
    tier: 4,
    name: "Podcięcie",
    description: "Kopnięcie osłabia następny cios stworzenia",
    costs: [2, 2],
    effect: { kind: "weakening", actions: ["kick"], amount: 2 },
    preview: { base: 0, step: 2, unit: DAMAGE_LESS_UNIT },
  },
  agileDodge: {
    skill: "dodging",
    tier: 1,
    name: "Zwinny odskok",
    description: "Większa redukcja obrażeń kolejnego ciosu",
    costs: [2],
    effect: { kind: "reduction", amount: 1 },
    preview: { base: 5, step: 1, unit: DAMAGE_UNIT },
  },
  counter: {
    skill: "dodging",
    tier: 4,
    name: "Kontra",
    description: "Odskok bez tarczy rani stworzenie",
    costs: [2, 2],
    effect: { kind: "dodgeDamage", amount: 2 },
    preview: { base: 0, step: 2, unit: DAMAGE_UNIT },
  },
  quickMeal: {
    skill: "eating",
    tier: 1,
    name: "Szybki posiłek",
    description: "Krótsze jedzenie",
    costs: [1, 1, 1],
    effect: { kind: "duration", actions: ["eat"], amount: 1 },
    // A food of few minutes loses less than the ranks give, since its eating takes at least
    // `MINIMUM_ACTION_MINUTES`.
    preview: { base: 0, step: 1, unit: "min skrócenia", atMost: true },
  },
  nourishingMeal: {
    skill: "eating",
    tier: 4,
    name: "Pożywny posiłek",
    description: "Jedzenie syci bardziej",
    costs: [2, 2],
    effect: { kind: "nourishment", actions: ["eat"], amount: 5 },
    preview: { base: 0, step: 5, unit: "% sytości więcej" },
  },
  strongerRoll: {
    skill: "tending",
    tier: 1,
    name: "Mocniejszy zwój",
    description: "Leczenie przedmiotem leczy więcej.",
    costs: [1, 1, 2],
    effect: { kind: "healing", amount: 5 },
    preview: { base: 0, step: 5, unit: "dodatkowego zdrowia" },
  },
  deftHand: {
    skill: "tending",
    tier: 1,
    name: "Wprawna dłoń",
    description: "Opatrujesz szybciej.",
    costs: [1, 1, 2],
    effect: { kind: "duration", actions: ["tend"], amount: 2 },
    preview: { base: 10, step: -2, unit: "min", minimum: 1 },
  },
  pressure: {
    skill: "tending",
    tier: 2,
    name: "Ucisk",
    description:
      "Opatrzenie w trakcie starcia, za turę zamiast za dziesięć minut.",
    costs: [1],
    effect: { kind: "action", action: "pressure" },
  },
  quickHealing: {
    skill: "tending",
    tier: 4,
    name: "Szybkie gojenie",
    description: "Rany schodzą same szybciej — cecha, działa zawsze.",
    costs: [2, 3],
    effect: { kind: "healthRegain", amount: 0.05 },
    preview: { base: 0.05, step: 0.05, unit: "zdrowia na minutę" },
  },
  // The branches of the three trees of making, tree by tree and within a tree by tier (D-496, D-562).
  strongBinding: {
    skill: "weaponCrafting",
    tier: 1,
    name: "Mocne wiązanie",
    description:
      "Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu",
    costs: [1, 1, 2],
    // The blows more go to each weapon whose row carries the mark of binding (items.ts), added to a
    // piece of it at its making, from the ranks its maker holds then (D-473).
    effect: { kind: "bindingBlows", amount: 5 },
    preview: { base: 0, step: 5, unit: EXTRA_BLOW_UNIT },
  },
  weaponNimbleHands: {
    skill: "weaponCrafting",
    tier: 1,
    name: "Sprawne ręce",
    description: "Krótsze wytwarzanie broni",
    costs: [1, 2],
    effect: { kind: "grownDuration", actions: ["craft"], amount: 2 },
    preview: { base: 0, step: 2, unit: "min skrócenia" },
  },
  repair: {
    skill: "weaponCrafting",
    tier: 4,
    name: "Naprawa",
    description: "Sznur cofa 10 ciosów zużycia tłuka albo włóczni.",
    costs: [3],
    effect: { kind: "action", action: "repair" },
  },
  keenEdge: {
    skill: "weaponCrafting",
    tier: 6,
    name: "Ostra krawędź",
    description:
      "Wytwarzana broń zadaje większe obrażenia — stopień dodaje je przy wytworzeniu",
    costs: [2],
    effect: { kind: "pieceNumber", number: "damage", amount: 2 },
    preview: {
      base: 0,
      step: 2,
      unit: {
        one: "dodatkowe obrażenie",
        few: "dodatkowe obrażenia",
        many: "dodatkowych obrażeń",
      },
    },
  },
  toolNimbleHands: {
    skill: "toolCrafting",
    tier: 1,
    name: "Sprawne ręce",
    description: "Krótsze wytwarzanie narzędzi",
    costs: [1, 2],
    effect: { kind: "grownDuration", actions: ["craft"], amount: 2 },
    preview: { base: 0, step: 2, unit: "min skrócenia" },
  },
  sturdyTools: {
    skill: "toolCrafting",
    tier: 3,
    name: "Wytrzymałe narzędzia",
    description:
      "Wytwarzane narzędzie znosi więcej użyć — stopień dodaje je przy wytworzeniu",
    costs: [1, 1, 2],
    effect: { kind: "pieceNumber", number: "uses", amount: 5 },
    preview: {
      base: 0,
      step: 5,
      unit: {
        one: "dodatkowe użycie",
        few: "dodatkowe użycia",
        many: "dodatkowych użyć",
      },
    },
  },
  sharpening: {
    skill: "toolCrafting",
    tier: 4,
    name: "Ostrzenie",
    description: "Kamień cofa 10 użyć zużycia toporka.",
    costs: [3],
    effect: { kind: "action", action: "sharpen" },
  },
  sharperTools: {
    skill: "toolCrafting",
    tier: 5,
    name: "Ostrzejsze narzędzia",
    description: "Wytwarzane narzędzie bardziej skraca swoją czynność",
    costs: [2, 2],
    effect: { kind: "pieceNumber", number: "shortening", amount: 1 },
    preview: { base: 0, step: 1, unit: "min szybciej" },
  },
  clothingNimbleHands: {
    skill: "clothingCrafting",
    tier: 1,
    name: "Sprawne ręce",
    description: "Krótsze wytwarzanie ubrań i tarczy",
    costs: [1, 2],
    effect: { kind: "grownDuration", actions: ["craft"], amount: 2 },
    preview: { base: 0, step: 2, unit: "min skrócenia" },
  },
  warmWeave: {
    skill: "clothingCrafting",
    tier: 2,
    name: "Ciepły splot",
    description:
      "Wytwarzane ubranie lepiej chroni przed chłodem — stopień dodaje to przy wytworzeniu",
    costs: [1, 1, 2],
    effect: { kind: "pieceNumber", number: "insulation", amount: 2 },
    preview: { base: 0, step: 2, unit: "% ocieplenia więcej" },
  },
  durableSeams: {
    skill: "clothingCrafting",
    tier: 4,
    name: "Trwałe szwy",
    description:
      "Wytwarzane ubranie dłużej się nie niszczy — stopień dodaje to przy wytworzeniu",
    costs: [1, 2],
    effect: { kind: "pieceNumber", number: "minutes", amount: 120 },
    preview: { base: 0, step: 120, unit: "min dłużej" },
  },
  patching: {
    skill: "clothingCrafting",
    tier: 5,
    name: "Łatanie",
    description: "Włókno cofa 120 minut zużycia noszonego ubrania.",
    costs: [3],
    effect: { kind: "action", action: "patch" },
  },
  strongShield: {
    skill: "clothingCrafting",
    tier: 6,
    name: "Mocna tarcza",
    description: "Wytwarzana tarcza znosi więcej ciosów",
    costs: [2],
    // The clothing draws no blows, so the raise reaches the shield alone.
    effect: { kind: "pieceNumber", number: "blows", amount: 5 },
    preview: { base: 0, step: 5, unit: EXTRA_BLOW_UNIT },
  },
  // The branches of the tree of lighting a fire with a flint (D-496, D-562).
  quickFlint: {
    skill: "fireStriking",
    tier: 1,
    name: "Wprawne krzesanie",
    description: "Krótsze krzesanie ognia",
    costs: [1, 1, 1],
    effect: {
      kind: "duration",
      actions: ["flintCampfire", "flintItem"],
      amount: 1,
    },
    // A lighting takes at least `MINIMUM_ACTION_MINUTES`, so the ranks may take off less than they give.
    preview: { base: 0, step: 1, unit: "min skrócenia", atMost: true },
  },
  slowFlint: {
    skill: "fireStriking",
    tier: 3,
    name: "Oszczędne krzesanie",
    description: "Krzesiwo zużywa się wolniej",
    costs: [1, 1],
    effect: { kind: "flintSpare", amount: 0.25 },
    preview: { base: 0, step: 25, unit: "% szansy" },
  },
  dryTinder: {
    skill: "fireStriking",
    tier: 5,
    name: "Sucha hubka",
    description: "Rozpala ognisko krzesiwem bez zużywania patyków",
    costs: [3],
    effect: { kind: "cleanFlint" },
  },
  // The branches of the spell trees after „Płomyk”, tree by tree in the order of the spells' data and within a tree
  // by tier (D-496). The numbers of the preview are the numbers the player sees before the purchase; the
  // effects give only the change per rank.
  longerWrap: {
    skill: "wrapSpell",
    tier: 1,
    name: "Dłuższa otulina",
    description: "Otulina trwa dłużej niż zwykłe 60 min",
    costs: [1, 1],
    effect: { kind: "wrapMinutes", amount: 20 },
    preview: { base: 0, step: 20, unit: "min dłużej" },
  },
  cheaperWrap: {
    skill: "wrapSpell",
    tier: 2,
    name: "Tańsza otulina",
    description: "Otul kosztuje mniej energii natury",
    costs: [1, 1],
    effect: { kind: "wrapEnergy", amount: 5 },
    preview: { base: 25, step: -5, unit: "energii natury" },
  },
  secondSkin: {
    skill: "wrapSpell",
    tier: 4,
    name: "Druga skóra",
    description: "Otulina nie mija z czasem, pęka po 3 ciosach",
    costs: [3],
    effect: { kind: "lastingWrap", blows: 3 },
    voids: {
      effect: "wrapMinutes",
      note: "Nic nie dodaje przy „Drugiej skórze”",
    },
  },
  enduringWrap: {
    skill: "wrapSpell",
    tier: 6,
    name: "Trwała otulina",
    description: "Otulina trwa jeszcze dłużej",
    costs: [2],
    // Adds nothing under „Druga skóra”, which holds the Otulina by its blows and not by its time (D-379).
    effect: { kind: "wrapMinutes", amount: 30 },
    preview: { base: 0, step: 30, unit: "min dłużej" },
  },
  strongerSpark: {
    skill: "sparkSpell",
    tier: 1,
    name: "Mocniejsza iskra",
    description: "Większe obrażenia Iskrą",
    costs: [1, 1, 1],
    effect: { kind: "damage", actions: ["spark"], amount: 2 },
    preview: { base: 6, step: 2, unit: DAMAGE_UNIT },
  },
  cheaperSpark: {
    skill: "sparkSpell",
    tier: 4,
    name: "Tańsza iskra",
    description: "Iskra kosztuje mniej energii natury",
    costs: [1, 1],
    effect: { kind: "spellEnergy", actions: ["spark"], amount: 3 },
    preview: { base: 10, step: -3, unit: "energii natury" },
  },
  firstBlow: {
    skill: "sparkSpell",
    tier: 5,
    name: "Rozbłysk",
    description:
      "Pierwszy cios starcia zawsze należy do postaci, także napadniętej",
    costs: [3],
    effect: { kind: "firstStrike" },
  },
  cheaperGust: {
    skill: "gustSpell",
    tier: 1,
    name: "Tańszy podmuch",
    description: "Podmuch kosztuje mniej energii natury",
    costs: [1, 1],
    effect: { kind: "spellEnergy", actions: ["gust"], amount: 5 },
    preview: { base: 20, step: -5, unit: "energii natury" },
  },
  galeOpening: {
    skill: "gustSpell",
    tier: 5,
    name: "Zawierucha",
    description: "Odbiera stworzeniu dwie najbliższe tury, a starcie trwa",
    costs: [3],
    effect: { kind: "action", action: "gale" },
  },
  // Acts on „Zawierucha”, which the branch above opens: bought without it, it gives nothing.
  cheaperGale: {
    skill: "gustSpell",
    tier: 6,
    name: "Tańsza zawierucha",
    description: "Zawierucha kosztuje mniej energii natury",
    costs: [1, 2],
    effect: { kind: "spellEnergy", actions: ["gale"], amount: 5 },
    preview: { base: 30, step: -5, unit: "energii natury" },
  },
  furtherSense: {
    skill: "senseSpell",
    tier: 1,
    name: "Dalsze wyczucie",
    description: "Wyczucie sięga dalej",
    costs: [1, 2],
    effect: { kind: "senseRadius", amount: 1 },
    preview: {
      base: 2,
      step: 1,
      unit: { one: "krok", few: "kroki", many: "kroków" },
    },
  },
  widerSense: {
    skill: "senseSpell",
    tier: 3,
    name: "Szersze wyczucie",
    description: "Więcej pól odsłoniętych jednym Wyczuciem",
    costs: [1, 2],
    effect: { kind: "senseTiles", amount: 1 },
    preview: { base: 1, step: 1, unit: "szt." },
  },
  cheaperSense: {
    skill: "senseSpell",
    tier: 6,
    name: "Tańsze wyczucie",
    description: "Wyczucie kosztuje mniej energii natury",
    costs: [1, 2],
    effect: { kind: "spellEnergy", actions: ["sense"], amount: 3 },
    preview: { base: 10, step: -3, unit: "energii natury" },
  },
  deeperRenew: {
    skill: "renewSpell",
    tier: 1,
    name: "Głębsza odnowa",
    description: "Odnowa cofa więcej ciosów zużycia",
    costs: [1, 1, 1],
    effect: { kind: "renewBlows", amount: 2 },
    preview: { base: 4, step: 2, unit: BLOW_UNIT },
  },
  quickRenew: {
    skill: "renewSpell",
    tier: 5,
    name: "Szybka odnowa",
    description: "Krótsze rzucanie Odnowy",
    costs: [2, 3],
    effect: { kind: "duration", actions: ["renew"], amount: 3 },
    preview: { base: 10, step: -3, unit: "min", minimum: 1 },
  },
} as const satisfies Record<string, BranchDef>;

export type BranchId = keyof typeof BRANCHES;
export const MINIMUM_ACTION_MINUTES = 1;
export const PATROL_LIMIT = 12;
