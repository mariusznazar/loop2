/**
 * The movements of the character in the scene: the image of a described movement at a time, the
 * movement the data give a doing, when that movement started, and the list of the described movements
 * the data play. The movements and the plays are arguments, and no kind of doing is named here
 * (D-18). Pure; nothing runs when the module is imported.
 */
import type { Figure, Things } from "../sim/data/figures.js";
import { THINGS } from "../sim/data/held-things.js";
import { MOVEMENTS, PLAYS } from "../sim/data/movements.js";
import type {
  DescribedMovement,
  DoingKind,
  DoingTarget,
  Hand,
  Movement,
  Movements,
  PlayRow,
  Plays,
  ThingId,
  TimedMovement,
} from "../sim/data/movements.js";
import { lackedDrawings } from "./scene-figure.js";

/** How long a walk lasts, in milliseconds, at every pace and over every distance (D-319). */
export const WALK_MS = 640;

/** Whether the character is still walking to the place of its doing or is there. */
export type Phase = "way" | "place";

/** The thing in each hand that has one. */
export type HeldThings = Partial<Record<Hand, ThingId>>;

/** What the character does now: a kind of doing and what it is done to or with. */
export type Doing = { kind: DoingKind; target: DoingTarget | null };

/** A doing as the scene's drawing of a state carries it, with the game minute at which it ends. */
export type SceneDoing = Doing & { endMinute: number };

/** The data the scene takes the movements of the character from. */
export type MovementData = {
  movements: Movements;
  plays: Plays;
  things: Things;
};

export const GAME_MOVEMENTS: MovementData = {
  movements: MOVEMENTS,
  plays: PLAYS,
  things: THINGS,
};

/**
 * A doing as the scene's memory keeps it, with the scene times at which it began and ends, the end
 * counted at the pace of the reading in which it began, and the repeating movement of the doing before
 * that goes on through this one, with its start; null where none does.
 */
export type DoingKept = {
  doing: SceneDoing;
  start: number;
  ends: number;
  goesOn: { movement: Movement; start: number } | null;
};

export type Choice = {
  movement: Movement;
  held: HeldThings;
  /** Whether the character turns to the prop of the doing's target. */
  turnsToProp: boolean;
  /** Whether it walks across the prop after each repeat. */
  walksAcross: boolean;
};

/**
 * A row of the plays that gives a movement: its kind of doing, the target where the target's row
 * made the difference, and the phase where the play has one movement for the way and one for the
 * place.
 */
export type PlayedBy = {
  kind: DoingKind;
  target: DoingTarget | null;
  phase: Phase | null;
};

export type PlayedMovement = {
  id: string;
  movement: DescribedMovement;
  held: HeldThings;
  by: PlayedBy[];
};

/** How long all images of a described movement take, in milliseconds (D-710). */
export function movementLength({
  images,
  beatMs,
}: TimedMovement<{ beats?: number }>): number {
  return images.reduce((sum, image) => sum + (image.beats ?? 1) * beatMs, 0);
}

/**
 * The image of a movement `passedMs` after its start, given `givenMs` for it, or the image of its own
 * length where `givenMs` is null. A null `passedMs` is the image under reduced motion (D-317). Less
 * time than the length shortens every image by the same share, so the whole movement passes; more
 * time slows nothing down (D-710).
 */
export function movementImage<Step extends { beats?: number }>(
  movement: TimedMovement<Step>,
  passedMs: number | null,
  givenMs: number | null = null,
): Step {
  const { images, beatMs, repeats, still } = movement;
  if (passedMs === null) return images[still];
  const last = images[images.length - 1];
  const length = movementLength(movement);
  const shortened = givenMs !== null && givenMs < length;
  if (shortened && givenMs <= 0) return last;
  // Multiplied before divided, so a boundary between two images stays exact.
  let rest = shortened ? (passedMs * length) / givenMs : passedMs;
  if (repeats) rest %= length;
  for (const image of images) {
    rest -= (image.beats ?? 1) * beatMs;
    if (rest < 0) return image;
  }
  return last;
}

/**
 * The things in the hands the movement holds, each the row's where the row names one. The hand the row
 * gives to the thing of the doing holds the thing of `target` instead, or nothing where no thing has
 * that identifier.
 */
function heldOf(
  movement: Movement,
  row: Partial<PlayRow>,
  target: DoingTarget | null,
  things: Things,
): HeldThings {
  const held: HeldThings = {};
  if (movement.kind === "sheet") return held;
  for (const hand of ["near", "far"] as const) {
    const own = movement.holds[hand];
    if (own === undefined) continue;
    let thing = row.things?.[hand] ?? own;
    if (row.targetInHand === hand)
      thing = target !== null && Object.hasOwn(things, target) ? target : null;
    if (thing !== null) held[hand] = thing;
  }
  return held;
}

/** The row of a play for a target: the play's own, with what the target's row names changed. */
function rowFor(plays: Plays, { kind, target }: Doing): PlayRow | null {
  const play = plays[kind];
  if (play === undefined) return null;
  const own = target === null ? undefined : play.targets?.[target];
  return { ...play, ...own, things: { ...play.things, ...own?.things } };
}

