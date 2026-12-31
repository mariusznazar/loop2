import { DAMAGE_LESS_UNIT, type BranchEffect } from "./branch-effects.js";

/**
 * The powers a mage can put into one piece of an item (D-791), by their identifiers, with their base
 * numbers. `into` names the property of an item's row that a kind kept piece by piece has where the
 * power goes into it: a weapon or a piece of clothing. `value` is the number a piece keeps: for
 * `flame` the damage taken off the creature's nearest blow, for `ember` the damage of the burn a turn,
 * for `frost` the turns the creature loses, for `warmth` the minutes of a map run it lasts. `raisedBy`
 * names the effect of a branch that adds to that number (D-793).
 */
export const ENCHANTMENTS = {
  flame: { into: "weapon", value: 4, raisedBy: "flameWeakening" },
  ember: { into: "weapon", value: 5, turns: 4 },
  frost: { into: "weapon", value: 1 },
  warmth: {
    into: "clothing",
    value: 60,
    degreesPerMinute: 0.1,
    raisedBy: "warmthMinutes",
  },
} as const satisfies Record<
  string,
  {
    into: "weapon" | "clothing";
    value: number;
    turns?: number;
    degreesPerMinute?: number;
    raisedBy?: BranchEffect["kind"];
  }
>;

export type EnchantmentKind = keyof typeof ENCHANTMENTS;

/** What each enchanting uses up from the backpack, the same for every power and target (D-792). */
export const ENCHANTING_PIECE = { item: "wolfFang", count: 1 } as const;

/** The four actions „Zaklnij”, in the order of the action pick. */
const ENCHANTING_ACTIONS = [
  "enchantFlame",
  "enchantEmber",
  "enchantFrost",
  "enchantWarmth",
] as const;

/**
 * The mage's character skill „Zaklinanie przedmiotów” (D-790), grown by each „Zaklnij” with every
 * target (D-193). The shape of this row and of the branches below is checked in skills.ts, which
 * takes them.
 */
export const ENCHANTING_SKILL = {
  name: "Zaklinanie przedmiotów",
  grownBy: ENCHANTING_ACTIONS.map((action) => ({ action })),
  thresholds: [1, 3, 6, 10, 16, 24],
} as const;

/** The branches of „Zaklinanie przedmiotów”, by tier (D-496, D-497, D-793). */
export const ENCHANTING_BRANCHES = {
  strongerWeaponFlame: {
    skill: "enchanting",
    tier: 1,
    name: "Mocniejszy płomyk",
    description: "Płomyk w broni mocniej osłabia cios stworzenia",
    costs: [1, 1],
    effect: { kind: "flameWeakening", amount: 1 },
    preview: {
      base: ENCHANTMENTS.flame.value,
      step: 1,
      unit: DAMAGE_LESS_UNIT,
    },
  },
  longerClothingWarmth: {
    skill: "enchanting",
    tier: 2,
    name: "Dłuższe ciepło",
    description: "Ciepło w ubraniu trwa dłużej",
    costs: [1],
    effect: { kind: "warmthMinutes", amount: 30 },
    preview: { base: ENCHANTMENTS.warmth.value, step: 30, unit: "min" },
  },
  weaponEmber: {
    skill: "enchanting",
    tier: 3,
    name: "Żar w broni",
    description: "Pozwala zakląć broń żarem, który podpala stworzenie",
    costs: [2],
    effect: { kind: "action", action: "enchantEmber" },
  },
  weaponFrost: {
    skill: "enchanting",
    tier: 4,
    name: "Szron w broni",
    description: "Pozwala zakląć broń szronem, który odbiera stworzeniu turę",
    costs: [2],
    effect: { kind: "action", action: "enchantFrost" },
  },
  cheaperEnchanting: {
    skill: "enchanting",
    tier: 5,
    name: "Tańsze zaklinanie",
    description: "Zaklinanie kosztuje mniej energii natury",
    costs: [1, 1],
    effect: { kind: "spellEnergy", actions: ENCHANTING_ACTIONS, amount: 5 },
    preview: { base: 40, step: -5, unit: "energii natury" },
  },
} as const;
