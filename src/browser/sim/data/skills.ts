import type { ActionId } from "./actions.js";
import {
  BLOW_UNIT,
  DAMAGE_LESS_UNIT,
  DAMAGE_MORE_UNIT,
  DAMAGE_UNIT,
  PLACE_UNIT,
  TURN_UNIT,
  type BranchEffect,
  type UnitForms,
} from "./branch-effects.js";
import { BRANCHES_OF_EXTRACTION } from "./branches-of-extraction.js";
import { BRANCHES_OF_COOKING } from "./branches-of-cooking.js";
import { BRANCHES_OF_FURNACE } from "./branches-of-furnace.js";
import { BRANCHES_OF_MAKING } from "./branches-of-making.js";
import { BRANCHES_WITHOUT_NUMBER } from "./branches-without-number.js";
import { ENCHANTING_BRANCHES, ENCHANTING_SKILL } from "./enchanting.js";
import type { ItemId } from "./items.js";
import type { Revelation } from "./revelations.js";
import { TRAITS } from "./traits.js";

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
    thresholds: [
      30, 80, 160, 280, 450, 680, 980, 1350, 1800, 2350, 3000, 3900, 5000, 6300,
      7800,
    ],
  },
  campfireCrafting: {
    name: "Wytwarzanie ogniska",
    // The making of firewood and of the torch grows it as the campfire does (D-479).
    grownBy: [
      { action: "craftCampfire" },
      { action: "feedCampfire" },
      { action: "dismantleCampfire" },
      // „Rozpal latarenką”, which the mage's nature energy closes to it though it has the skill (D-560).
      { action: "lanternCampfire" },
      { action: "craft", item: "firewood" },
      { action: "craft", item: "torch" },
    ],
    thresholds: [20, 55, 110, 190, 300, 450, 650, 900, 1200],
  },
  eating: {
    name: "Jedzenie",
    // „Zjedz” with every food, the making of dried berries and „Nakarm” (D-479).
    grownBy: [
      { action: "eat" },
      { action: "craft", item: "driedBerry" },
      { action: "feed" },
    ],
    thresholds: [15, 40, 80, 140, 230, 360, 540],
  },
  oneHandedCombat: {
    name: "Walka bronią jednoręczną",
    // „Uderz” and „Rzuć” with every target.
    grownBy: [{ action: "strike" }, { action: "throwWeapon" }],
    thresholds: [15, 40, 100, 300, 550, 870, 1270, 1760],
  },
  kicking: {
    name: "Kopanie",
    grownBy: [{ action: "kick" }, { action: "kickPaw" }],
    thresholds: [10, 30, 60, 105, 170, 260],
  },
  dodging: {
    name: "Unik przed ciosem",
    grownBy: [{ action: "dodge" }],
    thresholds: [4, 15, 35, 65, 110, 175],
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
  // The craftsman's trees of making, after the trees the archetypes share and before the spell trees,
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
      { action: "sharpen", item: "pickaxe" },
      { action: "sharpen", item: "ironPickaxe" },
      { action: "craft", item: "flint" },
      { action: "craft", item: "hideCarrier" },
      { action: "craft", item: "pickaxe" },
      { action: "craft", item: "whetstone" },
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
  // The craftsman's tree of taking a material from the rock with a pickaxe (D-953, D-954).
  extraction: {
    name: "Wydobycie",
    grownBy: [{ action: "chip" }, { action: "split" }],
    thresholds: [4, 10, 20, 32, 50, 72, 100, 132, 170],
  },
  // The craftsman's tree of the work at a furnace (D-995): everything done there grows it alone
  // (D-479).
  furnaceWork: {
    name: "Praca przy piecu",
    grownBy: [
      { action: "lightFurnace" },
      { action: "feedFurnace" },
      { action: "craft", item: "sword" },
      { action: "craft", item: "ironPickaxe" },
      { action: "craft", item: "breastplate" },
      { action: "rekindleFurnace" },
      { action: "reforge", item: "sword" },
      { action: "reforge", item: "ironPickaxe" },
      { action: "reforge", item: "breastplate" },
    ],
    thresholds: [4, 10, 20, 32, 50, 72, 100, 132, 170],
  },
  // The eight spell trees, after the trees above, in the order of the spells' data (D-379).
  flameSpell: {
    name: "Rzucanie czaru Płomyk",
    // The making of the lantern grows it too, so the mage alone makes it (D-479).
    grownBy: [
      { action: "lightCampfire" },
      { action: "lightItem" },
      { action: "craft", item: "lantern" },
    ],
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
    grownBy: [{ action: "sense" }, { action: "summon" }],
    thresholds: [10, 30, 70, 130, 220, 340, 500, 710],
  },
  renewSpell: {
    name: "Rzucanie czaru Odnowa",
    grownBy: [{ action: "renew" }, { action: "greatRenewal" }],
    thresholds: [5, 15, 35, 80, 140, 220, 325],
  },
  emberSpell: {
    name: "Rzucanie czaru Żar",
    grownBy: [{ action: "ember" }],
    thresholds: [5, 15, 30, 55, 90],
  },
  frostSpell: {
    name: "Rzucanie czaru Szron",
    grownBy: [{ action: "frost" }],
    thresholds: [5, 15, 30, 55, 90],
  },
  enchanting: ENCHANTING_SKILL,
  // The cook's alone, after the trees of the mage and the craftsman (D-1026). Every finished cooking
  // grows it, whatever its portions.
  cooking: {
    name: "Gotowanie",
    grownBy: [{ action: "cookDish" }, { action: "cookPot" }],
    thresholds: [3, 8, 15, 25, 40, 60, 85, 115],
  },
} as const;

