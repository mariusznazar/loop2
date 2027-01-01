import { CREATURES, type CreatureDef } from "./data/creatures.js";
import { JOURNEY } from "./data/lands.js";
import type { ActiveCombat } from "./types.js";

/** What of a fight says which creature it is against and how far from the camp it began. */
export type FoughtCreature = Pick<ActiveCombat, "creatureId" | "tilesToCamp">;

/**
 * The creature of a fight with the numbers it has in it: the one place of the rules that gives the
 * health and the blows of an opponent, which the fight, the signs of the rules and the screens read
 * (D-1162). On a game map, and on the camp tile of a journey, these are the numbers of the creature's
 * data. On a journey its health, the damage of each blow and that of its counterattack grow by a share
 * of those for each tile from the camp where the fight began, without end, each rounded to a whole
 * number, a half up. All else of the creature stays.
 */
export function opponentOf({
  creatureId,
  tilesToCamp = 0,
}: FoughtCreature): CreatureDef {
  const data: CreatureDef = CREATURES[creatureId];
  if (tilesToCamp === 0) return data;
  // In whole tenths of a percent, so that a half of the data's number is a half exactly.
  const growth = Math.round(JOURNEY.opponentGrowthPercent * 10);
  const share = 1000 + growth * tilesToCamp;
  const grown = (value: number) => Math.floor((value * share + 500) / 1000);
  const { defence } = data;
  return {
    ...data,
    health: grown(data.health),
    strikeDamage: grown(data.strikeDamage),
    moves: data.moves.map((move) => ({ ...move, damage: grown(move.damage) })),
    ...(defence?.kind === "counterattack" && {
      defence: { ...defence, damage: grown(defence.damage) },
    }),
  };
}
