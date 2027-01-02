import { campfireHere } from "../sim/branch-actions.js";
import { ACTIONS } from "../sim/data/actions.js";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import { BALANCE } from "../sim/data/balance.js";
import { FED_PEOPLE } from "../sim/data/fed-people.js";
import { ARCHETYPE_FIGURES } from "../sim/data/figures.js";
import type { Figure } from "../sim/data/figures.js";
import { ITEMS } from "../sim/data/items.js";
import { MAPS } from "../sim/data/maps.js";
import type { SolvingDef } from "../sim/data/map-defs.js";
import { RESOURCES } from "../sim/data/resources.js";
import type { ResourceId } from "../sim/data/resources.js";
import {
  SCENE_FED,
  SCENE_FIRE,
  SCENE_FROST,
  SCENE_FURNACE,
  SCENE_GLOWS,
  SCENE_MAGES,
  SCENE_PROPS,
} from "../sim/data/scene.js";
import type {
  SceneFedBackground,
  SceneGlowBoxes,
  SceneMageMotions,
  ScenePicture,
} from "../sim/data/scene.js";
import { isHungry, standsOnFedTile } from "../sim/fed.js";
import { furnaceHere } from "../sim/furnace.js";
import { shownRun } from "../sim/outing.js";
import { stockHere } from "../sim/program.js";
import type { Action, GameState, ShownRun } from "../sim/types.js";
import { namesInRow } from "../sim/element-words.js";
import { namedResources } from "../sim/walk-things.js";
import { revealedTile } from "../sim/journey-world.js";
import { namesItem } from "./item-target-pick.js";
import { AWAY_TARGET, namesResource } from "./rule-sentence.js";
import { goalOf } from "./scene-actions.js";
import type { MageGoal } from "./scene-actions.js";
import { creatureOf, drawnCreature } from "./scene-fight.js";
import type { SceneCreature } from "./scene-fight.js";
import { momentOf } from "./scene-moments.js";
import type { SceneMoment } from "./scene-moments.js";
import type { SceneDoing } from "./scene-movement.js";
import { placedOf, spriteOf } from "./scene-sprite.js";
import type { ScenePlacedSprite, SceneStanding } from "./scene-sprite.js";
import { dressOf, type Dress } from "./worn-layers.js";
import { actionLook, type IconLook } from "./icon-look.js";

/**
 * The archetype the player meets at this stop (D-541): its figure in its starting clothes, the frames
 * its run off counts, and the key that tells one meeting from the next. Where it stands is the scene's
 * to say from where the mage is drawn (`metFigure`).
 */
export type SceneMet = { key: string } & Pick<
  SceneDrawing["mage"],
  "figure" | "dress" | "columns"
>;

