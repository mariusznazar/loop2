/**
 * Who stands where on the camp picture of Siedziba and what each character does there (D-1690). The
 * memory the picture keeps beside the game state goes from reading to reading, and `campFigures` gives
 * the characters of the last one at any moment. Pure; nothing runs when the module is imported.
 */
import { campfireSticks } from "../sim/action-price.js";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import type { CAMP_ACTIONS } from "../sim/data/camp-programs.js";
import {
  CAMP_PICTURE,
  CAMP_SITTING,
  type CampPlace,
} from "../sim/data/camp-scene.js";
import { ARCHETYPE_FIGURES } from "../sim/data/figures.js";
import type { Movement } from "../sim/data/movements.js";
import { campProgramOf } from "../sim/programs.js";
import type {
  CampCharacter,
  CharacterId,
  CharacterSkills,
  Gear,
  GameState,
} from "../sim/types.js";
import { inCamp } from "./character-status.js";
import { namesItem } from "./item-target-pick.js";
import {
  figureMovement,
  GAME_MOVEMENTS,
  type HeldThings,
} from "./scene-movement.js";

type CharacterAtCamp = GameState["team"]["characters"][number];
type Current = NonNullable<CampCharacter["current"]>;
type Point = { x: number; y: number };

/** A walk to the chest and back, from the point the character stood at as it began. */
type Walk = { from: Point; startMs: number };

/** What the memory keeps of one character from a reading of a shown screen. */
type Kept = {
  id: CharacterId;
  archetypeId: ArchetypeId;
  gear: Gear;
  place: number;
  current: Current | null;
  /** Whether its line says „praca stoi”. */
  stopped: boolean;
  walk: Walk | null;
  /** The moment the movement of the action under way starts: as first seen, or as the walk ends. */
  since: number;
};

export type CampMemory = {
  /** The place each character at the camp holds. */
  places: Readonly<Partial<Record<CharacterId, number>>>;
  /** The characters of the last reading, or null where it was of a screen not shown, or none was. */
  characters: readonly Kept[] | null;
};

export const NO_CAMP_MEMORY: CampMemory = { places: {}, characters: null };

/** What the screen of the picture is at a reading: just entered, shown since before, or not shown. */
export type CampScreen = "entered" | "shown" | "hidden";

/** One character of the picture at a moment, in the pixels of the picture's drawing. */
export type CampFigure = {
  id: CharacterId;
  archetypeId: ArchetypeId;
  /** What the character wears, as the tiles of its gear show it. */
  gear: Gear;
  /** The number of its place, from 0. */
  place: number;
  /** The middle of the figure and the line it stands on. */
  x: number;
  y: number;
  faces: CampPlace["faces"];
  movement: Movement;
  held: HeldThings;
  /** The milliseconds of the movement passed; 0, its first image, under reduced motion. */
  ms: number;
  /** Whether the exclamation mark stands over its head. */
  stopped: boolean;
};

const { atChest } = CAMP_PICTURE;
const WALK_LENGTH_MS = atChest.thereMs + atChest.stayMs + atChest.backMs;

/** Where the place of a number lies; past the last one, an earlier place moved out and up. */
function placeSpot(place: number): CampPlace {
  const { places, furtherRound, width } = CAMP_PICTURE;
  const { x, y, faces } = places[place % places.length];
  const round = Math.floor(place / places.length);
  const outward = (x < width / 2 ? -1 : 1) * furtherRound.outward * round;
  return {
    x: Math.min(width, Math.max(0, x + outward)),
    y: Math.max(0, y - furtherRound.up * round),
    faces,
  };
}

/** Each character keeps its place; one with none takes the lowest that nobody holds. */
function placesOf(
  before: CampMemory["places"],
  ids: readonly CharacterId[],
): CampMemory["places"] {
  const places: Partial<Record<CharacterId, number>> = {};
  for (const id of ids) if (before[id] !== undefined) places[id] = before[id];
  const taken = new Set(Object.values(places));
  let free = 0;
  for (const id of ids) {
    if (places[id] !== undefined) continue;
    while (taken.has(free)) free += 1;
    places[id] = free;
    taken.add(free);
  }
  return places;
}

/**
 * Whether the work of the character stands, from the facts `campLine` writes „praca stoi” by: a stop
 * with nothing under way, save the hunger of one with no camp program, whose line says „głód” alone.
 */
function workStands(state: GameState, id: CharacterId): boolean {
  const { current, stop } = state.camp.characters[id] ?? {};
  if (current || !stop) return false;
  return !(
    stop.kind === "hunger" &&
    stop.cause === "noFood" &&
    campProgramOf(state, id) === undefined
  );
}

function takesFromChest({ action }: Current, skills: CharacterSkills): boolean {
  const kind = action.kind as keyof typeof CAMP_ACTIONS;
  const takes = CAMP_PICTURE.takesFromChest[kind];
  if (takes !== "bySkills") return takes;
  return campfireSticks(kind as "lightCampfire", skills) > 0;
}

const targetOf = ({ action }: Current) =>
  namesItem(action) ? action.item : null;

