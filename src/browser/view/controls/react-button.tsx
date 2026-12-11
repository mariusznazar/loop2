/**
 * The shared button, a React component (D-44, D-265). The classes and attributes it draws are what
 * `styles.css` reads, so the stylesheet stays the one place of the look;
 * `tests/view/shared-controls.test.mjs` holds each kind and state of the button. Nothing here runs
 * when the module is imported.
 */
import type { CSSProperties, MouseEventHandler, ReactNode, Ref } from "react";

/**
 * „destructive” — its text and its frame in `danger` at rest, in every layout, and the background `highlight` under the pointer;
 * „secondary” — the secondary action; „tab” — a button of a group drawn as a tab; „main” — the main
 * look of a button that sends no form, which stays of the type `button` (D-274); „action” — the action
 * of a section, its text and its frame in `accent` with no fill (D-274); „positive” — the
 * plain button with its text in `positive`, the look of „Odbierz”; „value-cell” — the button of a
 * cell of the body row, which carries a `cell` where the others carry a `text`; „tile” — the square
 * button of a slot of the gear, which carries a `tile` where the others carry a `text` (D-44, D-461);
 * „dashed” — the dashed button with its text in the middle, the closed „+ postać” of Siedziba (D-44);
 * „collapser” — the square button that folds and unfolds what its row names, with a chevron in place
 * of a text (D-500).
 */
export type ReactButtonKind =
  | "destructive"
  | "secondary"
  | "tab"
  | "main"
  | "action"
  | "positive"
  | "value-cell"
  | "tile"
  | "dashed"
  | "collapser";

/**
 * A size or shape a place gives a button, whose rules stand in `styles.css`, so the control knows no
 * screen (D-395): „small” — the small button; „dense” — the narrower side padding of a dense place;
 * „pace” — a pace button, lower than a plain one, with smaller text and the side padding of a dense
 * place; „square” — a button of a sign alone as a square; „close” — the „✕” of a block over the
 * screen, with no frame and no side padding, at least as wide as high; „combiner-pill” and „filter-pill” — the small pills of
 * the switch of the connective and of the filters of the chronicle; „large” — the larger main button. A link may
 * carry the same classes beside `button`.
 */
export type ReactButtonVariant =
  | "small"
  | "dense"
  | "pace"
  | "square"
  | "close"
  | "combiner-pill"
  | "filter-pill"
  | "large";

/**
 * What a tab holds under its name, such as a count of what its section holds; `invites` marks one
 * that invites the player to act (D-276).
 */
export type TabCounter = { text: string; invites?: boolean };

/**
 * The role of the colour of a fill of a bar, which the stylesheet reads as the class of the fill:
 * health in `positive`, satiety in its own role and nature energy in `text-strong` (D-39, D-40).
 */
export type CellFillRole = "positive" | "satiety-fill" | "text-strong";

/**
 * The bar of a cell: the fill, which the screen gives as the share of the track it covers, from 0
 * to 1, and the role of its colour; or, for a value that stands on a scale of its own, that scale
 * as the screen draws it, in place of the track and fill.
 */
export type CellBar =
  { share: number; fillRole: CellFillRole } | { scale: ReactNode };

/**
 * What a screen gives a cell of the body row: the name of the value and its number, already
 * written as the screen shows them, the bar, and the note under the bar, or null where the value
 * has none. `marks` are states of the value that the screen names, such as an alarm or a frame, each
 * set as a class beside the cell's own, for the stylesheet of the screen to read; `data` are such
 * states that a class does not name, each set as a data attribute of the button; and `overlay` is
 * what the screen lays over the cell, drawn after its parts and placed by the screen's stylesheet.
 * The control gives none of the three a look and knows no screen (D-395).
 */
export type CellParts = {
  name: string;
  number: string;
  bar: CellBar;
  note: string | null;
  marks?: readonly string[];
  data?: Readonly<Record<`data-${string}`, string>>;
  overlay?: ReactNode;
};

