/**
 * The values of those fed on the map of a map run as the screen writes them (D-311, D-1090): each by
 * name with the satiety and, while a dish works on them, its note and minutes, as „zupa 140 min”; one
 * below the threshold of hunger is marked by the word the body row gives a starving character. Pure:
 * nothing here keeps state or draws. Nothing runs when the module is imported.
 */
import { BALANCE } from "../sim/data/balance.js";
import { FED_GROUP, FED_PEOPLE } from "../sim/data/fed-people.js";
import { MAPS } from "../sim/data/maps.js";
import type { MapRun } from "../sim/types.js";
import { satietyNoteText } from "./body-row.js";
import { dishWords } from "./camp-lines.js";
import { capitalized } from "./capitalized.js";

/** The name of the list of those fed, which a screen reader reads. */
export const FED_LABEL = capitalized(FED_GROUP.name);

/** One of those fed as the screen writes them. */
export type FedLine = {
  name: string;
  /** „sytość {n} %”, cut down to a whole number as the body row cuts the character's. */
  satiety: string;
  /** The word of hunger below its threshold, or null. */
  hunger: string | null;
  /** The working dish, or null where none works. */
  dish: string | null;
};

/** The lines of those fed in the order of the map's data; none on a map without them. Pure. */
export function fedLines(run: Pick<MapRun, "fed" | "mapId">): FedLine[] {
  if (!run.fed) return [];
  const { people } = MAPS[run.mapId].fed!;
  return run.fed.map(({ satiety, dish }, index) => ({
    name: FED_PEOPLE[people[index]].name,
    satiety: `sytość ${Math.floor(satiety)} %`,
    hunger:
      satiety < BALANCE.body.starvingBelow
        ? satietyNoteText({ kind: "starving" }).text
        : null,
    dish: dish === null ? null : dishWords(dish),
  }));
}
