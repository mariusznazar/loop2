/**
 * The group of the kitchen-sink page that shows the shared controls (D-45) in each of the seven
 * states of the styleguide's rule "States of shared controls", or the reason a state does not
 * apply: the samples of each control, the table that lists them and its section. The sample of the
 * number field in the state empty keeps the ref of its input, which the entry of the page reads to
 * empty it once drawn. Like every module of the page, it stands in `src/browser/kitchen-sink/`, so
 * nothing of it is compiled into what `npm run build` writes.
 */
import { createRef, useState } from "react";
import type { ReactNode } from "react";
import type { ConditionNumber } from "../sim/program.js";
import { RESOURCES } from "../sim/data/resources.js";
import { ReactButton } from "../view/controls/react-button.js";
import type {
  CellBar,
  CellParts,
  ReactButtonKind,
  ReactButtonVariant,
  TabCounter,
  TileFace,
} from "../view/controls/react-button.js";
import { ReactJoinedSwitch } from "../view/controls/react-joined-switch.js";
import type { JoinedSwitchOption } from "../view/controls/react-joined-switch.js";
import { ReactMoreMenu } from "../view/controls/react-more-menu.js";
import type { MoreMenuItem } from "../view/controls/react-more-menu.js";
import { ReactNumberField } from "../view/controls/react-number-field.js";
import type { NumberRule } from "../view/controls/react-number-field.js";
import { ReactPickCell } from "../view/controls/react-pick-cell.js";
import { ReactSelectList } from "../view/controls/react-select-list.js";
import { ReactSwitch } from "../view/controls/react-switch.js";
import { ReactTabBar } from "../view/controls/react-tab-bar.js";
import type { Tab } from "../view/controls/react-tab-bar.js";
import {
  ReactPasswordField,
  ReactTextField,
} from "../view/controls/react-text-field.js";
import {
  JUDGE_BUTTON_TEXT,
  JUDGING_WAITING_TEXT,
} from "../view/judging-lines.js";
import { Forced, reason, Section } from "./sample-parts.js";
import type { State } from "./sample-parts.js";

/** The seven states, in the order of the styleguide's rule, with their names on the page. */
const STATES: readonly (readonly [State, string])[] = [
  ["default", "zwykły"],
  ["hover", "pod kursorem"],
  ["focus", "z fokusem"],
  ["disabled", "wyłączony"],
  ["error", "błąd"],
  ["empty", "pusty"],
  ["loading", "ładowanie"],
];

/** Why a state does not apply, in the words of the styleguide's rule. */
const NOT_APPLYING = {
  buttonError: "Nie dotyczy: przycisk nie ma niepoprawnej wartości.",
  buttonEmpty: "Nie dotyczy: przycisk nie ma pozycji ani wpisu.",
  listError: "Nie dotyczy: lista podaje tylko poprawne pozycje.",
  buttonLoading:
    "Nie dotyczy: na serwer czeka tylko przycisk, który wysyła formularz (D-44).",
  secondaryLoading:
    "Nie dotyczy: na serwer czeka tylko przycisk, który wysyła formularz; akcja poboczna jest wtedy wyłączona (D-275).",
  tabLoading:
    "Nie dotyczy: na serwer czeka tylko przycisk, który wysyła formularz; zakładka jest wtedy wyłączona, z linią wyboru (D-276).",
  mainLoading:
    "Nie dotyczy: na serwer czeka tylko przycisk, który wysyła formularz; ten przycisk nie wysyła formularza, a wyłączony wygląda jak każdy wyłączony (D-274).",
  linkError: "Nie dotyczy: odnośnik nie ma niepoprawnej wartości.",
  linkEmpty: "Nie dotyczy: odnośnik nie ma pozycji ani wpisu.",
  linkDisabled: "Nie dotyczy: odnośnika nie da się wyłączyć.",
  linkLoading: "Nie dotyczy: odnośnik nie czeka na serwer.",
  listLoading:
    "Nie dotyczy: żaden formularz, który czeka na serwer, nie ma listy wyboru (D-44).",
  pickError: "Nie dotyczy: komórka nie ma wpisu, który mógłby być błędny.",
  pickEmpty: "Nie dotyczy: komórka jest jedną pozycją, nie listą.",
  pickLoading:
    "Nie dotyczy: żaden formularz, który czeka na serwer, nie ma komórki wyboru (D-44).",
  numberLoading:
    "Nie dotyczy: żaden formularz, który czeka na serwer, nie ma pola liczby (D-44).",
  collapserDisabled: "Nie dotyczy: żaden stan gry nie wyłącza zwijaka (D-500).",
  collapserError: "Nie dotyczy: zwijak nie ma wpisu.",
  collapserEmpty: "Nie dotyczy: zwijak nie ma listy ani wpisu.",
  collapserLoading: "Nie dotyczy: zwijak nie czeka na serwer.",
  switchError: "Nie dotyczy: przełącznik nie ma wpisu.",
  switchEmpty: "Nie dotyczy: przełącznik nie ma listy.",
  switchLoading: "Nie dotyczy: przełącznik nie czeka na serwer.",
  barOfTabs:
    "Nie dotyczy: pod kursorem, z fokusem i wyłączone są zakładki, nie pasek (D-276).",
  barError: "Nie dotyczy: pasek nie ma wpisu.",
  barEmpty: "Nie dotyczy: pasek nie stoi bez zakładek.",
  barLoading: "Nie dotyczy: pasek nie czeka na serwer.",
};

