import { startingBody, startingNatureEnergy } from "./body.js";
import {
  copyGearPieces,
  copyPiece,
  newBackpack,
  newGear,
  newGearPieces,
  newTraits,
} from "./character.js";
import type { Traits } from "./data/traits.js";
import type { Piece } from "./pieces.js";
import { streamState } from "./random.js";
import { copySkills } from "./skills.js";
import type {
  ArchetypeFigure,
  Backpack,
  CharacterId,
  CharacterSkills,
  Gear,
  GearPieces,
  Hex,
  RunBody,
  Wear,
} from "./types.js";
import { newWear } from "./wear.js";

/** What a map run starts with besides its map, seed, program and ids; each field has a new character's default. */
export type MapRunOptions = {
  traits?: Traits;
  skills?: CharacterSkills;
  backpack?: Backpack;
  gear?: Gear;
  wear?: Wear;
  backpackPieces?: readonly Piece[];
  gearPieces?: GearPieces;
  hasNatureEnergy?: boolean;
  figure?: ArchetypeFigure | null;
};

/** What every run starts with, on any ground: a rested body, the generators of the seed and no event yet. */
export function startingRunBody(
  seed: number,
  characterId: CharacterId,
  at: Hex,
  {
    traits = newTraits(),
    skills = {},
    backpack = newBackpack(),
    gear = newGear(),
    wear = newWear(),
    backpackPieces = [],
    gearPieces = newGearPieces(),
    hasNatureEnergy = true,
  }: MapRunOptions,
): RunBody {
  return {
    seed,
    minute: 0,
    practice: {},
    character: {
      id: characterId,
      at: { ...at },
      traits: { ...traits },
      skills: copySkills(skills),
      backpack: { ...backpack },
      backpackPieces: backpackPieces.map(copyPiece),
      gear: { ...gear },
      gearPieces: copyGearPieces(gearPieces),
      wear: { ...wear },
    },
    madeHereCounts: {},
    body: startingBody(),
    natureEnergy: startingNatureEnergy(),
    hasNatureEnergy,
    figure: null,
    wrap: null,
    warmMeal: null,
    dish: null,
    campfires: [],
    burningItems: [],
    furnace: null,
    fed: null,
    fedStreak: 0,
    wanderRandom: streamState(seed, "wander"),
    gatherRandom: streamState(seed, "gather"),
    pieceRandom: streamState(seed, "piece"),
    flintRandom: streamState(seed, "sparing"),
    extractionRandom: streamState(seed, "extraction"),
    cookingRandom: streamState(seed, "cooking"),
    dressingRandom: streamState(seed, "dressing"),
    attackRandom: streamState(seed, "attack"),
    attackCooldownStart: 0,
    activeCombat: null,
    lastCombat: null,
    streak: 0,
    defeatedAttacks: 0,
    death: null,
    completion: null,
    current: null,
  };
}
