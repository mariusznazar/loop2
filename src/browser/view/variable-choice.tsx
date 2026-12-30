/**
 * The choice of what becomes a variable of a function (D-1207), on the rules of the function: before a
 * function is made of a rule group (D-1142) and in a finished one (D-1204). It holds the choice until the
 * player makes it or gives up, so nothing of the game changes before that. Nothing runs when the module is
 * imported.
 */
import { useId, useLayoutEffect, useRef, useState } from "react";
import { programConditionDef } from "../sim/camp-programs.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { conditionName, targetName } from "../sim/element-words.js";
import { MOST_VARIABLES } from "../sim/function-variables.js";
import type { FunctionContent } from "../sim/program-check.js";
import type {
  FunctionVariable,
  ProgramKind,
  ProgramRule,
  VariableId,
} from "../sim/types.js";
import {
  choiceRefusal,
  partAt,
  placesToChoose,
  valueIn,
  variableAt,
  variableName,
  withChoiceTakenBack,
  withMarkAt,
  withVariableChosen,
  type ValuePlace,
} from "../sim/variable-edits.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactTextField } from "./controls/react-text-field.js";
import { useProgramKind } from "./program-kind.js";
import { RuleEditingBar, RuleEditingSection } from "./rule-editing.js";
import { editingKeyDown } from "./rule-panel-edits.js";
import { SentenceParts } from "./rule-row.js";
import {
  actionParts,
  conditionParts,
  type SentencePiece,
} from "./rule-sentence.js";
import { numberWords } from "./variable-words.js";

/** What the player is to do; „dziesięć” here and in the sentence below is `MOST_VARIABLES`. */
const CHOICE_SENTENCE =
  "Kliknij w regułach to, co ma się zmieniać przy każdym użyciu funkcji. Najwyżej dziesięć. Bez wyboru funkcja działa zawsze tak samo.";

const LIMIT_SENTENCE =
  "Funkcja ma już dziesięć zmiennych, więc nie da się wybrać kolejnej.";

/** Why a name typed for a variable may not stand (D-1200). */
export const VARIABLE_NAME_MESSAGES = {
  empty: "Wpisz nazwę zmiennej.",
  taken: "Zmienna o tej nazwie już istnieje.",
} as const;

/** The key of a place, the same before and after a click, so that its button stays and keeps the focus. */
function placeKey({ ruleId, at, of, nth = 0 }: ValuePlace): string {
  return `${ruleId}:${String(at)}:${of}:${nth}`;
}

/** What the rules hold at `place`, under a variable too: „Jagoda”, or „3” and apart from it the unit after it, „ szt.”. */
function plainWords(
  { rules }: FunctionContent,
  place: ValuePlace,
  programKind: ProgramKind,
): { value: string; unit: string } {
  const part = partAt(rules, place);
  if (place.of === "number" && "value" in part)
    return numberWords(part.value, part.kind, programKind);
  const thing = valueIn(part, "thing", place.nth) as ItemId | undefined;
  return {
    value: thing === undefined ? "" : targetName(ITEMS[thing].name),
    unit: "",
  };
}

type DrawnPiece = { piece: SentencePiece; place?: ValuePlace };

/**
 * The words of `rule`, a rule of the content `before` the choice, in pieces: a piece of its own for each
 * place the player may choose, with the plain words there or the name `content` gives the variable. The
 * sentence of a rule parts its words at the marks of variables alone, so each such place carries a mark
 * here, numbered below zero, where no variable has a number.
 */
