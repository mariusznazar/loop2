// The sentences of the notice above a carried game (D-96): what the carrying did, as the player reads
// it. The view makes them from the report the carrying gives (`carriedSave` in `../sim/carried-save.js`)
// and keeps only the sentences with something to say; the names are plain text of the document, so the
// view shows them as text and nothing here marks them up. Plain functions that draw nothing.
import type { CarryingLoss, CarryingReport } from "../sim/carried-save.js";
import { CONDITIONS } from "../sim/data/conditions.js";

const NEW_VERSION =
  "Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.";
const RESCUED = "Zapis był uszkodzony. Gra wczytała z niego to, co się dało.";
const OUTINGS_ENDED = "Trwające wyprawy i pętle zostały zakończone.";
const JOURNEY_RETURNED = "Podróż zakończyła się bezpiecznym powrotem do obozu.";
/** What changed in the fight and what answers it (D-1244); the condition is named as the game names it. */
const FIGHT_CHANGED = `Czynności w walce zużywają siły, a część zwierząt broni się przed bronią: odpowiada na to warunek „${CONDITIONS.opponentPrepares.label}”.`;

/** The sentence of a kept copy, by the outing it was the copy of. */
const KEPT_PROGRAM = (outing: "wyprawy" | "podróży", name: string) =>
  `Niezapisane zmiany z ${outing} zapisano jako program „${name}”.`;

/**
 * The last sentence of a save from before version 27: the maker makes and mends, the mage passes over
 * their rules. The two words come from the data, so the view names no archetype itself.
 */
const PASSED_OVER = (
  names: readonly string[],
  { mageWord, makerWord }: { mageWord: string; makerWord: string },
) =>
  `Broń, narzędzia i ubrania robi i naprawia teraz ${makerWord}. ${mageWord.charAt(0).toUpperCase()}${mageWord.slice(1)} pominie te reguły w programach: ${names.join(", ")}.`;

/** A loss with the character or the skill it belongs to, where it has one. */
function withOwner(name: string, of: string | undefined): string {
  return of === undefined ? name : `${name} (${of})`;
}

/** One lost thing as the „Przepadło” sentence names it; a part by the name of its place on the screen. */
function lostName(loss: CarryingLoss): string {
  switch (loss.kind) {
    case "character":
      return `postać ${loss.name}`;
    case "skill":
      return `umiejętność ${withOwner(loss.name, loss.of)}`;
    case "branch":
      return `gałąź ${withOwner(loss.name, loss.of)}`;
    case "item":
      return `${loss.name} × ${loss.count}`;
    case "map":
      return `mapa ${loss.name}`;
    case "discovery":
      return `odkrycie ${loss.name}`;
    case "program":
      return `program ${loss.name}`;
    case "function":
      return `funkcja ${loss.name}`;
    case "part":
      return `część ${loss.name}, której nie dało się odczytać`;
  }
}

/** The sentence that names what was lost, at a carrying or at a reset (D-546); nothing lost, none. */
export function lostSentence(lost: readonly CarryingLoss[]): string | null {
  return lost.length === 0
    ? null
    : `Przepadło: ${lost.map(lostName).join(", ")}.`;
}

/**
 * The sentences of the notice in their order: the first one of the kind of the carrying, then only the
 * sentences that are true of the report. A report with nothing lost gives the first sentence alone.
 */
export function carriedNotice(report: CarryingReport): string[] {
  const sentences = [report.rescued ? RESCUED : NEW_VERSION];
  if (report.outingEnded) sentences.push(OUTINGS_ENDED);
  if (report.journeyReturned) sentences.push(JOURNEY_RETURNED);
  if (report.emptiedTrees.length > 0)
    sentences.push(
      `Drzewa z oddanymi punktami: ${report.emptiedTrees
        .map(
          ({ skillName, characterName }) => `${skillName} (${characterName})`,
        )
        .join(", ")}.`,
    );
  const lost = lostSentence(report.lost);
  if (lost !== null) sentences.push(lost);
  if (report.programsWithGone.length > 0)
    sentences.push(
      `Programy z elementami, które nie działają w tej wersji: ${report.programsWithGone.join(", ")}.`,
    );
  if (report.keptProgram !== null)
    sentences.push(KEPT_PROGRAM("wyprawy", report.keptProgram));
  if (report.keptJourneyProgram !== null)
    sentences.push(KEPT_PROGRAM("podróży", report.keptJourneyProgram));
  if (report.fightChanged) sentences.push(FIGHT_CHANGED);
  if (report.programsPassedOver.length > 0)
    sentences.push(
      PASSED_OVER(report.programsPassedOver, report.passedOverWords),
    );
  return sentences;
}
