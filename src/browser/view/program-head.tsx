/**
 * The head of the program panel (D-166, D-173, D-169): on the screen of a map run the list „Program:”
 * with the switch of the character, the list's actions, among them the button „▶ Jak {imię} wybiera” of
 * the animation of the pick (D-518), the question „Zapisać, odrzucić, wrócić?” while it stands, the
 * copy's section with its save buttons and the name field, over the editor; on the screen Programy the
 * sentences about a waiting map run and a journey and the name of the saved program shown, or the head
 * of a function opened there. The name field is shared with the list of programs. The components hold no state and ask
 * for every change through their props. Nothing runs when the module is imported.
 */
import type { ReactNode, RefObject } from "react";
import { HINTS, NAME_PLACE, type HintElement } from "../sim/data/hints.js";
import { MAPS } from "../sim/data/maps.js";
import { mapRun, shownRun } from "../sim/outing.js";
import {
  copyHasUnsavedChanges,
  isLastMapProgram,
  programHasChangesCopyLacks,
  programsOfKind,
} from "../sim/programs.js";
import { programById } from "../sim/program-lookup.js";
import type {
  GameState,
  ProgramFunction,
  ProgramId,
  ProgramNameRefusal,
} from "../sim/types.js";
import { copyProgramName } from "./chronicle-entries.js";
import { ReactButton } from "./controls/react-button.js";
import {
  ReactSelectList,
  type SelectOption,
} from "./controls/react-select-list.js";
import { ReactSwitch } from "./controls/react-switch.js";
import { ReactTextField } from "./controls/react-text-field.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import { copyLacksSentence, EndQuestion } from "./end-question.js";
import { FunctionSaveLines } from "./function-save-lines.js";
import type { Naming } from "./program-naming.js";
import {
  COPY_VALUE,
  type EndQuestionSource,
  type PanelActions,
  type ShownProgram,
} from "./program-panel-parts.js";
import { useRunScreenSnapshot } from "./run-screen-reading.js";
import { useDescribed } from "./rule-editing.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";

/** The name of the copy's section for the tutorial: the element the step of the changed copy lights up while the line „Niezapisane zmiany.” stands (D-482). */
const UNSAVED_BAR_MARK: HintElement = "unsavedBar";

/** What the copy's position reads after the program's name while the copy has unsaved changes. */
const UNSAVED_MARK = " — niezapisane zmiany";

/**
 * The switch „Objaśnienia” of the header of the program (D-486, D-501), one setting for both screens:
 * pressing it turns the descriptions of the cells of every pick on or off and changes no rule. Left
 * out, the header draws none.
 */
function DescriptionsSwitch({
  descriptions,
}: {
  descriptions: DescriptionsSetting | undefined;
}) {
  const described = useDescribed(descriptions);
  if (descriptions === undefined) return null;
  return (
    <ReactSwitch
      label="Objaśnienia"
      on={described}
      onClick={() => descriptions.set(!described)}
    />
  );
}

/**
 * The name field with „Zapisz”, under what opens it: a program's on both screens and a function's.
 * Enter in the field does what „Zapisz” does; on the button the browser's own click stands (D-169).
 */
export function NameField({
  label,
  error,
  value,
  input,
  small = false,
  onChange,
  onSave,
}: {
  label: string;
  error: string | null;
  value: string;
  input: RefObject<HTMLInputElement | null>;
  /** „Zapisz” in the small size of the head of the program panel. */
  small?: boolean;
  onChange: (value: string) => void;
  onSave: () => void;
}) {
  return (
    <div
      className="program-name"
      onKeyDown={(event) => {
        if (event.key !== "Enter" || event.target !== input.current) return;
        event.preventDefault();
        onSave();
      }}
    >
      <ReactTextField
        label={label}
        hint={label}
        error={error}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputRef={input}
      />
      <ReactButton
        text="Zapisz"
        kind="main"
        {...(small ? { variant: "small" as const } : {})}
        onClick={onSave}
      />
    </div>
  );
}

