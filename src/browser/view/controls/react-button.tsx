/**
 * The shared button, a React component (D-44, D-265). The classes and attributes it draws are what
 * `styles.css` reads, so the stylesheet stays the one place of the look;
 * `tests/view/shared-controls.test.mjs` holds each kind and state of the button. Nothing here runs
 * when the module is imported.
 */
import type { CSSProperties, MouseEventHandler, ReactNode, Ref } from "react";
import type { IconLook } from "../icon-look.js";
import { GameIcon } from "./react-game-icon.js";

/**
 * „destructive” — its text and its frame in `danger` at rest, in every layout, and the background `highlight` under the pointer;
 * „secondary” — the secondary action; „tab” — a button of a group drawn as a tab; „main” — the main
 * look of a button that sends no form, which stays of the type `button` (D-274); „action” — the action
 * of a section, its text and its frame in `accent` with no fill (D-274); „positive” — the
 * plain button with its text in `positive`, the look of „Odbierz”; „value-cell” — the button of a
 * cell of the body row, which carries a `cell` where the others carry a `text`; „tile” — the square
 * button of a slot of the gear, which carries a `tile` where the others carry a `text` (D-44, D-461);
 * „dashed” — the dashed button with its text in the middle, the closed „+ nowa postać” of Siedziba (D-44, D-502);
 * „collapser” — the square button that folds and unfolds what its row names, with a chevron in place
 * of a text (D-500); „item-tile” — the square button of an item of the chest, with its icon and its
 * count in a corner (D-44, D-503); „explain” — the pill of text that opens an explanation, such as the
 * plaque of the resurrection (D-44, D-217); „thing-tile” — the tile of a thing in a grid of Wiedza, its icon
 * over its name and the plaque „nowe” after the name where the thing is new (D-535); „edge-sign” — the
 * light pill with an icon and an arrow that points at what stands beyond an edge (D-44, D-331).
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
  | "collapser"
  | "item-tile"
  | "explain"
  | "thing-tile"
  | "edge-sign";

/**
 * A size or shape a place gives a button, whose rules stand in `styles.css`, so the control knows no
 * screen (D-395): „small” — the small button; „dense” — the narrower side padding of a dense place;
 * „pace” — a pace button, lower than a plain one, with smaller text and the side padding of a dense
 * place; „square” — a button of a sign alone as a square; „close” — the „✕” of a block over the
 * screen, with no frame and no side padding, at least as wide as high; „filter-pill” — the small pill of
 * the filters of the chronicle; „large” — the larger main button;
 * „slot” — the tile of a slot of the gear at its size of 64 px (D-461); „tall” — the dashed button at
 * least 150 px high. A link may carry the same classes beside `button`.
 */
export type ReactButtonVariant =
  | "small"
  | "dense"
  | "pace"
  | "square"
  | "close"
  | "filter-pill"
  | "large"
  | "slot"
  | "tall";

/**
 * What a tab holds under its name: a dot, which `fresh` marks where something new waits in the tab, a
 * counter, such as a count of what its section holds, which `invites` marks as inviting the player to
 * act, and a description, a line of text that counts nothing (D-276). Each may be left out.
 */
export type TabCounter = {
  fresh?: boolean;
  text?: string;
  invites?: boolean;
  description?: string;
};

/** The words of the dot of a tab that holds something new: its title and, for a reader, its text. */
const FRESH_DOT_WORDS = "Coś nowego";

/**
 * The role of the colour of a fill of a bar, which the stylesheet reads as the class of the fill:
 * health in `positive`, satiety in its own role and nature energy in `text-strong` (D-509).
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
 * `dish` is a second line under the note, such as „zupa 140 min”, which the screen gives while a dish
 * works on the value (D-1027); it keeps the note's look even where the note stands in danger.
 * The control gives none of these a look and knows no screen (D-395).
 */
export type CellParts = {
  name: string;
  number: string;
  bar: CellBar;
  note: string | null;
  dish?: string | null;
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
      {cell.dish === undefined || cell.dish === null ? null : (
        <>
          {" "}
          <span className="value-cell-dish">{cell.dish}</span>
        </>
      )}
      {cell.overlay === undefined ? null : <> {cell.overlay}</>}
    </>
  );
}

/**
 * The face of the tile of a slot of the gear: the icon of a piece, hidden from a reader of
 * the screen, since the button carries the name the screen gives it; or the pale name of the slot. The look stands in `styles.css`.
 */
function TileFaceParts({ face }: { face: TileFace }) {
  return "icon" in face ? (
    <GameIcon icon={face.icon} large />
  ) : (
    <span className="tile-slot-name">{face.slotName}</span>
  );
}

