/**
 * The match of the searches by name, of the screen Mapy and of the pick of a thing in the rule panel
 * (D-325, D-299): a name holds the typed text whatever the case, without the spaces at the ends of
 * the text, and with a Polish letter taken for the plain one. Nothing runs when the module is
 * imported.
 */

/** `text` as the searches compare it: trimmed, in small letters, every Polish letter plain. */
export function foldName(text: string): string {
  return (
    text
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Mn}/gu, "")
      // „ł” is a letter of its own, which no decomposition takes apart.
      .replaceAll("ł", "l")
  );
}

/** Whether `name` holds `folded`, a text `foldName` has given. */
export function nameHolds(name: string, folded: string): boolean {
  return foldName(name).includes(folded);
}
