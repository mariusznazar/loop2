/**
 * The words of the window „Zacznij od nowa” (D-402, D-507): the five fields with the line of what
 * each one takes away, the line the window shows under „Odkrycia”, and the sentences that say before
 * the confirmation what will vanish. Pure functions and constants: nothing here draws, so the window
 * may import them (D-265). The scope itself comes from `sim/reset-scope.ts`, not from this file.
 */
import { copyDiffers, copyHasUnsavedChanges } from "../sim/programs.js";
import type { ResetScope } from "../sim/reset-scope.js";
import { mapRunEnded } from "../sim/run-end.js";
import type { GameState } from "../sim/types.js";

/** The label of the shortcut that ticks every field (D-402). */
export const WHOLE_LABEL = "Wszystko";

/** One field of the window: the key of its scope, its label and what it takes away. */
export type StartAnewField = {
  key: keyof ResetScope;
  label: string;
  /** What vanishes with the field, shown under its label (D-402, task item 9). */
  explanation: string;
};

/** The fields in the order the window shows them; „Wszystko” stands above them. */
export const START_ANEW_FIELDS: readonly StartAnewField[] = [
  {
    key: "characters",
    label: "Postacie",
    explanation:
      "Znikają postacie z imieniem, wprawą, drzewami i założonym wyposażeniem, ich pętle z czekającą wprawą oraz trwająca wyprawa i podróż z zawartością plecaka; wskrzeszenia wracają do pełnej liczby.",
  },
  {
    key: "chest",
    label: "Skrzynka",
    explanation:
      "Znika jej zawartość. Wyposażenie założone na postaciach zostaje.",
  },
  {
    key: "maps",
    label: "Mapy",
    explanation:
      "Zostają otwarte tylko mapy początku gry, a postacie zapominają, które mapy przeszły, więc pierwsze przejście znów daje wprawę. Trwająca wyprawa, podróż i pętle kończą się.",
  },
  {
    key: "discoveries",
    label: "Odkrycia",
    explanation: "Zrozumienie wraca do stanu nowej gry.",
  },
  {
    key: "programs",
    label: "Programy",
    explanation:
      "Zostaje jeden pusty program na start, a funkcje znikają razem z programami. Trwająca wyprawa, podróż i pętle idą dalej ze swoją kopią programu i funkcji.",
  },
];

/** The shortcut's line under its label: what the whole is (D-402, task item 9). */
export const WHOLE_EXPLANATION =
  "Zaznacza wszystkie pola; wynik jest jak nowa gra, z podpowiedziami samouczka od początku.";

/** The line the window shows while „Odkrycia” ticks and locks „Postacie” (task item 9). */
export const DISCOVERIES_LOCK_LINE =
  "Postacie znają umiejętności, które trzeba będzie odkryć od nowa.";

/** The title of the window and the destructive confirm (D-507). */
export const START_ANEW_TITLE = "Zacznij od nowa";

/** The plain button that closes the window without a reset (D-402). */
export const START_ANEW_BACK = "Wróć";

/** What the window says of the outings that „Mapy” and „Postacie” close. */
export type OutingsAtReset = {
  /** Whether the copy of the manual map run has unsaved changes. */
  copyUnsaved: boolean;
  /** Whether a journey goes on, in a pause too; one that ended waits for „Zakończ”. */
  journeyGoesOn: boolean;
  /** Whether the copy of the journey, going on or ended, has unsaved changes. */
  journeyUnsaved: boolean;
};

export function outingsAtReset(state: GameState): OutingsAtReset {
  const { journey, programs } = state;
  return {
    copyUnsaved: copyHasUnsavedChanges(state),
    journeyGoesOn: journey !== undefined && !mapRunEnded(journey),
    journeyUnsaved:
      journey !== undefined && copyDiffers(programs, journey.copy),
  };
}

/** Whether the window would say the same of both, so that nothing is drawn anew. */
export function sameOutings(a: OutingsAtReset, b: OutingsAtReset): boolean {
  return (
    a.copyUnsaved === b.copyUnsaved &&
    a.journeyGoesOn === b.journeyGoesOn &&
    a.journeyUnsaved === b.journeyUnsaved
  );
}

/**
 * The sentences the window says before the confirmation, in the order the player reads them:
 * what goes, and what is kept or lost with the copies of the map run and of the journey (D-402). With no
 * journey and no unsaved changes only the sentences that do not depend on them stand.
 */
export function startAnewConsequences(
  scope: ResetScope,
  { copyUnsaved, journeyGoesOn, journeyUnsaved }: OutingsAtReset,
): string[] {
  const lines = [
    "Obecna gra trafi na miejsce poprzedniego zapisu i da się ją z niego przywrócić. Poprzedni zapis w tym miejscu zostanie zastąpiony.",
  ];
  const outingsEnd = scope.maps || scope.characters;
  if (journeyGoesOn && outingsEnd) lines.push("Trwająca podróż się zakończy.");
  if (scope.maps && scope.chest) {
    lines.push("Plecaki przepadną.");
  } else if (scope.maps && !scope.characters) {
    // With „Postacie” the backpacks go with the characters, and nothing is put into the chest.
    lines.push("Co nie zmieści się w skrzynce, przepadnie.");
  }
  if (!outingsEnd) return lines;
  const happens = scope.programs
    ? "przepadną razem z programami"
    : "zostaną zachowane jako osobny program";
  if (copyUnsaved) lines.push(`Niezapisane zmiany z wyprawy ${happens}.`);
  if (journeyUnsaved) lines.push(`Niezapisane zmiany z podróży ${happens}.`);
  return lines;
}
