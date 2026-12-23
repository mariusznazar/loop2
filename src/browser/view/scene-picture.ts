import { ACTIONS } from "../sim/data/actions.js";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import type { CreatureId } from "../sim/data/creatures.js";
import { ITEMS } from "../sim/data/items.js";
import { MAPS } from "../sim/data/maps.js";
import type { SolvingDef } from "../sim/data/maps.js";
import { RESOURCES } from "../sim/data/resources.js";
import type { ResourceId } from "../sim/data/resources.js";
import {
  SCENE,
  SCENE_CREATURES,
  SCENE_DUST,
  SCENE_FIGHT,
  SCENE_FIRE,
  SCENE_FROST,
  SCENE_MAGES,
  SCENE_TINT,
} from "../sim/data/scene.js";
import type { SceneCreatureSheets, ScenePicture } from "../sim/data/scene.js";
import type { GameEvent } from "../sim/run.js";
import { sameHex } from "../sim/hex.js";
import type { Action, GameMapRun, GameState } from "../sim/types.js";
import { namesItem } from "./item-target-pick.js";
import { namesResource } from "./rule-sentence.js";
import { goalOf } from "./scene-actions.js";
import type { MageGoal } from "./scene-actions.js";
import { bendFacingOf, bendingOf, PROPS } from "./scene-gathering.js";
import { iconHref, momentOf } from "./scene-moments.js";
import type { SceneMoment } from "./scene-moments.js";
import { placedOf, spriteOf } from "./scene-sprite.js";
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

/**
 * The archetype the player meets at this stop (D-541): the sheets of its figure and the key that tells
 * one meeting from the next. Where it stands is the scene's to say from where the mage is drawn
 * (`metFigure`).
 */
export type SceneMet = { key: string; idle: SceneSprite; run: SceneSprite };

/** The scene of the map run as plain data for drawing; pure, no DOM, no URL built from a name. */
export type SceneDrawing = {
  standing: SceneStanding;
  background: SceneSprite;
  mage: {
    idle: SceneSprite;
    run: SceneSprite;
    bend: SceneSprite;
    death: SceneSprite;
    goal: MageGoal;
    /** Whether the mage is gathering, so it bends in a loop where it stands at its place. */
    bending: boolean;
    /**
     * The way the bending mage faces, toward its prop as the data gives it; null where it does not
     * bend or where its resource has no prop, so it bends as it faces.
     */
    bendFacing: "right" | "left" | null;
  };
  /** The props, always, each with the resource it shows. */
  props: (ScenePlacedSprite & { resource: ResourceId })[];
  /**
   * The campfire on the character's tile, burning or extinguished; null where none stands. A burning
   * fire's sprite is the full flame's, or the smaller flame's in the last minutes of its burning.
   */
  fire: (ScenePlacedSprite & { burning: boolean }) | null;
  /**
   * The creature that attacks: scuffling with the mage through the minutes of the combat, and standing
   * beside it where the combat ended with the mage's death or the map run was solved in it; null where
   * none stands (D-316).
   */
  creature: SceneCreature | null;
  /** The archetype met at the stop the scene stands at; null at any other time (D-316, D-322). */
  met: SceneMet | null;
  /**
   * The badge over the mage: its icon, the words of the action beside it and the progress of the action
   * from 0 to 1; null without one.
   */
  badge: SceneBadge | null;
  /**
   * How far the tint of the scene's light has gone from its cool end to its warm one, from 0 to 1:
   * the streak over the one the map's condition asks for up to `SCENE_TINT.requiredShare`, and 1 only
   * at a completion.
   */
  tint: number;
  /** The thickness of the frost on the frame's edges in the scene's pixels, a whole number from 0 up. */
  frost: number;
  /** The moment in which time stands still that the scene shows; null while the map run goes on or is paused by the player. */
  moment: SceneMoment | null;
};

const MAGES: Record<
  ArchetypeId,
  {
    idle: ScenePicture;
    run: ScenePicture;
    bend: ScenePicture;
    death: ScenePicture;
  }
> = SCENE_MAGES;
const CREATURES: Record<CreatureId, SceneCreatureSheets> = SCENE_CREATURES;

/**
 * How the scene stands; the reasons ordered as the game states them, the death first. The body row reads
 * the same standing for the motion that stands while game time stands (D-450).
 */
