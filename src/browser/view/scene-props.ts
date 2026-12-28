/**
 * How the props of the scene come and go (D-1012): what the scene keeps of each prop from reading to
 * reading, that after the next reading, and how much of it is visible at an instant. A change runs evenly
 * from what is visible where it starts, over the time of a short effect, by the scene time, so the
 * player's pause holds it.
 * Pure: no page, no clock and no random number; nothing runs when the module is imported.
 */
import type { SceneDrawing } from "./scene-picture.js";
import { effectShare, thingOf } from "./scene-thing.js";
import type { SceneInstant, SceneThing } from "./scene-thing.js";

type SceneProp = SceneDrawing["props"][number];

/**
 * A prop the scene keeps: whether it stands or leaves, the share of it, from 0 to 1, that was visible
 * where its last change started, null where it never changed in sight, and the scene time of that start.
 */
export type PropKept = {
  prop: SceneProp;
  stands: boolean;
  from: number | null;
  start: number;
};

/** The scene time, at a frame with the setting for reduced motion. */
type PropTimes = Pick<SceneInstant, "scene"> & { reducedMotion?: boolean };

/** How much of the prop is visible at the instant, from 0 to 1; under reduced motion all or nothing. */
function visible(
  { stands, from, start }: PropKept,
  instant: PropTimes,
): number {
  const to = stands ? 1 : 0;
  if (from === null || instant.reducedMotion) return to;
  const share = effectShare(start, instant);
  return share === null ? to : from + (to - from) * share;
}

/** The first list where the two show the same, so that a reading that changes nothing keeps it. */
function sameOr(
  before: readonly PropKept[],
  after: readonly PropKept[],
): readonly PropKept[] {
  const same =
    before.length === after.length &&
    before.every(({ prop, stands, from, start }, index) => {
      const next = after[index];
      return (
        next?.prop.resource === prop.resource &&
        next.stands === stands &&
        next.from === from &&
        (from === null || next.start === start)
      );
    });
  return same ? before : after;
}

/** The props with every change over: those that stand, whole; the ones given where that changes nothing. */
export function propsSettled(before: readonly PropKept[]): readonly PropKept[] {
  const standing = before.filter(({ stands }) => stands);
  return sameOr(
    before,
    standing.map((kept) => ({ ...kept, from: null })),
  );
}

/**
 * The props after a reading whose drawing holds `drawn`. A prop that is new to the scene, or was
 * leaving, comes from what is visible of it; one no longer drawn leaves from there; one that stands in both
 * is not touched. Where `placed` says so, the drawn ones stand at once and no other is left. No prop
 * lies over another, so those that leave go before the drawn ones.
 */
export function propsAfter(
  before: readonly PropKept[],
  drawn: readonly SceneProp[],
  instant: PropTimes,
  placed: boolean,
): readonly PropKept[] {
  const { scene: start } = instant;
  if (placed)
    return sameOr(
      before,
      drawn.map((prop) => ({ prop, stands: true, from: null, start })),
    );
  const leaving = before
    .filter(
      (kept) =>
        !drawn.some(({ resource }) => resource === kept.prop.resource) &&
        visible(kept, instant) > 0,
    )
    .map((kept): PropKept =>
      kept.stands
        ? { ...kept, stands: false, from: visible(kept, instant), start }
        : kept,
    );
  const standing = drawn.map((prop): PropKept => {
    const kept = before.find((k) => k.prop.resource === prop.resource);
    if (kept?.stands) return kept;
    const from = kept === undefined ? 0 : visible(kept, instant);
    return { prop, stands: true, from, start };
  });
  return sameOr(before, [...leaving, ...standing]);
}

/** The props the scene shows at the instant; only one on its way carries an opacity. */
export function propThings(
  props: readonly PropKept[],
  instant: SceneInstant,
): SceneThing[] {
  return props.flatMap((kept) => {
    const opacity = visible(kept, instant);
    if (opacity === 0) return [];
    return [thingOf(kept.prop, opacity < 1 ? { opacity } : {})];
  });
}
