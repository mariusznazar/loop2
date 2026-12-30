import type { Condition, TripEntry } from "../types.js";

export type CreatureAction = { kind: "strike" } | { kind: "dodge" };

export type CreatureRule = {
  condition: Condition;
  action: CreatureAction;
};

/**
 * The kinds of a move a creature announces, in the order of the pick of „Przeciwnik szykuje” (D-1242);
 * a new condition asks for the first. Each label stands after „szykuje”, hence its case. The icon is
 * the sign of the kind, a file name in assets/icons without the extension (D-1243).
 */
export const MOVE_KINDS = {
  blow: { label: "zwykły cios", icon: "blow-sign" },
  strongBlow: { label: "mocny cios", icon: "strong-blow-sign" },
  guard: { label: "osłonę", icon: "guard-sign" },
} as const satisfies Record<string, { label: string; icon: string }>;

export type MoveKind = keyof typeof MOVE_KINDS;

/** One move of the fixed sequence of a creature (D-1240); only a blow wounds. */
export type CreatureMove = {
  /** Names the move; a move that stands twice in a sequence keeps one name. */
  id: string;
  /** The frame of the creature's sheet of poses that announces it, counted from 0. */
  frame: number;
  /** The words the chronicle puts after the name of the creature: at the announcement and at the move. */
  announced: string;
  carriedOut: string;
} & ({ kind: Exclude<MoveKind, "guard">; damage: number } | { kind: "guard" });

/**
 * What a creature does in the character's turn against the actions of `against` (D-1262): a dodge
 * that succeeds with a chance in percent, or a counterattack with a damage. It defends while its
 * stamina reaches `cost`, starts a fight with `max` and gets `regain` back a round.
 */
export type CreatureDefence = {
  /** Named here, since `ActionId` would make the types of the two tables circular. */
  against: readonly ("strike" | "kick")[];
  stamina: { max: number; cost: number; regain: number };
} & (
  { kind: "dodge"; chance: number } | { kind: "counterattack"; damage: number }
);

export type CreatureDef = {
  name: string;
  /** The accusative of the name, for a sentence that names the creature as what is struck: „wilka”. */
  accusative: string;
  /** The name after the preposition „z” („with”), in the form a sentence of the game gives it: „wilkiem”. */
  nameWith: string;
  /** File name in assets/icons, without the extension. */
  icon: string;
  /** One short sentence of what the creature is, with no number its other fields hold (D-487). */
  description: string;
  /** The event that reveals the creature to the player. */
  revealedBy: { kind: "attacked"; creature: string };
  health: number;
  /** The damage of the strongest move of its sequence. */
  strikeDamage: number;
  /** What the chronicle still prints of the creature; no fight reads it. */
  rules: readonly CreatureRule[];
  /** The sequence the creature repeats from its first move in every fight (D-1240). */
  moves: readonly CreatureMove[];
  /** Absent for a creature that does not defend. */
  defence?: CreatureDefence;
  /** The loot a beaten attack leaves, in pieces, in the order of the row (D-480). */
  loot: readonly TripEntry[];
};

/** The creatures that can attack the character, with the moves they repeat. */
export const CREATURES = {
  wolf: {
    name: "wilk",
    accusative: "wilka",
    nameWith: "wilkiem",
    icon: "wolf",
    description: "Zwinny drapieżnik, który napada postać.",
    revealedBy: { kind: "attacked", creature: "wolf" },
    health: 36,
    strikeDamage: 16,
    rules: [
      {
        condition: { kind: "healthBelow", value: 8 },
        action: { kind: "dodge" },
      },
      { condition: { kind: "always" }, action: { kind: "strike" } },
    ],
    moves: [
      {
        id: "bite",
        kind: "blow",
        damage: 6,
        frame: 0,
        announced: "szykuje się do ugryzienia",
        carriedOut: "gryzie",
      },
      {
        id: "leap",
        kind: "strongBlow",
        damage: 16,
        frame: 4,
        announced: "szykuje się do skoku",
        carriedOut: "skacze",
      },
      {
        id: "circle",
        kind: "guard",
        frame: 3,
        announced: "szykuje się do krążenia",
        carriedOut: "krąży",
      },
    ],
    defence: {
      kind: "dodge",
      chance: 30,
      against: ["strike", "kick"],
      stamina: { max: 30, cost: 30, regain: 30 },
    },
    loot: [
      { item: "wolfHide", count: 1 },
      { item: "wolfFang", count: 1 },
    ],
  },
  bear: {
    name: "niedźwiedź",
    accusative: "niedźwiedzia",
    nameWith: "niedźwiedziem",
    icon: "bear",
    description: "Ciężki i groźny drapieżnik, który napada postać.",
    revealedBy: { kind: "attacked", creature: "bear" },
    // Las — matecznik has to be solved with what the maps before it gave (D-438), and the same bear is the
    // attacker of Pustkowie — legowisko.
    health: 90,
    strikeDamage: 30,
    rules: [{ condition: { kind: "always" }, action: { kind: "strike" } }],
    moves: [
      {
        id: "paw",
        kind: "blow",
        damage: 9,
        frame: 0,
        announced: "szykuje się do ciosu łapą",
        carriedOut: "bije łapą",
      },
      {
        id: "paw",
        kind: "blow",
        damage: 9,
        frame: 0,
        announced: "szykuje się do ciosu łapą",
        carriedOut: "bije łapą",
      },
      {
        id: "crush",
        kind: "strongBlow",
        damage: 30,
        frame: 5,
        announced: "szykuje się do przygniecenia",
        carriedOut: "przygniata",
      },
    ],
    defence: {
      kind: "counterattack",
      damage: 15,
      against: ["strike", "kick"],
      stamina: { max: 100, cost: 100, regain: 50 },
    },
    loot: [{ item: "bearFur", count: 1 }],
  },
  fox: {
    name: "lis",
    accusative: "lisa",
    nameWith: "lisem",
    icon: "fox",
    description: "Chytry drapieżnik, który napada postać.",
    revealedBy: { kind: "attacked", creature: "fox" },
    health: 48,
    strikeDamage: 9,
    rules: [{ condition: { kind: "always" }, action: { kind: "strike" } }],
    moves: [
      {
        id: "bite",
        kind: "blow",
        damage: 9,
        frame: 0,
        announced: "szykuje się do ukąszenia",
        carriedOut: "kąsa",
      },
      {
        id: "dodgeAside",
        kind: "guard",
        frame: 3,
        announced: "szykuje się do uskoku",
        carriedOut: "uskakuje",
      },
    ],
    loot: [],
  },
} as const satisfies Record<string, CreatureDef>;

export type CreatureId = keyof typeof CREATURES;
