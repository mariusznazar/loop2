/**
 * The texts of the judging of a program in the card „Wyślij na wyprawę” (D-329, D-439, D-440): the button
 * and its waiting text, the heading and the twelve rows of a result, the sentences under it, and the mark
 * beside the list „Program”. Pure; nothing runs when the module is imported. The number of seeds and the
 * cap of game minutes come from the game's data (D-18), the words of a death from the one place that names the causes.
 */
import { BALANCE } from "../sim/data/balance.js";
import type { JudgingMark } from "../sim/judging-record.js";
import type { DeathCause, Judging, SeedResult } from "../sim/types.js";
import type { ArchetypeWords } from "./archetype-words.js";
import { countedName } from "./counted-name.js";
import { archetypeDeathText } from "./now-lines.js";

/** One of the rows under the heading of a result: the kind of the result and the words of the row. */
export type SeedLine = { kind: SeedResult["kind"]; text: string };

/** How the mark beside the list „Program” reads: its words, their role, and the note on the stock or null. */
export type MarkLine = {
  text: string;
  role: "positive" | "text";
  note: string | null;
};

/** The seeds of a judging, the number a result and a mark count against. */
function seedCount(): number {
  return BALANCE.judgingSeeds.length;
}

/** The button of a judging at a character (D-329). */
export const JUDGE_BUTTON_TEXT = `Oceń na ${seedCount()} ziarnach`;

/** What the button reads from its click to the result (D-329). */
export const JUDGING_WAITING_TEXT = "Oceniam…";

/** The sentence under the rows of a result (D-329, D-439). */
export const JUDGING_COSTS_NOTHING =
  "Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.";

/** What stands under the result of a judging made with the whole set the program waits for (D-1021). */
export const JUDGED_WHOLE_NOTE =
  "Oceniono z pełnym kompletem, bo postać na niego czeka.";

/** The note beside a mark where the chest holds less of an item than the judging took (D-440). */
const STOCK_SHORT_NOTE = "oceniono z zapasem, którego dziś nie ma w skrzynce";

/** The button of „Puść w pętlę” after its judging found a seed unsolved, which a second click then presses (D-243). */
export const LOOP_ANYWAY_TEXT = "Puść mimo to";

/** The seeds a judging solved: a seed left undecided or ended in a death is not one of them. */
export function solvedSeeds(judging: Judging): number {
  return judging.results.filter((result) => result.kind === "solved").length;
}

/** The sentence over the button of the second click, counting the seeds the program does not solve (D-243). */
export function unsolvedSentence(judging: Judging): string {
  const unsolved = seedCount() - solvedSeeds(judging);
  return `Na ${unsolved} z ${seedCount()} ziaren program mapy nie rozwiązuje.`;
}

/** The heading of a result: the seeds solved of all, a seed left undecided or ended in a death not among them. */
export function judgingHeading(judging: Judging): string {
  return `Ocena na ${seedCount()} ziarnach: ${solvedSeeds(judging)} z ${seedCount()} rozwiązanych`;
}

/** The cause of a death in the words of a row: „rzemieślnik zamarzł”, the first letter lower (D-329). */
function deathWords(cause: DeathCause, words: ArchetypeWords): string {
  const text = archetypeDeathText(cause, words);
  return `${text.charAt(0).toLowerCase()}${text.slice(1)}`;
}

/** The words of one row after „Ziarno {i}: ”, a death named by the words of the judged character's archetype. */
function rowWords(result: SeedResult, words: ArchetypeWords): string {
  switch (result.kind) {
    case "solved":
      return "rozwiązane";
    case "death":
      return `${deathWords(result.cause, words)} w ${result.minute}. minucie`;
    case "undecided": {
      const cap = BALANCE.judgingCapMinutes;
      const minutes = countedName(cap, {
        one: "minucie",
        few: "minutach",
        many: "minutach",
      });
      return `bez rozstrzygnięcia po ${cap} ${minutes}`;
    }
  }
}

/** The rows of a result, one per seed in the order of the results, numbered from 1; `words` are the judged character's. */
export function seedLines(judging: Judging, words: ArchetypeWords): SeedLine[] {
  return judging.results.map((result, index) => ({
    kind: result.kind,
    text: `Ziarno ${index + 1}: ${rowWords(result, words)}`,
  }));
}

/** Whether two results of one seed give the same row: the same kind and, for a death, the same cause and minute. */
function sameSeed(first: SeedResult, second: SeedResult): boolean {
  if (first.kind !== second.kind) return false;
  if (first.kind === "death" && second.kind === "death")
    return first.cause === second.cause && first.minute === second.minute;
  return true;
}

/**
 * Whether two results give each of the twelve seeds the same row, as the screen shows it: the same kind, cause
 * and game minute at the same seed (D-243). The equipment a judging took is no row, so it does not count.
 */
export function sameLines(first: Judging, second: Judging): boolean {
  return (
    first.results.length === second.results.length &&
    first.results.every((result, at) => {
      const other = second.results[at];
      return other !== undefined && sameSeed(result, other);
    })
  );
}

/**
 * The mark beside the list „Program” (D-440): the badge in `positive` where all seeds are solved and the
 * chest holds what the judging took, otherwise the count in `text`, with the note where the chest holds less.
 */
export function markLine(mark: JudgingMark): MarkLine {
  return {
    text: mark.badge
      ? `szczelny: ${mark.solved} z ${seedCount()}`
      : `${mark.solved} z ${seedCount()}`,
    role: mark.badge ? "positive" : "text",
    note: mark.stockShort ? STOCK_SHORT_NOTE : null,
  };
}