function drawnRule(
  rule: ProgramRule,
  content: FunctionContent,
  programKind: ProgramKind,
): DrawnPiece[] {
  const places = placesToChoose({ rules: [rule] });
  const marked = places.reduce(
    (made, place, index) => withMarkAt([made], place, -1 - index)[0],
    rule,
  );
  const nameOf = (id: VariableId | undefined) =>
    content.variables?.find((each) => each.id === id)?.name.trim();
  const drawn = new Map<SentencePiece, ValuePlace>();
  const show = (id: VariableId | undefined): SentencePiece | undefined => {
    if (id === undefined) return undefined;
    const place = places[-1 - id];
    if (place === undefined)
      return { text: nameOf(id) ?? "", gone: false, variable: "name" };
    const chosen = variableAt(content.rules, place);
    const { value, unit } = plainWords(content, place, programKind);
    const piece: SentencePiece =
      chosen === undefined
        ? { text: `${value}${unit}`, gone: false, variable: "value" }
        : // While its name is blank, the value stands there, so that the place can still be clicked.
          { text: nameOf(chosen) || value, gone: false, variable: "name" };
    drawn.set(piece, place);
    return piece;
  };
  return [
    ...conditionParts(marked.condition, programKind, show),
    { text: " → ", gone: false },
    ...actionParts(marked.action, show),
  ].map((piece) => {
    const place = drawn.get(piece);
    return place === undefined ? { piece } : { piece, place };
  });
}

/** What the variable chosen at `place` stands for: „Jagoda”, or „Zapas · Jagoda, 3 szt.” (D-1207). */
function standsFor(
  before: FunctionContent,
  place: ValuePlace,
  programKind: ProgramKind,
): string {
  const { value, unit } = plainWords(before, place, programKind);
  const part = partAt(before.rules, place);
  if (place.of === "thing" || !("value" in part)) return value;
  const about: ValuePlace = { ...place, of: "thing" };
  // A thing that is a variable of the finished function stands under its name here too.
  const variable = variableAt(before.rules, about);
  const name =
    before.variables?.find((each) => each.id === variable)?.name ??
    plainWords(before, about, programKind).value;
  const { label } = programConditionDef(programKind, part.kind);
  const head = conditionName({
    label,
    ...(name !== "" && { target: { name, joint: "·" } }),
  });
  return `${head}, ${value}${unit}`;
}

/** `content` with the names without the white space round them, as they are compared and kept. */
function withTrimmedNames(content: FunctionContent): FunctionContent {
  if (content.variables === undefined) return content;
  return {
    ...content,
    variables: content.variables.map((each) => ({
      ...each,
      name: each.name.trim(),
    })),
  };
}

