/**
 * The card „Wyślij na wyprawę” of the page of a map (D-329), the right column of `map-page.tsx`, framed in
 * `accent` (D-499): its heading, a tile for each character of the team in the order of D-54 with its picture,
 * name and line and the round mark of the pick (D-505, D-217), then for the character picked the list „Program”
 * with the judging remembered beside it (D-170, D-440), „Wejdzie: …” (D-180), the warning of a clipped plan
 * (D-188), the main button „Wejdź jako {imię} →” (D-274) with the sentence of a manual map run that waits
 * under it (D-287), and the line of the practice of the map (D-489). Where no character takes a pick the card
 * holds no list and no line of a character, and the main button stands inactive as „Wejdź →”; a team with no
 * character has the sentence of D-329 in place of the tiles.
 *
 * The card knows nothing of what the pick is made of: the screen keeps it and passes it in, with the words
 * and the roles that `send-lines.ts` gives (D-395). It performs nothing itself: a click on a tile, a change of
 * the program and the main button go to the screen. Nothing here runs when the module is imported.
 */
import type { ReactNode, RefObject } from "react";
import { backpackCap } from "../sim/character.js";
import { MAPS } from "../sim/data/maps.js";
import { markOfRecord } from "../sim/judging-record.js";
import type { JudgingIds, JudgingRecord } from "../sim/judging-record.js";
import { rowProgram } from "../sim/programs.js";
import type {
  Character,
  CharacterId,
  GameState,
  MapId,
  ProgramId,
} from "../sim/types.js";
import { CharacterPortrait } from "./character-portrait.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactPickCell } from "./controls/react-pick-cell.js";
import { ReactSelectList } from "./controls/react-select-list.js";
import { JudgingMarkLine } from "./judging-result.js";
import { screenAddress } from "./screen-address.js";
import {
  emptyTeamSentence,
  enterActive,
  enterText,
  runNote,
  takesPick,
  tileLine,
} from "./send-lines.js";
import { programPositions } from "./team-lines.js";
import { entersLine, mapPracticeLine, tripWarning } from "./trip-lines.js";

/** What the screen gives the card; every draw of the screen gives it whole. */
export type SendCardProps = {
  /** The game state the card draws. */
  state: GameState;
  /** The real moment of the clock's last reading, at which the resurrection of a tile is read. */
  nowMs: number;
  /** The map of the page the card stands on. */
  mapId: MapId;
  /** The character picked, one that takes a pick, or null where none does. */
  picked: CharacterId | null;
  /** The record of the judging remembered for a character, program and map, or null where none is (D-441). */
  readRecord: (ids: JudgingIds) => JudgingRecord | null;
  /** The hint of the tutorial that lies over the list „Program”, built by the screen (D-482); null with none. */
  hint: ReactNode;
  /** The card's element, which the bar „Wejdź — wybierz postać” watches for leaving the window. */
  sectionRef: RefObject<HTMLElement | null>;
  /** The heading, which the bar brings to the top of the window and gives the focus. */
  headingRef: RefObject<HTMLHeadingElement | null>;
  /** The player picks the character of a tile that takes a pick. */
  onPickCharacter: (characterId: CharacterId) => void;
  /** The player picks the program of the picked character's list. */
  onPickProgram: (characterId: CharacterId, programId: ProgramId) => void;
  /** The player sends the picked character into a manual map run on the map with the program its list shows. */
  onEnter: (
    characterId: CharacterId,
    mapId: MapId,
    programId: ProgramId,
  ) => void;
};

/**
 * The tile of a character: the pick cell in the look of a tile, holding the picture of the character, its name
 * and the line `tileLine` gives, each part in its role (D-505, D-217); the tile of a character that takes no
 * pick stands dimmed by the stylesheet's roles and takes no click.
 */