/** Whether `now` is an action that was not under way as `before` was read. */
function isNew(now: Current, before: Current | null): boolean {
  if (before === null || now.minutesLeft > before.minutesLeft) return true;
  return (
    now.action.kind !== before.action.kind || targetOf(now) !== targetOf(before)
  );
}

const walkEnd = ({ startMs }: Walk) => startMs + WALK_LENGTH_MS;

/** Where a walking character is and what it does there, at a moment before the walk ends. */
function onWalk({ from, startMs }: Walk, place: CampPlace, nowMs: number) {
  const { run, stand } = GAME_MOVEMENTS.movements;
  const between = (start: Point, end: Point, share: number) => ({
    x: Math.round(start.x + (end.x - start.x) * share),
    y: Math.round(start.y + (end.y - start.y) * share),
    faces: end.x < start.x ? ("left" as const) : ("right" as const),
  });
  let ms = nowMs - startMs;
  if (ms < atChest.thereMs)
    return {
      ...between(from, atChest, ms / atChest.thereMs),
      movement: run,
      ms,
    };
  ms -= atChest.thereMs;
  const { x, y, faces } = atChest;
  if (ms < atChest.stayMs) return { x, y, faces, movement: stand, ms };
  ms -= atChest.stayMs;
  return { ...between(atChest, place, ms / atChest.backMs), movement: run, ms };
}

/** The point the character stands at or walks through. */
function pointOf({ walk, place }: Kept, nowMs: number): Point {
  const spot = placeSpot(place);
  const at = walk && nowMs < walkEnd(walk) ? onWalk(walk, spot, nowMs) : spot;
  return { x: at.x, y: at.y };
}

/**
 * The walk and the start of the movement after a reading: a new action that takes from the chest
 * starts a walk from where the character is, and a walk under way goes on while an action is. With no
 * reading to compare with, nothing is known to have just started.
 */
function moveOf(
  { skills }: CharacterAtCamp,
  current: Current | null,
  last: readonly Kept[] | null,
  before: Kept | undefined,
  place: number,
  nowMs: number,
): Pick<Kept, "walk" | "since"> {
  const still = { walk: null, since: nowMs };
  if (last === null || current === null) return still;
  if (before !== undefined && !isNew(current, before.current))
    return { walk: before.walk, since: before.since };
  if (takesFromChest(current, skills)) {
    const from = before ? pointOf(before, nowMs) : placeSpot(place);
    const walk = { from, startMs: nowMs };
    return { walk, since: walkEnd(walk) };
  }
  const walk = before?.walk;
  return walk && nowMs < walkEnd(walk) ? { walk, since: walkEnd(walk) } : still;
}

/**
 * The memory after a reading of the game state at a moment. The first reading after an entering of
 * Siedziba starts no walk and ends any under way; a screen not shown keeps the places alone.
 */
export function readCamp(
  memory: CampMemory,
  state: GameState,
  screen: CampScreen,
  nowMs: number,
): CampMemory {
  const atCamp = state.team.characters.filter(({ id }) => inCamp(state, id));
  const places = placesOf(
    memory.places,
    atCamp.map(({ id }) => id),
  );
  if (screen === "hidden") return { places, characters: null };
  const last = screen === "entered" ? null : memory.characters;
  const characters = atCamp.map((character): Kept => {
    const { id, archetypeId, gear } = character;
    const place = places[id]!;
    const current = state.camp.characters[id]?.current ?? null;
    const before = last?.find((one) => one.id === id);
    const move = moveOf(character, current, last, before, place, nowMs);
    const stopped = workStands(state, id);
    return { id, archetypeId, gear, place, current, stopped, ...move };
  });
  return { places, characters };
}

/** What the character does where it stands, with no walk. */
function atPlace(
  { archetypeId, current, since }: Kept,
  nowMs: number,
  reducedMotion: boolean,
): Pick<CampFigure, "movement" | "held" | "ms"> {
  if (current === null) return { movement: CAMP_SITTING, held: {}, ms: 0 };
  const doing = { kind: current.action.kind, target: targetOf(current) };
  const figure = ARCHETYPE_FIGURES[archetypeId];
  const { movement, held } = figureMovement(
    figure,
    doing,
    "place",
    GAME_MOVEMENTS,
  );
  return { movement, held, ms: reducedMotion ? 0 : nowMs - since };
}

/**
 * The characters of the last reading at a moment, in the order of the team; none for a screen not
 * shown. Under reduced motion there is no walk and each movement shows its first image.
 */
export function campFigures(
  memory: CampMemory,
  nowMs: number,
  { reducedMotion }: { reducedMotion: boolean },
): CampFigure[] {
  return (memory.characters ?? []).map((kept) => {
    const { id, archetypeId, gear, place, walk, stopped } = kept;
    const spot = placeSpot(place);
    const shown = { id, archetypeId, gear, place, stopped };
    if (walk && !reducedMotion && nowMs < walkEnd(walk))
      return { ...shown, held: {}, ...onWalk(walk, spot, nowMs) };
    return { ...shown, ...spot, ...atPlace(kept, nowMs, reducedMotion) };
  });
}
