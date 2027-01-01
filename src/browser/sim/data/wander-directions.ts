/**
 * The directions of „Wędruj” as step 2 of its pick offers them (D-306). They are no things, so they
 * stand apart from the targets of the other actions.
 */
export const WANDER_QUESTION = "Dokąd wędrować?";

export const WANDER_DIRECTIONS = {
  anywhere: {
    label: "Gdziekolwiek",
    description: "Na sąsiedni kafelek, najchętniej jeszcze nieodkryty.",
  },
  away: {
    label: "Dalej od obozu",
    description:
      "W podróży na kafelek dalej od obozu, a na mapie gdziekolwiek.",
  },
} as const satisfies Record<string, { label: string; description: string }>;

export type WanderDirectionId = keyof typeof WANDER_DIRECTIONS;