/**
 * What the loading state of a button shows: the reason the state does not apply to it, or the
 * button's resting text and the text it shows while it waits for the server, null where the button
 * keeps its text and is only disabled, as „Zacznij od zera” does while its reset waits (D-44, D-402).
 */
type Loading = string | readonly [string, string | null];

/** The kinds, variants and flags that make a button the kind a row of the page shows. */
type ButtonLook = {
  kind?: Exclude<
    ReactButtonKind,
    "value-cell" | "tile" | "collapser" | "item-tile" | "explain"
  >;
  variant?: ReactButtonVariant;
  submit?: boolean;
  selected?: boolean;
  counter?: TabCounter;
};

/**
 * A button of the given look in each state. A tab is shown in the bar of tabs, which alone holds
 * tabs, chosen or not.
 */
function buttonSample(text: string, look: ButtonLook, loading: Loading) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.buttonError);
    if (state === "empty") return reason(NOT_APPLYING.buttonEmpty);
    if (state === "loading") {
      if (typeof loading === "string") return reason(loading);
      const [resting, waiting] = loading;
      return (
        <ReactButton
          text={resting}
          {...look}
          waitingText={waiting}
          disabled={waiting === null}
        />
      );
    }
    return (
      <Forced state={state}>
        {look.kind === "tab" ? (
          <ReactTabBar
            onPanel
            tabs={[{ key: "sample", text, counter: look.counter }]}
            chosen={look.selected ? "sample" : ""}
            disabled={state === "disabled"}
            onPick={() => {}}
          />
        ) : (
          <ReactButton text={text} {...look} disabled={state === "disabled"} />
        )}
      </Forced>
    );
  };
}

/** The made-up tabs of the bar that does not fit its frame. */
const SAMPLE_TABS: readonly Tab<string>[] = [
  { key: "maps", text: "Mapy" },
  { key: "character", text: "Postać", counter: { text: "2", invites: true } },
  { key: "knowledge", text: "Wiedza", counter: { text: "3" } },
  { key: "headquarters", text: "Siedziba" },
];

/** A bar of tabs in a frame its tabs do not fit, which keeps the tab picked as a screen would. */
function TabBarSample() {
  const [chosen, setChosen] = useState("character");
  return (
    <div className="sample-narrow-tabs">
      <ReactTabBar
        onPanel
        tabs={SAMPLE_TABS}
        chosen={chosen}
        onPick={setChosen}
      />
    </div>
  );
}

/** The bar of tabs has a look of its own in the plain state alone; the rest belong to its tabs. */
function tabBarSample(state: State): ReactNode {
  if (state === "error") return reason(NOT_APPLYING.barError);
  if (state === "empty") return reason(NOT_APPLYING.barEmpty);
  if (state === "loading") return reason(NOT_APPLYING.barLoading);
  if (state === "default") return <TabBarSample />;
  return reason(NOT_APPLYING.barOfTabs);
}

