/**
 * The words of a name with a capital first letter, as a row of the old game writes the name of an item
 * or a creature at the start of a sentence or a line. Pure; nothing runs when the module is imported.
 */
export function capitalized(name: string): string {
  return name.charAt(0).toUpperCase() + name.slice(1);
}
