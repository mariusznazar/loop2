/**
 * The card „Wyślij na wyprawę” of the page of a map (D-329), the right column of `map-page.tsx`, framed in
 * `accent` (D-499): its heading, a tile for each character of the team in the order of D-54 with its picture, name
 * and line and the round mark of the pick (D-505, D-217), then for the character picked the list „Program” with
 * the judging remembered beside it (D-170, D-440), „Wejdzie: …” (D-180), in whose place a program with „Czekaj
 * na komplet” that the chest is short of has its main button inactive with „Brakuje do kompletu: …” right under
 * it (D-1022), the warnings of what the entry loses
 * (D-188) and of a thing of the order or a material the character could never make or extract (D-327), the rules
 * of the program the character will not carry out on the map (D-1020), the main button „Wejdź jako {imię} →”
 * (D-274) with the sentence of a manual map run that waits under it (D-287), and under them, in one row, the line
 * of the practice of the map (D-489), „Oceń na 12 ziarnach” (D-274, D-439) and, at a character that completed the
 * map itself, „Puść w pętlę” (D-490, D-243), with the sentence that it starts with waiting while the set is
 * short, whose result unfolds under the row (D-329), in an area of its own that is the card's last (D-504). Where no character takes a pick the card holds no list and no line of a
 * character, and the main button stands inactive as „Wejdź →”; a team with no character has the sentence of D-329
 * in place of the tiles. In the computer layout the stylesheet holds the card in the window and bounds it by the
 * window's height, its result scrolling in its area (D-504); the bar of the phone is `maps-phone-bar.tsx`'s. The
 * card carries the mark the third step of the tutorial lights up, and the row of the main button the mark of a
 * zone that step keeps clear (D-482).
 *
 * The card knows nothing of what the pick is made of, nor of what the judging has made: the screen keeps them and
 * passes them in, with the words and the roles that `send-lines.ts` and `judging-lines.ts` give (D-395). It
 * performs nothing itself: a click on a tile, a change of the program, the main button, the button of a judging
 * and „Puść w pętlę” go to the screen. Nothing here runs when the module is imported.
 */
import { useId, type ReactNode, type RefObject } from "react";
import { backpackCap } from "../sim/character.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { markOfRecord } from "../sim/judging-record.js";
import { expandedProgram } from "../sim/program-functions.js";
import type { JudgingIds, JudgingRecord } from "../sim/judging-record.js";
import { rowProgram } from "../sim/programs.js";
import { suppressedOn } from "../sim/surroundings.js";
import type {
  Character,
  CharacterId,
  GameState,
  Judging,
  ProgramId,
} from "../sim/types.js";
import { unusableRules, type UnusableRules } from "../sim/unusable-rules.js";
import { CharacterPortrait } from "./character-portrait.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactPickCell } from "./controls/react-pick-cell.js";
import { ReactSelectList } from "./controls/react-select-list.js";
import { archetypeWords } from "./archetype-words.js";
import {
  JUDGE_BUTTON_TEXT,
  JUDGING_WAITING_TEXT,
  LOOP_ANYWAY_TEXT,
  unsolvedSentence,
} from "./judging-lines.js";
import { JudgingMarkLine, JudgingResult } from "./judging-result.js";
import { screenAddress } from "./screen-address.js";
import {
  cannotMakeSentence,
  emptyTeamSentence,
  enterActive,
  enterText,
  runNote,
  takesPick,
  tileLine,
} from "./send-lines.js";
import { programPositions } from "./team-lines.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import {
  emptyLoopMark,
  entersLine,
  mapPracticeLine,
  tripWarnings,
} from "./trip-lines.js";
import {
  LOOP_STARTS_WAITING_TEXT,
  missingSetSentence,
  missingTodaySentence,
} from "./waiting-lines.js";
import { TripWarningLines } from "./trip-warnings.js";
import { unusableLead, unusableLineText } from "./unusable-rule-words.js";

