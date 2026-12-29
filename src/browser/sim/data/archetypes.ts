import type { Revelation } from "./revelations.js";
import type { SkillId } from "./skills.js";

export type ArchetypeDef = {
  name: string;
  /** The word by which the archetype stands in the game's sentences, such as „robi to mag”, in lower case. */
  word: string;
  /** Whether the archetype has nature energy, which its spells cost (D-175); the cook and the craftsman have none. */
  hasNatureEnergy: boolean;
  /**
   * File name in assets/icons, without the extension: the sign of the archetype beside its name on
   * the screen Postać (D-446).
   */
  icon: string;
  /** Title of the icon, as its page on game-icons.net gives it; the section of credits names it. */
  iconTitle: string;
  /** The character skills the archetype lets a character learn. */
  predispositions: readonly SkillId[];
  /** The event that brings the archetype into the Understanding; none where a new game holds it. */
  revealedBy?: Revelation;
  /**
   * A sentence the screens show to the player while the archetype is picked or played, where it says
   * something the game does not yet do; none where the archetype has nothing to say. Remove the field
   * when that is done.
   */
  note?: string;
};

const archetypes = {
  elementalMage: {
    name: "Mag żywiołów",
    word: "mag",
    hasNatureEnergy: true,
    icon: "cultist",
    iconTitle: "Cultist icon",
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
  },
  cook: {
    name: "Kucharz",
    word: "kucharz",
    hasNatureEnergy: false,
    icon: "chef-toque",
    iconTitle: "Chef toque icon",
    predispositions: [
      "exploration",
      "smallItemGathering",
      "campfireCrafting",
      "eating",
      "oneHandedCombat",
      "kicking",
      "dodging",
      "tending",
      // The cook's alone (D-1022).
      "cooking",
    ],
    revealedBy: { kind: "met", archetype: "cook" },
    note: "Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.",
  },
  craftsman: {
    name: "Rzemieślnik",
    word: "rzemieślnik",
    hasNatureEnergy: false,
    icon: "anvil",
    iconTitle: "Anvil icon",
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
  },
} as const;

// Read from the rows before they are checked: the revelation of `ArchetypeDef` names an `ArchetypeId`.
export type ArchetypeId = keyof typeof archetypes;
export const ARCHETYPES = archetypes satisfies Record<string, ArchetypeDef>;

/** The archetype a character is created with where none is named, and the one assumed where no character stands. */
export const CREATED_ARCHETYPE: ArchetypeId = "elementalMage";

/** The sentence the archetype holds for the screens, `note` of its data; none where it holds none. */
export function archetypeNote(archetype: ArchetypeId): string | undefined {
  const def: ArchetypeDef = archetypes[archetype];
  return def.note;
}
