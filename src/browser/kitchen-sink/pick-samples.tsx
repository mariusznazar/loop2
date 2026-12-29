/**
 * The group of the kitchen-sink page that shows two states of shared controls the table of
 * `control-samples.tsx` does not hold (D-45): the pick cell with a note under its description, and
 * the „⋯” open with an action standing off. Both are made up here, since the page holds no game.
 * Like every module of the page, it stands in `src/browser/kitchen-sink/`, so nothing of it is
 * compiled into what `npm run build` writes.
 */
import type { ReactNode } from "react";
import { ReactButton } from "../view/controls/react-button.js";
import {
  ReactMoreMenuBlock,
  type MoreMenuItem,
} from "../view/controls/react-more-menu.js";
import { ReactPickCell } from "../view/controls/react-pick-cell.js";
import { FormFigure, Forced, reason, Section } from "./sample-parts.js";
import { actionLook } from "../view/icon-look.js";

/** The made-up description and note of the pick cell: the note is what the screen says of the target. */
const SAMPLE_DESCRIPTION = "Przykładowy opis tego, co robi czynność.";
const SAMPLE_NOTE = "Przykładowa nota o celu.";

/** The made-up menu: an action that may be picked and one that stands off and says why. */
const SAMPLE_ITEMS: readonly MoreMenuItem[] = [
  { kind: "action", key: "up", text: "W górę", onPick: () => {} },
  {
    kind: "action",
    key: "down",
    text: "W dół",
    disabled: true,
    reason: "Przykładowy powód, dla którego akcja jest wyłączona.",
    onPick: () => {},
  },
];

function NoteCell({
  state,
}: {
  state: "default" | "hover" | "focus" | "disabled";
}): ReactNode {
  const greyed = state === "disabled";
  return (
    <Forced state={state}>
      <ReactPickCell
        text="Zbierz"
        {...actionLook("gather")}
        description={SAMPLE_DESCRIPTION}
        note={SAMPLE_NOTE}
        chosen={false}
        greyed={greyed}
        reason={greyed ? "nie znasz jeszcze celu" : null}
      />
    </Forced>
  );
}

export function PickStateSamples() {
  return (
    <Section title="Komórka wyboru z notą i „⋯” z pozycją wyłączoną">
      <div className="sample-panel form-samples">
        {(["default", "hover", "focus", "disabled"] as const).map((state) => (
          <FormFigure
            key={state}
            name={`Komórka wyboru z notą pod opisem: ${
              state === "default"
                ? "zwykła"
                : state === "hover"
                  ? "pod kursorem"
                  : state === "focus"
                    ? "przy fokusie"
                    : "wyłączona"
            }`}
          >
            <NoteCell state={state} />
          </FormFigure>
        ))}
        <FormFigure name="„⋯” otwarte, z pozycją „W dół” wyłączoną">
          <div className="sample-more-open">
            <div className="more-menu">
              <ReactButton text="⋯" label="Więcej" expanded={true} />
              <ReactMoreMenuBlock items={SAMPLE_ITEMS} />
            </div>
          </div>
        </FormFigure>
        <p>
          {reason(
            "Błąd, pusty i ładowanie: nie dotyczą komórki z notą ani pozycji w „⋯”, które nie mają wpisu ani nie czekają na serwer.",
          )}
        </p>
      </div>
    </Section>
  );
}