function Tile({
  state,
  nowMs,
  character,
  picked,
  onPick,
}: {
  state: GameState;
  nowMs: number;
  character: Character;
  picked: boolean;
  onPick: (characterId: CharacterId) => void;
}) {
  return (
    <li className="send-card-tile">
      <ReactPickCell
        text={character.name}
        chosen={picked}
        greyed={!takesPick(state, character.id)}
        onPick={() => onPick(character.id)}
        tile={{
          picture: (
            <CharacterPortrait
              archetypeId={character.archetypeId}
              size="tile"
            />
          ),
          line: tileLine(state, character.id, nowMs).map(
            ({ text, role }, at) => (
              <span key={at} className={`send-card-line-part ${role}`}>
                {text}
              </span>
            ),
          ),
        }}
      />
    </li>
  );
}

/**
 * The list „Program” of the picked character with the judging remembered beside it, then „Wejdzie: …” and,
 * where the map cuts the plan, the warning (D-170, D-440, D-180, D-188). The hint over the list is the screen's.
 */
function PickedLines({
  props,
  character,
}: {
  props: SendCardProps;
  character: Character;
}) {
  const { state, mapId, hint } = props;
  const map = MAPS[mapId];
  const program = rowProgram(state, character.id);
  const positions = programPositions(state.programs, program);
  const plan = program.program.tripPlan;
  const height = backpackCap(character);
  const warning = tripWarning(plan, height, map);
  const triple = { characterId: character.id, programId: program.id, mapId };
  const mark = markOfRecord(state, triple, props.readRecord(triple));
  return (
    <>
      <div className="send-card-program">
        {hint}
        <span className="send-card-program-label">Program</span>
        <div className="send-card-program-pick">
          <ReactSelectList
            label={`Program: ${character.name}`}
            options={positions.options}
            value={positions.value}
            onChange={(event) =>
              props.onPickProgram(character.id, Number(event.target.value))
            }
          />
          {mark === null ? null : <JudgingMarkLine mark={mark} />}
        </div>
      </div>
      <p className="send-card-enters">
        {entersLine(plan, state.team.chest, height, map)}
      </p>
      {warning === null ? null : <p className="trip-warning">{warning}</p>}
    </>
  );
}

/**
 * The sentence under the inactive main button while a manual map run waits or has ended, its second part a
 * link to the screen of that map run, the one of the map run's character (D-287, D-281).
 */
function RunNote({ state }: { state: GameState }) {
  const note = runNote(state);
  if (note === null) return null;
  return (
    <p className="send-card-run-note">
      {note.parts.lead}
      <a
        className="send-card-run-link"
        href={screenAddress({ kind: "run", characterId: note.runCharacterId })}
      >
        {note.parts.link}
      </a>
    </p>
  );
}

/** The card „Wyślij na wyprawę” for the map of the page. */
export function SendCard(props: SendCardProps) {
  const { state, mapId, picked } = props;
  const characters = state.team.characters;
  const character =
    picked === null
      ? undefined
      : characters.find((listed) => listed.id === picked);
  const empty = emptyTeamSentence(state);
  return (
    <section className="card send-card" ref={props.sectionRef}>
      <h3
        className="send-card-heading section-heading"
        tabIndex={-1}
        ref={props.headingRef}
      >
        Wyślij na wyprawę
      </h3>
      {empty !== null ? (
        <p className="send-card-empty">{empty}</p>
      ) : (
        <ul className="send-card-tiles">
          {characters.map((listed) => (
            <Tile
              key={listed.id}
              state={state}
              nowMs={props.nowMs}
              character={listed}
              picked={listed.id === picked}
              onPick={props.onPickCharacter}
            />
          ))}
        </ul>
      )}
      {character === undefined ? null : (
        <PickedLines props={props} character={character} />
      )}
      <div className="send-card-enter">
        <ReactButton
          kind="main"
          variant="large"
          text={enterText(state, picked)}
          disabled={!enterActive(state, picked)}
          onClick={() => {
            if (character === undefined) return;
            props.onEnter(
              character.id,
              mapId,
              rowProgram(state, character.id).id,
            );
          }}
        />
      </div>
      <RunNote state={state} />
      {character === undefined ? null : (
        <p className="send-card-practice">
          {mapPracticeLine(character.completedMaps.includes(mapId))}
        </p>
      )}
    </section>
  );
}