/**
 * The parts of a cell of the body row, which the button of a cell draws, in the order D-337 gives: the
 * name at the left and the number at the right on one line, the bar under them and the note under the
 * bar, and after them what the screen lays over the cell. A space stands between the name and the
 * number and before the note and what is laid over, so that the text of the cell, which is the
 * button's name for a reader of the screen, reads them apart; in the flex boxes of the cell a space
 * alone between two parts draws nothing.
 */
function ValueCellParts({ cell }: { cell: CellParts }) {
  const { bar } = cell;
  return (
    <>
      <span className="value-cell-head">
        <span className="value-cell-name">{cell.name}</span>{" "}
        <span className="value-cell-number">{cell.number}</span>
      </span>
      {"scale" in bar ? (
        <span className="value-cell-scale">{bar.scale}</span>
      ) : (
        <span className="value-cell-bar">
          <span
            className={`value-cell-fill ${bar.fillRole}`}
            style={{ "--share": bar.share } as CSSProperties}
          />
        </span>
      )}
      {cell.note === null ? null : (
        <>
          {" "}
          <span className="value-cell-note">{cell.note}</span>
        </>
      )}
      {cell.overlay === undefined ? null : <> {cell.overlay}</>}
    </>
  );
}

/**
 * The face of the tile of a slot of the gear: the icon of a piece drawn as a mask, in the colour of
 * the text beside it (D-43), hidden from a reader of the screen, since the button carries the name the
 * screen gives it; or the pale name of the slot. The look stands in `styles.css`.
 */
function TileFaceParts({ face }: { face: TileFace }) {
  return "icon" in face ? (
    <span
      className="icon-mask"
      aria-hidden="true"
      style={{ "--icon": `url("/icons/${face.icon}.svg")` } as CSSProperties}
    />
  ) : (
    <span className="tile-slot-name">{face.slotName}</span>
  );
}

type ReactButtonCommon = {
  /** The accessible name, where the visible text alone does not say what the button does. */
  label?: string;
  /** Makes the button the one that submits its form; any other button never does. */
  submit?: boolean;
  /**
   * Given, the button opens and closes a block below it and says whether the block stands open;
   * left out, it says nothing of that.
   */
  expanded?: boolean;
  /** The id of the block the button opens and closes, while that block stands; left out, it names none. */
  controls?: string;
  /**
   * Given, the button is one of a group and says whether it is the selected one; left out, it
   * belongs to no group and says nothing of selection.
   */
  selected?: boolean;
  /**
   * Given text, the button waits for the server: it shows this text, is disabled and says it is
   * busy. Given null or left out, it shows `text`.
   */
  waitingText?: string | null;
  /** Locks the button with its text kept, while the screen around it waits for the server. */
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** The button's element, for the screen that moves focus to it. */
  buttonRef?: Ref<HTMLButtonElement>;
};

/**
 * What a screen gives the tile of a slot of the gear: the icon of the piece the slot holds, as the
 * file name in `assets/icons` without the extension, with the name the button has for a reader of
 * the screen since the tile shows the icon alone — the screen writes it „{miejsce}: {rzecz}” — or,
 * for a slot that holds nothing, the name of the slot, which the tile shows pale in place of an icon.
 */
export type TileFace = { icon: string; name: string } | { slotName: string };

/**
 * The thick chevron of the shared controls, pointing right or, given `left`, left; the stylesheet
 * draws its stroke in the colour of the text beside it, by the class the control gives it. The
 * chevron of a collapser the stylesheet turns a quarter while the collapser says it stands open. It
 * is no icon of `assets/icons/`, and it is hidden from a reader of the screen, which the name of the
 * control it stands in serves.
 */
export function Chevron({
  className,
  left = false,
}: {
  className: string;
  left?: boolean;
}) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d={left ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"} />
    </svg>
  );
}

/** A button that carries a text, in any of the kinds but the cell of the body row, the tile and the collapser. */
type ReactTextButtonProps = ReactButtonCommon & {
  text: string;
  /** Left out, the button is the plain one or, given `selected`, the one selected in its group. */
  kind?: Exclude<ReactButtonKind, "value-cell" | "tile" | "collapser">;
  /** Left out, the button has the size of the plain one. */
  variant?: ReactButtonVariant;
  /** The counter of a tab, under its name. */
  counter?: TabCounter;
  cell?: undefined;
  tile?: undefined;
  ownTouchField?: undefined;
};

