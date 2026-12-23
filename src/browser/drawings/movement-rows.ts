/**
 * The rows the drawings page gives a character for the described movements of the data (D-600, D-711):
 * one for each movement together with what its hands hold, as the function the loading of pictures uses
 * lists them, and the trial's last. It knows no movement, doing or thing by name. Nothing runs when the
 * module is imported.
 */
import type {
  Figure,
  LegsPosture,
  PictureCell,
  Things,
} from "../sim/data/figures.js";
import type {
  DescribedMovement,
  Movements,
  PlayRow,
  Plays,
} from "../sim/data/movements.js";
import type { ScenePicture } from "../sim/data/scene.js";
import { lackedDrawings } from "../view/scene-figure.js";
import type { LackedDrawing } from "../view/scene-figure.js";
import type { Facing } from "../view/scene-memory.js";
import { playedMovements } from "../view/scene-movement.js";
import type {
  HeldThings,
  MovementData,
  PlayedBy,
  PlayedMovement,
} from "../view/scene-movement.js";
import { spriteOf } from "../view/scene-sprite.js";

/**
 * A movement shown before the data play it, with the things of its own it may hold. The picture of such
 * a thing names as its file its address from the page, since it is none of the game's.
 */
export type Trial = {
  movement: DescribedMovement;
  play: Omit<PlayRow, "movements">;
  things: Things;
  label: string;
};

type Named = Readonly<Record<string, { name: string }>>;

export type MovementRowsData = MovementData & {
  figures: Readonly<Record<string, Figure>>;
  trial?: Trial;
  names: { doings: Named; resources: Named; items: Named };
};

/** A figure in a movement, twice: at each place of `stands`, facing the way it says. */
export type MovementDrawing = {
  kind: "movement";
  figure: Figure;
  movement: DescribedMovement;
  held: HeldThings;
  things: Things;
  /** The left edge of the figure's frame and the line it ends on, in the scene's pixels. */
  stands: readonly { faces: Facing; x: number; y: number }[];
};

export type MovementCell = { label: string } & (
  | {
      drawing: MovementDrawing;
      loads: readonly { href: string; address: string }[];
    }
  | { missing: readonly string[] }
);

export type MovementRow = {
  key: string;
  label: string;
  cells: MovementCell[];
};

/** The column of the middle between the two places of a figure and the line it stands on. */
export type Stands = { middle: number; line: number };

const PRESENT_LABEL = "obecny";
const PHASE_WORDS = { way: "w drodze", place: "na miejscu" } as const;

/** The key of the trial's movement in the data, which no movement of the data can take. */
const TRIAL_ID = "drawings-page-trial";

/** The pictures of every drawing of every part a figure draws apart, the torso's among them. */
const partPictures = ({ torso, parts }: Figure) => [
  ...new Map(
    [
      ...Object.values<readonly PictureCell[]>(torso).flat(),
      ...Object.values(parts).flatMap((drawings) =>
        drawings === null ? [] : Object.values<PictureCell>(drawings),
      ),
    ].map(({ picture }) => [picture.file, picture]),
  ).values(),
];

/**
 * The names of the doings that share a row, each once: with the target's name where a target's row made
 * the difference, and with the phase where the play gives the way and the place movements of their own.
 */
function labelOf(by: readonly PlayedBy[], names: MovementRowsData["names"]) {
  const phases = new Map<string, Set<PlayedBy["phase"]>>();
  for (const { kind, target, phase } of by) {
    const targetName =
      target === null
        ? null
        : (names.resources[target] ?? names.items[target]).name;
    const doing = names.doings[kind].name;
    const name = targetName === null ? doing : `${doing} · ${targetName}`;
    const found = phases.get(name) ?? new Set();
    phases.set(name, found.add(phase));
  }
  return [...phases]
    .map(([name, found]) => {
      const [phase] = found;
      return found.size > 1 || phase === null
        ? name
        : `${name} (${PHASE_WORDS[phase]})`;
    })
    .join(", ");
}

/** The trial as the function of the pairs reads a play, so that its hands are filled as in the game. */
function trialOf(
  { movement, play, things }: Trial,
  data: MovementRowsData,
): { found: PlayedMovement; things: Things } {
  const movements: Movements = { ...data.movements, [TRIAL_ID]: movement };
  const plays = { [TRIAL_ID]: { ...play, movements: TRIAL_ID } } as Plays;
  const [found] = playedMovements(movements, plays);
  return { found, things: { ...data.things, ...things } };
}

const legName = ({ drawing, turns = 0 }: LegsPosture["near" | "far"]) =>
  turns === 0 ? drawing : `${drawing} obrócona ${turns}`;

const lackedName = (lacked: LackedDrawing): string => {
  if ("thing" in lacked) return `rzecz ${lacked.thing}`;
  const { part, drawing, legs } = lacked;
  const posture = legs && `, nogi ${legName(legs.near)}/${legName(legs.far)}`;
  return `${part} ${drawing}${posture ?? ""}`;
};

/** The present figure in a movement, or the gap naming what it lacks for it. */
function presentCell(
  figure: Figure,
  { movement, held }: PlayedMovement,
  things: Things,
  ownThings: Things,
  { middle, line }: Stands,
): MovementCell {
  const label = PRESENT_LABEL;
  const lacked = lackedDrawings(figure, movement, held, things);
  if (lacked.length > 0) return { label, missing: lacked.map(lackedName) };
  const y = line + figure.sink;
  const load = (picture: ScenePicture, address?: string) => {
    const { href } = spriteOf(picture);
    return { href, address: address ?? href };
  };
  return {
    label,
    drawing: {
      kind: "movement",
      figure,
      movement,
      held,
      things,
      stands: [
        { faces: "right", x: middle - figure.frame.width, y },
        { faces: "left", x: middle, y },
      ],
    },
    loads: [
      ...partPictures(figure).map((picture) => load(picture)),
      ...Object.values(held).flatMap((id) => {
        const picture = things[id]?.picture;
        if (picture === undefined) return [];
        return load(picture, ownThings[id]?.picture.file);
      }),
    ],
  };
}

/**
 * The rows of a character for the described movements, in the order of the plays, then the trial's. A
 * variant of a character is a set of sheets and brings no figure, so its cell is the gap that names the
 * part pictures; a character with no figure gets no such row.
 */
export function movementRows(
  data: MovementRowsData,
  character: string,
  variants: readonly string[],
  stands: Stands,
): MovementRow[] {
  if (!Object.hasOwn(data.figures, character)) return [];
  const figure = data.figures[character];
  const missing = partPictures(figure).map((picture) => picture.file);
  const row = (
    key: string,
    label: string,
    played: PlayedMovement,
    things: Things,
    ownThings: Things = {},
  ): MovementRow => ({
    key,
    label,
    cells: [
      presentCell(figure, played, things, ownThings, stands),
      ...variants.map((variant) => ({ label: variant, missing })),
    ],
  });
  const rows = playedMovements(data.movements, data.plays).map((played) => {
    const { id, held, by } = played;
    const key = JSON.stringify([id, held.near, held.far]);
    return row(key, labelOf(by, data.names), played, data.things);
  });
  if (data.trial === undefined) return rows;
  const { found, things } = trialOf(data.trial, data);
  const { label, things: own } = data.trial;
  return [...rows, row(TRIAL_ID, label, found, things, own)];
}
