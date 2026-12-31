export type Traits = {
  /** Places in the backpack, for all its things together. */
  carryingCapacity: number;
};

/** Traits of a new character; the same for every one, apart from its archetype. */
export const TRAITS = {
  carryingCapacity: 15,
} as const satisfies Traits;
