import { BALANCE } from "../sim/data/balance.js";
import { LANDS } from "../sim/data/lands.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { SKILLS, type SkillId } from "../sim/data/skills.js";
import { journeyStanding } from "../sim/journey-tiles.js";
import { programsOfKind } from "../sim/programs.js";
import { mapOfLoop, runOfLoop } from "../sim/loop-state.js";
import { resurrectionAt } from "../sim/resurrection.js";
import type {
  Character,
  EarningLoop,
  GameJourney,
  Practice,
  SavedProgram,
  Team,
} from "../sim/types.js";
import { capitalized } from "./capitalized.js";
import { tilesText } from "./journey-words.js";
import { waitingLoopLine } from "./waiting-lines.js";

/** The words of the sentence under a character's sending that lead back to the map run (D-287). */
const RUN_LINK_TEXT = "Wróć do niego i je zakończ, żeby wysłać postać.";

/**
 * The sentence under a character's sending while a manual map run waits or has ended (D-287): why
 * „Wejdź” and „Puść w pętlę” are inactive, the map's name from the data. It comes in two parts that
 * make the sentence, `lead` and then `link`, the part the screen makes a link to the screen of the
 * map run. Pure.
 */
export function runWaitingParts(mapId: MapId): { lead: string; link: string } {
  return {
    lead: `Przejście na mapie ${MAPS[mapId].name} jest niezakończone. `,
    link: RUN_LINK_TEXT,
  };
}

/** „Podróż: {kraina}”, the land being that of the tile the character of the journey stands on (D-1472). Pure. */
export function journeyPlace(journey: GameJourney): string {
  const { land } = journeyStanding(journey);
  return `Podróż: ${LANDS[land].name}`;
}

/** „ · postać zginęła” or „ · postać wróciła” once the journey has ended, nothing before that. Pure. */
export function journeyEnding(journey: GameJourney): string {
  if (journey.death !== null) return " · postać zginęła";
  return journey.completion !== null ? " · postać wróciła" : "";
}

/** A list that shows the assignment of a program (D-170): the positions and the value shown. */
export type ProgramPositions = {
  options: (readonly [value: string, text: string])[];
  value: string;
};

/**
 * The positions of a list of the map program of a character, in the card „Wyślij na wyprawę” and on
 * the screen Postać (D-170): the names of the map programs of `programs` in list order with the
 * program's number as the value, and the value of the program the list shows. Pure.
 */
export function programPositions(
  programs: readonly SavedProgram[],
  shown: SavedProgram,
): ProgramPositions {
  return {
    options: optionsOf(programsOfKind(programs, "map")),
    value: String(shown.id),
  };
}

/** The value of the position „bez programu”; no program has it, since a program's number is above zero. */
export const NO_PROGRAM_VALUE = "";

/**
 * The positions of the list „Program w obozie” of a character: „bez programu” first, then the names of
 * the camp programs of `programs` in list order, and the value of the one assigned, or of „bez
 * programu” where `shown` is none (D-170). Pure.
 */
export function campProgramPositions(
  programs: readonly SavedProgram[],
  shown: SavedProgram | undefined,
): ProgramPositions {
  return {
    options: [
      [NO_PROGRAM_VALUE, "bez programu"],
      ...optionsOf(programsOfKind(programs, "camp")),
    ],
    value: shown === undefined ? NO_PROGRAM_VALUE : String(shown.id),
  };
}

function optionsOf(
  programs: readonly SavedProgram[],
): ProgramPositions["options"] {
  return programs.map((saved) => [String(saved.id), saved.name]);
}

const MS_PER_MINUTE = 60_000;
const MINUTES_PER_HOUR = 60;

/** The minutes left to the next return at `nowMs`, rounded up to a whole minute, so the game never promises sooner. */
function minutesToNextReturn(nextReturnMs: number, nowMs: number): number {
  return Math.ceil((nextReturnMs - nowMs) / MS_PER_MINUTE);
}

