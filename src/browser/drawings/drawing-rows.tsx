/**
 * The groups of the drawings page as React draws them (D-600): each group with its rows, each row with
 * its cells and each cell with its label and both sizes at once, one under the other. A cell gives its
 * canvases to the drawing unit and draws nothing itself. Nothing runs when the module is imported.
 */
import { useEffect, useRef } from "react";
import type {
  Crop,
  DrawingCell,
  DrawingGroup,
  DrawingRow,
} from "./drawings-list.js";
import type {
  DrawingPlace,
  DrawingScale,
  DrawingUnit,
} from "./drawing-unit.js";

/** The two sizes the scene stands in on the screen (D-349). */
const SCALES: readonly DrawingScale[] = [1, 2];

/** The size of a drawing in the page: the geometry of the scene, which D-43 leaves to TypeScript. */
const sizeOf = (crop: Crop, scale: DrawingScale) => ({
  width: crop.width * scale,
  height: crop.height * scale,
});

function Drawing({
  unit,
  row,
  cell,
  crop,
  scale,
}: DrawingPlace & { unit: DrawingUnit | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (unit === null || ref.current === null) return;
    return unit.add(ref.current, { row, cell, crop, scale });
  }, [unit, row, cell, crop, scale]);
  // The label of the cell says what stands here, so a reader of the screen passes the picture over.
  return (
    <canvas
      ref={ref}
      className="drawing-size"
      data-scale={scale}
      aria-hidden="true"
      style={sizeOf(crop, scale)}
    />
  );
}

/** What stands where a variant has no picture, in the size the drawing would take. */
function Gap({
  missing,
  crop,
  scale,
}: {
  missing: readonly string[];
  crop: Crop;
  scale: DrawingScale;
}) {
  // Both sizes say the same, so a reader of the screen hears it once.
  return (
    <div
      className="drawing-size drawing-gap"
      data-scale={scale}
      aria-hidden={scale === 1 ? undefined : true}
      style={sizeOf(crop, scale)}
    >
      Brakuje: {missing.join(", ")}
    </div>
  );
}

function Cell({
  unit,
  row,
  cell,
  crop,
}: {
  unit: DrawingUnit | null;
  row: DrawingRow;
  cell: DrawingCell;
  crop: Crop;
}) {
  return (
    <figure className="drawing-cell">
      <figcaption>{cell.label}</figcaption>
      {SCALES.map((scale) =>
        "drawing" in cell ? (
          <Drawing key={scale} {...{ unit, row, cell, crop, scale }} />
        ) : (
          <Gap key={scale} missing={cell.missing} crop={crop} scale={scale} />
        ),
      )}
    </figure>
  );
}

/**
 * A row, whose cells scroll sideways within it where they do not fit. The browsers of the game let the
 * keyboard into a box that scrolls and holds no control, so the row takes no `tabIndex`, which would
 * stop the keyboard at every row that has nothing to scroll.
 */
function Row({
  unit,
  group,
  row,
}: {
  unit: DrawingUnit | null;
  group: DrawingGroup;
  row: DrawingRow;
}) {
  // A thing of one state and a background give their row the name the group has already.
  const named = row.label !== group.label;
  return (
    <div className="drawing-row">
      {named ? <h4 className="part-name">{row.label}</h4> : null}
      <div
        className="drawing-row-cells"
        role="group"
        aria-label={named ? `${group.label}, ${row.label}` : group.label}
      >
        {row.cells.map((cell) => (
          <Cell key={cell.label} {...{ unit, row, cell, crop: group.crop }} />
        ))}
      </div>
    </div>
  );
}

export function DrawingGroupView({
  unit,
  group,
}: {
  /** What draws the cells; null until the pictures are loaded. */
  unit: DrawingUnit | null;
  group: DrawingGroup;
}) {
  return (
    <section className="drawing-group" data-kind={group.kind}>
      <h3 className="group-heading">{group.label}</h3>
      <div className="drawing-rows">
        {group.rows.map((row) => (
          <Row key={row.key} unit={unit} group={group} row={row} />
        ))}
      </div>
    </section>
  );
}
