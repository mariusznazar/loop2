/** The stances the described movements share, each as the drawings of both legs. */
import type { MovementImage } from "./movements.js";

type Legs = Pick<MovementImage["parts"], "nearLeg" | "farLeg">;

export const STANDING = {
  nearLeg: { drawing: "straight" },
  farLeg: { drawing: "straight" },
} as const satisfies Legs;

/** The thighs level: a crouch, or a seat on the ground under a torso that is upright. */
export const CROUCHED = {
  nearLeg: { drawing: "bent" },
  farLeg: { drawing: "bent" },
} as const satisfies Legs;

/** The far foot flat ahead and the near knee on the ground. */
export const KNEELING = {
  nearLeg: { drawing: "bent", turns: 3 },
  farLeg: { drawing: "bent" },
} as const satisfies Legs;

/** The near leg ahead and the far one behind: feet planted wide, or a step. */
export const ASTRIDE = {
  nearLeg: { drawing: "ahead" },
  farLeg: { drawing: "behind" },
} as const satisfies Legs;

/** The step after `ASTRIDE`. */
export const ASTRIDE_FAR = {
  nearLeg: { drawing: "behind" },
  farLeg: { drawing: "ahead" },
} as const satisfies Legs;

/** The far foot lifted past the near one between two steps, and the other way round. */
export const PASSING_FAR = {
  nearLeg: { drawing: "straight" },
  farLeg: { drawing: "bent" },
} as const satisfies Legs;

export const PASSING_NEAR = {
  nearLeg: { drawing: "bent" },
  farLeg: { drawing: "straight" },
} as const satisfies Legs;

/** Seated with the far leg out ahead. */
export const SEATED_LEG_OUT = {
  nearLeg: { drawing: "bent" },
  farLeg: { drawing: "ahead" },
} as const satisfies Legs;