/** The button of a cell of the body row, which carries the parts of the cell in place of a text. */
type ReactCellButtonProps = ReactButtonCommon & {
  kind: "value-cell";
  cell: CellParts;
  text?: undefined;
  tile?: undefined;
  variant?: undefined;
  counter?: undefined;
  ownTouchField?: undefined;
};

/**
 * The tile of a slot of the gear, which carries its face in place of a text. It names itself, by the
 * piece's name or by the slot's, so it takes no `label`, and it waits for no server, so it takes no
 * `waitingText`; a screen locks it with `disabled`.
 */
type ReactTileButtonProps = Omit<ReactButtonCommon, "label" | "waitingText"> & {
  kind: "tile";
  tile: TileFace;
  text?: undefined;
  cell?: undefined;
  label?: undefined;
  waitingText?: undefined;
  variant?: undefined;
  counter?: undefined;
  ownTouchField?: undefined;
};

/**
 * The collapser, which carries a chevron in place of a text, so a screen gives its name and says
 * whether what it folds stands open. It holds no value and waits for no server, so it takes none of
 * the props of those states. Its row, of the class `collapser-row`, holds its touch target in the
 * phone layout, or, where the row folds nothing, its own field, `ownTouchField` (D-500, D-396).
 */
type ReactCollapserButtonProps = Pick<
  ReactButtonCommon,
  "controls" | "onClick" | "buttonRef"
> & {
  kind: "collapser";
  label: string;
  expanded: boolean;
  ownTouchField?: boolean;
  text?: undefined;
  cell?: undefined;
  tile?: undefined;
  submit?: undefined;
  selected?: undefined;
  waitingText?: undefined;
  disabled?: undefined;
  variant?: undefined;
  counter?: undefined;
};

export type ReactButtonProps =
  | ReactTextButtonProps
  | ReactCellButtonProps
  | ReactTileButtonProps
  | ReactCollapserButtonProps;

/** The text of a button and, under it, the counter of a tab, read apart from the name by a space. */
function TextParts({ text, counter }: { text: string; counter?: TabCounter }) {
  if (counter === undefined) return text;
  return (
    <>
      {text}{" "}
      <span className={counter.invites ? "tab-counter invites" : "tab-counter"}>
        {counter.text}
      </span>
    </>
  );
}

/** A button of the shared look: plain, secondary, main, an action of a section, selected in its group, a tab of it, dashed, a collapser, a cell of the body row or the tile of a slot of the gear. */
export function ReactButton(props: ReactButtonProps) {
  const {
    kind,
    label,
    submit,
    expanded,
    controls,
    selected,
    waitingText,
    disabled,
    onClick,
    buttonRef,
  } = props;
  const waiting = waitingText !== undefined && waitingText !== null;
  const marks = props.kind === "value-cell" ? (props.cell.marks ?? []) : [];
  return (
    <button
      {...(props.kind === "value-cell" ? props.cell.data : undefined)}
      ref={buttonRef}
      type={submit ? "submit" : "button"}
      className={[
        "button",
        kind,
        props.variant,
        props.ownTouchField ? "own-touch-field" : undefined,
        ...marks,
        selected ? "selected" : undefined,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={
        props.kind === "tile" && "icon" in props.tile ? props.tile.name : label
      }
      aria-expanded={expanded}
      aria-controls={controls}
      aria-pressed={selected === undefined ? undefined : selected}
      aria-busy={waiting ? "true" : undefined}
      disabled={waiting || disabled}
      onClick={onClick}
    >
      {props.kind === "collapser" ? (
        <Chevron className="collapser-chevron" />
      ) : props.kind === "value-cell" ? (
        <ValueCellParts cell={props.cell} />
      ) : props.kind === "tile" ? (
        <TileFaceParts face={props.tile} />
      ) : waiting ? (
        waitingText
      ) : (
        <TextParts text={props.text} counter={props.counter} />
      )}
    </button>
  );
}