/**
 * A sign of the interface from game-icons.net, such as the magnifying glass, drawn as a mask of its file
 * in the colour of the text beside it, or `text-strong` where none stands (D-43); hidden from a reader of the screen, which the button's name
 * serves. `className` is the class of the place that sets its size or its place.
 */
export function IconMask({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  return (
    <span
      className={["icon-mask", className].filter(Boolean).join(" ")}
      aria-hidden="true"
      style={{ "--icon": `url("/icons/${icon}.svg")` } as CSSProperties}
    />
  );
}

/**
 * The face of the item tile: the icon of the item, and, for an item counted in pieces, its count, which
 * the stylesheet sets in the lower right corner; the count is left out for an item that is one piece.
 */
function ItemTileParts({ icon, count }: { icon: string; count?: string }) {
  return (
    <>
      <GameIcon icon={icon} large />
      {count === undefined ? null : <span className="item-count">{count}</span>}
    </>
  );
}

/** The word of the plaque that marks a thing new (D-535); the item details draw the same word. */
export const NEW_PLAQUE_WORD = "nowe";

/**
 * The face of the tile of a thing: its icon over its name, and, where the thing is new, the
 * plaque after the name, so that a reader of the screen reads the name and then the plaque's word. The
 * tile carries no count.
 */
function ThingTileParts({
  icon,
  plate,
  text,
  isNew,
}: IconLook & { text: string; isNew?: boolean }) {
  return (
    <>
      <GameIcon icon={icon} plate={plate} large />
      <span className="thing-name">{text}</span>
      {isNew ? (
        <>
          {" "}
          <span className="plaque-new">{NEW_PLAQUE_WORD}</span>
        </>
      ) : null}
    </>
  );
}

/**
 * The text of the explanation button and the sign after it, which says that the button can be clicked
 * and which a reader of the screen skips: beside the text, no part of it.
 */
function ExplainParts({ text }: { text: string }) {
  return (
    <>
      {text}
      <span className="explain-sign" aria-hidden="true">
        {" ⓘ"}
      </span>
    </>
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

/**
 * The sign at an edge (D-44): a light pill with an icon and an arrow that points at what stands beyond
 * the edge of the side `side`. It shows no text, so the screen names it for a reader of the screen
 * (`label`). Where it stands the stylesheet of the screen says.
 */
type ReactEdgeSignButtonProps = Pick<ReactButtonCommon, "onClick"> & {
  kind: "edge-sign";
  side: "left" | "right";
  icon: string;
  label: string;
  text?: undefined;
  cell?: undefined;
  tile?: undefined;
  submit?: undefined;
  selected?: undefined;
  waitingText?: undefined;
  disabled?: undefined;
  expanded?: undefined;
  controls?: undefined;
  buttonRef?: undefined;
  variant?: undefined;
  counter?: undefined;
  ownTouchField?: undefined;
};

/** A button that carries a text, in any of the kinds but the cell of the body row, the tile and the collapser. */
type ReactTextButtonProps = ReactButtonCommon & {
  /** The words of the button; a screen that marks some of them gives them as elements of its own. */
  text: ReactNode;
  /**
   * A picture the screen gives, drawn before the text; it is the screen's, so the control knows nothing of
   * what it shows (D-395), and a screen hides it from a reader of the screen where the text names the thing.
   */
  picture?: ReactNode;
  /** Left out, the button is the plain one or, given `selected`, the one selected in its group. */
  kind?: Exclude<
    ReactButtonKind,
    | "value-cell"
    | "tile"
    | "collapser"
    | "item-tile"
    | "explain"
    | "thing-tile"
    | "edge-sign"
  >;
  /** Left out, the button has the size of the plain one. */
  variant?: ReactButtonVariant;
  /** The counter of a tab, under its name. */
  counter?: TabCounter;
  /** The id of the element that describes the button for a reader of the screen; left out, none does. */
  describedBy?: string;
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
  /** Left out, the tile is the one of the gear at its size of the stylesheet; `slot` gives it 64 px (D-461). */
  variant?: "slot";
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

/**
 * The item tile of the chest of Siedziba (D-503): a square with the icon of the item, its count in a
 * corner when the item is counted in pieces, the name the screen gives it for a reader of the screen
 * (`label`), and the item's name in the browser's own hint (`title`). It says whether its details stand
 * open by `expanded`.
 */
type ReactItemTileButtonProps = Pick<
  ReactButtonCommon,
  "expanded" | "controls" | "onClick" | "buttonRef" | "disabled"
> & {
  kind: "item-tile";
  icon: string;
  title: string;
  label: string;
  count?: string;
  text?: undefined;
  cell?: undefined;
  tile?: undefined;
  submit?: undefined;
  selected?: undefined;
  waitingText?: undefined;
  variant?: undefined;
  counter?: undefined;
  ownTouchField?: undefined;
};

/**
 * The explanation button (D-217): a pill of `text` that opens an explanation, with the sign after the
 * text; `danger` gives the text the colour of danger, as the screen marks it, such as the plaque of the
 * resurrection at zero uses. It names itself by its text, so it takes no `label`.
 */
type ReactExplainButtonProps = Pick<
  ReactButtonCommon,
  "expanded" | "controls" | "onClick" | "buttonRef" | "disabled"
> & {
  kind: "explain";
  text: string;
  danger?: boolean;
  label?: undefined;
  submit?: undefined;
  selected?: undefined;
  waitingText?: undefined;
  cell?: undefined;
  tile?: undefined;
  variant?: undefined;
  counter?: undefined;
  ownTouchField?: undefined;
};

/**
 * The tile of a thing in a grid of Wiedza (D-535): the icon of the thing over its name. It says whether
 * its card stands open by `expanded`, and carries the plaque „nowe” after its name where `isNew` is
 * given. It names itself by its name, so it takes no `label`, and it carries no count.
 */
type ReactThingTileButtonProps = Pick<
  ReactButtonCommon,
  "expanded" | "controls" | "onClick" | "buttonRef"
> & {
  kind: "thing-tile";
  icon: string;
  /** The kind of action the tile stands for, whose plate its icon stands on; left out for a thing. */
  plate?: IconLook["plate"];
  text: string;
  isNew?: boolean;
  label?: undefined;
  submit?: undefined;
  selected?: undefined;
  waitingText?: undefined;
  disabled?: undefined;
  cell?: undefined;
  tile?: undefined;
  variant?: undefined;
  counter?: undefined;
  ownTouchField?: undefined;
};

export type ReactButtonProps =
  | ReactTextButtonProps
  | ReactCellButtonProps
  | ReactTileButtonProps
  | ReactCollapserButtonProps
  | ReactItemTileButtonProps
  | ReactExplainButtonProps
  | ReactThingTileButtonProps
  | ReactEdgeSignButtonProps;

/** The face of the sign at an edge: the icon, with the arrow on the side of the edge, which a reader of the screen skips. */
function EdgeSignParts({
  side,
  icon,
}: {
  side: "left" | "right";
  icon: string;
}) {
  return (
    <>
      {side === "left" ? <span aria-hidden="true">←</span> : null}
      <IconMask icon={icon} />
      {side === "right" ? <span aria-hidden="true">→</span> : null}
    </>
  );
}

/**
 * The text of a button and, after it, the dot, the counter and the description of a tab, each read apart
 * from what comes before it by a space; the dot comes before the counter, and the counter before the
 * description.
 */
function TextParts({
  text,
  counter,
}: {
  text: ReactNode;
  counter?: TabCounter;
}) {
  if (counter === undefined) return text;
  return (
    <>
      {text}
      {counter.fresh ? (
        <>
          {" "}
          <span className="tab-dot" title={FRESH_DOT_WORDS}>
            {FRESH_DOT_WORDS}
          </span>
        </>
      ) : null}
      {counter.text === undefined ? null : (
        <>
          {" "}
          <span
            className={counter.invites ? "tab-counter invites" : "tab-counter"}
          >
            {counter.text}
          </span>
        </>
      )}
      {counter.description === undefined ? null : (
        <>
          {" "}
          <span className="tab-description">{counter.description}</span>
        </>
      )}
    </>
  );
}

/** A button of the shared look: plain, secondary, main, an action of a section, selected in its group, a tab of it, dashed, a collapser, a cell of the body row, the tile of a slot of the gear or the sign at an edge. */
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
        props.kind === "edge-sign" ? props.side : undefined,
        ...marks,
        selected ? "selected" : undefined,
        props.kind === "explain" && props.danger ? "danger" : undefined,
      ]
        .filter(Boolean)
        .join(" ")}
      title={props.kind === "item-tile" ? props.title : undefined}
      aria-label={
        props.kind === "tile" && "icon" in props.tile ? props.tile.name : label
      }
      aria-describedby={"describedBy" in props ? props.describedBy : undefined}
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
      ) : props.kind === "item-tile" ? (
        <ItemTileParts icon={props.icon} count={props.count} />
      ) : props.kind === "explain" ? (
        <ExplainParts text={props.text} />
      ) : props.kind === "edge-sign" ? (
        <EdgeSignParts side={props.side} icon={props.icon} />
      ) : props.kind === "thing-tile" ? (
        <ThingTileParts
          icon={props.icon}
          plate={props.plate}
          text={props.text}
          isNew={props.isNew}
        />
      ) : waiting ? (
        waitingText
      ) : (
        <>
          {props.picture}
          <TextParts text={props.text} counter={props.counter} />
        </>
      )}
    </button>
  );
}