export type SkillId = keyof typeof skills;
export const SKILLS = skills satisfies Record<string, SkillDef>;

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
  strongBack: {
    skill: "smallItemGathering",
    tier: 5,
    name: "Mocne plecy",
    description: "Więcej miejsca w plecaku, a nosidło dodaje swoje osobno",
    costs: [1, 1, 1, 1, 1, 2, 2, 3],
    effect: { kind: "carryingCapacity", amount: 1 },
    // The whole backpack with nothing worn on „Plecy”, not the gain alone.
    preview: { base: TRAITS.carryingCapacity, step: 1, unit: PLACE_UNIT },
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
  dismantling: BRANCHES_WITHOUT_NUMBER.dismantling,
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
      actions: [
        "wander",
        "walkTo",
        "walkToCampfire",
        "walkToFurnace",
        "walkToWanderers",
      ],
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
  weaponThrow: BRANCHES_WITHOUT_NUMBER.weaponThrow,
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
  pawKick: BRANCHES_WITHOUT_NUMBER.pawKick,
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
  vigilance: BRANCHES_WITHOUT_NUMBER.vigilance,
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
  warmMeal: BRANCHES_WITHOUT_NUMBER.warmMeal,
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
  ...BRANCHES_OF_MAKING,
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
  ...BRANCHES_OF_EXTRACTION,
  ...BRANCHES_OF_FURNACE,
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
  summoning: BRANCHES_WITHOUT_NUMBER.summoning,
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
  greatRenewing: BRANCHES_WITHOUT_NUMBER.greatRenewing,
  quickRenew: {
    skill: "renewSpell",
    tier: 5,
    name: "Szybka odnowa",
    description: "Krótsze rzucanie Odnowy",
    costs: [2, 3],
    effect: { kind: "duration", actions: ["renew"], amount: 3 },
    preview: { base: 10, step: -3, unit: "min", minimum: 1 },
  },
  strongerEmber: {
    skill: "emberSpell",
    tier: 1,
    name: "Mocniejszy żar",
    description: "Żar parzy mocniej",
    costs: [1, 1],
    effect: { kind: "burnDamage", amount: 1 },
    preview: { base: 3, step: 1, unit: DAMAGE_UNIT },
  },
  longerEmber: {
    skill: "emberSpell",
    tier: 2,
    name: "Dłuższy żar",
    description: "Żar tli się dłużej",
    costs: [1, 2],
    effect: { kind: "burnTurns", amount: 1 },
    preview: { base: 4, step: 1, unit: TURN_UNIT },
  },
  emberFeeding: {
    skill: "emberSpell",
    tier: 5,
    name: "Podsycenie",
    description: "Iskra podsyca żar",
    costs: [3],
    effect: { kind: "burnFeed", actions: ["spark"], amount: 1 },
  },
  cheaperFrost: {
    skill: "frostSpell",
    tier: 1,
    name: "Tańszy szron",
    description: "Szron kosztuje mniej energii natury",
    costs: [1, 1],
    effect: { kind: "spellEnergy", actions: ["frost"], amount: 5 },
    preview: { base: 25, step: -5, unit: "energii natury" },
  },
  longerFrost: {
    skill: "frostSpell",
    tier: 2,
    name: "Dłuższy szron",
    description: "Szron trzyma dłużej",
    costs: [1, 2],
    effect: { kind: "slowTurns", amount: 2 },
    preview: { base: 2, step: 2, unit: TURN_UNIT },
  },
  brittleIce: {
    skill: "frostSpell",
    tier: 5,
    name: "Kruchy lód",
    description: "Iskra mocniej rani spowolnione stworzenie",
    costs: [3],
    effect: { kind: "slowedDamage", actions: ["spark"], amount: 3 },
  },
  ...ENCHANTING_BRANCHES,
  // The branches of the cook's tree, after the enchanting, which the mage alone holds (D-1026).
  ...BRANCHES_OF_COOKING,
} as const satisfies Record<string, BranchDef>;

export type BranchId = keyof typeof BRANCHES;
export const MINIMUM_ACTION_MINUTES = 1;
export const PATROL_LIMIT = 12;