/**
 * The movement of a doing in a phase. Where no play names one for the phase, or the caller says the
 * figure lacks a drawing the described movement needs, the character runs on the way and stands at
 * the place.
 */
export function chooseMovement(
  movements: Movements,
  plays: Plays,
  doing: Doing | null,
  phase: Phase,
  lacks: (movement: DescribedMovement, held: HeldThings) => boolean,
  things: Things = THINGS,
): Choice {
  const usual: Choice = {
    movement: phase === "way" ? movements.run : movements.stand,
    held: {},
    turnsToProp: false,
    walksAcross: false,
  };
  const row = doing === null ? null : rowFor(plays, doing);
  if (row === null) return usual;
  const named = row.movements;
  const movement = movements[typeof named === "string" ? named : named[phase]];
  if (typeof named === "string") {
    const when = movement.when ?? "place";
    if (when !== "both" && when !== phase) return usual;
  }
  const held = heldOf(movement, row, doing?.target ?? null, things);
  if (movement.kind === "described" && lacks(movement, held)) return usual;
  return {
    movement,
    held,
    turnsToProp: phase === "place" && row.turnsToProp === true,
    walksAcross: phase === "place" && row.walksAcross === true,
  };
}

/** The movement of a doing for `figure`, which plays none that needs a drawing it lacks (D-711). */
export function figureMovement(
  figure: Figure,
  doing: Doing | null,
  phase: Phase,
  { movements, plays, things }: MovementData,
): Choice {
  const lacks = (movement: DescribedMovement, held: HeldThings) =>
    lackedDrawings(figure, movement, held, things).length > 0;
  return chooseMovement(movements, plays, doing, phase, lacks, things);
}

/**
 * The movement of the character in a phase of the doing kept, for a character whose last walk ends, or
 * ended, at the scene time `arrives`, with the scene time at which the movement started and the time it
 * is given. A movement that did not play on the way starts on arrival, and any other with the doing. The
 * two times are of a described movement alone: the frames of a sheet count from the last walk.
 */
export function movementNow(
  figure: Figure,
  kept: DoingKept | null,
  phase: Phase,
  arrives: number,
  data: MovementData,
): Choice & { start: number; givenMs: number | null } {
  const choose = (at: Phase) =>
    figureMovement(figure, kept?.doing ?? null, at, data);
  const choice = choose(phase);
  const { movement } = choice;
  if (kept === null || movement.kind === "sheet")
    return { ...choice, start: arrives, givenMs: null };
  const onArrival =
    phase === "place" &&
    arrives > kept.start &&
    choose("way").movement !== movement;
  let { start } = kept;
  if (onArrival) start = arrives;
  else if (kept.goesOn?.movement === movement) start = kept.goesOn.start;
  return {
    ...choice,
    start,
    givenMs: movement.repeats ? null : kept.ends - start,
  };
}

/** The described movements a row names, each with what its hands hold and its phase. */
function describedOf(
  movements: Movements,
  row: PlayRow,
  target: DoingTarget | null,
  things: Things,
) {
  const named = row.movements;
  const each: [string, Phase | null][] =
    typeof named === "string"
      ? [[named, null]]
      : [
          [named.way, "way"],
          [named.place, "place"],
        ];
  return each.flatMap(([id, phase]) => {
    const movement = movements[id];
    if (movement.kind !== "described") return [];
    const held = heldOf(movement, row, target, things);
    const key = JSON.stringify([id, held.near, held.far]);
    return [{ id, movement, held, phase, key }];
  });
}

/**
 * Each described movement the plays name together with what its hands hold, once, in the order of
 * the plays, with the rows that give it. Each of `things` counts as a target, so that a row which
 * gives a hand to the thing of the doing has an entry for each. The pictures the scene loads and the
 * rows of the drawings page are both made from this list, so what is loaded is on the page (D-711,
 * D-600).
 */
export function playedMovements(
  movements: Movements,
  plays: Plays,
  things: Things = THINGS,
): PlayedMovement[] {
  const listed = new Map<string, PlayedMovement>();
  for (const kind of Object.keys(plays) as DoingKind[]) {
    const targets = new Set([
      ...Object.keys(plays[kind]?.targets ?? {}),
      ...Object.keys(things),
    ]) as Set<DoingTarget>;
    // What the row for any target gives, which a target's row adds nothing to by giving it again.
    const general = new Set<string>();
    for (const target of [null, ...targets]) {
      const row = rowFor(plays, { kind, target });
      if (row === null) continue;
      const described = describedOf(movements, row, target, things);
      for (const { key, phase, ...entry } of described) {
        const same = `${key} ${phase}`;
        if (target === null) general.add(same);
        else if (general.has(same)) continue;
        const found = listed.get(key) ?? { ...entry, by: [] };
        found.by.push({ kind, target, phase });
        listed.set(key, found);
      }
    }
  }
  return [...listed.values()];
}