/** The message under the name field for each name the name rule refuses (D-169). */
export const NAME_MESSAGES: Record<ProgramNameRefusal, string> = {
  empty: "Wpisz nazwę programu.",
  taken: "Program o tej nazwie już istnieje.",
};

/**
 * The positions of the list „Program:” (D-166, D-168): during a map run first the copy, under the name
 * of the program it belongs to or had, marked while it has unsaved changes, then the player's other
 * map programs by name in list order; without a map run all the map programs. A camp program enters no
 * map run, so none stands here (D-991). Pure.
 */
function programListOptions(state: GameState): SelectOption[] {
  const run = shownRun(state);
  const mark = copyHasUnsavedChanges(state) ? UNSAVED_MARK : "";
  return [
    ...(run ? [[COPY_VALUE, copyProgramName(state) + mark] as const] : []),
    ...programsOfKind(state.programs, "map")
      .filter((saved) => saved.id !== run?.copy.programId)
      .map((saved): SelectOption => [String(saved.id), saved.name]),
  ];
}

/**
 * The sentences above the editor of Programy which say that a change there does not reach what goes on:
 * one for a map run (D-166) and one for a journey, both where the game state holds both.
 */
function OutingNotes({ state }: { state: GameState }) {
  const run = mapRun(state);
  return (
    <>
      {run === null ? null : (
        <p className="program-run-note">
          {`Zmiany tutaj nie dotykają przejścia na mapie ${MAPS[run.mapId].name}.`}
        </p>
      )}
      {state.journey === undefined ? null : (
        <p className="program-run-note">Zmiany tutaj nie dotykają podróży.</p>
      )}
    </>
  );
}

/**
 * The question „Zapisać, odrzucić, wrócić?” while the state of the screen Przejście holds it, and
 * nothing otherwise. A component of its own, so that the Hook reading that state is called whether
 * the question stands or not.
 */
function EndQuestionSlot({
  state,
  source,
}: {
  state: GameState;
  source: EndQuestionSource;
}) {
  const { question } = useRunScreenSnapshot(source.state);
  return question === null ? null : (
    <EndQuestion state={state} controls={source.answers} />
  );
}

/**
 * The text of the button of the animation of the pick, „▶ Jak {imię} wybiera”, from the data with the
 * name of the character of the map run in the nominative (D-518, D-530). Pure.
 */
function pickButtonText(state: GameState): string {
  const id = shownRun(state)?.character.id;
  const name = state.team.characters.find((each) => each.id === id)?.name;
  return HINTS.pickAnimation.playButton.replaceAll(NAME_PLACE, name ?? "");
}

type RunHeadProps = {
  state: GameState;
  /** The list's position of what the panel shows: „copy” or a saved program's number. */
  value: string;
  /** The saved program „Przełącz postać na ten program” switches to; null where that button does not stand. */
  switchTo: ProgramId | null;
  copyShown: boolean;
  unsaved: boolean;
  /** The editing of a rule or of a group stands in place of the list: the copy's section does not stand (D-171). */
  editingStands: boolean;
  endQuestion: EndQuestionSource | null;
  /** Asks for the animation of the pick (D-518); left out, the header draws no button for it. */
  playPick?: (() => void) | undefined;
  naming: Naming | null;
  refusal: ProgramNameRefusal | null;
  actions: PanelActions;
  list: RefObject<HTMLSelectElement | null>;
  renameButton: RefObject<HTMLButtonElement | null>;
  deleteButton: RefObject<HTMLButtonElement | null>;
  nameInput: RefObject<HTMLInputElement | null>;
  onRename: () => void;
  onSaveNew: () => void;
  onSaveName: () => void;
  onRemove: () => void;
  onNameChange: (value: string) => void;
  /** The setting of the switch „Objaśnienia” of the header; left out, the header draws none (D-486). */
  descriptions?: DescriptionsSetting;
};

