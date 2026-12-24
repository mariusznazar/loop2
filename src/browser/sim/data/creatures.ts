import type { Condition, TripEntry } from "../types.js";

export type CreatureAction = { kind: "strike" } | { kind: "dodge" };

export type CreatureRule = {
  condition: Condition;
  action: CreatureAction;
};

export type CreatureDef = {
  name: string;
  /** The accusative of the name, for a sentence that names the creature as what is struck: „wilka”. */
  accusative: string;
  /** The name after the preposition „z” („with”), in the form a sentence of the game gives it: „wilkiem”. */
  nameWith: string;
  /** File name in assets/icons, without the extension. */
  icon: string;
  /** Title of the icon, as its page on game-icons.net gives it; the section of credits names it. */
  iconTitle: string;
  /** One short sentence of what the creature is, with no number its other fields hold (D-487). */
  description: string;
  /** The event that reveals the creature to the player. */
  revealedBy: { kind: "attacked"; creature: string };
  health: number;
  strikeDamage: number;
  rules: readonly CreatureRule[];
  /** The loot a beaten attack leaves, in pieces, in the order of the row (D-480). */
  loot: readonly TripEntry[];
};

/** The creatures that can attack the character, with their ordered combat rules. */
export const CREATURES = {
  wolf: {
    name: "wilk",
    accusative: "wilka",
    nameWith: "wilkiem",
    icon: "wolf-head",
    iconTitle: "Wolf head icon",
    description: "Zwinny drapieżnik, który napada postać.",
    revealedBy: { kind: "attacked", creature: "wolf" },
    health: 24,
    strikeDamage: 7,
    rules: [
      {
        condition: { kind: "healthBelow", value: 8 },
        action: { kind: "dodge" },
      },
      { condition: { kind: "always" }, action: { kind: "strike" } },
    ],
    loot: [
      { item: "wolfHide", count: 1 },
      { item: "wolfFang", count: 1 },
    ],
  },
  bear: {
    name: "niedźwiedź",
    accusative: "niedźwiedzia",
    nameWith: "niedźwiedziem",
    icon: "bear-head",
    iconTitle: "Bear head icon",
    description: "Ciężki i groźny drapieżnik, który napada postać.",
    revealedBy: { kind: "attacked", creature: "bear" },
    // Weaker than in the predecessor game (120 health, strike 20), so that Las — matecznik can be solved
    // with what the maps before it gave (D-438); the same bear is the attacker of Pustkowie — legowisko.
    health: 70,
    strikeDamage: 12,
    // The bear has one rule, a strike: its only lever against the character is its numbers.
    rules: [{ condition: { kind: "always" }, action: { kind: "strike" } }],
    loot: [{ item: "bearFur", count: 1 }],
  },
  fox: {
    name: "lis",
    accusative: "lisa",
    nameWith: "lisem",
    icon: "fox-head",
    iconTitle: "Fox head icon",
    description: "Chytry drapieżnik, który napada postać.",
    revealedBy: { kind: "attacked", creature: "fox" },
    health: 36,
    strikeDamage: 8,
    // The fox has one rule, a strike, as the bear has.
    rules: [{ condition: { kind: "always" }, action: { kind: "strike" } }],
    loot: [],
  },
} as const satisfies Record<string, CreatureDef>;

export type CreatureId = keyof typeof CREATURES;
