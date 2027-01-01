/**
 * The body row of the screen of a map run or a journey (D-337, D-311, D-178, D-509, D-39, D-40, D-44): the values of
 * the body (nature energy only where the character's archetype has it), each in a cell of its own — its name at the left and its number at the right, under them a
 * bar, or for temperature the scale with its marker, and under the bar the note of temperature and of
 * satiety. In the minutes of a fight health and nature energy are those of the turn shown, and a character
 * that fights with stamina has its cell after health (D-1264). Each cell is the shared button of a cell. The
 * cells stand in two pairs, so that the phone layout sets the two pairs one under the other
 * (run-screen.css). A click on a cell opens the explanation of its value right under the cells and
 * above the cards of the backpack, and at most one stands open (D-450); that one state is the component's own
 * (D-407). It draws from the run it is given, with the data of its map or, on a journey, the land of
 * the character's tile. The world area draws it
 * between „Potem” and the cards of the backpack and the drawing.
 *
 * The row moves by CSS alone (run-screen.css): a value below its threshold pulses, which goes on while
 * game time stands, and a creature's blow shakes the health cell and shows the fading „−{n} · {creature}”
 * in it, which stand where they reached while it stands and go on with it (D-337, D-450). The row
 * reads the blow from the events of the simulation call that returned the run (D-04), as the scene reads
 * its effects: a first draw, which has no new events, shows none, and it keeps nothing but the one
 * marker of the last blow, which is dropped when its animation has ended or the browser has cancelled
 * it, as it does when the screen is hidden. How game time stands comes as the scene's standing, marked on
 * the row for the stylesheet. Nothing runs when the module is imported.
 */
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
} from "react";
import type { HintElement } from "../sim/data/hints.js";
import { MAPS } from "../sim/data/maps.js";
import type { GameEvent } from "../sim/run.js";
import { skillsHere, surroundingsHere } from "../sim/surroundings.js";
import type { Pace, ShownRun } from "../sim/types.js";
import { blowMarker } from "./body-blow.js";
import type { CharacterStrength } from "./fight-strength.js";
import type { SceneStanding } from "./scene-sprite.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import {
  bodyExplanation,
  bodyRowCells,
  temperatureZones,
  type BodyCellId,
  type BodyMeter,
  type BodyRowCell,
} from "./body-row.js";
import {
  ReactButton,
  type CellBar,
  type CellFillRole,
  type CellParts,
} from "./controls/react-button.js";

/** What the world area gives the body row: the run on the screen, whatever its game minute. */
export type BodyRowCellsProps = {
  /** The run whose body and character the row shows. */
  run: ShownRun;
  /** The events of the simulation call that returned `run`, where a blow is read from (D-04). */
  events: readonly GameEvent[];
  /** The pace in force, which decides whether a blow shows (D-450). */
  pace: Pace;
  /** How the scene stands, so how game time stands: the row's motion that stands with it reads it. */
  standing: SceneStanding;
  /** The name of the element a step of the tutorial lights up on the row, which the area gives; left out, the row carries none (D-482). */
  mark?: HintElement;
  /** What the character has left at the turn the scene shows, in the minutes of a fight (D-1264). */
  fight?: CharacterStrength | null;
};

/** The marker of the last blow the row shows: its words and the number of the blow, which a new blow raises. */
type ShownBlow = { text: string; serial: number };

/** What the row keeps of the blows: the events it has seen, the marker it shows and the last number given. */
type BlowMemory = {
  seen: readonly GameEvent[];
  shown: ShownBlow | null;
  serial: number;
};

/**
 * The memory after a reading with `events`: the same memory where they are the ones already seen, so a
 * redraw from the same call shows nothing new, and otherwise the marker of the blow they hold, which
 * replaces the one shown, or the one shown where they hold none (D-450).
 */
function advanceBlow(
  memory: BlowMemory,
  events: readonly GameEvent[],
  run: ShownRun,
  pace: Pace,
): BlowMemory {
  if (events === memory.seen) return memory;
  const marker = blowMarker(events, run.lastCombat, pace);
  if (marker === null) return { ...memory, seen: events };
  const serial = memory.serial + 1;
  return { seen: events, shown: { text: marker.text, serial }, serial };
}

