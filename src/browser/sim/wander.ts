/**
 * Where „Wędruj” may go (D-375). „Dalej od obozu” narrows the tiles to those farther from the camp on
 * a journey; a game map has no camp, so there it goes as „Gdziekolwiek” does.
 */
import { tilesBeside, type GroundTile, type GroundTiles } from "./ground.js";
import { tilesToCamp } from "./journey-tiles.js";
import type { Action, Hex } from "./types.js";
import type { Refuse } from "./variable-check.js";

/**
 * The tiles a start of „Wędruj” draws one of: of the tiles beside the character, those farther from
 * the camp where `away` is set on a journey, and of those the unrevealed ones where there are any. The
 * order is that of the tiles beside, which the draw reads.
 */
export function wanderCandidates(
  run: GroundTiles & { character: { at: Hex } },
  away: boolean,
): GroundTile[] {
  const { at } = run.character;
  const beside = tilesBeside(run, at);
  const around =
    away && "world" in run
      ? beside.filter((tile) => tilesToCamp(tile.at) > tilesToCamp(at))
      : beside;
  const unrevealed = around.filter((tile) => !tile.revealed);
  return unrevealed.length > 0 ? unrevealed : around;
}

/** „Wędruj” read from a program: its one further key `away` takes `true` alone, and may be left out. */
export function checkWander(
  value: Record<string, unknown>,
  refuse: Refuse,
): Action {
  if (!Object.hasOwn(value, "away")) return { kind: "wander" };
  if (value.away !== true) refuse("program: not a direction of „Wędruj”");
  return { kind: "wander", away: true };
}
