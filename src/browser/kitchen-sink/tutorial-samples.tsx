/**
 * The group of the kitchen-sink page that shows the tutorial's shared controls (D-45, D-501, D-482): the step of a first
 * visit with „Pomiń” and „Dalej”, the last one with „Rozumiem”, the step of a later moment and the step of the animation
 * of the pick with „Pokaż jeszcze raz”, each in the React form of `react-tutorial-step.tsx`, and the window with one main
 * button, with a secondary action, with a picture, with a drawing and with numbered points and a note, each in the React form of
 * `react-tutorial-window.tsx`. Texts and pictures are made up here. A step and a window dim the whole page while they
 * stand, so the page shows one of them at a time, chosen by a button each beside a made-up element they light up. The
 * buttons of a step, which the page cannot hold in hover or focus, stand in the wrappers of `sample-parts.tsx`.
 */
import { useState, type ReactNode } from "react";
import type { HintText } from "../sim/data/hints.js";
import { ReactButton } from "../view/controls/react-button.js";
import {
  ReactTutorialStep,
  type StepButton,
} from "../view/controls/react-tutorial-step.js";
import { ReactTutorialWindow } from "../view/controls/react-tutorial-window.js";
import { Forced, ICONS, reason, Section } from "./sample-parts.js";
import { GameIcon } from "../view/controls/react-game-icon.js";

/** A made-up text of a step or a window: one word in each role the data give, the rest as plain text. */
const TEXT: HintText = [
  { text: "Zmyślony tekst, w którym jedno słowo ma " },
  { text: "wyróżnienie", role: "strong" },
  { text: " i jedno ma " },
  { text: "ostrzeżenie", role: "warning" },
  { text: "." },
];

/** A step of the sample page: its heading, its buttons, and whether it stands at a later moment (D-482). */
type StepSample = {
  id: string;
  name: string;
  heading: string;
  later: boolean;
  skip?: string;
  beside?: string;
  main: string;
};

const STEPS: readonly StepSample[] = [
  {
    id: "first",
    name: "Krok pierwszej wizyty",
    heading: "Samouczek · 1 z 3",
    later: false,
    skip: "Pomiń",
    main: "Dalej",
  },
  {
    id: "last",
    name: "Ostatni krok pierwszej wizyty",
    heading: "Samouczek · 3 z 3",
    later: false,
    skip: "Pomiń",
    main: "Rozumiem",
  },
  {
    id: "later",
    name: "Krok późniejszej chwili",
    heading: "Podpowiedź",
    later: true,
    main: "Rozumiem",
  },
  {
    id: "animation",
    name: "Krok animacji wyboru",
    heading: "Podpowiedź",
    later: true,
    beside: "Pokaż jeszcze raz",
    main: "Rozumiem",
  },
];

/** Made-up points „po co” of a window, the first opening with a word in `strong`, and a note under them. */
const POINTS: readonly HintText[] = [
  [
    { text: "Zmyślony pierwszy punkt.", role: "strong" },
    { text: " Dalszy tekst pierwszego punktu, dłuższy niż jeden wiersz." },
  ],
  [{ text: "Zmyślony drugi punkt." }],
  [{ text: "Zmyślony trzeci punkt." }],
];
const NOTE: HintText = [{ text: "Zmyślony dopisek pod punktami." }];

/** A window of the sample page: what it shows besides its title, and its buttons. */
type WindowSample = {
  id: string;
  name: string;
  skip?: string;
  picture: boolean;
  drawing: boolean;
  /** Numbered points with a note under them in place of the text. */
  points: boolean;
  main: string;
};

const WINDOWS: readonly WindowSample[] = [
  {
    id: "main",
    name: "Okno z jednym przyciskiem",
    picture: false,
    drawing: false,
    points: false,
    main: "Przejdź dalej",
  },
  {
    id: "secondary",
    name: "Okno z działaniem pobocznym",
    skip: "Pomiń samouczek",
    picture: false,
    drawing: false,
    points: false,
    main: "Przejdź dalej",
  },
  {
    id: "picture",
    name: "Okno z obrazem",
    picture: true,
    drawing: false,
    points: false,
    main: "Przejdź dalej",
  },
  {
    id: "drawing",
    name: "Okno z rysunkiem",
    picture: false,
    drawing: true,
    points: false,
    main: "Przejdź dalej",
  },
  {
    id: "points",
    name: "Okno z punktami i dopiskiem",
    picture: false,
    drawing: false,
    points: true,
    main: "Przejdź dalej",
  },
];

/** The made-up picture at the top of a window: a block of the size the game's picture has, in a plain role. */
function SamplePicture(): ReactNode {
  return <div className="sample-tutorial-picture" />;
}

