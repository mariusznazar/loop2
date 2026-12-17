/**
 * The group of the kitchen-sink page that shows the shared controls of the screen of a map run
 * that stand in no table of `control-samples.tsx` (D-45, D-501, D-276): the switch of joined buttons, with
 * each of its buttons in force in turn, the button „⋯” with its menu, closed and open, with the
 * warning in the menu and without it, the tab with a description under its name, chosen and not, and
 * the badge of an item, with a name alone, with a count,
 * with the words of wear and with a text longer than its line in a box 360 px wide, each in the
 * seven states of the styleguide's rule "States of shared controls" or with the reason the state does
 * not apply. Each is drawn from its React form (D-269), with made-up values. Like every module of the
 * page, it stands in `src/browser/kitchen-sink/`, so nothing of it is compiled into what
 * `npm run build` writes.
 */
import { useState } from "react";
import type { ReactNode } from "react";
import { RESOURCES } from "../sim/data/resources.js";
import { ReactItemBadge } from "../view/controls/react-item-badge.js";
import { ReactButton } from "../view/controls/react-button.js";
import { ReactJoinedSwitch } from "../view/controls/react-joined-switch.js";
import { ReactMoreMenu } from "../view/controls/react-more-menu.js";
import { ReactTabBar } from "../view/controls/react-tab-bar.js";
import type { MoreMenuItem } from "../view/controls/react-more-menu.js";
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
  switchError: "Nie dotyczy: przełącznik nie ma niepoprawnej wartości.",
  switchEmpty: "Nie dotyczy: przełącznik nie ma pozycji ani wpisu.",
  switchLoading: "Nie dotyczy: przełącznik nie czeka na serwer.",
  switchEach:
    "Nie dotyczy: ten wiersz pokazuje tylko, który przycisk stoi w mocy; pozostałe stany stoją w wierszu wyżej.",
  moreDisabled:
    "Nie dotyczy: ekran nie wyłącza „⋯”; lista czynności, którą ekran trzyma zamkniętą, zostawia przycisk w zwykłym wyglądzie.",
  moreError: "Nie dotyczy: „⋯” nie ma niepoprawnej wartości.",
  moreEmpty:
    "Nie dotyczy: „⋯” nie ma pozycji ani wpisu, czynności na liście daje ekran.",
  moreLoading: "Nie dotyczy: „⋯” nie czeka na serwer.",
  moreOpenState:
    "Nie dotyczy osobno: otwarta lista stoi w kolumnie zwykłego stanu, a stany „⋯” stoją w wierszach zamkniętych; stany czynności na liście to stany wspólnego przycisku.",
  tabLoading: "Nie dotyczy: zakładka nie czeka na serwer.",
  tabError: "Nie dotyczy: zakładka nie ma wpisu.",
  tabEmpty: "Nie dotyczy: zakładka nie ma listy ani wpisu.",
  badgeFocus:
    "Nie dotyczy: plakietki się nie klika, więc klawiatura jej nie zatrzymuje.",
  badgeDisabled:
    "Nie dotyczy: plakietki się nie klika, więc nie ma czego wyłączyć.",
  badgeError: "Nie dotyczy: plakietka nie ma wpisu.",
  badgeEmpty: "Nie dotyczy: plakietka nie ma listy i zawsze niesie nazwę.",
  badgeLoading: "Nie dotyczy: plakietka nie czeka na serwer.",
  badgeLongHover:
    "Nie dotyczy osobno: pod kursorem plakietka się nie zmienia, co pokazują wiersze wyżej.",
} as const;

/** The options of the switch: the five values of the pace, made up as the game's. */
const PACE_OPTIONS = [
  { value: 1, text: "1×" },
  { value: 2, text: "2×" },
  { value: 4, text: "4×" },
  { value: 8, text: "8×" },
  { value: 16, text: "16×" },
] as const;

/** The value in force of the sample that is shown in each state: the third button. */
const STATE_VALUE = 4;