/** The scene of a map run or a journey as plain data for drawing; pure, no DOM, no URL built from a name. */
export type SceneDrawing = {
  standing: SceneStanding;
  mage: {
    /** Whose layers dress it. */
    archetype: ArchetypeId;
    /** How the mage draws the parts a described movement names. */
    figure: Figure;
    /** The layers the mage wears: what it has on its gear in this run (D-540). */
    dress: Dress;
    /** Where the frames of standing, running and dying stand in the frames pictures of the layers. */
    columns: SceneMageMotions;
    /** The boxes of the glow of Otulina round this character. */
    glow: SceneGlowBoxes;
    goal: MageGoal;
    /** What the mage does now; null while waiting, in combat and after an end of the map run. */
    doing: SceneDoing | null;
    /** The real milliseconds left to the end of the doing at the pace of the state; 0 without one. */
    leftMs: number;
  };
  /**
   * The props of the resources that lie on the character's tile, none on an unrevealed one, each with the
   * resource it shows (D-316).
   */
  props: (ScenePlacedSprite & { resource: ResourceId })[];
  /**
   * The campfire on the character's tile, burning or extinguished; null where none stands. A burning
   * fire's sprite is the full flame's, or the smaller flame's in the last minutes of its burning.
   */
  fire: (ScenePlacedSprite & { burning: boolean }) | null;
  /**
   * The furnace of the map while the character stands on its tile, its sprite of two frames, the cold
   * one and the burning one; null elsewhere and on a map without one (D-316).
   */
  furnace: (ScenePlacedSprite & { burning: boolean }) | null;
  /**
   * Those fed on the map while the character stands on their tile, each with the frame its own satiety
   * gives it, after the background pictures of their group; empty elsewhere and on a map without them (D-1097).
   */
  fed: (ScenePlacedSprite & { frame: number })[];
  /**
   * The creature that attacks: standing beside the mage through the minutes of the combat, and where
   * the combat ended with the mage's death or the map run was solved in it; null where none stands
   * (D-316).
   */
  creature: SceneCreature | null;
  /** The archetype met at the stop the scene stands at; null at any other time (D-316, D-322). */
  met: SceneMet | null;
  /**
   * The badge over the character's head: its icon, the words of the action beside it and the progress of the action
   * from 0 to 1; null without one.
   */
  badge: SceneBadge | null;
  /**
   * The warmth the streak lays over the light of the map, from 0 to 1: even in the streak up to the one
   * the map's condition asks for, then level (D-620).
   */
  warmth: number;
  /** The full gold of a completion: 1 at a completion and 0 otherwise (D-620). */
  gold: number;
  /** The thickness of the frost on the frame's edges in the scene's pixels, a whole number from 0 up. */
  frost: number;
  /** The moment in which time stands still that the scene shows; null while the map run goes on or is paused by the player. */
  moment: SceneMoment | null;
};

const MAGES: Record<ArchetypeId, SceneMageMotions> = SCENE_MAGES;

/**
 * How the scene stands; the reasons ordered as the game states them, the death first. The body row reads
 * the same standing for the motion that stands while game time stands (D-450).
 */
export function standingOf(state: GameState, run: ShownRun): SceneStanding {
  if (run.death !== null) return "dead";
  if (run.completion !== null) return "completed";
  if (state.discovery !== null) return "discovery";
  if (state.paused) return "paused";
  return "going";
}

/** What the badge over the character's head draws: the icon, the words beside it and the progress bar. */
export type SceneBadge = { look: IconLook; words: string; progress: number };

/** The met archetype of a stop at a discovery that revealed one; a map run that ended shows none. */
function metOf(
  state: GameState,
  run: ShownRun,
  standing: SceneStanding,
): SceneMet | null {
  const archetype = state.discovery?.archetypes[0];
  if (standing !== "discovery" || archetype === undefined) return null;
  return {
    key: `met:${run.minute}`,
    figure: ARCHETYPE_FIGURES[archetype],
    dress: dressOf(archetype, null),
    columns: MAGES[archetype],
  };
}

/**
 * The words of an action over the character's head: its name and, after „ · ”, its targets in small letters,
 * from the parts the sentence of a rule's row joins as „Idź — Patyk i Jagoda”; the name alone where the action
 * has no target. An action whose name in the data carries its target, „Idź — ognisko”, stands by it, and
 * of the directions of „Wędruj” only the one away from the camp is said, as in the row of a rule.
 */
function badgeWords(action: Action): string {
  const label = ACTIONS[action.kind].label;
  if (action.kind === "wander" && action.away)
    return `${label} · ${AWAY_TARGET}`;
  if (namesResource(action))
    return `${label} · ${namesInRow(
      namedResources(action).map((id) =>
        RESOURCES[id].name.toLocaleLowerCase("pl"),
      ),
    )}`;
  if (namesItem(action))
    return `${label} · ${ITEMS[action.item].name.toLocaleLowerCase("pl")}`;
  return label;
}

/**
 * The action under way with its minutes, which the badge and the doing both read; null while waiting,
 * in combat and after an end of the map run.
 */
