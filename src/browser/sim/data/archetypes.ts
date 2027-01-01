import type { ItemId } from "./items.js";
import type { Revelation } from "./revelations.js";
import type { SkillId } from "./skills.js";

/** What the actions of a fight use up (D-1260): the mage's nature energy or stamina. */
export type FightResource = "natureEnergy" | "stamina";

export type ArchetypeDef = {
  name: string;
  /** The word by which the archetype stands in the game's sentences, such as „robi to mag”, in lower case. */
  word: string;
  /** The resource a character of the archetype fights with (D-1260). */
  resource: FightResource;
  /** Whether the archetype has nature energy, which its spells cost (D-175): read from `resource`. */
  hasNatureEnergy: boolean;
  /**
   * File name in assets/icons, without the extension: the sign of the archetype beside its name on
   * the screen Postać (D-446).
   */
  icon: string;
  /** The character skills the archetype lets a character learn. */
  predispositions: readonly SkillId[];
  /** The event that brings the archetype into the Understanding; none where a new game holds it. */
  revealedBy?: Revelation;
  /** The tool a figure of the archetype leaves in the chest as the player meets it (D-541). */
  firstTool?: ItemId;
  /**
   * Whether the maps measured with this archetype alone give nothing to a measurement of the balance
   * instrument with another one (D-982); the game reads it nowhere.
   */
  ownMapsFeedNoOther?: boolean;
};

/** A row with `hasNatureEnergy` read from its resource, so the two cannot disagree. */
function withEnergyFlag<const Row extends { resource: FightResource }>(
  row: Row,
) {
  return { ...row, hasNatureEnergy: row.resource === "natureEnergy" };
}

const archetypes = {
  elementalMage: withEnergyFlag({
    name: "Mag żywiołów",
    word: "mag",
    resource: "natureEnergy",
    icon: "elemental-mage",
    predispositions: [
      "exploration",
      "smallItemGathering",
      "campfireCrafting",
      "eating",
      "oneHandedCombat",
      "kicking",
      "dodging",
      "tending",
      "flameSpell",
      "wrapSpell",
      "sparkSpell",
      "gustSpell",
      "senseSpell",
      "renewSpell",
      "emberSpell",
      "frostSpell",
      "enchanting",
    ],
  }),
  cook: withEnergyFlag({
    name: "Kucharz",
    word: "kucharz",
    resource: "stamina",
    icon: "cook",
    predispositions: [
      "exploration",
      "smallItemGathering",
      "campfireCrafting",
      "eating",
      "oneHandedCombat",
      "kicking",
      "dodging",
      "tending",
      // The cook's alone (D-1026).
      "cooking",
      // The cook's alone (D-1312).
      "dressing",
    ],
    revealedBy: { kind: "met", archetype: "cook" },
    firstTool: "lantern",
    ownMapsFeedNoOther: true,
  }),
  craftsman: withEnergyFlag({
    name: "Rzemieślnik",
    word: "rzemieślnik",
    resource: "stamina",
    icon: "craftsman",
    predispositions: [
      "exploration",
      "smallItemGathering",
      "campfireCrafting",
      "eating",
      "oneHandedCombat",
      "kicking",
      "dodging",
      "tending",
      "weaponCrafting",
      "toolCrafting",
      "clothingCrafting",
      // The mage has no flint and strikes no fire with it (D-560).
      "fireStriking",
      // The craftsman's alone (D-953).
      "extraction",
      // The craftsman's alone (D-995).
      "furnaceWork",
    ],
    revealedBy: { kind: "met", archetype: "craftsman" },
    firstTool: "flint",
  }),
} as const;

// Read from the rows before they are checked: the revelation of `ArchetypeDef` names an `ArchetypeId`.
export type ArchetypeId = keyof typeof archetypes;
export const ARCHETYPES = archetypes satisfies Record<string, ArchetypeDef>;

/** The archetype a character is created with where none is named, and the one assumed where no character stands. */
export const CREATED_ARCHETYPE: ArchetypeId = "elementalMage";