/** The button that starts the earning loop (D-243), which reads `LOOP_ANYWAY_TEXT` at its second click. */
const LOOP_BUTTON_TEXT = "Puść w pętlę";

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
  /** The heading, which takes the focus once an earning loop starts where no character takes a pick (D-243). */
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
  /**
   * The result of the judging that stands for the picked character, the program its list shows and the map, or
   * null.
   */
  judging: Judging | null;
  /** Whether the button of a judging waits for the page to judge, which it reads „Oceniam…” while. */
  judgeWaiting: boolean;
  /** The button of a judging, which the screen gives the focus back to when the judging ends (D-329). */
  judgeRef: RefObject<HTMLButtonElement | null>;
  /**
   * The player presses the button of a judging of the program the picked character's list shows; `hadFocus` tells
   * whether the button held the focus at the press, which a button that turns disabled loses.
   */
  onJudge: (
    characterId: CharacterId,
    mapId: MapId,
    programId: ProgramId,
    hadFocus: boolean,
  ) => void;
  /** Whether „Puść w pętlę” waits for the page to judge, its text kept while it does (D-243). */
  loopWaiting: boolean;
  /**
   * The result of the first click of „Puść w pętlę” that left a seed unsolved, while the second click waits for
   * the player, or null: the card then draws the sentence over the button and reads „Puść mimo to” (D-243).
   */
  loopAsking: Judging | null;
  /** „Puść w pętlę”, which the screen gives the focus back to when its judging ends and the loop does not start. */
  loopRef: RefObject<HTMLButtonElement | null>;
  /**
   * The player presses „Puść w pętlę” or, as the second click, „Puść mimo to”, for the program the picked
   * character's list shows; `hadFocus` is as for `onJudge`.
   */
  onLoop: (
    characterId: CharacterId,
    mapId: MapId,
    programId: ProgramId,
    hadFocus: boolean,
  ) => void;
  /** The ref of the tile of a character, which the screen gives the focus to once the pick has passed to it (D-243). */
  tileRef: (
    characterId: CharacterId,
  ) => (element: HTMLLIElement | null) => void;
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
  itemRef,
}: {
  state: GameState;
  nowMs: number;
  character: Character;
  picked: boolean;
  onPick: (characterId: CharacterId) => void;
  itemRef?: (element: HTMLLIElement | null) => void;
}) {
  return (
    <li className="send-card-tile" ref={itemRef}>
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
              gear={character.gear}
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
 * The tiles of the team, or the sentence that says there is no character; the card of a journey draws them too.
 */
export function CharacterTiles({
  state,
  nowMs,
  picked,
  onPick,
  tileRef,
}: {
  state: GameState;
  nowMs: number;
  picked: CharacterId | null;
  onPick: (characterId: CharacterId) => void;
  /** The ref of the tile of a character, where the screen gives a tile the focus; left out where it never does. */
  tileRef?: SendCardProps["tileRef"];
}) {
  const empty = emptyTeamSentence(state);
  if (empty !== null) return <p className="send-card-empty">{empty}</p>;
  return (
    <ul className="send-card-tiles">
      {state.team.characters.map((listed) => (
        <Tile
          key={listed.id}
          state={state}
          nowMs={nowMs}
          character={listed}
          picked={listed.id === picked}
          onPick={onPick}
          itemRef={tileRef?.(listed.id)}
        />
      ))}
    </ul>
  );
}

/**
 * The list „Program” of `character`, showing the program a send takes (D-170), with the hint over it and what
 * stands beside it; the card of a journey draws it with neither.
 */
export function ProgramPick({
  state,
  character,
  onPickProgram,
  hint,
  beside,
}: {
  state: GameState;
  character: Character;
  onPickProgram: (characterId: CharacterId, programId: ProgramId) => void;
  hint?: ReactNode;
  beside?: ReactNode;
}) {
  const positions = programPositions(
    state.programs,
    rowProgram(state, character.id),
  );
  return (
    <div className="send-card-program">
      {hint}
      <span className="send-card-program-label">Program</span>
      <div className="send-card-program-pick">
        <ReactSelectList
          label={`Program: ${character.name}`}
          options={positions.options}
          value={positions.value}
          onChange={(event) =>
            onPickProgram(character.id, Number(event.target.value))
          }
        />
        {beside}
      </div>
    </div>
  );
}

/**
 * The rules the character `name` will not carry out on the map, in `warning`; nothing where it can carry out every
 * one (D-1020).
 */
function UnusableRulesPart({
  name,
  rules,
}: {
  name: string;
  rules: UnusableRules | null;
}) {
  if (rules === null) return null;
  return (
    <div className="send-card-unusable">
      <p>{unusableLead(name, rules)}</p>
      <ul>
        {rules.lines.map((line, index) => (
          <li key={index}>{unusableLineText(line)}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The list „Program” of the picked character with the judging remembered beside it, then „Wejdzie: …”, which
 * does not stand while the set is short (D-1022), and, a line
 * for each thing the entry loses and one for a thing of the order the character could never make, and after them
 * the rules of the program it will not carry out (D-170, D-440, D-180, D-188, D-327, D-1020). The hint over the
 * list is the screen's.
 */
function PickedLines({
  props,
  character,
  short,
}: {
  props: SendCardProps;
  character: Character;
  short: boolean;
}) {
  const { state, mapId, hint } = props;
  const map = MAPS[mapId];
  const program = rowProgram(state, character.id);
  const plan = program.program.tripPlan;
  const height = backpackCap(character, suppressedOn(mapId));
  const unmakeable = cannotMakeSentence(character.archetypeId, mapId);
  const warnings = [
    ...tripWarnings(plan, height, map),
    ...(unmakeable === null ? [] : [unmakeable]),
  ];
  const triple = { characterId: character.id, programId: program.id, mapId };
  const mark = markOfRecord(state, triple, props.readRecord(triple));
  return (
    <>
      <ProgramPick
        state={state}
        character={character}
        onPickProgram={props.onPickProgram}
        hint={hint}
        beside={mark === null ? null : <JudgingMarkLine mark={mark} />}
      />
      {short ? null : (
        <p className="send-card-enters">
          {entersLine(plan, state.team.chest, height, map)}
        </p>
      )}
      <TripWarningLines warnings={warnings} />
      <UnusableRulesPart
        name={character.name}
        rules={unusableRules(
          state.understanding,
          character,
          expandedProgram(program.program, state.functions),
          mapId,
        )}
      />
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

/**
 * „Puść w pętlę” of the picked character, which completed the map itself (D-490), the action of a section
 * (D-274), with the sentence of an empty list „Wynieś” beside it (D-326) and, where `short`, the chest being
 * short of the whole set the program waits for, the sentence that the loop starts with waiting (D-243). After
 * its judging left a seed unsolved, the sentence about the seeds stands over it in `warning` and it reads „Puść
 * mimo to” (D-243).
 */
function LoopStart({
  props,
  character,
  short,
}: {
  props: SendCardProps;
  character: Character;
  short: boolean;
}) {
  const { state, mapId, loopAsking } = props;
  const map = MAPS[mapId];
  const program = rowProgram(state, character.id);
  const emptyLoop = emptyLoopMark(program.program.tripPlan);
  const text = loopAsking === null ? LOOP_BUTTON_TEXT : LOOP_ANYWAY_TEXT;
  return (
    <div className="send-card-loop">
      {loopAsking === null ? null : (
        <p className="send-card-loop-unsolved warning">
          {unsolvedSentence(loopAsking)}
        </p>
      )}
      <div className="send-card-loop-row">
        <ReactButton
          kind="action"
          text={text}
          label={`${text}: ${character.name}, mapa ${map.name}`}
          disabled={props.loopWaiting || props.judgeWaiting}
          buttonRef={props.loopRef}
          onClick={(event) => {
            const button = event.currentTarget;
            props.onLoop(
              character.id,
              mapId,
              program.id,
              button.ownerDocument.activeElement === button,
            );
          }}
        />
        {emptyLoop === null ? null : (
          <span className="send-card-loop-empty warning">{emptyLoop}</span>
        )}
        {short ? (
          <span className="send-card-loop-waits">
            {LOOP_STARTS_WAITING_TEXT}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/**
 * The row under the main button: the line of the practice of the map for the picked character (D-489), the
 * button of a judging of the program its list shows, the action of a section (D-274), which reads „Oceniam…”
 * and stands disabled while the judging counts (D-329), and „Puść w pętlę” where the character completed the
 * map itself (D-490).
 */
function FootRow({
  props,
  character,
  short,
}: {
  props: SendCardProps;
  character: Character;
  short: boolean;
}) {
  const { state, mapId } = props;
  const map = MAPS[mapId];
  const programId = rowProgram(state, character.id).id;
  const text = props.judgeWaiting ? JUDGING_WAITING_TEXT : JUDGE_BUTTON_TEXT;
  return (
    <div className="send-card-foot">
      <p className="send-card-practice">
        {mapPracticeLine(character.completedMaps.includes(mapId))}
      </p>
      <div className="send-card-judge">
        <ReactButton
          kind="action"
          text={JUDGE_BUTTON_TEXT}
          waitingText={props.judgeWaiting ? JUDGING_WAITING_TEXT : null}
          disabled={props.loopWaiting}
          label={`${text}: ${character.name}, mapa ${map.name}`}
          buttonRef={props.judgeRef}
          onClick={(event) => {
            const button = event.currentTarget;
            props.onJudge(
              character.id,
              mapId,
              programId,
              button.ownerDocument.activeElement === button,
            );
          }}
        />
      </div>
      {character.completedMaps.includes(mapId) ? (
        <LoopStart props={props} character={character} short={short} />
      ) : null}
    </div>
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
  const missingId = useId();
  // What the chest is short of the whole set is counted at each draw, for the card's sentences alike.
  const set =
    character === undefined
      ? null
      : ([
          rowProgram(state, character.id).program.tripPlan,
          state.team.chest,
          character,
          mapId,
        ] as const);
  const missing = set === null ? null : missingSetSentence(...set);
  return (
    <section
      className="card send-card"
      {...{ [TUTORIAL_MARKS.element]: "mapSendCard" }}
    >
      <h3
        className="send-card-heading section-heading"
        tabIndex={-1}
        ref={props.headingRef}
      >
        Wyślij na wyprawę
      </h3>
      <CharacterTiles
        state={state}
        nowMs={props.nowMs}
        picked={picked}
        onPick={props.onPickCharacter}
        tileRef={props.tileRef}
      />
      {character === undefined ? null : (
        <PickedLines
          props={props}
          character={character}
          short={missing !== null}
        />
      )}
      <div className="send-card-enter" {...{ [TUTORIAL_MARKS.clear]: "" }}>
        <ReactButton
          kind="main"
          variant="large"
          text={enterText(state, picked)}
          disabled={!enterActive(state, picked, missing)}
          describedBy={missing === null ? undefined : missingId}
          onClick={() => {
            if (character === undefined) return;
            props.onEnter(
              character.id,
              mapId,
              rowProgram(state, character.id).id,
            );
          }}
        />
        {missing === null ? null : (
          <p className="send-card-missing" id={missingId}>
            {missing}
          </p>
        )}
      </div>
      <RunNote state={state} />
      {character === undefined ? null : (
        <FootRow props={props} character={character} short={missing !== null} />
      )}
      {character === undefined || props.judging === null ? null : (
        <div className="send-card-result">
          <JudgingResult
            judging={props.judging}
            words={archetypeWords(character.archetypeId)}
            missingToday={set === null ? null : missingTodaySentence(...set)}
          />
        </div>
      )}
    </section>
  );
}