function actionUnderWay(
  run: ShownRun,
): { action: Action; startMinute: number; endMinute: number } | null {
  const { current } = run;
  if (
    current === null ||
    current.activity.kind === "wait" ||
    run.death !== null ||
    run.completion !== null
  )
    return null;
  const { startMinute, endMinute } = current;
  return { action: current.activity.action, startMinute, endMinute };
}

/** What an action is done to or with: the resource or the item it names; null where it names none. */
export function targetOf(action: Action): SceneDoing["target"] {
  if (namesResource(action)) return action.resource;
  return namesItem(action) ? action.item : null;
}

/** The doing of the action under way, with its target. */
function doingOf(run: ShownRun): SceneDoing | null {
  const underWay = actionUnderWay(run);
  if (underWay === null) return null;
  const { action, endMinute } = underWay;
  return { kind: action.kind, target: targetOf(action), endMinute };
}

/** The real time left to the end of a doing, were the pace to stay as it is in the state. */
function leftMsOf(
  state: GameState,
  run: ShownRun,
  doing: SceneDoing | null,
): number {
  if (doing === null) return 0;
  const scaledMs = (doing.endMinute - run.minute) * 1000 - state.realMsCarry;
  return scaledMs / (BALANCE.gameMinutesPerRealSecond * state.pace);
}

/**
 * The badge of the current action: its icon as the rule's row shows it, its words, and its progress, the
 * game minutes since its start with the fraction of a minute the carry holds, over its length.
 */
function badgeOf(state: GameState, run: ShownRun): SceneBadge | null {
  const underWay = actionUnderWay(run);
  if (underWay === null) return null;
  const { action, startMinute, endMinute } = underWay;
  const length = endMinute - startMinute;
  const passed = run.minute - startMinute + state.realMsCarry / 1000;
  return {
    look: actionLook(action.kind),
    words: badgeWords(action),
    progress: Math.min(1, Math.max(0, passed / length)),
  };
}

/**
 * The campfire on the character's tile, burning while it has minutes left; null without one. The
 * burning fire shows the smaller flame while its minutes left are the last ones, and the extinguished
 * fire is always the full sheet (D-316).
 */