/**
 * The head of the screen of a map run: the list „Program:” with the switch of the character, the
 * list's actions, the question of „Zakończ” while it stands, the copy's section with its save buttons
 * (not while the editing of a rule stands in place of the list) and the name field where one is open, over the
 * editor. A component of its own, so that ProgramPanelView stays under the threshold of a function; it holds no state, and it asks for every change through its props.
 */
export function RunHead({
  state,
  value,
  switchTo,
  copyShown,
  unsaved,
  editingStands,
  endQuestion,
  playPick,
  naming,
  refusal,
  actions,
  list,
  renameButton,
  deleteButton,
  nameInput,
  onRename,
  onSaveNew,
  onSaveName,
  onRemove,
  onNameChange,
  descriptions,
}: RunHeadProps) {
  const run = shownRun(state);
  const owner =
    copyShown && run
      ? programById(state.programs, run.copy.programId)
      : undefined;
  const chosen = programById(state.programs, Number(value));
  const lacks =
    copyShown && owner !== undefined && programHasChangesCopyLacks(state);
  return (
    <>
      <div className="program-list">
        <span className="program-list-label">Program:</span>
        <ReactSelectList
          label="Program:"
          options={programListOptions(state)}
          value={value}
          selectRef={list}
          dense
          onChange={(event) =>
            actions.show(
              event.target.value === COPY_VALUE
                ? { kind: "copy" }
                : { kind: "saved", programId: Number(event.target.value) },
            )
          }
        />
      </div>
      {switchTo === null ? null : (
        <ReactButton
          text="Przełącz postać na ten program"
          kind="destructive"
          variant="small"
          onClick={() => {
            actions.switchProgram(switchTo);
            // The button is gone now; focus goes to the list.
            list.current?.focus();
          }}
        />
      )}
      <div className="program-actions">
        <ReactButton
          text="Nowy program"
          variant="small"
          onClick={actions.createProgram}
        />
        {copyShown ? null : (
          <>
            <ReactButton
              text="Zmień nazwę"
              variant="small"
              buttonRef={renameButton}
              onClick={onRename}
            />
            {/* „Usuń” deletes the program: a destructive button (D-507). */}
            <ReactButton
              text="Usuń"
              kind="destructive"
              variant="small"
              buttonRef={deleteButton}
              disabled={
                chosen !== undefined && isLastMapProgram(state.programs, chosen)
              }
              onClick={onRemove}
            />
          </>
        )}
        <DescriptionsSwitch descriptions={descriptions} />
        {copyShown && !editingStands && playPick !== undefined ? (
          <ReactButton
            text={pickButtonText(state)}
            variant="small"
            onClick={playPick}
          />
        ) : null}
      </div>
      {endQuestion === null ? null : (
        <EndQuestionSlot state={state} source={endQuestion} />
      )}
      {copyShown && run && !editingStands ? (
        <div
          className="copy-section"
          {...(unsaved ? { [TUTORIAL_MARKS.element]: UNSAVED_BAR_MARK } : {})}
        >
          <h2 className="copy-heading">{copyProgramName(state)}</h2>
          {unsaved ? <p className="copy-line">Niezapisane zmiany.</p> : null}
          <div className="copy-save">
            {owner ? (
              <ReactButton
                text="Zapisz w programie"
                kind="main"
                variant="small"
                disabled={!unsaved}
                onClick={() => {
                  actions.saveCopy();
                  // The button is inactive now; focus goes to the list.
                  list.current?.focus();
                }}
              />
            ) : null}
            <ReactButton
              text="Zapisz jako nowy program"
              variant="small"
              disabled={!unsaved}
              onClick={onSaveNew}
            />
            {owner ? (
              <ReactButton
                text="Porzuć zmiany"
                kind="destructive"
                variant="small"
                disabled={!unsaved}
                onClick={() => {
                  actions.discardCopy();
                  list.current?.focus();
                }}
              />
            ) : null}
            {lacks && owner ? (
              <p className="copy-line">
                {copyLacksSentence(run, owner.name, unsaved)}
              </p>
            ) : null}
            <FunctionSaveLines
              state={state}
              noteClass="copy-line copy-note"
              warningClass="copy-line"
            />
          </div>
        </div>
      ) : null}
      {naming === null ? null : (
        <NameField
          label="Nazwa programu"
          error={refusal === null ? null : NAME_MESSAGES[refusal]}
          value={naming.value}
          input={nameInput}
          small
          onChange={onNameChange}
          onSave={onSaveName}
        />
      )}
    </>
  );
}

