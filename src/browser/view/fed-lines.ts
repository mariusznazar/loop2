/**
 * The values of those fed on the map of a map run as the screen writes them (D-311, D-1090): each by
 * name with the satiety and, while a dish works on them, its note and minutes, as „zupa 140 min”; one
 * below the threshold of hunger is marked by the word the body row gives a starving character. Pure:
 * nothing here keeps state or draws. Nothing runs when the module is imported.
 */
import { FED_PEOPLE } from "../sim/data/fed-people.js";
import { MAPS } from "../sim/data/maps.js";
import { fedGroupOf, isHungry } from "../sim/fed.js";
import type { MapRun, ShownRun } from "../sim/types.js";
import { satietyNoteText } from "./body-row.js";
import { dishWords } from "./camp-lines.js";
import { capitalized } from "./capitalized.js";

/** The name of the list of those fed on the map of a run that has them, which a screen reader reads. Pure. */
export function fedLabel({ mapId }: Pick<MapRun, "mapId">): string {
  return capitalized(fedGroupOf(MAPS[mapId])!.name);
}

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

/** The lines of those fed in the order of the map's data; none on a map without them and none on a journey. Pure. */
export function fedLines(run: ShownRun): FedLine[] {
  if (!run.fed || "world" in run) return [];
  const { people } = MAPS[run.mapId].fed!;
  return run.fed.map((person, index) => ({
    name: FED_PEOPLE[people[index]].name,
    satiety: `sytość ${Math.floor(person.satiety)} %`,
    hunger: isHungry(person)
      ? satietyNoteText({ kind: "starving" }).text
      : null,
    // Three of them side by side on a phone are each narrower than „grzyby 100 min”.
    dish: person.dish === null ? null : dishWords(person.dish, " "),
  }));
}