/**
 * The switch of joined buttons keeping its value as a screen would, so a click moves the button in
 * force. The sample under the pointer and the sample at the focus stand in a wrapper, which
 * `kitchen-sink.css` reads: the second button stands under the pointer, and each button at the focus.
 */
function SwitchSample({
  value,
  state,
}: {
  value: number;
  state: State;
}): ReactNode {
  const [held, setHeld] = useState(value);
  return (
    <Forced state={state}>
      <ReactJoinedSwitch
        label="Tempo"
        options={PACE_OPTIONS}
        value={held}
        disabled={state === "disabled"}
        onChoose={setHeld}
      />
    </Forced>
  );
}

/** The switch in a state, or the reason the state does not apply. */
function switchSample(state: State): ReactNode {
  if (state === "error") return reason(NOT_APPLYING.switchError);
  if (state === "empty") return reason(NOT_APPLYING.switchEmpty);
  if (state === "loading") return reason(NOT_APPLYING.switchLoading);
  return <SwitchSample value={STATE_VALUE} state={state} />;
}

/** The switch once for each of its buttons in force, one under another, at rest. */
function switchEachSample(state: State): ReactNode {
  if (state !== "default") return reason(NOT_APPLYING.switchEach);
  return (
    <div className="sample-switch-stack">
      {PACE_OPTIONS.map(({ value }) => (
        <SwitchSample key={value} value={value} state="default" />
      ))}
    </div>
  );
}

/** What the sample menu holds: „Restart”, the warning of a cut plan when `warned`, and „Zakończ”. */
function moreItems(warned: boolean): readonly MoreMenuItem[] {
  const restart: MoreMenuItem = {
    kind: "action",
    key: "restart",
    text: "Restart",
    onPick: () => {},
  };
  const warning: MoreMenuItem = {
    kind: "line",
    key: "cut",
    text: "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 12 sztuk.",
    warning: true,
  };
  const end: MoreMenuItem = {
    kind: "action",
    key: "end",
    text: "Zakończ",
    destructive: true,
    onPick: () => {},
  };
  return warned ? [restart, warning, end] : [restart, end];
}

/** The closed button „⋯” in a state, from its React form; the warning in its menu shows nothing on it. */
function moreClosedSample(warned: boolean) {
  return (state: State): ReactNode => {
    if (state === "disabled") return reason(NOT_APPLYING.moreDisabled);
    if (state === "error") return reason(NOT_APPLYING.moreError);
    if (state === "empty") return reason(NOT_APPLYING.moreEmpty);
    if (state === "loading") return reason(NOT_APPLYING.moreLoading);
    return (
      <Forced state={state}>
        <ReactMoreMenu items={moreItems(warned)} />
      </Forced>
    );
  };
}

/**
 * The menu „⋯” open. Its React form opens on a click and closes on a click outside it, so a second
 * open menu on the page would close the first at the click that opens it, and a sample that stood
 * open only until the next click would show nothing; the sample draws what the form draws when it
 * stands open, from the shared button, with the classes the stylesheet reads, as the part of the menu
 * „Konto” is drawn on this page (`account-samples.tsx`). The buttons do nothing.
 */
function moreOpenSample(warned: boolean) {
  return (state: State): ReactNode => {
    if (state !== "default") return reason(NOT_APPLYING.moreOpenState);
    return (
      <div className="sample-more-open">
        <div className="more-menu">
          <ReactButton text="⋯" label="Więcej" expanded={true} />
          <div className="more-menu-block">
            {moreItems(warned).map((item) =>
              item.kind === "line" ? (
                <p
                  key={item.key}
                  className={
                    item.warning === true
                      ? "more-menu-line warning"
                      : "more-menu-line"
                  }
                >
                  {item.text}
                </p>
              ) : (
                <ReactButton
                  key={item.key}
                  text={item.text}
                  kind={item.destructive === true ? "destructive" : undefined}
                />
              ),
            )}
          </div>
        </div>
      </div>
    );
  };
}

