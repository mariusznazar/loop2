// What the place where the character stands now does to it: the ambient temperature and the character
// skills suppressed there. The one point that answers it for a run going on, so that the rules of the
// run and its screen hold for the tile of a journey as for a game map. Nothing here is remembered: a
// character that has moved is asked about where it stands then.
import { LANDS, landOfMap, type LandId } from "./data/lands.js";
import type { MapDef } from "./data/map-defs.js";
import { MAPS, type MapId } from "./data/maps.js";
import type { SkillId } from "./data/skills.js";
import { journeyStanding } from "./journey-tiles.js";
import type { JourneyWorld } from "./journey-world.js";
import { skillsWithout } from "./skills.js";
import type { CharacterSkills, Hex, RunCharacter } from "./types.js";
import type { Refuse } from "./variable-check.js";

/** What a place does to the character on it. The data of a game map are the surroundings of its every tile. */
export type Surroundings = Pick<MapDef, "ambientTemperature" | "suppresses">;

/**
 * Where the character of a run stands: on a game map, whichever its tile, or on a tile of the world of
 * a journey. A run of either kind is such a place as it is, and so says where it stands now.
 */
export type Standing =
  | { mapId: MapId }
  | { world: Pick<JourneyWorld, "seed">; character: { at: Hex } };

/** The land where a character stands: that of its tile on a journey, else that of its game map, if any. */
export function landHere(at: Standing): LandId | undefined {
  return "world" in at ? journeyStanding(at).land : landOfMap(MAPS[at.mapId]);
}

/** A land of the journeys that a program names, as the condition „Jestem w” does. */
export function checkLand(value: unknown, refuse: Refuse): LandId {
  if (typeof value !== "string" || !Object.hasOwn(LANDS, value))
    refuse("program: not a land of the journeys");
  return value as LandId;
}

/** One list for every map that suppresses none, so that two answers for one place are the same value. */
const NONE: readonly SkillId[] = [];

/**
 * The surroundings of the character now: on a game map those of the map's data, the skills it suppresses
 * beyond its land among them; on a tile of a journey the tile's own temperature and exactly the skills
 * its land suppresses (D-58, D-120, D-1340). `map` is the data of the map where the caller holds them,
 * which may differ from the game's own; left out, those are read.
 */
export function surroundingsHere(
  at: Standing,
  map?: MapDef | null,
): Surroundings {
  if ("world" in at) {
    const { land, temperature } = journeyStanding(at);
    return {
      ambientTemperature: temperature,
      suppresses: LANDS[land].suppresses,
    };
  }
  return map ?? MAPS[at.mapId];
}

/**
 * The character skills suppressed where the character stands now (D-120). None without a run and at the
 * camp, which is on no map and names none.
 */
export function suppressedHere(
  at: Standing | { mapId?: undefined } | null,
): readonly SkillId[] {
  if (at === null) return NONE;
  if (!("world" in at) && at.mapId === undefined) return NONE;
  return surroundingsHere(at).suppresses ?? NONE;
}

/**
 * The skills of the character as the place where it stands now lets them act (D-120): less those
 * suppressed there, so that no branch bought in them counts; the very skills it has where none is. The
 * character keeps its skills, which these never replace.
 */
export function skillsHere(
  run: Standing & { character: Pick<RunCharacter, "skills"> },
): CharacterSkills {
  return skillsWithout(run.character.skills, suppressedHere(run));
}

/**
 * The character skills the map `mapId` suppresses (D-120), for a character that is not on it yet: the
 * page of the map, the send, the things for the way, the start of a run and its restart.
 */
export function suppressedOn(mapId: MapId): readonly SkillId[] {
  return MAPS[mapId].suppresses ?? NONE;
}