/**
 * A link drawn as the larger main button, such as the one that leads to the next screen, in each
 * state: a link has no disabled state, and holds no value, an entry or a wait.
 */
function linkSample(state: State): ReactNode {
  if (state === "error") return reason(NOT_APPLYING.linkError);
  if (state === "empty") return reason(NOT_APPLYING.linkEmpty);
  if (state === "disabled") return reason(NOT_APPLYING.linkDisabled);
  if (state === "loading") return reason(NOT_APPLYING.linkLoading);
  return (
    <Forced state={state}>
      <a className="button main large" href="#przycisk">
        Wybierz mapę →
      </a>
    </Forced>
  );
}

/**
 * A collapser at the start of a made-up row, folded or open at the start; a click anywhere on the row,
 * or the keyboard on the collapser, folds and unfolds it, as a screen does (D-500). In the phone layout
 * the row holds its touch target.
 */
function CollapserSample({ state, open }: { state: State; open: boolean }) {
  const [expanded, setExpanded] = useState(open);
  return (
    <Forced state={state}>
      <div className="collapser-row" onClick={() => setExpanded(!expanded)}>
        <ReactButton
          kind="collapser"
          label="Przykładowa sekcja"
          expanded={expanded}
        />
        <span>Sekcja</span>
      </div>
    </Forced>
  );
}

/** Why a state does not apply to a collapser, null where it does. */
function collapserReason(state: State): ReactNode {
  if (state === "disabled") return reason(NOT_APPLYING.collapserDisabled);
  if (state === "error") return reason(NOT_APPLYING.collapserError);
  if (state === "empty") return reason(NOT_APPLYING.collapserEmpty);
  if (state === "loading") return reason(NOT_APPLYING.collapserLoading);
  return null;
}

function collapserSample(open: boolean) {
  return (state: State): ReactNode =>
    collapserReason(state) ?? <CollapserSample state={state} open={open} />;
}

/**
 * A collapser with its own touch field of 48 px, which a screen asks for where the row folds nothing,
 * as the header of a rule group will: only the collapser folds (D-500).
 */
function OwnFieldSample({ state }: { state: State }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Forced state={state}>
      <ReactButton
        kind="collapser"
        label="Przykładowa grupa"
        expanded={expanded}
        ownTouchField
        onClick={() => setExpanded(!expanded)}
      />
    </Forced>
  );
}

/**
 * The switch of a setting in a state, on or off, keeping its setting in its own state as a screen
 * would; disabled shows it unusable, with the knob where the setting puts it (D-501, D-40).
 */
function SwitchSample({ state, on }: { state: State; on: boolean }) {
  const [held, setHeld] = useState(on);
  return (
    <Forced state={state}>
      <ReactSwitch
        label="Objaśnienia"
        on={held}
        disabled={state === "disabled"}
        onClick={() => setHeld(!held)}
      />
    </Forced>
  );
}

function switchSample(on: boolean) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.switchError);
    if (state === "empty") return reason(NOT_APPLYING.switchEmpty);
    if (state === "loading") return reason(NOT_APPLYING.switchLoading);
    return <SwitchSample state={state} on={on} />;
  };
}

/**
 * The scale of temperature of a cell, made up: three zones and the marker of the value on them, as
 * the screen draws the scale (D-337, D-509, D-42): the zones as wide as 5 : 4 : 2 with gaps between
 * them, the marker with its light core at about 37 °C. Its rules are the page's own
 * (`kitchen-sink.css`), since the page links no stylesheet of a screen.
 */
function SampleScale() {
  return (
    <span className="sample-scale">
      <span className="sample-scale-zone chill-zone" />
      <span className="sample-scale-zone safe-zone" />
      <span className="sample-scale-zone danger" />
      <span className="sample-scale-marker" />
    </span>
  );
}

/** The made-up cell of the body row that the samples of the button of a cell draw. */
const SAMPLE_CELL: Omit<CellParts, "bar"> = {
  name: "Sytość",
  number: "70",
  note: "Dopisek",
};

/**
 * The button of a cell of the body row in each state, with the bar it is given (D-44, D-450). A
 * cell holds a value, never an entry, and waits for no server, so the states error, empty and
 * loading do not apply to it; the reasons are those of the plain button, which the same facts make.
 */
