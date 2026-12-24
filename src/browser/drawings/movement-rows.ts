/**
 * The rows the drawings page gives a character for the described movements of the data (D-600, D-711):
 * one for each movement together with what its hands hold, as the function the loading of pictures uses
 * lists them. It knows no movement, doing or thing by name. Nothing runs when the module is imported.
 */
import type { Figure, Things } from "../sim/data/figures.js";
import type { DescribedMovement } from "../sim/data/movements.js";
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
import { onceByFile, partPictures } from "../view/scene-pictures.js";
import { spriteOf } from "../view/scene-sprite.js";

type Named = Readonly<Record<string, { name: string }>>;

export type MovementRowsData = MovementData & {
  figures: Readonly<Record<string, Figure>>;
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

const lackedName = (lacked: LackedDrawing): string =>
  "thing" in lacked
    ? `rzecz ${lacked.thing}`
    : `${lacked.part} ${lacked.drawing}`;

/** The present figure in a movement, or the gap naming what it lacks for it. */
function presentCell(
  figure: Figure,
  { movement, held }: PlayedMovement,
  things: Things,
  { middle, line }: Stands,
): MovementCell {
  const label = PRESENT_LABEL;
  const lacked = lackedDrawings(figure, movement, held, things);
  if (lacked.length > 0) return { label, missing: lacked.map(lackedName) };
  const y = line + figure.sink;
  const load = (picture: ScenePicture) => {
    const { href } = spriteOf(picture);
    return { href, address: href };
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
      ...onceByFile(partPictures([figure])).map(load),
      ...Object.values(held).flatMap((id) => {
        const picture = things[id]?.picture;
        return picture === undefined ? [] : load(picture);
      }),
    ],
  };
}

/**
 * The rows of a character for the described movements, in the order of the plays. A variant of a
 * character is a set of sheets and brings no figure, so its cell is the gap that names the part
 * pictures; a character with no figure gets no such row.
 */
export function movementRows(
  data: MovementRowsData,
  character: string,
  variants: readonly string[],
  stands: Stands,
): MovementRow[] {
  if (!Object.hasOwn(data.figures, character)) return [];
  const figure = data.figures[character];
  const missing = onceByFile(partPictures([figure])).map(({ file }) => file);
  const { movements, plays, things } = data;
  return playedMovements(movements, plays, things).map((played) => ({
    key: JSON.stringify([played.id, played.held.near, played.held.far]),
    label: labelOf(played.by, data.names),
    cells: [
      presentCell(figure, played, data.things, stands),
      ...variants.map((variant) => ({ label: variant, missing })),
    ],
  }));
}
