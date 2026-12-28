/**
 * The list of programs on the screen Programy (D-165, D-166, D-167, D-169), in its React form: the
 * player's programs of both kinds in the list's order, each a link to its address with the chosen one
 * marked and „obóz” beside the name of a camp program (D-991), and under them „Nowy program”, „Nowy
 * program obozowy” where the page offers it, „Kopiuj”, „Zmień nazwę” and the destructive „Usuń” of the chosen program,
 * then the saved game's controls (`saved-game-controls.tsx`, D-402), with the name field under those
 * where „Zmień nazwę” opened it. The page holds the reset's state and gives it through `props.reset`.
 * The page holds the list behind one boundary,
 * `createProgramList` (D-36), as the menu bar and the character screen do: an element of its own for
 * the page to place, a first render that is synchronous, `update(props)` and `dispose()`. The page
 * calls them from an event handler or the continuation of an answer, never from render or an effect.
 * The list's acts go to the page through `onCreate`, `onCopy`, `onRename`, `onDelete` and the group
 * `savedGame`, which the list passes on to its saved-game controls. The name field's
 * message is the one the program panel holds, for the same name rule. Nothing runs when the module
 * is imported.
 */
import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { isLastMapProgram, programName } from "../sim/programs.js";
import type { ProgramId, ProgramKind, SavedProgram } from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactTextField } from "./controls/react-text-field.js";
import { NAME_MESSAGES } from "./program-head.js";
import {
  SavedGameControls,
  type ResetView,
  type RestoreView,
  type SavedGameActs,
} from "./saved-game-controls.js";
import { screenAddress } from "./screen-address.js";

/** What the page gives the list; every call of `update` gives it whole. */
export type ProgramListProps = {
  /** The player's saved programs, in the list's order. */
  programs: readonly SavedProgram[];
  /** The program the page gives marked, the one its address names; null marks none. */
  chosenId: ProgramId | null;
  /** Whether „Nowy program obozowy” stands: the player knows an action of a camp program (D-167); left out, it does not. */
  offersCamp?: boolean;
  /** The reset of the game; left out or null, the list draws no reset control. */
  reset?: ResetView | null;
  /** The restore of the previous save (D-544); left out or null, the list draws no restore control. */
  restore?: RestoreView | null;
};

export type ProgramListOptions = {
  /** Called with the kind of the program when the player asks for „Nowy program” or „Nowy program obozowy”. */
  onCreate: (kind: ProgramKind) => void;
  /** Called with the chosen program's number when the player asks for „Kopiuj” (D-167). */
  onCopy: (programId: ProgramId) => void;
  /** Called with a name the name rule takes, when the player saves „Zmień nazwę”. */
  onRename: (programId: ProgramId, name: string) => void;
  /** Called when the player asks for „Usuń” of the chosen program, never for the last map program. */
  onDelete: (programId: ProgramId) => void;
  /** The acts of the saved game's controls, which the list passes on to them. */
  savedGame: SavedGameActs;
  props: ProgramListProps;
};

export type ProgramList = {
  /** The list with its screen, for the page to place. */
  element: HTMLElement;
  /** Draws the list anew from what the page gives. */
  update(props: ProgramListProps): void;
  /** Unmounts the list and takes it out of the page. */
  dispose(): void;
};

/** The name field open for a program: its number and the text in it. */
type Naming = { programId: ProgramId; value: string };

type ProgramListViewProps = Omit<ProgramListOptions, "props"> & {
  props: ProgramListProps;
};

