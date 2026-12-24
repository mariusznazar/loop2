import type { CreatureId } from "../sim/data/creatures.js";
import {
  SCENE,
  SCENE_CREATURES,
  SCENE_DUST,
  SCENE_FIGHT,
} from "../sim/data/scene.js";
import type { SceneCreatureSheets } from "../sim/data/scene.js";
import type { GameEvent } from "../sim/run.js";
import type { GameMapRun, GameState } from "../sim/types.js";
import { spriteOf } from "./scene-sprite.js";
import type {
  ScenePlacedSprite,
  SceneSprite,
  SceneStanding,
} from "./scene-sprite.js";

/**
 * The creature that attacks, standing in the scene beside the mage: its sheets, the cloud of the
 * scuffle between it and the mage, the key that tells one fight from the next, and whether it fights.
 * Where it stands is the scene's to say from where the mage stands (`creaturePlace`).
 */
export type SceneCreature = {
  /** The fight's key, from the game minute of its attack. */
  key: string;
  /** Whether it fights, a cloud of dust rising between it and the mage, or only stands. */
  scuffling: boolean;
  idle: SceneSprite;
  run: SceneSprite;
  bite: SceneSprite;
  death: SceneSprite;
  cloud: SceneSprite;
  /** Rows below the ground line the bottom edge of its frame stands (`SCENE_FIGHT.sink`). */
  sink: number;
};

const CREATURES: Record<CreatureId, SceneCreatureSheets> = SCENE_CREATURES;

/**
 * The creature that stands in the scene and how it stands, from the map run: it fights through the
 * minutes of the combat; after the combat has ended with the character's death it stands beside the
 * dead mage, and where the map run was solved in the minutes of a combat, a combat that has no result,
 * it stands where it stood. Any other end of a combat leaves none.
 */
export function creatureOf(
  run: GameMapRun,
): { id: CreatureId; key: string; scuffling: boolean } | null {
  const { activeCombat, lastCombat } = run;
  if (activeCombat !== null)
    return {
      id: activeCombat.creatureId,
      key: `fight:${activeCombat.attackMinute}`,
      scuffling: true,
    };
  if (lastCombat === null) return null;
  const stays =
    run.death?.cause === "combat" ||
    (run.completion !== null && lastCombat.result === null);
  return stays
    ? {
        id: lastCombat.creatureId,
        key: `fight:${lastCombat.attackMinute}`,
        scuffling: false,
      }
    : null;
}

/**
 * The creature that lies beaten in the scene, read from the last fight of the map run: at a stop at a
 * discovery or a completion in the very minute the fight ended with its defeat; null otherwise (D-316).
 */
export function lyingOf(
  run: GameMapRun | null,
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
    scuffling: creature.scuffling,
    idle: spriteOf(sheets.idle),
    run: spriteOf(sheets.run),
    bite: spriteOf(sheets.bite),
    death: spriteOf(sheets.death),
    cloud: spriteOf(SCENE_DUST),
    sink: SCENE_FIGHT.sink[creature.id],
  };
}

/** The side of the mage a creature stands on, and the left edge of its frame there; the gap's middle is where the cloud of a scuffle stands. */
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

/** The cloud of a scuffle, placed over the gap between the creature and the mage, in the scene's pixels. */
export function scuffleCloud(
  place: CreaturePlace,
  cloud: SceneSprite,
): ScenePlacedSprite {
  return {
    ...cloud,
    x: place.middle - cloud.width / 2,
    y: SCENE.groundLine - SCENE_FIGHT.cloudUp,
  };
}

/**
 * The effect of an attack or of the end of a combat, an effect of an ordinary event (D-317): at an
 * attack the creature, already standing where the state puts it, running in from the right edge of the
 * frame; at the end of a combat the creature that was defeated falling and lying where it stood, or the
 * one that departs running off to the right edge of the frame. A creature that runs off or falls is no
 * longer in the state, so its effect carries its sheet placed, the way it faces, and how far it runs.
 * Where the turns of the fight were shown, the fall was in the last of them, and a departure carries the
 * creature and its place, to leave by the edge it came from, run or blown off. It
 * is kept apart from the effect of a gathering, since the two are made in the same minute and belong to
 * different parts of the scene, so that each plays.
 */
export type SceneCreatureEffect =
  | { kind: "creatureIn"; key: string }
  | {
      kind: "creatureDown";
      sprite: ScenePlacedSprite;
      faces: "right" | "left";
    }
  | {
      kind: "creatureOut";
      sprite: ScenePlacedSprite;
      faces: "right" | "left";
      run: number;
    }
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
 * creature runs in at the reading whose events carry its attack, runs off at the one whose events carry
 * a combat ended with its departure and falls at the one that carries its defeat; a combat ended with
 * the mage's death leaves the creature standing and shows no effect. A reading that carries more than
 * one of these, as after a tab left in the background, carries effects that are overdue, so it shows
 * none (D-317), and nor does the reading of a map run started or the reading that has no previous one
 * of it. The effect stands where the mage stood in the previous reading, the mage that fought.
 * With `turnsShown`, where the readings bring the turns of fights, the end of a combat shows no fall,
 * and a departure is the creature going off from its place to the edge it came from (D-316).
 */
export function creatureEffect(
  before: GameState,
  after: GameState,
  events: readonly GameEvent[],
  mageX: number,
  mageWidth: number,
  sceneWidth: number,
  turnsShown = false,
): SceneCreatureEffect | null {
  const run = after.run;
  const was = before.run;
  if (run === null || was === null) return null;
  if (events.some((e) => e.kind === "mapRunStarted")) return null;
  if (run.character.id !== was.character.id) return null;
  const marks = events.filter(
    (e) => e.kind === "attacked" || e.kind === "combatEnded",
  );
  if (marks.length !== 1) return null;
  const [mark] = marks;
  if (mark.kind === "attacked") {
    const fight = creatureOf(run);
    return fight === null || !fight.scuffling
      ? null
      : { kind: "creatureIn", key: fight.key };
  }
  if (mark.kind !== "combatEnded" || was.activeCombat === null) return null;
  if (mark.outcome === "characterDied") return null;
  const sheets = CREATURES[was.activeCombat.creatureId];
  const place = creaturePlace(mageX, mageWidth, sheets.bite.width, sceneWidth);
  if (turnsShown)
    return mark.outcome === "creatureDefeated"
      ? null
      : {
          kind: "creatureLeaves",
          creature: was.activeCombat.creatureId,
          place,
          blown: mark.outcome === "characterFled",
        };
  const faces = place.side === "right" ? "left" : "right";
  if (mark.outcome === "creatureDefeated")
    return {
      kind: "creatureDown",
      sprite: {
        ...spriteOf(sheets.death),
        x: place.x,
        y: SCENE.groundLine + SCENE_FIGHT.sink[was.activeCombat.creatureId],
      },
      faces,
    };
  return {
    kind: "creatureOut",
    sprite: {
      ...spriteOf(sheets.run),
      x: place.x,
      y: SCENE.groundLine + SCENE_FIGHT.sink[was.activeCombat.creatureId],
    },
    faces: "right",
    run: sceneWidth - place.x,
  };
}
