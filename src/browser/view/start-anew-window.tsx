/**
 * The window „Zacznij od nowa” in React (D-402, D-507, D-44, D-265): the dialog the screen Programy
 * opens from its control of the same name. It shows five fields as shared checkboxes, with the
 * shortcut „Wszystko” above them; ticking „Odkrycia” ticks and locks „Postacie”; and before the
 * confirmation it says what will vanish. It gives the scope to its caller and sends nothing: the
 * caller carries the reset out. It is no higher than the screen: the fields and the line on the lock
 * scroll inside it, while the title, the sentences of what vanishes and the buttons stay in sight.
 * It takes the focus when it opens, closes by Escape and „Wróć”, and its confirm is a destructive
 * button. Nothing here runs when the module is imported.
 */
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  effectiveScope,
  isWholeScope,
  type ResetScope,
} from "../sim/reset-scope.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactCheckbox } from "./controls/react-checkbox.js";
import {
  DISCOVERIES_LOCK_LINE,
  START_ANEW_BACK,
  START_ANEW_FIELDS,
  START_ANEW_TITLE,
  WHOLE_EXPLANATION,
  WHOLE_LABEL,
  startAnewConsequences,
  type OutingsAtReset,
} from "./start-anew-lines.js";

/** Nothing ticked: the window cannot confirm it (reset-scope.ts). */
const NOTHING_TICKED: ResetScope = {
  characters: false,
  chest: false,
  maps: false,
  discoveries: false,
  programs: false,
};

/** Every field ticked by hand: the whole game (D-402). */
const EVERYTHING_TICKED: ResetScope = {
  characters: true,
  chest: true,
  maps: true,
  discoveries: true,
  programs: true,
};

export type StartAnewWindowProps = OutingsAtReset & {
  /** The confirm: the scope to reset, with „Odkrycia” already adding „Postacie”. */
  onConfirm: (scope: ResetScope) => void;
  /** „Wróć” and Escape: the window closes and nothing is reset. */
  onBack: () => void;
};

/** The window; it holds the ticks as its own state, so a click changes only what the window shows. */
export function StartAnewWindow({
  copyUnsaved,
  journeyGoesOn,
  journeyUnsaved,
  onConfirm,
  onBack,
}: StartAnewWindowProps) {
  const [scope, setScope] = useState<ResetScope>(NOTHING_TICKED);
  const root = useRef<HTMLElement>(null);
  const titleId = useId();
  // The window takes the focus once, when it opens; a later draw leaves the focus where it is. The scroll is
  // the next effect's.
  useEffect(() => {
    root.current?.focus({ preventScroll: true });
  }, []);
  // The window stands in the page under the list of programs, so it is brought whole into sight when it opens, and
  // again after a tick, whose sentences may make it higher.
  useEffect(() => {
    const here = root.current;
    // jsdom has no `scrollIntoView`.
    if (typeof here?.scrollIntoView === "function")
      here.scrollIntoView({ block: "nearest" });
  }, [scope]);
  const shown = effectiveScope(scope);
  const anyTicked = Object.values(shown).some(Boolean);
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    onBack();
  };
  return (
    <section
      ref={root}
      className="start-anew"
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      onKeyDown={onKeyDown}
    >
      <h2 id={titleId} className="start-anew-title">
        {START_ANEW_TITLE}
      </h2>
      <div className="start-anew-body">
        <div className="start-anew-fields">
          <ReactCheckbox
            label={WHOLE_LABEL}
            checked={isWholeScope(scope)}
            explanation={WHOLE_EXPLANATION}
            onChange={() =>
              setScope(isWholeScope(scope) ? NOTHING_TICKED : EVERYTHING_TICKED)
            }
          />
          {START_ANEW_FIELDS.map((field) => (
            <ReactCheckbox
              key={field.key}
              label={field.label}
              checked={shown[field.key]}
              locked={field.key === "characters" && scope.discoveries}
              explanation={field.explanation}
              onChange={() =>
                setScope((current) => ({
                  ...current,
                  [field.key]: !current[field.key],
                }))
              }
            />
          ))}
        </div>
        {scope.discoveries ? (
          <p className="start-anew-note">{DISCOVERIES_LOCK_LINE}</p>
        ) : null}
      </div>
      <div className="start-anew-consequences">
        {startAnewConsequences(shown, {
          copyUnsaved,
          journeyGoesOn,
          journeyUnsaved,
        }).map((line) => (
          <p key={line} className="start-anew-consequence">
            {line}
          </p>
        ))}
      </div>
      <div className="start-anew-buttons">
        <ReactButton
          text={START_ANEW_TITLE}
          kind="destructive"
          variant="dense"
          disabled={!anyTicked}
          onClick={() => onConfirm(shown)}
        />
        <ReactButton
          text={START_ANEW_BACK}
          variant="dense"
          onClick={() => onBack()}
        />
      </div>
    </section>
  );
}