/**
 * A tab with a description under its name (D-276), chosen or not, in a bar of its own, which alone
 * holds tabs; a counter stands before the description on the chosen one.
 */
function tabDescriptionSample(chosen: boolean) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.tabError);
    if (state === "empty") return reason(NOT_APPLYING.tabEmpty);
    if (state === "loading") return reason(NOT_APPLYING.tabLoading);
    return (
      <Forced state={state}>
        <ReactTabBar
          onPanel
          tabs={[
            {
              key: "sample",
              text: chosen ? "Kronika" : "Teren",
              counter: chosen
                ? { text: "+2 nowe", description: "dziennik wyprawy" }
                : { description: "tabela odkrytych kafelków" },
            },
          ]}
          chosen={chosen ? "sample" : ""}
          disabled={state === "disabled"}
          onPick={() => {}}
        />
      </Forced>
    );
  };
}

/** The file name of the icon a badge sample draws, the first resource's, never named here (D-18). */
const BADGE_ICON = Object.values(RESOURCES)[0].icon;

/**
 * A badge with the given text in a state. Nothing clicks it, so the state under the pointer shows it
 * as it stands at rest, and the others do not apply; a `wide` badge stands in a box 360 px wide, the
 * page area of the phone layout, and shows only its resting look.
 */
function badgeSample(text: string, wide: boolean) {
  return (state: State): ReactNode => {
    if (state === "focus") return reason(NOT_APPLYING.badgeFocus);
    if (state === "disabled") return reason(NOT_APPLYING.badgeDisabled);
    if (state === "error") return reason(NOT_APPLYING.badgeError);
    if (state === "empty") return reason(NOT_APPLYING.badgeEmpty);
    if (state === "loading") return reason(NOT_APPLYING.badgeLoading);
    if (wide && state === "hover") return reason(NOT_APPLYING.badgeLongHover);
    const badge = <ReactItemBadge icon={BADGE_ICON} text={text} />;
    return wide ? (
      <div className="sample-badge-box">{badge}</div>
    ) : (
      <Forced state={state}>{badge}</Forced>
    );
  };
}

/** The rows of the table: a name and the sample of the control in each state. */
const CONTROLS: readonly (readonly [string, (state: State) => ReactNode])[] = [
  ["Przełącznik złączonych przycisków", switchSample],
  ["Przełącznik z każdym przyciskiem w mocy", switchEachSample],
  [
    "Przycisk „⋯” zamknięty, z ostrzeżeniem na liście czynności",
    moreClosedSample(true),
  ],
  [
    "Przycisk „⋯” zamknięty, bez ostrzeżenia na liście czynności",
    moreClosedSample(false),
  ],
  [
    "Przycisk „⋯” z listą czynności otwartą, z ostrzeżeniem",
    moreOpenSample(true),
  ],
  [
    "Przycisk „⋯” z listą czynności otwartą, bez ostrzeżenia",
    moreOpenSample(false),
  ],
  ["Zakładka niewybrana z opisem pod nazwą", tabDescriptionSample(false)],
  ["Zakładka wybrana z licznikiem i opisem", tabDescriptionSample(true)],
  ["Plakietka przedmiotu z samą nazwą", badgeSample("Patyk", false)],
  ["Plakietka przedmiotu z liczbą", badgeSample("Patyk 3", false)],
  [
    "Plakietka przedmiotu ze słowami zużycia",
    badgeSample("Tłuk — 14/20 ciosów", false),
  ],
  [
    "Plakietka przedmiotu z napisem dłuższym niż wiersz",
    badgeSample(
      "Siekiera kamienna — na ramieniu, zużycie 12/40 ciosów, naostrz ją przed następną wyprawą po drewno",
      true,
    ),
  ],
];

export function RunControlsSection() {
  return (
    <Section title="Przełącznik złączonych przycisków, przycisk „⋯” z listą czynności, zakładka z opisem i plakietka przedmiotu w stanach">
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
    </Section>
  );
}