/** The time to the next return in words, from whole minutes: in hours and minutes from an hour up. Lower case. */
function nextReturnPhrase(minutes: number): string {
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  return hours === 0
    ? `następne za ${minutes} min czasu realnego`
    : `następne za ${hours} godz. ${minutes % MINUTES_PER_HOUR} min czasu realnego`;
}

/**
 * The line of the journey records on a character's card on Siedziba (D-447): „Podróże: najdalej {n}
 * kafelków, z powrotem {m}”, the first count declined as the tiles of the journey screen, the second
 * standing alone, and nothing where the character has not been farther than the camp. Pure.
 */
export function journeyRecordsLine(character: Character): string | null {
  if (character.farthest <= 0) return null;
  return `Podróże: najdalej ${tilesText(character.farthest)}, z powrotem ${character.farthestReturn}`;
}

/** The label of a character's generation number: „pokolenie {n}” from 2 up, nothing at 1. Pure. */
export function generationLabel(generation: number): string | null {
  return generation >= 2 ? `pokolenie ${generation}` : null;
}

/**
 * The line of a character in an earning loop (D-244): the map, the run, its minute, runs completed. A loop
 * with no run waits for its komplet, so its line is `waitingLoopLine` at the real moment `nowMs`. Pure.
 */
export function loopLine(loop: EarningLoop, nowMs: number): string {
  const run = runOfLoop(loop);
  if (run === null) return waitingLoopLine(loop, nowMs)!;
  const name = MAPS[mapOfLoop(loop)].name;
  return `Pętla: ${name} · przejście ${loop.runNumber} · minuta ${run.minute} · domknięte ${loop.completed}`;
}

/**
 * The line of a character whose earning loop was stopped (D-245): „Pętla zatrzymana” and, where the
 * earning loop gathered practice, „ · wprawa: {skill} +{n}, …” in the order of the skills' data. Pure.
 */
export function stoppedLoopLine(practice: Practice): string {
  const gains = (Object.keys(SKILLS) as SkillId[])
    .filter((id) => (practice[id] ?? 0) > 0)
    .map((id) => `${SKILLS[id].name} +${practice[id]}`);
  return gains.length
    ? `Pętla zatrzymana · wprawa: ${gains.join(", ")}`
    : "Pętla zatrzymana";
}

/** The explanation behind the plaque of the resurrection: its sentences, the last two where they stand. */
export type ResurrectionExplanation = {
  lead: string;
  next: string | null;
  death: string | null;
};

/** The plaque of the resurrection: its text, whether it stands in `danger`, and its explanation. */
export type ResurrectionPlaque = {
  text: string;
  danger: boolean;
  explanation: ResurrectionExplanation;
};

/**
 * The plaque of the resurrection at the real moment `nowMs` (D-217): „♥ Wskrzeszenia {u} z {c}” with the
 * count from the balance data, in `danger` at zero uses alone. Its explanation is the sentence on what a
 * character's death keeps, then the time to the next return while the stock is not full, rounded up to a
 * whole minute before the split into hours and minutes, then the sentence of what a death takes at zero
 * uses alone. Pure.
 */
export function resurrectionPlaque(
  team: Team,
  nowMs: number,
): ResurrectionPlaque {
  const { usesLeft, nextReturnMs } = resurrectionAt(team, nowMs);
  const next =
    nextReturnMs === null
      ? null
      : `${capitalized(nextReturnPhrase(minutesToNextReturn(nextReturnMs, nowMs)))}.`;
  return {
    text: `♥ Wskrzeszenia ${usesLeft} z ${BALANCE.resurrectionUses}`,
    danger: usesLeft === 0,
    explanation: {
      lead: "Gdy postać zginie, wskrzeszenie drużyny zachowuje jej wprawę i wykupione stopnie. Użycia odnawiają się z czasem.",
      next,
      death:
        usesLeft === 0 ? "Śmierć zabierze wprawę i wykupione stopnie." : null,
    },
  };
}
