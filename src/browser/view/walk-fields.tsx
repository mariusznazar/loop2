/**
 * The fields of the things of „Idź” in the second step of the pick of an action (D-1232): the things in the
 * order of picking, joined with „i”, „✕” at each where there are several, „+ jeszcze jedna rzecz” and, under
 * the fields, the sentence on what several things mean. The marked field is the one a click on the list under
 * the fields changes; the caller draws that list. Nothing here changes the rule but `onRemove`, and nothing
 * runs when the module is imported.
 */
import {
  Fragment,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { MOST_WALK_THINGS } from "../sim/walk-things.js";
import { ReactButton } from "./controls/react-button.js";
import type { SentencePiece } from "./rule-sentence.js";

/** What several things mean, under the fields; „trzy” in the reason below is `MOST_WALK_THINGS`. */
const ALL_SENTENCE =
  "Postać idzie na najbliższe znane miejsce, gdzie leżą wszystkie.";
const FULL_REASON = "Najwyżej trzy rzeczy.";
const NOTHING_LEFT_REASON = "Nie ma już czego dodać.";

/** Which field the list changes, and how many times the player has gone from one field to another. */
export type MarkedField = { nth: number; turn: number };

/**
 * Which field is marked. `adding` is the place of the empty field, which stands while the action holds as many
 * things as that: with the thing picked there the action has one more, and the field is a full one.
 */
type Fields = MarkedField & { adding: number | null };

export function WalkFields({
  things,
  mayAdd,
  onRemove,
  children,
}: {
  /** The words of each thing: its name, or the name of the variable that stands for it. */
  things: readonly SentencePiece[];
  /** Whether something on the list can be clicked for one more field. */
  mayAdd: boolean;
  onRemove: (nth: number) => void;
  /** The list of the things for the marked field, whose `nth` is the number of the things at the empty one. */
  children: (marked: MarkedField) => ReactNode;
}) {
  const [fields, setFields] = useState<Fields>({
    nth: 0,
    turn: 0,
    adding: null,
  });
  const own = useRef<HTMLDivElement>(null);
  // „✕” and „+ jeszcze jedna rzecz” may go with the click on them, so the focus goes to the marked field.
  const focusMarked = useRef(false);
  useLayoutEffect(() => {
    if (!focusMarked.current) return;
    focusMarked.current = false;
    own.current
      ?.querySelector<HTMLElement>(".walk-thing.marked > .button")
      ?.focus();
  });
  const reasonId = useId();

  const adding = fields.adding === things.length;
  // The field ends with its pick, so that it does not stand again where the rule goes back to fewer things.
  if (fields.adding !== null && !adding) setFields({ ...fields, adding: null });
  const nth = adding ? things.length : Math.min(fields.nth, things.length - 1);
  const several = things.length > 1;
  const goTo = (next: number, empty = false): void =>
    setFields({
      nth: next,
      turn: fields.turn + 1,
      adding: empty ? next : null,
    });
  const remove = (gone: number): void => {
    focusMarked.current = true;
    const neighbour = Math.min(nth, things.length - 2);
    goTo(gone < nth ? nth - 1 : neighbour);
    onRemove(gone);
  };
  const full = things.length >= MOST_WALK_THINGS;
  const reason = full ? FULL_REASON : mayAdd ? null : NOTHING_LEFT_REASON;
  const shown: (SentencePiece | null)[] = adding
    ? [...things, null]
    : [...things];
  return (
    <>
      <div
        className="walk-things"
        role="group"
        aria-label="Rzeczy, które mają leżeć w tym miejscu"
        ref={own}
      >
        {shown.map((thing, at) => (
          <Fragment key={at}>
            {at === 0 ? null : <span className="walk-joint">i</span>}
            <span className={at === nth ? "walk-thing marked" : "walk-thing"}>
              <ReactButton
                text={
                  thing?.variable === "name" ? (
                    <span className="rule-variable-name">{thing.text}</span>
                  ) : (
                    thing?.text
                  )
                }
                label={`Rzecz ${at + 1}: ${thing?.text ?? "jeszcze nie wybrana"}`}
                selected={at === nth}
                onClick={() => {
                  if (at !== nth) goTo(at);
                }}
              />
              {several && thing !== null ? (
                <ReactButton
                  text="✕"
                  label={`Usuń rzecz ${at + 1}: ${thing.text}`}
                  onClick={() => remove(at)}
                />
              ) : null}
            </span>
          </Fragment>
        ))}
        {adding ? null : (
          <ReactButton
            kind="dashed"
            text="+ jeszcze jedna rzecz"
            disabled={reason !== null}
            describedBy={reason === null ? undefined : reasonId}
            onClick={() => {
              focusMarked.current = true;
              goTo(things.length, true);
            }}
          />
        )}
        {adding || reason === null ? null : (
          <span className="walk-reason" id={reasonId}>
            {reason}
          </span>
        )}
      </div>
      {several ? <p className="rule-panel-explain">{ALL_SENTENCE}</p> : null}
      {children({ nth, turn: fields.turn })}
    </>
  );
}
