import { ACTIONS } from "./data/actions.js";
import { BRANCHES, type BranchEffect, type BranchId } from "./data/skills.js";
import { branchRank, skillBonus } from "./skills.js";
import type { CharacterSkills, MapRun, Wrap } from "./types.js";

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
 * The Otulina a landing „Otul” gives a character of `skills` (D-58, D-379): with „Druga skóra” bought,
 * the blows of its data, which no time takes; otherwise the game minutes of the spell's data and those
 * of each rank of „Dłuższa otulina”. Always a whole new count, never one added to an Otulina left.
 */
export function castWrap(skills: CharacterSkills): Wrap {
  const blows = lastingBlows(skills);
  if (blows > 0) return { kind: "lasting", blowsLeft: blows };
  return {
    kind: "timed",
    minutesLeft:
      ACTIONS.wrap.spell.lastingMinutes + skillBonus(skills, "wrapMinutes"),
  };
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