/** The list: the programs, the actions on the chosen one and the name field where it is open. */
function ProgramListView({
  onCreate,
  onCopy,
  onRename,
  onDelete,
  savedGame,
  props,
}: ProgramListViewProps) {
  const { programs, chosenId } = props;
  const reset = props.reset ?? null;
  const restore = props.restore ?? null;
  const chosen = programs.find((saved) => saved.id === chosenId);
  const lastMap = chosen !== undefined && isLastMapProgram(programs, chosen);
  const [naming, setNaming] = useState<Naming | null>(null);
  const [namedFor, setNamedFor] = useState(chosenId);
  const renameButton = useRef<HTMLButtonElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  // Set by „Zmień nazwę”, so the commit that shows the field moves focus into it.
  const focusNameOnOpen = useRef(false);

  // The field leaves with the program it was open for: another program chosen closes it.
  if (namedFor !== chosenId) {
    setNamedFor(chosenId);
    setNaming(null);
  }

  useLayoutEffect(() => {
    if (!focusNameOnOpen.current) return;
    focusNameOnOpen.current = false;
    nameInput.current?.focus();
  }, [naming]);

  // The name rule judges the text for the program the field is open for; its own name is not taken.
  const checked =
    naming === null
      ? null
      : programName(programs, naming.value, naming.programId);
  const refusal = checked !== null && !checked.ok ? checked.reason : null;

  function toggleRename(): void {
    // The same action again leaves the field without saving.
    if (naming !== null) {
      setNaming(null);
      return;
    }
    if (chosen === undefined) return;
    focusNameOnOpen.current = true;
    setNaming({ programId: chosen.id, value: chosen.name });
  }

  function save(): void {
    if (naming === null || refusal !== null) return;
    const { programId, value } = naming;
    setNaming(null);
    onRename(programId, value);
    renameButton.current?.focus();
  }

  function remove(): void {
    if (chosen === undefined || lastMap) return;
    onDelete(chosen.id);
  }

  return (
    <div className="program-list-view">
      <ul className="program-list-items" aria-label="Programy">
        {programs.map((saved) => (
          <li key={saved.id}>
            <a
              className="program-list-item"
              href={screenAddress({ kind: "program", programId: saved.id })}
              aria-current={saved.id === chosenId ? "page" : undefined}
            >
              <span className="program-list-name">{saved.name}</span>
              {saved.kind === "camp" ? (
                <>
                  {" "}
                  <span className="program-list-kind">obóz</span>
                </>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
      <div className="program-actions">
        <ReactButton text="Nowy program" onClick={() => onCreate("map")} />
        {props.offersCamp === true ? (
          <ReactButton
            text="Nowy program obozowy"
            onClick={() => onCreate("camp")}
          />
        ) : null}
        <ReactButton
          text="Kopiuj"
          disabled={chosen === undefined}
          onClick={() => {
            if (chosen !== undefined) onCopy(chosen.id);
          }}
        />
        <ReactButton
          text="Zmień nazwę"
          buttonRef={renameButton}
          disabled={chosen === undefined}
          onClick={toggleRename}
        />
        <ReactButton
          text="Usuń"
          kind="destructive"
          disabled={chosen === undefined || lastMap}
          onClick={remove}
        />
        <SavedGameControls reset={reset} restore={restore} acts={savedGame} />
      </div>
      {naming === null ? null : (
        <div
          className="program-name"
          onKeyDown={(event) => {
            // Enter in the field does what „Zapisz” does; on the button the browser's own click stands.
            if (event.key !== "Enter" || event.target !== nameInput.current)
              return;
            event.preventDefault();
            save();
          }}
        >
          <ReactTextField
            label="Nazwa programu"
            hint="Nazwa programu"
            error={refusal === null ? null : NAME_MESSAGES[refusal]}
            value={naming.value}
            onChange={(event) =>
              setNaming({
                programId: naming.programId,
                value: event.target.value,
              })
            }
            inputRef={nameInput}
          />
          <ReactButton text="Zapisz" kind="main" onClick={save} />
        </div>
      )}
    </div>
  );
}

/**
 * Builds the list in an element of its own, for the page to place. The render is synchronous, so
 * the list stands in the element when this returns. Each list is a new root: nothing it holds
 * outlives `dispose()`.
 */
export function createProgramList(options: ProgramListOptions): ProgramList {
  const element = document.createElement("div");
  element.className = "program-list-host";
  const root = createRoot(element);
  let disposed = false;
  function draw(props: ProgramListProps): void {
    flushSync(() => {
      root.render(
        <ProgramListView
          onCreate={options.onCreate}
          onCopy={options.onCopy}
          onRename={options.onRename}
          onDelete={options.onDelete}
          savedGame={options.savedGame}
          props={props}
        />,
      );
    });
  }
  draw(options.props);
  return {
    element,
    update(props: ProgramListProps): void {
      if (!disposed) draw(props);
    },
    dispose(): void {
      disposed = true;
      root.unmount();
      element.remove();
    },
  };
}