function cellSample(bar: CellBar) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.buttonError);
    if (state === "empty") return reason(NOT_APPLYING.buttonEmpty);
    if (state === "loading") return reason(NOT_APPLYING.buttonLoading);
    return (
      <Forced state={state}>
        <ReactButton
          kind="value-cell"
          cell={{ ...SAMPLE_CELL, bar }}
          disabled={state === "disabled"}
        />
      </Forced>
    );
  };
}

/** The made-up description of the pick cell drawn with one (D-486). */
const PICK_DESCRIPTION = "Przykładowy opis tego, co robi czynność.";

/**
 * A pick cell of the rule panel in each state, chosen or not (D-288, D-289), and with the description
 * the switch „Opisy” puts under its name or with none (D-486). Its action and its description are
 * made-up samples; the greyed state carries a reason of the panel, under the description where one
 * stands, and the icon greys with the cell while the description keeps its colour.
 */
function pickCellSample(chosen: boolean, description: string | null = null) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.pickError);
    if (state === "empty") return reason(NOT_APPLYING.pickEmpty);
    if (state === "loading") return reason(NOT_APPLYING.pickLoading);
    const greyed = state === "disabled";
    return (
      <Forced state={state}>
        <ReactPickCell
          text="Zbierz"
          icon="grab"
          description={description}
          chosen={chosen}
          greyed={greyed}
          reason={greyed ? "nie znasz jeszcze celu" : null}
        />
      </Forced>
    );
  };
}

/** The name and the line of the made-up tile of a character (D-329, D-217). */
const CHARACTER_TILE_NAME = "Ala";
const CHARACTER_TILE_LINE = "W obozie · wskrzeszenia 3 z 3";

/**
 * The pick cell in the look of a tile of a character in each state, chosen or not (D-329, D-505): the
 * state disabled is the tile that takes no pick, dimmed by its roles with its picture darkened, and a
 * tile that takes no pick is never the one chosen. The picture is the part a screen gives the tile, made
 * up here as a field of the tile's size in a role, since the page takes no sprite (D-273); its name and its
 * line are made up.
 */
function characterTileSample(chosen: boolean) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.pickError);
    if (state === "empty") return reason(NOT_APPLYING.pickEmpty);
    if (state === "loading") return reason(NOT_APPLYING.pickLoading);
    const greyed = state === "disabled";
    if (greyed && chosen)
      return reason(
        "Nie dotyczy: postać, której nie da się wybrać, nie stoi wybrana (D-329).",
      );
    return (
      <Forced state={state}>
        <span className="sample-tile-place">
          <ReactPickCell
            text={CHARACTER_TILE_NAME}
            chosen={chosen}
            greyed={greyed}
            tile={{
              picture: <span className="sample-character-picture" />,
              line: CHARACTER_TILE_LINE,
            }}
          />
        </span>
      </Forced>
    );
  };
}

/** Why a state does not apply to a tile of the gear, in the words of the styleguide's rule. */
const TILE_NOT_APPLYING = {
  error: "Nie dotyczy: kafelek nie ma wpisu, który mógłby być błędny.",
  loading:
    "Nie dotyczy: kafelek nie czeka na serwer, a kontrolka tego rodzaju nie ma tekstu oczekiwania (D-461).",
  emptyItem:
    "Nie dotyczy: kafelek z przedmiotem ma ikonę; pusty kafelek miejsca jest w wierszu niżej (D-461).",
};

/** The icon file of the made-up item of the tile samples: the first resource's, never named here (D-18). */
const TILE_ICON = Object.values(RESOURCES)[0].icon;

/**
 * A tile of a slot of the gear in each state, chosen or not (D-44, D-461). A tile that holds an item
 * shows its icon, and it does not apply in the state empty; a tile of an empty slot shows its pale
 * name, which is its state empty, so that state applies to it. The item and the slot are made up.
 */
function tileSample(
  face: TileFace,
  selected: boolean,
  emptyReason: string | null,
) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(TILE_NOT_APPLYING.error);
    if (state === "loading") return reason(TILE_NOT_APPLYING.loading);
    if (state === "empty" && emptyReason !== null) return reason(emptyReason);
    return (
      <Forced state={state}>
        <ReactButton
          kind="tile"
          variant="slot"
          tile={face}
          selected={selected}
          disabled={state === "disabled"}
        />
      </Forced>
    );
  };
}

