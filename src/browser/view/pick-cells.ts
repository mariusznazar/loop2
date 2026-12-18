/**
 * The types of the cells of a rule panel's pick, in a file of their own, so that `item-target-pick.ts`
 * and `program-editor.ts` do not import each other for them. Types only; nothing runs when the module
 * is imported.
 */

/**
 * One cell of a field's pick. `greyed` cells cannot be picked; `reason` says why, and is null only on
 * a cell that may be picked and on a held value no reason of `PICK_REASONS` fits — the editor makes
 * none up. A held value outside the pick is `chosen` and `greyed`.
 */
export type PickCell<Value> = {
  value: Value;
  label: string;
  chosen: boolean;
  greyed: boolean;
  reason: string | null;
};

/** The cells of one group of actions, or one section of conditions (`name` null: a section bears none). */
export type PickSection<Value> = {
  name: string | null;
  cells: PickCell<Value>[];
};
