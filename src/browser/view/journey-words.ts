/**
 * The words of a journey that more than one of its screens says: a count of tiles, and how far from
 * the camp a place lies. Pure; nothing runs when the module is imported.
 */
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