/** The rules of the function, each on a row with its number, with a button at each place to choose. */
function ChoiceRules({
  before,
  content,
  onPlace,
}: {
  before: FunctionContent;
  content: FunctionContent;
  onPlace: (place: ValuePlace) => void;
}) {
  const programKind = useProgramKind();
  const full = choiceRefusal(content) === "tooMany";
  return (
    <ol className="variable-choice-rules">
      {before.rules.map((rule, index) => (
        <li className="variable-choice-rule" key={rule.id}>
          <span className="variable-choice-number">{index + 1}</span>
          <p className="variable-choice-words">
            {drawnRule(rule, content, programKind).map(
              ({ piece, place }, at) => {
                if (place === undefined)
                  return <SentenceParts key={at} pieces={[piece]} />;
                const key = placeKey(place);
                const chosen = piece.variable === "name";
                return (
                  <span
                    className={
                      chosen
                        ? "variable-choice-place chosen"
                        : "variable-choice-place"
                    }
                    data-place={key}
                    key={key}
                  >
                    <ReactButton
                      text={piece.text}
                      selected={chosen}
                      disabled={full && !chosen}
                      onClick={() => onPlace(place)}
                    />
                  </span>
                );
              },
            )}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** The field for the name of a chosen variable, labelled with what it stands for, and „Cofnij wybór”. */
function ChosenVariable({
  variable,
  words,
  error,
  onName,
  onTakeBack,
}: {
  variable: FunctionVariable;
  words: string;
  error: string | null;
  onName: (name: string) => void;
  onTakeBack: () => void;
}) {
  return (
    <li className="variable-choice-field">
      <span className="variable-choice-label">
        {"Nazwa dla: "}
        <strong>{words}</strong>
      </span>
      <ReactTextField
        label={`Nazwa dla: ${words}`}
        value={variable.name}
        error={error}
        onChange={(event) => onName(event.target.value)}
      />
      <ReactButton
        text="Cofnij wybór"
        label={`Cofnij wybór: ${words}`}
        onClick={onTakeBack}
      />
    </li>
  );
}

export type VariableChoiceProps = {
  /**
   * The content the choosing begins on: a finished function's, or `groupContent` of the group a new one is
   * made of. It is read when the choice opens; a later one changes nothing of what the player has chosen.
   */
  before: FunctionContent;
  /** Where the button of the bar leads back to, after „← ”. */
  back: "Grupa" | "Funkcja";
  /** The words of the bar: „Nowa funkcja „{nazwa}””. */
  title: string;
  /** The words of the main button: „Utwórz funkcję”. */
  make: string;
  /** Takes the content with the chosen variables; with none chosen, the content given. */
  onMake: (content: FunctionContent) => void;
  /** „Anuluj”, the button of the bar and Escape. */
  onGiveUp: () => void;
};

/** The choice of what becomes a variable; see the head of this module. */
export function VariableChoice({
  before: given,
  back,
  title,
  make,
  onMake,
  onGiveUp,
}: VariableChoiceProps) {
  const programKind = useProgramKind();
  const [before] = useState(given);
  // The names stand here as typed, so that a space at the end is not lost while the player types on.
  const [typed, setTyped] = useState(given);
  const content = withTrimmedNames(typed);
  const own = useRef<HTMLElement>(null);
  const titleId = useId();
  // The place „Cofnij wybór” gives the focus to, since the button goes with its row.
  const pendingPlace = useRef<string | null>(null);

  // The button that opened the choice is gone, so the focus comes here.
  useLayoutEffect(() => {
    own.current?.querySelector("button")?.focus();
  }, []);
  useLayoutEffect(() => {
    const key = pendingPlace.current;
    pendingPlace.current = null;
    if (key !== null)
      own.current
        ?.querySelector<HTMLElement>(`[data-place="${key}"] > button`)
        ?.focus();
  });

  const places = placesToChoose(before);
  const chosen = (typed.variables ?? []).flatMap((variable) => {
    if (before.variables?.some((each) => each.id === variable.id)) return [];
    const place = places.find(
      (each) => variableAt(content.rules, each) === variable.id,
    );
    if (place === undefined) return [];
    const checked = variableName(content, variable.id, variable.name);
    const error = checked.ok ? null : VARIABLE_NAME_MESSAGES[checked.reason];
    return [{ variable, place, error }];
  });

  const onPlace = (place: ValuePlace): void => {
    const id = variableAt(content.rules, place);
    setTyped(
      id === undefined
        ? withVariableChosen(content, place)
        : withChoiceTakenBack(content, id, before),
    );
  };
  const rename = (id: VariableId, name: string): void =>
    setTyped({
      ...typed,
      variables: (typed.variables ?? []).map((each) =>
        each.id === id ? { ...each, name } : each,
      ),
    });

  return (
    <section
      className="rule-panel"
      ref={own}
      aria-labelledby={titleId}
      onKeyDown={editingKeyDown(own, onGiveUp)}
    >
      <RuleEditingBar
        crumbId={titleId}
        crumb={title}
        back={back}
        onBack={onGiveUp}
      />
      <p className="variable-choice-sentence">{CHOICE_SENTENCE}</p>
      <ChoiceRules before={before} content={content} onPlace={onPlace} />
      <RuleEditingSection
        heading={`Wybrane zmienne: ${content.variables?.length ?? 0} z ${MOST_VARIABLES}`}
      >
        {choiceRefusal(content) === "tooMany" ? (
          <p className="rule-panel-explain">{LIMIT_SENTENCE}</p>
        ) : null}
        {chosen.length === 0 ? null : (
          <ul className="variable-choice-fields">
            {chosen.map(({ variable, place, error }) => (
              <ChosenVariable
                key={variable.id}
                variable={variable}
                words={standsFor(before, place, programKind)}
                error={error}
                onName={(name) => rename(variable.id, name)}
                onTakeBack={() => {
                  pendingPlace.current = placeKey(place);
                  onPlace(place);
                }}
              />
            ))}
          </ul>
        )}
      </RuleEditingSection>
      <div className="rule-panel-bottom">
        <ReactButton text="Anuluj" onClick={onGiveUp} />
        <ReactButton
          text={make}
          kind="main"
          disabled={chosen.some(({ error }) => error !== null)}
          onClick={() => onMake(content)}
        />
      </div>
    </section>
  );
}