/** Why a state does not apply to an item tile, in the words of the styleguide's rule (D-503). */
const ITEM_TILE_NOT_APPLYING = {
  empty:
    "Nie dotyczy: kafel jest jednym przedmiotem, nie listą; siatka bez przedmiotów nie ma kafli (D-503).",
  loading:
    "Nie dotyczy: kafel nie czeka na serwer, a kontrolka tego rodzaju nie ma tekstu oczekiwania (D-503).",
};

/**
 * An item tile of the chest in each state, with its count or without one, and with its details open or
 * shut. The item is made up; its count stands in the corner, and the tile names it for a reader of the
 * screen as the screen does, „{nazwa}: {n}”.
 */
function itemTileSample(count: string | undefined, expanded: boolean) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.buttonError);
    if (state === "empty") return reason(ITEM_TILE_NOT_APPLYING.empty);
    if (state === "loading") return reason(ITEM_TILE_NOT_APPLYING.loading);
    return (
      <Forced state={state}>
        <ReactButton
          kind="item-tile"
          icon={TILE_ICON}
          title={ITEM_NAME}
          label={count === undefined ? ITEM_NAME : `${ITEM_NAME}: ${count}`}
          count={count}
          expanded={expanded}
          disabled={state === "disabled"}
        />
      </Forced>
    );
  };
}

/**
 * The explanation button in a state, the text of the plaque of the resurrection, with its explanation
 * shut or open, and with the text in `danger` where the screen marks it (D-217).
 */
function explainSample(text: string, danger: boolean, expanded: boolean) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.buttonError);
    if (state === "empty") return reason(NOT_APPLYING.buttonEmpty);
    if (state === "loading") return reason(NOT_APPLYING.buttonLoading);
    return (
      <Forced state={state}>
        <ReactButton
          kind="explain"
          text={text}
          danger={danger}
          expanded={expanded}
          disabled={state === "disabled"}
        />
      </Forced>
    );
  };
}

/** The made-up item of the chest samples, its name and its icon. */
const ITEM_NAME = "Przykładowy przedmiot";
const ITEM_TILE: TileFace = {
  icon: TILE_ICON,
  name: "Ręka główna: przykładowy przedmiot",
};
const SLOT_TILE: TileFace = { slotName: "Ręka główna" };

/**
 * The select list in a state, of the plain size or the lower one of a dense place; it keeps the
 * position chosen in its own state, as a screen would.
 */
function SelectListSample({ state, dense }: { state: State; dense: boolean }) {
  const [chosen, setChosen] = useState("first");
  return (
    <Forced state={state}>
      <ReactSelectList
        label="Lista wyboru"
        dense={dense}
        options={
          state === "empty"
            ? []
            : [
                ["first", "Pierwsza pozycja"],
                ["second", "Druga pozycja"],
              ]
        }
        value={state === "empty" ? "" : chosen}
        disabled={state === "disabled"}
        onChange={(event) => {
          setChosen(event.target.value);
        }}
      />
    </Forced>
  );
}

function selectListSample(dense: boolean) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.listError);
    if (state === "loading") return reason(NOT_APPLYING.listLoading);
    return <SelectListSample state={state} dense={dense} />;
  };
}

/**
 * A text field or a password field in a state, holding its value in its own state as a screen
 * would. A field is locked while its form waits for the server, so loading shows it disabled.
 */
function TextFieldSample({
  state,
  password,
  label,
  hint,
  value,
  wrong,
}: {
  state: State;
  password: boolean;
  label: string;
  hint: string;
  value: string;
  wrong: string;
}) {
  const [typed, setTyped] = useState(
    state === "empty" ? "" : state === "error" ? wrong : value,
  );
  const Field = password ? ReactPasswordField : ReactTextField;
  return (
    <Forced state={state}>
      <Field
        label={label}
        hint={hint}
        value={typed}
        onChange={(event) => {
          setTyped(event.target.value);
        }}
        disabled={state === "disabled" || state === "loading"}
        error={state === "error" ? "Wpis jest niepoprawny." : null}
      />
    </Forced>
  );
}