/**
 * The head of the screen Programy: above the name of the saved program the sentences about a waiting map
 * run and a journey, when the game state holds them and the program is a map program; no sentence stands
 * above a camp program (D-166). It holds no state.
 */
export function ProgramsHead({
  state,
  shown,
  descriptions,
}: {
  state: GameState;
  shown: ShownProgram;
  /** The setting of the switch „Objaśnienia” of the header; left out, the header draws none (D-486). */
  descriptions?: DescriptionsSetting;
}) {
  const saved =
    shown.kind === "saved"
      ? (programById(state.programs, shown.programId) ?? state.programs[0])
      : state.programs[0];
  return (
    <>
      {saved.kind === "camp" ? null : <OutingNotes state={state} />}
      <h2 className="program-title">{saved.name}</h2>
      <DescriptionsSwitch descriptions={descriptions} />
    </>
  );
}

/** The message under the name field of a function for each name the name rule refuses (D-169). */
export const FUNCTION_NAME_MESSAGES: Record<ProgramNameRefusal, string> = {
  empty: "Wpisz nazwę funkcji.",
  taken: "Funkcja o tej nazwie już istnieje.",
};

/**
 * The head of a function opened on Programy (D-1148): the sentences about a waiting map run and a journey
 * above a map function, as above a map program (D-166), its name with „obóz” for a camp function (D-1146), „Zmień
 * nazwę” and „Usuń”, the switch „Objaśnienia”, why „Usuń” stands off (D-1144), the name field where it
 * is open, the list of its variables and who uses the function. It holds no state.
 */
export function FunctionHead({
  state,
  held,
  refusal,
  users,
  naming,
  variables,
  renameButton,
  onRename,
  onRemove,
  descriptions,
}: {
  state: GameState;
  held: ProgramFunction;
  /** Why „Usuń” stands off; null where it stands active. */
  refusal: string | null;
  /** The sentence of the programs that use the function; null where none does. */
  users: ReactNode;
  /** The name field, or null while it is closed. */
  naming: ReactNode;
  /** The list „Zmienne”. */
  variables: ReactNode;
  renameButton: RefObject<HTMLButtonElement | null>;
  onRename: () => void;
  onRemove: () => void;
  descriptions: DescriptionsSetting | undefined;
}) {
  const camp = held.kind === "camp";
  return (
    <>
      {camp ? null : <OutingNotes state={state} />}
      <h2 className="program-title">{held.name}</h2>
      {camp ? <p className="function-kind">obóz</p> : null}
      <div className="program-actions">
        <ReactButton
          text="Zmień nazwę"
          variant="small"
          buttonRef={renameButton}
          onClick={onRename}
        />
        <ReactButton
          text="Usuń"
          kind="destructive"
          variant="small"
          disabled={refusal !== null}
          onClick={onRemove}
        />
        <DescriptionsSwitch descriptions={descriptions} />
      </div>
      {refusal === null ? null : <p className="function-refusal">{refusal}</p>}
      {naming}
      {variables}
      {users === null ? null : <p className="rule-function-users">{users}</p>}
    </>
  );
}