export function standingOf(state: GameState, run: GameMapRun): SceneStanding {
  if (run.death !== null) return "dead";
  if (run.completion !== null) return "completed";
  if (state.discovery !== null) return "discovery";
  if (state.paused) return "paused";
  return "going";
}

/**
 * The creature that stands in the scene and how it stands, from the map run: it fights through the
 * minutes of the combat; after the combat has ended with the character's death it stands beside the
 * dead mage, and where the map run was solved in the minutes of a combat, a combat that has no result,
 * it stands where it stood. Any other end of a combat leaves none.
 */
function creatureOf(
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

/** The creature's drawing for its sheets and the key of its fight. */
function drawnCreature(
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

/** What the badge over the mage's head draws: the icon, the words beside it and the progress bar. */
export type SceneBadge = { href: string; words: string; progress: number };

/** The met archetype of a stop at a discovery that revealed one; a map run that ended shows none. */
function metOf(
  state: GameState,
  run: GameMapRun,
  standing: SceneStanding,
): SceneMet | null {
  const archetype = state.discovery?.archetypes[0];
  if (standing !== "discovery" || archetype === undefined) return null;
  const sheets = MAGES[archetype];
  return {
    key: `met:${run.minute}`,
    idle: spriteOf(sheets.idle),
    run: spriteOf(sheets.run),
  };
}

/**
 * The words of an action over the mage's head: its name and, after „ · ”, its target in small letters,
 * from the parts the sentence of a rule's row joins as „Zbierz — Patyk”; the name alone where the action
 * has no target. An action whose name in the data carries its target, „Idź — ognisko”, stands by it.
 */
function badgeWords(action: Action): string {
  const label = ACTIONS[action.kind].label;
  if (namesResource(action))
    return `${label} · ${RESOURCES[action.resource].name.toLocaleLowerCase("pl")}`;
  if (namesItem(action))
    return `${label} · ${ITEMS[action.item].name.toLocaleLowerCase("pl")}`;
  return label;
}

/**
 * The badge of the current action: its icon as the rule's row shows it, its words, and its progress, the
 * game minutes since its start with the fraction of a minute the carry holds, over its length.
 */
function badgeOf(state: GameState, run: GameMapRun): SceneBadge | null {
  const { current } = run;
  if (
    current === null ||
    current.activity.kind === "wait" ||
    run.death !== null ||
    run.completion !== null
  )
    return null;
  const length = current.endMinute - current.startMinute;
  const passed = run.minute - current.startMinute + state.realMsCarry / 1000;
  return {
    href: iconHref(ACTIONS[current.activity.action.kind].icon),
    words: badgeWords(current.activity.action),
    progress: Math.min(1, Math.max(0, passed / length)),
  };
}

/**
 * The campfire on the character's tile, burning while it has minutes left; null without one. The
 * burning fire shows the smaller flame while its minutes left are the last ones, and the extinguished
 * fire is always the full sheet (D-316).
 */
function fireOf(
  run: GameMapRun,
): (ScenePlacedSprite & { burning: boolean }) | null {
  const campfire = run.campfires.find((c) => sameHex(c.at, run.character.at));
  if (campfire === undefined) return null;
  const burning = campfire.minutesLeft > 0;
  const low = burning && campfire.minutesLeft <= SCENE_FIRE.low.lastMinutes;
  const picture: ScenePicture = low
    ? SCENE_FIRE.low.picture
    : SCENE_FIRE.picture;
  return {
    ...spriteOf(picture),
    x: SCENE_FIRE.place.x,
    y: SCENE_FIRE.place.y,
    burning,
  };
}

/**
 * The tint of the scene's light, from 0, the cool tint, to 1, the warm one (D-315, D-316). It goes up
 * evenly with the streak to `SCENE_TINT.requiredShare` at the streak the map's solving condition asks
 * for and stays there when the streak goes on growing, and only a completion makes it 1. No map asks for
 * no streak today; no decision gives the tint of a map that does, and until one does it stays at 0, the
 * cool tint, before a completion. It is given
 * with four decimals, which is finer than a step of tone the eye tells apart.
 */
function tintOf(run: GameMapRun): number {
  if (run.completion !== null) return 1;
  const solving: SolvingDef = MAPS[run.mapId].solving;
  const required = solving.streak;
  if (required === undefined) return 0;
  const reached =
    (Math.min(run.streak, required) / required) * SCENE_TINT.requiredShare;
  return Number(reached.toFixed(4));
}

/**
 * The thickness of the frost on the frame's edges, in the scene's pixels (D-372): none at the
 * temperature the body starts at, growing evenly to its greatest at the chill and staying there below
 * it, a whole number of pixels so that it grows by squares of the scene's grid.
 */
function frostOf(run: GameMapRun): number {
  const { none, full, thickness } = SCENE_FROST;
  const cold = (none - run.body.temperature) / (none - full);
  return Math.round(Math.min(1, Math.max(0, cold)) * thickness);
}

/**
 * How the scene shows the tint of its light, kept from reading to reading: the tint shown, from 0 to 1;
 * the tint a return to a cooler one started from, or null while none runs; and the number that tells
 * one return, or one standing at once, from the next.
 */
export type TintShown = { shown: number; from: number | null; serial: number };

/**
 * The tint the scene shows after a reading that puts it at `target`, from the tint it showed before
 * (null at a first draw). It stands at once where the target puts it at a first draw, at the start of a
 * map run (`placed`), at a death and at a completion. While the scene goes on, a fall of the target,
 * the loss of the streak, starts a return from the tint shown, which CSS runs over 2 s, and the tint
 * follows a rise of the target and keeps a return that is running; while the scene stands still, in
 * the player's pause and at a discovery, it keeps the tint it shows, so that a fall in that time
 * starts its return where the scene goes on (D-322, D-316).
 */
export function tintShown(
  before: TintShown | null,
  target: number,
  standing: SceneStanding,
  placed: boolean,
): TintShown {
  if (before === null || placed)
    return { shown: target, from: null, serial: (before?.serial ?? 0) + 1 };
  if (standing === "paused" || standing === "discovery") return before;
  if (standing === "going") {
    if (target === before.shown) return before;
    if (target < before.shown && before.from === null)
      return { shown: target, from: before.shown, serial: before.serial + 1 };
    return { ...before, shown: target };
  }
  if (target === before.shown && before.from === null) return before;
  return { shown: target, from: null, serial: before.serial + 1 };
}

/** The scene of the state's map run; null where no map run stands. */
export function sceneDrawing(state: GameState): SceneDrawing | null {
  const run = state.run;
  if (run === null) return null;
  const character = state.team.characters.find(
    (c) => c.id === run.character.id,
  );
  if (character === undefined)
    throw new Error("the character of the map run is not in the team");
  const sheets = MAGES[character.archetypeId];
  const props = (Object.keys(PROPS) as ResourceId[]).flatMap((resource) => {
    const spot = PROPS[resource];
    return spot === undefined ? [] : [{ resource, ...placedOf(spot) }];
  });
  const standing = standingOf(state, run);
  const creature = creatureOf(run);
  return {
    standing,
    background: spriteOf(SCENE.background),
    mage: {
      idle: spriteOf(sheets.idle),
      run: spriteOf(sheets.run),
      bend: spriteOf(sheets.bend),
      death: spriteOf(sheets.death),
      goal: goalOf(run),
      bending: bendingOf(run),
      bendFacing: bendFacingOf(run),
    },
    props,
    fire: fireOf(run),
    creature: creature === null ? null : drawnCreature(creature),
    met: metOf(state, run, standing),
    badge: badgeOf(state, run),
    tint: tintOf(run),
    frost: frostOf(run),
    moment: momentOf(state, run, standing),
  };
}

/**
 * The effect of an attack or of the end of a combat, an effect of an ordinary event (D-317): at an
 * attack the creature, already standing where the state puts it, running in from the right edge of the
 * frame; at the end of a combat the creature that was defeated falling and lying where it stood, or the
 * one that departs running off to the right edge of the frame. A creature that runs off or falls is no
 * longer in the state, so its effect carries its sheet placed, the way it faces, and how far it runs. It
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
 */
export function creatureEffect(
  before: GameState,
  after: GameState,
  events: readonly GameEvent[],
  mageX: number,
  mageWidth: number,
  sceneWidth: number,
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