/** The range of the number field's sample, made up; the page has no rule of any screen. */
const SAMPLE_NUMBER: ConditionNumber = {
  defaultValue: 12,
  min: 0,
  max: 99,
  step: 1,
};

/** The rule of the numbers the sample takes: a number, held to the range; any other text is refused. */
const sampleNumberRule: NumberRule = (text) => {
  const typed = Number(text);
  if (text.trim() === "" || Number.isNaN(typed)) return null;
  return {
    value: Math.min(SAMPLE_NUMBER.max, Math.max(SAMPLE_NUMBER.min, typed)),
    commit: true,
  };
};

/** The input of the number field's sample of the empty state, which the page empties once drawn. */
export const emptyNumberInput = createRef<HTMLInputElement>();

/** The number field in a state, holding the number it commits as a screen would. */
function NumberFieldSample({ state }: { state: State }) {
  const [held, setHeld] = useState(state === "error" ? 120 : 12);
  return (
    <Forced state={state}>
      <ReactNumberField
        label="Pole liczby"
        number={SAMPLE_NUMBER}
        value={held}
        rule={sampleNumberRule}
        onCommit={setHeld}
        disabled={state === "disabled"}
        error={state === "error" ? "Wpis jest niepoprawny." : null}
        inputRef={state === "empty" ? emptyNumberInput : undefined}
      />
    </Forced>
  );
}

/**
 * The shared controls of D-44 and the pick cell of D-288, also in the look of a tile of a character (D-329), each with the maker of its samples, and
 * beside the button the looks other kinds of it have: the main button of D-274, the one that sends
 * a form and, as the kind `main`, the one that sends none, the action of a section of D-274, and the
 * tab of D-276, which is the button selected in its group drawn as a tab, with or without its
 * counter, and the bar of tabs that scrolls sideways; after them the variants of size of the button and the select list, and the larger main
 * button on a link too; then the collapser of D-500, folded, open and with its own touch field, and
 * the switch of a setting of D-501, off and on, each disabled in its column of that state. The button of a judging, „Oceń na 12 ziarnach”
 * (D-329, D-439), an action of a section (D-274) as in the card „Wyślij na wyprawę”, has a row of its own: it
 * waits for no server and still shows the loading state,
 * disabled and reading „Oceniam…”; its two texts come from `judging-lines.ts`, as the screen's do.
 * The password field is the text field with its entry hidden.
 */
