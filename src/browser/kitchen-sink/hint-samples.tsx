/**
 * The group of the kitchen-sink page that shows the frame of a hint of the tutorial (D-45, D-482): one
 * hint at rest, two hints in one stack, and one hint with its „✕” under the pointer and at the focus,
 * from texts made up here, and the reason each other state does not apply. Like every module of the page,
 * it stands in `src/browser/kitchen-sink/`, so nothing of it is compiled into what `npm run build` writes.
 */
import type { ReactNode } from "react";
import { ReactHints } from "../view/controls/react-hint.js";
import type { HintText } from "../view/controls/react-hint.js";
import { Forced, reason, Section } from "./sample-parts.js";

const ONE: readonly HintText[] = [
  { id: "one", text: "Przykładowa podpowiedź, zmyślona na tej stronie." },
];

const TWO: readonly HintText[] = [
  { id: "first", text: "Pierwsza przykładowa podpowiedź." },
  { id: "second", text: "Druga przykładowa podpowiedź." },
];

/** The hints of the page do nothing when closed, since the page holds no game to close them in. */
function ignore(): void {}

/** A stack drawn over a line of made-up text, which the frame covers in part, as it covers the screen. */
function HintSample({
  hints,
  state,
}: {
  hints: readonly HintText[];
  state: "default" | "hover" | "focus";
}): ReactNode {
  return (
    <Forced state={state}>
      <div className="hint-sample screen-area">
        <ReactHints
          hints={hints}
          onClose={ignore}
          onShown={ignore}
          over={null}
        />
        <p className="hint-sample-under">
          Tekst pod ramką, zmyślony na tej stronie.
        </p>
      </div>
    </Forced>
  );
}

export function HintsSection() {
  return (
    <Section title="Podpowiedź samouczka">
      <div className="sample-panel hint-samples">
        <figure className="hint-figure">
          <HintSample hints={ONE} state="default" />
          <figcaption>W spoczynku</figcaption>
        </figure>
        <figure className="hint-figure">
          <HintSample hints={TWO} state="default" />
          <figcaption>Dwie podpowiedzi w jednym stosie</figcaption>
        </figure>
        <figure className="hint-figure">
          <HintSample hints={ONE} state="hover" />
          <figcaption>„✕” pod kursorem</figcaption>
        </figure>
        <figure className="hint-figure">
          <HintSample hints={ONE} state="focus" />
          <figcaption>„✕” przy fokusie</figcaption>
        </figure>
        <p className="hint-reasons">
          {reason(
            "Wyłączony: ramka nie jest przyciskiem i nie ma stanu wyłączenia; jej „✕” jest poza zasięgiem, gdy okno reguły albo grupy reguł zakrywa go w całości, więc wtedy nie widać go i nie ma wyglądu wyłączenia; zakryty tylko w części zostaje w zasięgu (D-482).",
          )}{" "}
          {reason("Błąd: nie dotyczy, ramka nie ma wpisu.")}{" "}
          {reason(
            "Pusty: nie dotyczy, ramka nie stoi bez tekstu i nie ma listy.",
          )}{" "}
          {reason("Ładowanie: nie dotyczy, ramka nie czeka na serwer.")}
        </p>
      </div>
    </Section>
  );
}
