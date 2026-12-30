/**
 * The words of the window „Zacznij od nowa” (D-402, D-507): the five fields with the line of what
 * each one takes away, the line the window shows under „Odkrycia”, and the sentences that say before
 * the confirmation what will vanish. Pure functions and constants: nothing here draws, so the window
 * may import them (D-265). The scope itself comes from `sim/reset-scope.ts`, not from this file.
 */
import type { ResetScope } from "../sim/reset-scope.js";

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
      "Znikają postacie z imieniem, wprawą, drzewami i założonym wyposażeniem, ich pętle z czekającą wprawą i trwająca wyprawa z zawartością plecaka; wskrzeszenia wracają do pełnej liczby.",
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
      "Zostają otwarte tylko mapy początku gry, a postacie zapominają, które mapy przeszły, więc pierwsze przejście znów daje wprawę. Trwająca wyprawa i pętle kończą się.",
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
      "Zostaje jeden pusty program na start, a funkcje znikają razem z programami. Trwająca wyprawa i pętle idą dalej ze swoją kopią programu i funkcji.",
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

/**
 * The sentences the window says before the confirmation, in the order the player reads them:
 * what goes, and what is kept or lost with the run's copy. `copyUnsaved` is whether the copy of the
 * run has unsaved changes (D-402, spec „What counts as unsaved”); with no such changes only the
 * sentences that do not depend on them stand.
 */
export function startAnewConsequences(
  scope: ResetScope,
  copyUnsaved: boolean,
): string[] {
  const lines = [
    "Obecna gra trafi na miejsce poprzedniego zapisu i da się ją z niego przywrócić. Poprzedni zapis w tym miejscu zostanie zastąpiony.",
  ];
  if (scope.maps && scope.chest) {
    lines.push("Plecaki przepadną.");
  } else if (scope.maps && !scope.characters) {
    // With „Postacie” the backpacks go with the characters, and nothing is put into the chest.
    lines.push("Co nie zmieści się w skrzynce, przepadnie.");
  }
  if (copyUnsaved && !scope.programs && (scope.maps || scope.characters)) {
    lines.push(
      "Niezapisane zmiany z wyprawy zostaną zachowane jako osobny program.",
    );
  }
  if (copyUnsaved && scope.programs && (scope.maps || scope.characters)) {
    lines.push("Niezapisane zmiany z wyprawy przepadną razem z programami.");
  }
  return lines;
}
