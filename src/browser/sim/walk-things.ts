// The things of „Idź” (D-1230): one to three, each standing in it once. The first is the action's own
// `resource`, and those picked after it stand in `besides`, a key an „Idź” with one thing does not have, so
// each „Idź” has one form. In a rule of a function a thing may stand under the mark of a variable, and what
// is under a mark is no thing of the walk, so it may repeat another (D-1141).
import type { ResourceId } from "./data/resources.js";
import type { Action, WalkThing } from "./types.js";

/** The most things „Idź” takes, variables among them (D-1230). */
export const MOST_WALK_THINGS = 3;

export type WalkAction = Extract<Action, { kind: "walkTo" }>;

export function isWalkTo(part: { kind: string }): part is WalkAction {
  return part.kind === "walkTo";
}

/** The things of `walk` in the order of picking, each with its mark where it has one. */
export function walkThings({
  resource,
  thingVariable,
  besides,
}: WalkAction): WalkThing[] {
  const first = {
    resource,
    ...(thingVariable !== undefined && { thingVariable }),
  };
  return [first, ...(besides ?? [])];
}

/** Whether both name one variable, or one plain thing. */
export function sameWalkThing(one: WalkThing, other: WalkThing): boolean {
  return (
    one.thingVariable === other.thingVariable &&
    (one.thingVariable !== undefined || one.resource === other.resource)
  );
}

/** „Idź” to `things`, of which there is one at least; one that repeats another is left out. */
export function walkTo(things: readonly WalkThing[]): WalkAction {
  const [first, ...besides] = things.filter(
    (thing, at) =>
      things.findIndex((other) => sameWalkThing(thing, other)) === at,
  );
  return {
    kind: "walkTo",
    ...first,
    ...(besides.length > 0 && { besides }),
  };
}

/** The resources an action names, all those of „Idź”; none for an action that names none. */
export function namedResources(action: Action): ResourceId[] {
  if (isWalkTo(action))
    return walkThings(action).map(({ resource }) => resource);
  return "resource" in action ? [action.resource] : [];
}