/** The made-up drawing under the title of a window: two icons of the resources, drawn as the game draws them. */
function SampleDrawing(): ReactNode {
  return (
    <span className="sample-tutorial-drawing">
      <GameIcon icon={ICONS[0] ?? ""} />
      <GameIcon icon={ICONS[1] ?? ""} />
    </span>
  );
}

/** The step or the window of `id`, lit on `anchor`, which closes at `close`. */
function sampleOf(
  id: string,
  anchor: HTMLElement,
  close: () => void,
): ReactNode {
  const step = STEPS.find((sample) => sample.id === id);
  if (step !== undefined) {
    const skip: StepButton | undefined =
      step.skip === undefined
        ? undefined
        : { label: step.skip, onClick: close };
    // „Pokaż jeszcze raz” replays the animation of the pick, which the sample does not play.
    const beside: StepButton | undefined =
      step.beside === undefined
        ? undefined
        : { label: step.beside, onClick: () => {} };
    return (
      <ReactTutorialStep
        key={id}
        element={anchor}
        later={step.later}
        heading={step.heading}
        title="Zmyślony tytuł kroku"
        text={TEXT}
        skip={skip}
        beside={beside}
        main={{ label: step.main, onClick: close }}
      />
    );
  }
  const windowSample = WINDOWS.find((sample) => sample.id === id);
  if (windowSample === undefined) return null;
  const skip: StepButton | undefined =
    windowSample.skip === undefined
      ? undefined
      : { label: windowSample.skip, onClick: close };
  return (
    <ReactTutorialWindow
      key={id}
      home={anchor}
      heading="Nowa część gry"
      title="Zmyślony tytuł okna"
      text={windowSample.points ? undefined : TEXT}
      points={windowSample.points ? POINTS : undefined}
      note={windowSample.points ? NOTE : undefined}
      picture={windowSample.picture ? <SamplePicture /> : undefined}
      drawing={windowSample.drawing ? <SampleDrawing /> : undefined}
      skip={skip}
      main={{ label: windowSample.main, onClick: close }}
    />
  );
}

/** The tutorial's samples: the chooser, the element the step lights up, the buttons in hover and focus, and the reasons. */
export function TutorialSection() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [shown, setShown] = useState<string | null>(null);
  const close = (): void => setShown(null);
  const choices = [...STEPS, ...WINDOWS];
  return (
    <Section title="Samouczek">
      <div className="tutorial-samples">
        <div className="tutorial-sample-anchor" ref={setAnchor}>
          <ReactButton text="Zmyślony element" />
        </div>
        <div className="tutorial-sample-choices">
          {choices.map((choice) => (
            <ReactButton
              key={choice.id}
              text={choice.name}
              selected={shown === choice.id}
              onClick={() => setShown(choice.id)}
            />
          ))}
        </div>
      </div>
      <p>
        Każdy krok i okno przyciemnia całą stronę, więc pokazuje się jeden
        naraz: wybierz go przyciskiem. Klawisz Escape zamyka krok późniejszej
        chwili, a krok pierwszej wizyty i okno go nie zamykają.
      </p>
      <h3 className="sample-subhead">
        Przyciski kroku pod kursorem i przy fokusie
      </h3>
      <div className="tutorial-sample-buttons">
        <FigureButton state="hover" kind="secondary" text="Pomiń" />
        <FigureButton state="focus" kind="secondary" text="Pomiń" />
        <FigureButton state="hover" kind="main" text="Dalej" />
        <FigureButton state="focus" kind="main" text="Dalej" />
        <FigureButton state="hover" kind="plain" text="Pokaż jeszcze raz" />
        <FigureButton state="focus" kind="plain" text="Pokaż jeszcze raz" />
      </div>
      <h3 className="sample-subhead">Stany, które krok i okno nie mają</h3>
      <p className="tutorial-sample-reasons">
        {reason(
          "Krok i okno nie mają stanu wyłączonego: ich przyciski zawsze prowadzą dalej albo zamykają krok albo okno.",
        )}
        {reason(
          "Krok i okno nie mają wpisu ani listy, więc nie mają stanu błędnego ani pustego.",
        )}
        {reason(
          "Krok i okno nie czekają na serwer, więc nie mają stanu oczekiwania.",
        )}
      </p>
      {anchor !== null && shown !== null
        ? sampleOf(shown, anchor, close)
        : null}
    </Section>
  );
}

/** A button of a step in its state, drawn in the wrapper that holds hover or focus for the page (D-45). */
function FigureButton({
  state,
  kind,
  text,
}: {
  state: "hover" | "focus";
  kind: "main" | "secondary" | "plain";
  text: string;
}) {
  return (
    <Forced state={state}>
      {kind === "plain" ? (
        <ReactButton text={text} />
      ) : (
        <ReactButton kind={kind} text={text} />
      )}
    </Forced>
  );
}
