/**
 * The words of a journey: a count of tiles and how far from the camp a place lies, which more than one of
 * its screens says, and who attacks in a land. Pure; nothing runs when the module is imported.
 */
import { CREATURES } from "../sim/data/creatures.js";
import { LANDS, type LandDef, type LandId } from "../sim/data/lands.js";
import { countedName } from "./counted-name.js";

const TILE_FORMS = { one: "kafelek", few: "kafelki", many: "kafelków" };

/** „1 kafelek”, „2 kafelki”, „14 kafelków”. */
export function tilesText(tiles: number): string {
  return `${tiles} ${countedName(tiles, TILE_FORMS)}`;
}

/** „14 kafelków od obozu”. */
export function fromCampText(tiles: number): string {
  return `${tilesText(tiles)} od obozu`;
}

/**
 * Who attacks in the land `land` and from how far, from the nearest on, those of one distance in the order
 * of the data: „napada lis, od 10 kafelków wilk”; null for a land where nobody attacks.
 */
export function opponentsText(land: LandId): string | null {
  const { attackers }: LandDef = LANDS[land];
  const nearestFirst = [...attackers].sort(
    (one, other) => one.fromTile - other.fromTile,
  );
  if (nearestFirst.length === 0) return null;
  const opponents = nearestFirst.map(({ id, fromTile }) => {
    const { name } = CREATURES[id];
    // After „od” the noun stands in the genitive: „od 1 kafelka”, „od 2 kafelków”.
    const noun = fromTile === 1 ? "kafelka" : "kafelków";
    return fromTile === 0 ? name : `od ${fromTile} ${noun} ${name}`;
  });
  return `napada ${opponents.join(", ")}`;
}