/**
 * The marker's own listener for an animation the browser cancels, as it does when the screen is hidden:
 * it is over then as it is when the animation has run out, so a screen shown again does not play it from
 * its start, and, standing, show it frozen (D-450).
 */
function watchCancel(over: () => void) {
  return (text: HTMLSpanElement | null) => {
    if (text === null) return;
    text.addEventListener("animationcancel", over);
    return () => text.removeEventListener("animationcancel", over);
  };
}

/** The name of the card of temperature for the tutorial: the element the step of the chill lights up (D-482). */
const CHILL_MARK: HintElement = "temperatureCell";

/** The role of the fill of each value that stands on a bar: the colour of the value (D-509). */
const FILL_ROLES: Record<Exclude<BodyCellId, "temperature">, CellFillRole> = {
  satiety: "satiety-fill",
  health: "positive",
  stamina: "text-strong",
  natureEnergy: "text-strong",
};

/**
 * The scale of temperature (D-337, D-509): its three zones, each as wide as its share of the scale,
 * and the marker at the temperature now, `--share` of the way from the left end. The zone the marker
 * stands in is named `holds-marker`, for the alarm that goes with the marker.
 */
function TemperatureScale({ meter }: { meter: BodyMeter }) {
  const held = meter.kind === "scale" ? meter.zone : null;
  return (
    <span
      className="body-scale"
      style={{ "--share": meter.share / 100 } as CSSProperties}
    >
      {temperatureZones().map(({ zone, share }) => (
        <span
          key={zone}
          className={
            zone === held
              ? `body-scale-zone ${zone} holds-marker`
              : `body-scale-zone ${zone}`
          }
          style={{ "--zone-share": share } as CSSProperties}
        />
      ))}
      <span className="body-scale-marker" />
    </span>
  );
}

/** What stands under a cell's name and number: the scale of temperature, or a bar in the value's colour. */
function cellBar(id: BodyCellId, meter: BodyMeter): CellBar {
  return meter.kind === "scale" || id === "temperature"
    ? { scale: <TemperatureScale meter={meter} /> }
    : { share: meter.share / 100, fillRole: FILL_ROLES[id] };
}

/**
 * The parts of a cell as the shared control draws them, with its states as marks for run-screen.css:
 * `alarm` for a value below its threshold, `note-danger` for „marznie” and „głoduje”, and
 * `frame-warming` or `frame-cooling` for the frame of the temperature cell (D-509).
 */
function cellParts(cell: BodyRowCell): CellParts {
  const marks = [
    cell.alarm ? "alarm" : null,
    cell.note?.danger ? "note-danger" : null,
    cell.frame === "warming" || cell.frame === "cooling"
      ? `frame-${cell.frame}`
      : null,
  ].filter((mark): mark is string => mark !== null);
  return {
    name: cell.name,
    number: cell.number,
    bar: cellBar(cell.id, cell.meter),
    note: cell.note === null ? null : cell.note.text,
    dish: cell.dish,
    marks,
    ...(cell.id === "temperature"
      ? { data: { [TUTORIAL_MARKS.element]: CHILL_MARK } }
      : {}),
  };
}

/**
 * The parts of the health cell while a blow shows: `data-blow` marks it for its shake, `odd` or `even`
 * by the number of the blow, so that a new blow changes the mark and starts the shake anew in place of
 * continuing the one before, and the fading text of the blow is laid over it (D-450, run-screen.css).
 */
function struckParts(
  parts: CellParts,
  blow: ShownBlow,
  onOver: (serial: number) => void,
): CellParts {
  const over = () => onOver(blow.serial);
  return {
    ...parts,
    data: { "data-blow": blow.serial % 2 === 0 ? "even" : "odd" },
    overlay: (
      <span
        key={blow.serial}
        className="body-blow-text"
        ref={watchCancel(over)}
        onAnimationEnd={over}
      >
        {blow.text}
      </span>
    ),
  };
}

/**
 * One cell: the shared button of a cell, with the marker of a blow where it is given one. The button
 * says whether its explanation stands open and, while it does, names it by its id, and a click on it
 * reports to the row (D-450).
 */
