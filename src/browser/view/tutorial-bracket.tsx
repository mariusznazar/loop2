/**
 * The drawing of frames in the window of the first bracket (D-482, D-524): the example of the game's data, a condition
 * of the closed list and its lists, drawn as the editing of a rule draws a condition: the whole condition a frame, a
 * list inside it a frame set in it, each frame headed by its connective, „wszystkie” or „którykolwiek”, with the line of
 * what it asks of its parts, the parts one after another with the word of the connective between two of them, „i” or
 * „lub”. Each condition is written by the game's own writer of the sentence of a condition (`rule-sentence.ts`) and
 * stands after its mark, ✓ where it holds now and ✗ where it does not, the marks taken from the data in the order the
 * conditions stand, from the top. The drawing is an example and no program of the player's, and it is no control: it
 * takes no click and no key. Its look stands in `tutorial.css`. Nothing runs when the module is imported.
 */
import type { ReactNode } from "react";
import { CONNECTIVES } from "../sim/data/conditions.js";
import type { HintBracketWindow } from "../sim/data/hints.js";
import { isGonePart } from "../sim/gone-parts.js";
import type { Condition, ConditionList } from "../sim/types.js";
import { CONNECTIVE_LINES, ConditionMark } from "./condition-field.js";
import { conditionSentence } from "./rule-sentence.js";

/** The mark of a condition that holds now, the one of the data. */
const HOLDS = "✓";

/** One condition with its mark, drawn by the editing's own mark: ✓ holds, anything else does not (D-300). */
function Row({ condition, mark }: { condition: string; mark: string }) {
  return (
    <div className="tutorial-bracket-row">
      <ConditionMark holds={mark === HOLDS} className="tutorial-bracket-mark" />
      <span className="tutorial-bracket-sentence">{condition}</span>
    </div>
  );
}

/**
 * The frame of `list`, its parts after the marks from `at` on: the frame, and how many marks it used, so that the
 * next part of the list outside it takes the marks that follow.
 */
function frameOf(
  list: ConditionList,
  marks: readonly string[],
  at: number,
  nested: boolean,
): { frame: ReactNode; used: number } {
  const { label, word } = CONNECTIVES[list.connective];
  let used = 0;
  const parts: ReactNode[] = [];
  // A gone part is passed over whole: no row, no mark and no word of the connective beside it (D-547).
  const live = list.parts.filter(
    (part): part is Condition | ConditionList => !isGonePart(part),
  );
  live.forEach((part, index) => {
    if (index > 0)
      parts.push(
        <span key={`word ${index}`} className="tutorial-bracket-word">
          {word}
        </span>,
      );
    if ("kind" in part) {
      parts.push(
        <Row
          key={index}
          condition={conditionSentence(part)}
          mark={marks[at + used] ?? ""}
        />,
      );
      used += 1;
      return;
    }
    const inner = frameOf(part, marks, at + used, true);
    parts.push(inner.frame);
    used += inner.used;
  });
  return {
    used,
    frame: (
      <div
        key={`frame ${at}`}
        className={
          nested
            ? "tutorial-bracket-frame tutorial-bracket-inner"
            : "tutorial-bracket-frame"
        }
      >
        <p className="tutorial-bracket-label">
          {label} — {CONNECTIVE_LINES[list.connective]}
        </p>
        {parts}
      </div>
    ),
  };
}

export function TutorialBracket({
  example,
}: {
  example: HintBracketWindow["example"];
}) {
  const { condition, marks } = example;
  return (
    <div className="tutorial-bracket">
      {frameOf(condition, marks, 0, false).frame}
    </div>
  );
}
