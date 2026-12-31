import { ACTIONS } from "./data/actions.js";
import { WIELDING_SLOT } from "./data/gear.js";
import type { BranchEffect } from "./data/branch-effects.js";
import { BRANCHES, type BranchId } from "./data/skills.js";
import { tilesWithin, withRevealed, type GroundTiles } from "./ground.js";
import { hexDistance } from "./hex.js";
import type { GameEvent } from "./run.js";
import { branchRank, skillBonus } from "./skills.js";
import type { CharacterSkills, MapRun, RunCharacter, Wrap } from "./types.js";
import type { ItemId } from "./data/items.js";
import type { ResourceId } from "./data/resources.js";
import { lessWorn } from "./wear.js";

/** What is left of the Otulina that lasts: its whole game minutes, or its blows with „Druga skóra”. */
export type WrapLeft =
  { kind: "minutes"; minutes: number } | { kind: "blows"; blows: number };

/**
 * The Otulina that lasts on the map run (D-58): the whole game minutes left of it, or, with „Druga
 * skóra”, the blows it bears before it breaks; null where none lasts. It reads the map run alone, so
 * the body's step, the note under the temperature and whatever else shows Otulina read it here rather
 * than in the fields of the state. Inputs stay unchanged.
 */
export function wrapLeft(run: Pick<MapRun, "wrap">): WrapLeft | null {
  const { wrap } = run;
  if (wrap === null) return null;
  return wrap.kind === "timed"
    ? { kind: "minutes", minutes: wrap.minutesLeft }
    : { kind: "blows", blows: wrap.blowsLeft };
}

/** The blows of the bought branch that makes Otulina last, „Druga skóra”; 0 where none is bought. */
function lastingBlows(skills: CharacterSkills): number {
  return Object.entries(BRANCHES).reduce((blows, [id, branch]) => {
    const effect: BranchEffect = branch.effect;
    return effect.kind === "lastingWrap" &&
      branchRank(skills, id as BranchId) > 0
      ? Math.max(blows, effect.blows)
      : blows;
  }, 0);
}

/**
 * The most an Otulina of a character of `skills` holds, as a landing „Otul” gives it (D-58, D-379): the
 * game minutes of the spell's data and those of each rank of „Dłuższa otulina” and „Trwała otulina”, and
 * the blows of „Druga skóra”, 0 where it is not bought. Inputs stay unchanged.
 */
export function wrapMost(skills: CharacterSkills): {
  minutes: number;
  blows: number;
} {
  return {
    minutes:
      ACTIONS.wrap.spell.lastingMinutes + skillBonus(skills, "wrapMinutes"),
    blows: lastingBlows(skills),
  };
}

/**
 * The Otulina a landing „Otul” gives a character of `skills` (D-58, D-379): with „Druga skóra” bought,
 * the blows of its data, which no time takes; otherwise the game minutes of the spell's data and those
 * of each rank of „Dłuższa otulina” and „Trwała otulina”. Always a whole new count, never one added to an
 * Otulina left.
 */
export function castWrap(skills: CharacterSkills): Wrap {
  const most = wrapMost(skills);
  if (most.blows > 0) return { kind: "lasting", blowsLeft: most.blows };
  return { kind: "timed", minutesLeft: most.minutes };
}

/**
 * Otulina in the body's step of a game minute outside combat (D-71, spec D5): the warmth it gives the
 * body in that minute, the spell's data's, where an Otulina lasts, and none where none does; and the
 * Otulina after the minute, one of its minutes passed where it has no „Druga skóra”, none once its
 * minutes would reach 0, and as it was with „Druga skóra”. The minutes of combat take no such step.
 * Inputs stay unchanged.
 */
export function wrapMinute(run: Pick<MapRun, "wrap">): {
  warmth: number;
  wrap: Wrap | null;
} {
  const left = wrapLeft(run);
  if (left === null) return { warmth: 0, wrap: null };
  const warmth = ACTIONS.wrap.spell.warmth;
  if (left.kind === "blows")
    return { warmth, wrap: { kind: "lasting", blowsLeft: left.blows } };
  const minutes = left.minutes - 1;
  return {
    warmth,
    wrap: minutes > 0 ? { kind: "timed", minutesLeft: minutes } : null,
  };
}

/**
 * The ground after a landing „Wyczuj — {rzecz}” and the events of what it revealed (D-25, D-379). Of the
 * unrevealed tiles within `radius` steps of the grid from the character's tile, its own tile included at
 * 0 steps, on which some of `resource` lies, it reveals the nearest, of two equally near the earlier in
 * the order of the ground's tiles, as a walk breaks ties; as many as the spell's data give and one
 * more for each rank of „Szersze wyczucie”, fewer where fewer lie within the radius. Each tile revealed
 * gives its event in `minute`, in that order, as an exploring does; one that finds none
 * reveals nothing. The caller gives the radius (`senseRadius`) and takes the price and the practice.
 * Inputs stay unchanged.
 */
export function sensed(
  ground: GroundTiles,
  character: Pick<RunCharacter, "at" | "skills">,
  resource: ResourceId,
  radius: number,
  minute: number,
): { ground: GroundTiles; events: GameEvent[] } {
  const count =
    ACTIONS.sense.spell.tiles + skillBonus(character.skills, "senseTiles");
  const lying = tilesWithin(ground, character.at, radius).filter(
    (tile) => !tile.revealed && (tile.stock[resource] ?? 0) > 0,
  );
  // The sort is stable, so of two equally near tiles the one earlier in the order of the ground stays first.
  const found = [...lying]
    .sort(
      (a, b) =>
        hexDistance(a.at, character.at) - hexDistance(b.at, character.at),
    )
    .slice(0, count);
  const places = lying.filter((tile) => found.includes(tile));
  return {
    ground: withRevealed(
      ground,
      places.map(({ at }) => at),
    ),
    events: places.map(({ at }) => ({
      kind: "tileRevealed",
      minute,
      at: { ...at },
    })),
  };
}

/**
 * The character after a landing „Odnów — {rzecz}” renewed `item` (D-145, D-451, D-379): the piece of
 * `item` the main hand holds with the spell's blows of the data, and 2 more for each rank of „Głębsza
 * odnowa” in `skills`, those that act on the map (D-120), taken off its wear, to 0 at the lowest, its
 * numbers as they were, and everything else of the character, every other piece, of the backpack or
 * another slot, and the counts of blows included, as it was. Null where the main hand holds no piece of `item`, or one that has lost no blow: the spell then
 * takes no hold. A kind counted in pieces, as the stick, has no piece in the hand, so nothing renews it.
 * Inputs stay unchanged.
 */
export function renewed<C extends Pick<RunCharacter, "gear" | "gearPieces">>(
  character: C,
  item: ItemId,
  skills: CharacterSkills,
): C | null {
  const piece = character.gearPieces[WIELDING_SLOT];
  if (
    character.gear[WIELDING_SLOT] !== item ||
    piece === null ||
    piece.wear === 0
  )
    return null;
  const blows = ACTIONS.renew.spell.blows + skillBonus(skills, "renewBlows");
  return {
    ...character,
    gearPieces: {
      ...character.gearPieces,
      [WIELDING_SLOT]: lessWorn(piece, blows),
    },
  };
}