function fireOf(
  run: ShownRun,
): (ScenePlacedSprite & { burning: boolean }) | null {
  const campfire = campfireHere(run);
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

/** The furnace on the character's tile, burning while it has minutes left; embers look cold (D-316). */
function furnaceOf(
  run: ShownRun,
): (ScenePlacedSprite & { burning: boolean }) | null {
  const furnace = furnaceHere(run);
  if (furnace === undefined) return null;
  return { ...placedOf(SCENE_FURNACE), burning: furnace.minutesLeft > 0 };
}

/**
 * Those fed on the character's tile, fed or hungry by the satiety each holds, and before them, so behind
 * them in the scene, the background pictures of their group, hungry while any one of them is (D-1097).
 */
function fedOf(run: ShownRun): (ScenePlacedSprite & { frame: number })[] {
  // Those fed are data of a map.
  if ("world" in run || run.fed === null || !standsOnFedTile(run)) return [];
  const { people } = MAPS[run.mapId].fed!;
  const backgrounds: readonly SceneFedBackground[] =
    SCENE_FED.backgrounds[FED_PEOPLE[people[0]].group];
  const shown = run.fed.some(isHungry) ? "hungry" : "fed";
  return [
    ...backgrounds.map((background) => ({
      ...placedOf(background),
      frame: background.frames?.[shown] ?? 0,
    })),
    ...run.fed.map((person, index) => ({
      ...placedOf(SCENE_FED.people[people[index]]),
      frame: SCENE_FED.frames[isHungry(person) ? "hungry" : "fed"],
    })),
  ];
}

/**
 * The warmth of the streak (D-620). A map whose condition asks for no streak has none. It is given with
 * four decimals, which is finer than a step of tone the eye tells apart.
 */
function warmthOf(run: ShownRun): number {
  // A journey has no solving condition, so no streak it asks for.
  if ("world" in run) return 0;
  const solving: SolvingDef = MAPS[run.mapId].solving;
  const required = solving.streak;
  if (required === undefined) return 0;
  return Number((Math.min(run.streak, required) / required).toFixed(4));
}

/**
 * The thickness of the frost on the frame's edges, in the scene's pixels (D-372): none at the
 * temperature the body starts at, growing evenly to its greatest at the chill and staying there below
 * it, a whole number of pixels so that it grows by squares of the scene's grid. Where there is any, it
 * has at least its first thickness, which holds its outline and its fill together.
 */
function frostOf(run: ShownRun): number {
  const { none, full, first, thickness } = SCENE_FROST;
  const cold = (none - run.body.temperature) / (none - full);
  const pixels = Math.round(Math.min(1, Math.max(0, cold)) * thickness);
  return pixels === 0 ? 0 : Math.max(pixels, first);
}

/**
 * How the scene shows the warmth, kept from reading to reading: the warmth shown, from 0 to 1;
 * the warmth a return to a lower one started from, or null while none runs; and the number that tells
 * one return, or one standing at once, from the next.
 */
export type WarmthShown = {
  shown: number;
  from: number | null;
  serial: number;
};

/**
 * The warmth the scene shows after a reading that puts it at `target`, from the warmth it showed before
 * (null at a first draw). It stands at once where the target puts it at a first draw, at the start of a
 * map run (`placed`), at a death and at a completion. While the scene goes on, a fall of the target,
 * the loss of the streak, starts a return from the warmth shown, which runs over 2 s, and the warmth
 * follows a rise of the target and keeps a return that is running; while the scene stands still, in
 * the player's pause and at a discovery, it keeps the warmth it shows, so that a fall in that time
 * starts its return where the scene goes on (D-620, D-322).
 */
export function warmthShown(
  before: WarmthShown | null,
  target: number,
  standing: SceneStanding,
  placed: boolean,
): WarmthShown {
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

/**
 * The resources that may lie on the character's tile: those of the map, or on a journey those the tile
 * holds once revealed.
 */
function resourcesOf(run: ShownRun): readonly { id: ResourceId }[] {
  if (!("world" in run)) return MAPS[run.mapId].resources;
  return revealedTile(run.world, run.character.at)?.resources ?? [];
}

/** The scene of the run the state holds, a journey included; null where none stands. */
export function sceneDrawing(state: GameState): SceneDrawing | null {
  const run = shownRun(state);
  if (run === null) return null;
  const character = state.team.characters.find(
    (c) => c.id === run.character.id,
  );
  if (character === undefined)
    throw new Error("the character of the run is not in the team");
  const props = resourcesOf(run)
    .filter(({ id }) => stockHere(run, id) > 0)
    .map(({ id }) => ({ resource: id, ...placedOf(SCENE_PROPS[id]) }));
  const standing = standingOf(state, run);
  const creature = creatureOf(run);
  const doing = doingOf(run);
  return {
    standing,
    mage: {
      archetype: character.archetypeId,
      figure: ARCHETYPE_FIGURES[character.archetypeId],
      dress: dressOf(character.archetypeId, run.character.gear),
      columns: MAGES[character.archetypeId],
      glow: SCENE_GLOWS[character.archetypeId],
      goal: goalOf(run),
      doing,
      leftMs: leftMsOf(state, run, doing),
    },
    props,
    fire: fireOf(run),
    furnace: furnaceOf(run),
    fed: fedOf(run),
    creature: creature === null ? null : drawnCreature(creature),
    met: metOf(state, run, standing),
    badge: badgeOf(state, run),
    warmth: warmthOf(run),
    gold: run.completion === null ? 0 : 1,
    frost: frostOf(run),
    moment: momentOf(state, run, standing),
  };
}