const CONTROLS: readonly (readonly [string, (state: State) => ReactNode])[] = [
  [
    "Przycisk",
    buttonSample("Wyślij ponownie", {}, ["Wyślij ponownie", "Wysyłanie…"]),
  ],
  [
    "Przycisk oceny",
    buttonSample(JUDGE_BUTTON_TEXT, { kind: "action" }, [
      JUDGE_BUTTON_TEXT,
      JUDGING_WAITING_TEXT,
    ]),
  ],
  [
    "Przycisk główny",
    buttonSample("Zaloguj się", { submit: true }, [
      "Zaloguj się",
      "Logowanie…",
    ]),
  ],
  [
    "Przycisk główny poza formularzem",
    buttonSample("Wejdź", { kind: "main" }, NOT_APPLYING.mainLoading),
  ],
  [
    "Akcja sekcji",
    buttonSample("Kup", { kind: "action" }, [
      JUDGE_BUTTON_TEXT,
      JUDGING_WAITING_TEXT,
    ]),
  ],
  [
    "Przycisk niszczący",
    buttonSample("Zakończ", { kind: "destructive" }, ["Zacznij od zera", null]),
  ],
  [
    "Przycisk w zieleni",
    buttonSample("Odbierz", { kind: "positive" }, NOT_APPLYING.buttonLoading),
  ],
  [
    "Przycisk przerywany",
    buttonSample(
      "+ nowa postać",
      { kind: "dashed" },
      NOT_APPLYING.buttonLoading,
    ),
  ],
  [
    "Przycisk przerywany wysoki",
    buttonSample(
      "+ nowa postać",
      { kind: "dashed", variant: "tall" },
      NOT_APPLYING.buttonLoading,
    ),
  ],
  [
    "Przycisk wybrany w grupie",
    buttonSample("Wybrany", { selected: true }, NOT_APPLYING.buttonLoading),
  ],
  [
    "Akcja poboczna",
    buttonSample(
      "Wróć do logowania",
      { kind: "secondary" },
      NOT_APPLYING.secondaryLoading,
    ),
  ],
  [
    "Zakładka niewybrana",
    buttonSample(
      "Załóż konto",
      { kind: "tab", selected: false },
      NOT_APPLYING.tabLoading,
    ),
  ],
  [
    "Zakładka wybrana",
    buttonSample(
      "Zaloguj się",
      { kind: "tab", selected: true },
      NOT_APPLYING.tabLoading,
    ),
  ],
  [
    "Zakładka z licznikiem",
    buttonSample(
      "Wiedza",
      { kind: "tab", selected: false, counter: { text: "3" } },
      NOT_APPLYING.tabLoading,
    ),
  ],
  [
    "Zakładka z licznikiem, który zaprasza",
    buttonSample(
      "Postać",
      { kind: "tab", selected: true, counter: { text: "2", invites: true } },
      NOT_APPLYING.tabLoading,
    ),
  ],
  ["Pasek zakładek przewijany w bok", tabBarSample],
  [
    "Mały przycisk",
    buttonSample("Usuń", { variant: "small" }, NOT_APPLYING.buttonLoading),
  ],
  [
    "Przycisk gęstego miejsca",
    buttonSample("Pauza", { variant: "dense" }, NOT_APPLYING.buttonLoading),
  ],
  [
    "Przycisk tempa",
    buttonSample(
      "2×",
      { variant: "pace", selected: true },
      NOT_APPLYING.buttonLoading,
    ),
  ],
  [
    "Przycisk z samym znakiem",
    buttonSample("↑", { variant: "square" }, NOT_APPLYING.buttonLoading),
  ],
  [
    "„✕” bloku nad ekranem",
    buttonSample("✕", { variant: "close" }, NOT_APPLYING.buttonLoading),
  ],
  [
    "Pigułka łącznika wybrana",
    buttonSample(
      "wszystkie",
      { variant: "combiner-pill", selected: true },
      NOT_APPLYING.buttonLoading,
    ),
  ],
  [
    "Pigułka filtra",
    buttonSample(
      "Walka",
      { variant: "filter-pill", selected: false },
      NOT_APPLYING.buttonLoading,
    ),
  ],
  [
    "Przycisk główny większy",
    buttonSample(
      "Wejdź jako Ala →",
      { kind: "main", variant: "large" },
      NOT_APPLYING.mainLoading,
    ),
  ],
  ["Odnośnik jako przycisk główny większy", linkSample],
  ["Zwijak zwinięty", collapserSample(false)],
  ["Zwijak otwarty", collapserSample(true)],
  [
    "Zwijak z własnym celem dotyku",
    (state) => collapserReason(state) ?? <OwnFieldSample state={state} />,
  ],
  ["Przełącznik ustawienia wyłączony", switchSample(false)],
  ["Przełącznik ustawienia włączony", switchSample(true)],
  ["Komórka wyboru", pickCellSample(false)],
  ["Komórka wyboru wybrana", pickCellSample(true)],
  ["Komórka wyboru z opisem", pickCellSample(false, PICK_DESCRIPTION)],
  [
    "Kafelek postaci (wyłączony: nie da się go wybrać)",
    characterTileSample(false),
  ],
  ["Kafelek postaci wybrany", characterTileSample(true)],
  [
    "Kafelek z przedmiotem",
    tileSample(ITEM_TILE, false, TILE_NOT_APPLYING.emptyItem),
  ],
  [
    "Kafelek z przedmiotem wybrany",
    tileSample(ITEM_TILE, true, TILE_NOT_APPLYING.emptyItem),
  ],
  ["Kafelek pustego miejsca", tileSample(SLOT_TILE, false, null)],
  ["Kafelek pustego miejsca wybrany", tileSample(SLOT_TILE, true, null)],
  ["Kafel przedmiotu", itemTileSample("3", false)],
  ["Kafel przedmiotu otwarty", itemTileSample("3", true)],
  ["Kafel przedmiotu bez liczby", itemTileSample(undefined, false)],
  ["Przycisk objaśnienia", explainSample("♥ Wskrzeszenia 3 z 3", false, false)],
  [
    "Przycisk objaśnienia otwarty",
    explainSample("♥ Wskrzeszenia 3 z 3", false, true),
  ],
  [
    "Przycisk objaśnienia bez użyć",
    explainSample("♥ Wskrzeszenia 0 z 3", true, false),
  ],
  [
    "Komórka wiersza ciała",
    cellSample({ share: 0.7, fillRole: "satiety-fill" }),
  ],
  ["Komórka wiersza ciała ze skalą", cellSample({ scale: <SampleScale /> })],
  ["Lista wyboru", selectListSample(false)],
  ["Lista wyboru gęstego miejsca", selectListSample(true)],
  [
    "Pole liczby",
    (state) =>
      state === "loading" ? (
        reason(NOT_APPLYING.numberLoading)
      ) : (
        <NumberFieldSample state={state} />
      ),
  ],
  [
    "Pole tekstowe",
    (state) => (
      <TextFieldSample
        state={state}
        password={false}
        label="Pole tekstowe"
        hint="podpowiedź"
        value="Tekst wpisu"
        wrong="?"
      />
    ),
  ],
  [
    "Pole hasła",
    (state) => (
      <TextFieldSample
        state={state}
        password
        label="Pole hasła"
        hint="hasło"
        value="przykładowe-hasło"
        wrong="krótkie"
      />
    ),
  ],
];

