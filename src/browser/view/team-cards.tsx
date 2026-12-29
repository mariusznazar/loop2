/**
 * The cards of the tab „Drużyna” of Siedziba (D-280, D-446, D-447, D-39, D-246, D-44, D-51, D-52): the card
 * of a character, with its picture and name, the dot and the line of what it does, at a waiting character
 * the lines of what it waits for, the lines of the report in it and, at its foot, the button that fits its state; and the tile „+ nowa postać” that ends the cards
 * and opens the field of a new name in its place. The screen, `headquarters.tsx`, places them in its grid
 * and holds the plaque of the resurrection above them. The texts come from the pure functions of
 * `team-lines.ts`, `waiting-lines.ts`, `character-status.ts` and `away-report.ts`, and every name of the game's content from
 * the data. Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, RefObject } from "react";
import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
  archetypeNote,
  type ArchetypeId,
} from "../sim/data/archetypes.js";
import { characterName } from "../sim/game.js";
import type { Character, CharacterId, GameState } from "../sim/types.js";
import { reportLinesOf } from "./away-report.js";
import { CharacterPortrait } from "./character-portrait.js";
import { inCamp, statusLine } from "./character-status.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactPickCell } from "./controls/react-pick-cell.js";
import { ReactTextField } from "./controls/react-text-field.js";
import { screenAddress } from "./screen-address.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import { generationLabel, loopLine, stoppedLoopLine } from "./team-lines.js";
import { waitedLines, waitingLoopLine } from "./waiting-lines.js";

/** The message under the name field when the name typed is empty once trimmed. */
export const EMPTY_NAME_MESSAGE = "Wpisz imię postaci.";

/** The icon of an archetype, drawn as a mask in the colour of the text beside it (D-43). */
function ArchetypeIcon({ icon }: { icon: string }) {
  return (
    <span
      className="icon-mask"
      aria-hidden="true"
      style={{ "--icon": `url("/icons/${icon}.svg")` } as CSSProperties}
    />
  );
}

type CardProps = {
  character: Character;
  state: GameState;
  /** The real moment of the clock's last reading, to which the time waited counts (D-244). */
  nowMs: number;
  /** The card carries the mark of „Wybierz mapę →” for the step of the first visit (D-482). */
  pickMark?: boolean;
  onStop: (characterId: CharacterId) => void;
  onTake: (characterId: CharacterId) => void;
};

/** What a part of a card needs: the character, the game state and the link of the card, which takes the focus. */
type PartProps = {
  character: Character;
  state: GameState;
  name: RefObject<HTMLAnchorElement | null>;
};

/**
 * What the character does, under its name (D-447, D-244, D-245): the dot „●” and the line — the camp line
 * of `campLine` for a character in the camp („W obozie”, followed by the action under way, the thing being
 * made, the reason the work stands, or hunger alone), „Przejście: …” or the line of its earning loop — with
 * „Zatrzymaj” under the line of an earning loop. A character whose loop waits is in the camp and has both:
 * the line of the loop with the time waited and, under it and „Zatrzymaj”, the lines of what it waits for
 * (D-244) and the camp line. The dot stands in `positive` while
 * the character is not in the camp, and hides from a reader of the screen, since the line names the state.
 */
function CardStatus({
  character,
  state,
  nowMs,
  name,
  onStop,
}: PartProps & {
  nowMs: number;
  onStop: (characterId: CharacterId) => void;
}) {
  const stop = useRef<HTMLButtonElement>(null);
  const status = statusLine(state, character.id);
  const loop = state.loops[character.id];
  const stateLine =
    status === null ? null : <p className="team-member-state">{status}</p>;
  // A waiting character has both lines: the loop's beside the dot, the camp's under the button.
  const campLineUnderLoop = loop !== undefined;
  const stoppedPractice =
    loop === undefined ? state.stoppedLoops[character.id] : undefined;
  return (
    <div className="team-member-status">
      <div className="team-member-doing">
        <span className="team-member-dot" aria-hidden="true">
          ●
        </span>
        {campLineUnderLoop ? null : stateLine}
        {loop === undefined ? null : (
          <p className="team-member-loop">
            {waitingLoopLine(loop, nowMs) ?? loopLine(loop)}
          </p>
        )}
      </div>
      {loop === undefined ? null : (
        <ReactButton
          text="Zatrzymaj"
          kind="destructive"
          label={`Zatrzymaj: ${character.name}`}
          buttonRef={stop}
          onClick={() => {
            onStop(character.id);
            // The stop removes the button, which then has no element to keep: the focus moves on to
            // the card's link, while a refused stop leaves the button, and its focus, where they stand.
            if (stop.current === null) name.current?.focus();
          }}
        />
      )}
      <CardWaited state={state} characterId={character.id} />
      {campLineUnderLoop ? stateLine : null}
      {stoppedPractice === undefined ? null : (
        <p className="team-member-stopped">
          {stoppedLoopLine(stoppedPractice)}
        </p>
      )}
    </div>
  );
}

