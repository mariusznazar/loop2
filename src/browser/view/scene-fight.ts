import type { CreatureId } from "../sim/data/creatures.js";
import { SCENE_CREATURES, SCENE_FIGHT } from "../sim/data/scene.js";
import type { SceneCreatureSheets } from "../sim/data/scene.js";
import { shownRun } from "../sim/outing.js";
import type { GameEvent } from "../sim/run.js";
import type { GameState, ShownRun } from "../sim/types.js";
import { spriteOf } from "./scene-sprite.js";
import type { SceneSprite, SceneStanding } from "./scene-sprite.js";

/**
 * The creature that attacks, standing in the scene beside the mage: its sheets and the key that tells
 * one fight from the next. Where it stands is the scene's to say from where the mage stands
 * (`creaturePlace`).
 */
export type SceneCreature = {
  /** The fight's key, from the game minute of its attack. */
  key: string;
  idle: SceneSprite;
  run: SceneSprite;
  bite: SceneSprite;
  death: SceneSprite;
  /** Rows below the ground line the bottom edge of its frame stands (`SCENE_FIGHT.sink`). */
  sink: number;
};

const CREATURES: Record<CreatureId, SceneCreatureSheets> = SCENE_CREATURES;

/**
 * The creature that stands in the scene, from the run shown: it stands through the minutes of the combat;
 * after the combat has ended with the character's death it stands beside the dead mage, and where the
 * map run was solved in the minutes of a combat, a combat that has no result, it stands where it stood.
 * Any other end of a combat leaves none.
 */
export function creatureOf(
  run: ShownRun,
): { id: CreatureId; key: string } | null {
  const { activeCombat, lastCombat } = run;
  if (activeCombat !== null)
    return {
      id: activeCombat.creatureId,
      key: `fight:${activeCombat.attackMinute}`,
    };
  if (lastCombat === null) return null;
  const stays =
    run.death?.cause === "combat" ||
    (run.completion !== null && lastCombat.result === null);
  return stays
    ? { id: lastCombat.creatureId, key: `fight:${lastCombat.attackMinute}` }
    : null;
}

/**
 * The creature that lies beaten in the scene, read from the last fight of the run shown: at a stop at a
 * discovery or a completion in the very minute the fight ended with its defeat; null otherwise (D-316).
 */
export function lyingOf(
  run: ShownRun | null,
  standing: SceneStanding,
): CreatureId | null {
  if (standing !== "discovery" && standing !== "completed") return null;
  const combat = run?.lastCombat;
  return combat?.result?.outcome === "creatureDefeated" &&
    combat.resolveMinute === run?.minute
    ? combat.creatureId
    : null;
}

/** The creature's drawing for its sheets and the key of its fight. */
export function drawnCreature(
  creature: NonNullable<ReturnType<typeof creatureOf>>,
): SceneCreature {
  const sheets = CREATURES[creature.id];
  return {
    key: creature.key,
    idle: spriteOf(sheets.idle),
    run: spriteOf(sheets.run),
    bite: spriteOf(sheets.bite),
    death: spriteOf(sheets.death),
    sink: SCENE_FIGHT.sink[creature.id],
  };
}

/** Whether the events say that a map run or a journey has started, as „Restart” does too. */
export function startsRun(events: readonly GameEvent[]): boolean {
  return events.some(
    ({ kind }) => kind === "mapRunStarted" || kind === "journeyStarted",
  );
}

/** The side of the mage a creature stands on, the left edge of its frame there and the middle of the gap between them. */
export type CreaturePlace = {
  side: "right" | "left";
  x: number;
  middle: number;
};

/**
 * Where a creature stands at the mage whose frame has its left edge at `mageX`: on the right where its
 * frame, `creatureWidth` wide, then lies inside the scene `sceneWidth` wide, and on the left where it
 * does not (D-316, `SCENE_FIGHT`). The mage's figure turns with it, so the figure of a mage that faces
 * left is the mirror of the one that faces right about its frame's middle.
 */
export function creaturePlace(
  mageX: number,
  mageWidth: number,
  creatureWidth: number,
  sceneWidth: number,
): CreaturePlace {
  const { mageFigure, gap } = SCENE_FIGHT;
  const afterFigure = mageX + mageFigure.right + 1;
  if (afterFigure + gap + creatureWidth <= sceneWidth)
    return {
      side: "right",
      x: afterFigure + gap,
      middle: afterFigure + gap / 2,
    };
  const beforeFigure = mageX + (mageWidth - 1 - mageFigure.right);
  return {
    side: "left",
    x: beforeFigure - gap - creatureWidth,
    middle: beforeFigure - gap / 2,
  };
}

/**
 * The effect of an attack or of the departure of a creature, an effect of an ordinary event (D-317): at
 * an attack the creature, already standing where the state puts it, running in from the edge of the
 * frame on its side; at its departure the creature going off from its place to that edge, run or blown
 * off (D-316). A creature that departed is no longer in the state, so its effect carries the creature
 * and its place. A defeated creature has no effect here, since it fell in the last turn of the fight.
 * The effect is kept apart from the effect of a gathering, since the two are made in the same minute
 * and belong to different parts of the scene, so that each plays.
 */
export type SceneCreatureEffect =
  | { kind: "creatureIn"; key: string }
  | {
      kind: "creatureLeaves";
      creature: CreatureId;
      place: CreaturePlace;
      /** Whether a spell drove it away, so that it is blown off and does not run. */
      blown: boolean;
    };

/**
 * The creature's effect of an attack or of the end of a combat, from the game state of the previous reading, the
 * state of this one and the events the simulation returned with it (D-04), the mage standing with its
 * frame, `mageWidth` wide, having its left edge at `mageX` in a scene `sceneWidth` wide; null where the reading shows none. The
 * creature runs in at the reading whose events carry its attack and goes off at the one whose events
 * carry a combat ended with its departure; its defeat and the mage's death show no effect. A reading
 * that carries more than one of these, as after a tab left in the background, carries effects that are
 * overdue, so it shows none (D-317), and nor does the reading of a run started or the reading that
 * has no previous one of it. The effect stands where the mage stood in the previous reading, the mage
 * that fought.
 */
export function creatureEffect(
  before: GameState,
  after: GameState,
  events: readonly GameEvent[],
  mageX: number,
  mageWidth: number,
  sceneWidth: number,
): SceneCreatureEffect | null {
  const run = shownRun(after);
  const was = shownRun(before);
  if (run === null || was === null) return null;
  if (startsRun(events)) return null;
  if (run.character.id !== was.character.id) return null;
  const marks = events.filter(
    (e) => e.kind === "attacked" || e.kind === "combatEnded",
  );
  if (marks.length !== 1) return null;
  const [mark] = marks;
  if (mark.kind === "attacked") {
    const fight = run.activeCombat === null ? null : creatureOf(run);
    return fight === null ? null : { kind: "creatureIn", key: fight.key };
  }
  if (mark.kind !== "combatEnded" || was.activeCombat === null) return null;
  if (mark.outcome === "characterDied" || mark.outcome === "creatureDefeated")
    return null;
  const sheets = CREATURES[was.activeCombat.creatureId];
  return {
    kind: "creatureLeaves",
    creature: was.activeCombat.creatureId,
    place: creaturePlace(mageX, mageWidth, sheets.bite.width, sceneWidth),
    blown: mark.outcome === "characterFled",
  };
}