function BodyCell({
  cell,
  expanded,
  explanationId,
  onToggle,
  blow,
  onBlowOver,
}: {
  cell: BodyRowCell;
  expanded: boolean;
  explanationId: string;
  onToggle: () => void;
  blow: ShownBlow | null;
  onBlowOver: (serial: number) => void;
}) {
  const parts = cellParts(cell);
  return (
    <ReactButton
      kind="value-cell"
      cell={blow === null ? parts : struckParts(parts, blow, onBlowOver)}
      expanded={expanded}
      controls={expanded ? explanationId : undefined}
      onClick={onToggle}
    />
  );
}

/**
 * A cell that leaves the row, as that of stamina does with the fight, leaves no focus behind it to fall to
 * the page: the focus it had goes to the cell of health beside its place. The handlers go on the row, the
 * ref of the cell of health is found by its place among the buttons.
 */
function useFocusKept(cells: BodyRowCell[]) {
  const row = useRef<HTMLDivElement>(null);
  const focused = useRef<Element | null>(null);
  useLayoutEffect(() => {
    const left = focused.current;
    if (left === null || left.isConnected) return;
    focused.current = null;
    const health = cells.findIndex(({ id }) => id === "health");
    const buttons =
      row.current?.querySelectorAll<HTMLElement>(".body-cells button");
    buttons?.[health]?.focus();
  });
  return {
    ref: row,
    onFocus: (event: FocusEvent) => {
      focused.current = event.target;
    },
    onBlur: () => {
      focused.current = null;
    },
  };
}

/**
 * The body row: its cells in two pairs, the explanation of the value whose cell is open right under
 * them. The one open cell is the row's state (D-450, D-407): a click on
 * the open cell closes it, a click on another cell opens that one instead.
 */
export function BodyRowCells({
  run,
  events,
  pace,
  standing,
  mark,
  fight,
}: BodyRowCellsProps) {
  const [open, setOpen] = useState<BodyCellId | null>(null);
  const explanationId = useId();
  // Advanced while rendering, as the props change, as the scene does: what the row keeps of the blows
  // meets the events of this reading, and the render that follows draws from what it then keeps. The
  // events of the first draw are the ones already seen, so a first draw, a reload and a load show none.
  const [kept, setKept] = useState<BlowMemory>(() => ({
    seen: events,
    shown: null,
    serial: 0,
  }));
  const blows = advanceBlow(kept, events, run, pace);
  if (blows !== kept) setKept(blows);
  const blowOver = (serial: number) =>
    setKept((now) =>
      now.shown?.serial === serial ? { ...now, shown: null } : now,
    );
  const map = "world" in run ? null : MAPS[run.mapId];
  const cells = bodyRowCells(run, map, fight);
  const focusKept = useFocusKept(cells);
  // The explanation of a cell that has left the row closes with it.
  if (open !== null && !cells.some(({ id }) => id === open)) setOpen(null);
  // A character without nature energy has three cells outside a fight (D-178): the second pair holds
  // health alone, and the row's class `three` gives the first pair the width of its two cells (run-screen.css).
  const pairs = [cells.slice(0, 2), cells.slice(2)];
  // The explanation speaks of the character as the place where it stands lets its skills act (D-120), and of
  // the warm meal that the run holds, which takes its share of the cooling (D-58, D-450).
  const explanation =
    open === null || !cells.some(({ id }) => id === open)
      ? null
      : bodyExplanation(
          open,
          surroundingsHere(run, map),
          {
            ...run.character,
            skills: skillsHere(run),
          },
          run,
        );
  const toggle = (id: BodyCellId) =>
    setOpen((current) => (current === id ? null : id));
  return (
    <div
      {...focusKept}
      className="body-row"
      data-standing={standing}
      {...(mark === undefined ? {} : { [TUTORIAL_MARKS.element]: mark })}
    >
      <div className={cells.length === 3 ? "body-cells three" : "body-cells"}>
        {pairs.map((pair, index) => (
          <div key={index} className="body-cell-pair">
            {pair.map((cell) => (
              <BodyCell
                key={cell.id}
                cell={cell}
                expanded={open === cell.id}
                explanationId={explanationId}
                onToggle={() => toggle(cell.id)}
                blow={cell.id === "health" ? blows.shown : null}
                onBlowOver={blowOver}
              />
            ))}
          </div>
        ))}
      </div>
      {explanation === null ? null : (
        <p className="body-explanation" id={explanationId}>
          {explanation}
        </p>
      )}
    </div>
  );
}
