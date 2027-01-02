/**
 * Which character of the camp picture of Siedziba is chosen (D-1691): by a press, by „‹” and „›” and
 * after a new reading of the camp. Pure; nothing runs when the module is imported.
 */
import type { CharacterId } from "../sim/types.js";
import type { CampFigure } from "./camp-figures.js";
import { campFigureBox } from "./camp-scene.js";

/** How far from a figure a press still takes it, in pixels of the page. */
const REACH_PX = 24;

/**
 * The character whose figure is nearest to a point of the drawing, within `REACH_PX` of the page from
 * the box of the figure, or null; `scale` is the pixels of the page to one of the drawing. Of figures
 * as near, the one painted in front is taken: the lower one, and on one line the later one.
 */
export function pressedCharacter(
  point: { x: number; y: number },
  figures: readonly CampFigure[],
  scale: number,
): CharacterId | null {
  let taken: { id: CharacterId; away: number; line: number } | null = null;
  for (const figure of figures) {
    const { x, y, width, height } = campFigureBox(figure);
    const across = Math.max(x - point.x, 0, point.x - (x + width));
    const down = Math.max(y - point.y, 0, point.y - (y + height));
    const away = Math.hypot(across, down) * scale;
    if (away > REACH_PX) continue;
    const nearer =
      taken === null ||
      away < taken.away ||
      (away === taken.away && figure.y >= taken.line);
    if (nearer) taken = { id: figure.id, away, line: figure.y };
  }
  return taken?.id ?? null;
}

/** The character „›” (`step` 1) or „‹” (`step` -1) goes to from `chosen`, round and round. */
export function steppedChoice(
  atCamp: readonly CharacterId[],
  chosen: CharacterId,
  step: 1 | -1,
): CharacterId {
  const next = atCamp.indexOf(chosen) + step + atCamp.length;
  return atCamp[next % atCamp.length];
}

/**
 * The choice after a reading of the camp: `before` is the team at the reading before and `atCamp` who
 * is at the camp now, both in the order of the team; an entering of Siedziba has no choice and no team
 * before. The computer layout always holds a choice while somebody is at the camp; the phone layout
 * only keeps one the player made.
 */
export function keptChoice(
  chosen: CharacterId | null,
  before: readonly CharacterId[],
  atCamp: readonly CharacterId[],
  phone: boolean,
): CharacterId | null {
  if (chosen !== null && atCamp.includes(chosen)) return chosen;
  if (phone) return null;
  if (chosen === null) return atCamp[0] ?? null;
  // A character new since the reading before stands after all of them in the order of creation (D-54).
  const order = [...before, ...atCamp.filter((id) => !before.includes(id))];
  const at = order.indexOf(chosen);
  const round = [...order.slice(at + 1), ...order.slice(0, at)];
  return round.find((id) => atCamp.includes(id)) ?? null;
}