/** The states the bracket's samples show: at rest, and under the pointer, which the page can hold. */
const BRACKET_STATES: readonly (readonly [State, string])[] = [
  ["default", "zwykły"],
  ["hover", "pod kursorem"],
];

/** The made-up options of the switch of joined buttons in the bracket. */
const BRACKET_PACE: readonly JoinedSwitchOption<number>[] = [
  { value: 1, text: "1×" },
  { value: 4, text: "4×" },
  { value: 8, text: "8×" },
];

/** The made-up menu of „⋯” in the bracket: an action and a line of a warning. */
const BRACKET_MENU: readonly MoreMenuItem[] = [
  { kind: "action", key: "stop", text: "Zakończ", onPick: () => {} },
  { kind: "line", key: "warning", text: "Ostrzeżenie.", warning: true },
];

/**
 * The shared controls a bracket of a condition holds: on the bracket's background, in its frame, with
 * the place's frame property `--place-control-border` set to that frame (D-40). Each control stands at
 * rest and under the pointer, where it takes `highlight`, as the stylesheet draws it; the page holds
 * no condition, so the bracket is made up.
 */
function BracketSample() {
  const [held, setHeld] = useState(12);
  const [pace, setPace] = useState(4);
  return (
    <div className="sample-bracket">
      {BRACKET_STATES.map(([state, name]) => (
        <div className="sample-bracket-row" key={state}>
          <span className="sample-bracket-name">{name}</span>
          <Forced state={state}>
            <ReactButton text="Usuń" variant="small" />
            <ReactButton text="Przycisk" />
            <ReactPickCell
              text="Zbierz"
              icon="grab"
              description={null}
              chosen={false}
              greyed={false}
              reason={null}
            />
            <ReactMoreMenu items={BRACKET_MENU} />
            <ReactJoinedSwitch
              label="Tempo"
              options={BRACKET_PACE}
              value={pace}
              onChoose={setPace}
            />
            <ReactNumberField
              label="Pole liczby"
              number={SAMPLE_NUMBER}
              value={held}
              rule={sampleNumberRule}
              onCommit={setHeld}
            />
          </Forced>
        </div>
      ))}
    </div>
  );
}

export function ControlsSection() {
  return (
    <Section title="Wspólne kontrolki w stanach">
      <div className="sample-panel">
        <table className="sample-table">
          <thead>
            <tr>
              <th>Kontrolka</th>
              {STATES.map(([state, name]) => (
                <th key={state}>{name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CONTROLS.map(([name, sample]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {STATES.map(([state]) => (
                  <td key={state}>{sample(state)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <BracketSample />
    </Section>
  );
}