/** What a waiting character waits for, a line for each thing with the hint on the camp's use (D-244). */
function CardWaited({
  state,
  characterId,
}: {
  state: GameState;
  characterId: CharacterId;
}) {
  const lines = waitedLines(state, characterId);
  if (lines.length === 0) return null;
  return (
    <ul className="team-member-waited">
      {lines.map(({ text, warning, hint }) => (
        <li key={text} className={warning ? "warning" : undefined}>
          <span className="team-member-waited-thing">{text}</span>
          {hint === null ? null : (
            <span className="team-member-waited-hint">{hint}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** The lines of the report in the card, under a line, each with „Odbierz” where practice waits (D-246). */
function CardReport({
  character,
  state,
  name,
  onTake,
}: PartProps & { onTake: (characterId: CharacterId) => void }) {
  const take = useRef<HTMLButtonElement>(null);
  const report = reportLinesOf(state, character.id);
  if (report.length === 0) return null;
  return (
    <ul className="team-member-report">
      {report.map(({ text, danger, takeFor }, index) => (
        <li
          key={index}
          className={danger ? "away-report-line danger" : "away-report-line"}
        >
          <span className="away-report-text">{text}</span>
          {takeFor === null ? null : (
            <ReactButton
              text="Odbierz"
              kind="positive"
              label={`Odbierz: ${character.name}`}
              buttonRef={take}
              onClick={() => {
                onTake(takeFor);
                // „Odbierz” leaves with the practice it paid: the focus moves on to the card's link.
                if (take.current === null) name.current?.focus();
              }}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * The foot of the card, the button that fits the state of the character (D-447, D-330, D-280): the main
 * link „Wybierz mapę →” to the screen Mapy at a character in the camp, also after a stop, and the plain
 * link „Podejrzyj wyprawę” to the screen of the map run at the character of a manual map run; at a
 * character in an earning loop, a waiting one in the camp too, the card has no foot. Both are links in the look of a button, with a
 * button's height.
 */
function CardFoot({
  character,
  state,
  pickMark,
}: Pick<PartProps, "character" | "state"> & { pickMark: boolean }) {
  if (state.loops[character.id] !== undefined) return null;
  return (
    <div className="team-member-foot">
      {inCamp(state, character.id) ? (
        <a
          className="button main"
          href={screenAddress({ kind: "maps" })}
          {...(pickMark
            ? { [TUTORIAL_MARKS.element]: "headquartersPickMap" }
            : {})}
        >
          Wybierz mapę →
        </a>
      ) : (
        <a
          className="button"
          href={screenAddress({ kind: "run", characterId: character.id })}
        >
          Podejrzyj wyprawę
        </a>
      )}
    </div>
  );
}

/**
 * The card of one character. Its name is the one link of the card, to the screen Postać, and the
 * stylesheet stretches the link's area over the whole card, so the card leads there wherever it is
 * touched, while „Wybierz mapę →”, „Podejrzyj wyprawę”, „Zatrzymaj” and „Odbierz” stand above that area
 * as controls of their own (D-280). Once a stop or a take takes its button away, the focus goes to the
 * link, the element of the card that stays (styleguide, "Focus does not fall to the page").
 */
export function TeamCard({
  character,
  state,
  nowMs,
  pickMark = false,
  onStop,
  onTake,
}: CardProps) {
  const name = useRef<HTMLAnchorElement>(null);
  const generation = generationLabel(character.generation);
  const archetype = ARCHETYPES[character.archetypeId];
  return (
    <li
      className={
        inCamp(state, character.id) ? "team-member" : "team-member active"
      }
    >
      <div className="team-member-head">
        <CharacterPortrait
          archetypeId={character.archetypeId}
          size="card"
          gear={character.gear}
        />
        <div className="team-member-who">
          <a
            ref={name}
            className="team-member-name"
            href={screenAddress({
              kind: "character",
              characterId: character.id,
            })}
          >
            {character.name}
          </a>
          <p className="team-member-facts">
            {generation === null ? null : (
              <>
                <span className="team-member-generation">{generation}</span>
                {" · "}
              </>
            )}
            <span className="team-member-archetype">{archetype.name}</span>
          </p>
        </div>
      </div>
      <CardStatus
        character={character}
        state={state}
        nowMs={nowMs}
        name={name}
        onStop={onStop}
      />
      <CardReport
        character={character}
        state={state}
        name={name}
        onTake={onTake}
      />
      <CardFoot character={character} state={state} pickMark={pickMark} />
    </li>
  );
}

type CreationProps = {
  /** Whether the team holds no character: the field then stands open and cannot be closed (D-51). */
  emptyTeam: boolean;
  /** The archetypes the Understanding holds, in the order it learned them; the first is picked at the start. */
  archetypes: readonly ArchetypeId[];
  onCreate: (name: string, archetype: ArchetypeId) => void;
};

/**
 * The tile „+ nowa postać” at the end of the cards: closed, the dashed shared button, at least 150 px
 * high (56 px on a phone); a touch opens in its
 * place the line of the archetype, the field of the name, „Załóż” and, under them, „Anuluj”, and
 * moves the focus to the field. Where the Understanding holds more than one archetype, the line is a
 * group of cells, one for each archetype, with its icon and name, the first picked at the start
 * (D-52). Under the pick stands the note of the chosen archetype, where its data holds one. An empty team
 * has the field open from the start, with no „Anuluj”.
 * „Załóż” with a name hands it on, with the archetype picked, and closes the tile; „Anuluj” and Escape
 * in the field close it with nothing created and the field emptied; after each the choice goes back
 * to the first archetype, and the focus goes to the closed „+ nowa postać” that stands in the field's
 * place. The name lives in the field itself, which the screen reads only when
 * the player asks, and the screen is one root kept while the page lives, so the open tile and its
 * text outlive every redraw and a visit to another screen. Enter in the field asks as „Załóż” does;
 * Escape closes the tile from the field and from a cell, but not in an empty team.
 */
export function CharacterCreation({
  emptyTeam,
  archetypes,
  onCreate,
}: CreationProps) {
  const field = useRef<HTMLInputElement>(null);
  const picks = useRef<HTMLDivElement>(null);
  const add = useRef<HTMLButtonElement>(null);
  const focusNext = useRef<"name" | "tile" | null>(null);
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** The archetype a cell picked, or null for the first one; back to null at every closing. */
  const [picked, setPicked] = useState<ArchetypeId | null>(null);
  const open = opened || emptyTeam;
  const chosen =
    picked !== null && archetypes.includes(picked)
      ? picked
      : (archetypes[0] ?? CREATED_ARCHETYPE);

  // A control that a touch takes away has no element to keep the focus: the one that stands in its
  // place takes it once the change is drawn.
  useLayoutEffect(() => {
    const next = focusNext.current;
    if (next === null) return;
    focusNext.current = null;
    (next === "name" ? field.current : add.current)?.focus();
  });

  function close(): void {
    setError(null);
    setOpened(false);
    setPicked(null);
    focusNext.current = "tile";
  }

  function submit(): void {
    const input = field.current;
    if (input === null) return;
    const name = characterName(input.value);
    if (name === null) {
      setError(EMPTY_NAME_MESSAGE);
      return;
    }
    input.value = "";
    close();
    onCreate(name, chosen);
  }

  if (!open)
    return (
      <li className="team-add">
        <ReactButton
          text="+ nowa postać"
          kind="dashed"
          variant="tall"
          buttonRef={add}
          onClick={() => {
            setOpened(true);
            focusNext.current = "name";
          }}
        />
      </li>
    );
  const archetype = ARCHETYPES[chosen];
  const fromField = (target: EventTarget) => target === field.current;
  const fromPicks = (target: EventTarget) =>
    picks.current?.contains(target as Node) === true;
  return (
    <li
      className="team-add open"
      onKeyDown={(event) => {
        if (event.key === "Escape" && !emptyTeam) {
          if (fromField(event.target) || fromPicks(event.target)) close();
          return;
        }
        if (event.key !== "Enter" || !fromField(event.target)) return;
        // The closed „+ nowa postać” takes the focus at once, and the browser would press it with this
        // same key, opening the tile again: the key does its one act here.
        event.preventDefault();
        submit();
      }}
    >
      {archetypes.length > 1 ? (
        <div
          ref={picks}
          className="team-add-picks"
          role="group"
          aria-label="Archetyp nowej postaci"
        >
          {archetypes.map((id) => (
            <ReactPickCell
              key={id}
              text={ARCHETYPES[id].name}
              icon={ARCHETYPES[id].icon}
              chosen={id === chosen}
              onPick={() => setPicked(id)}
            />
          ))}
        </div>
      ) : (
        <p className="team-add-archetype">
          <ArchetypeIcon icon={archetype.icon} />
          {archetype.name}
        </p>
      )}
      {archetypeNote(chosen) === undefined ? null : (
        <p className="team-add-note">{archetypeNote(chosen)}</p>
      )}
      <ReactTextField
        label="Imię nowej postaci"
        hint="Imię"
        error={error}
        inputRef={field}
        onChange={() => setError(null)}
      />
      <ReactButton text="Załóż" kind="main" onClick={submit} />
      {emptyTeam ? null : (
        <ReactButton text="Anuluj" kind="secondary" onClick={close} />
      )}
    </li>
  );
}
