/**
 * The pure texts of the report after being away (D-246, D-1009): the lines of a character's card, the
 * sentence above „Drużyna” and the sentence of a full chest, as the screen Siedziba draws them. The
 * line of the camp takes its words from `camp-report.ts`. The screen, `headquarters.tsx`, and its
 * cards, `team-cards.tsx`, draw them; nothing here touches the document. Nothing runs when the module
 * is imported.
 */
import { BALANCE } from "../sim/data/balance.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { SKILLS, type SkillId } from "../sim/data/skills.js";
import { waitingPractice } from "../sim/loop.js";
import { pieceCount } from "../sim/trip.js";
import { campReportText } from "./camp-report.js";
import { countedName } from "./counted-name.js";
import { reportWaitedText } from "./waiting-lines.js";
import type {
  AwayReportLine,
  CampReportLine,
  CharacterId,
  Chest,
  GameState,
  Practice,
} from "../sim/types.js";

/** The sentence beside the counting sentence while the chest is full, in `warning`. */
export const CHEST_FULL_TEXT = "Skrzynka jest pełna.";

const DEATH_TEXT =
  "śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie.";
const MINUS = "−";

/**
 * One line of the report as drawn in the card of its character: its text, whether it stands in
 * `danger`, and, where practice waits at the earning loop of its character, that character, whose
 * „Odbierz” stands beside it (D-246).
 */
export type ReportEntry = {
  text: string;
  danger: boolean;
  takeFor: CharacterId | null;
};

/**
 * The sentence above „Drużyna”, and whether it stands in `danger` or in `warning`; with neither it
 * stands in `positive`.
 */
export type ReportSummary = {
  text: string;
  danger: boolean;
  warning?: true;
};

/** „{name} +{n}” or „{name} −{n}” for a signed change. */
function signed(name: string, amount: number): string {
  return amount > 0 ? `${name} +${amount}` : `${name} ${MINUS}${-amount}`;
}

/**
 * The loop record at the end of a line that went on (D-246): „ · najdłużej bez śmierci: {n}
 * przejść z rzędu” as plain text, empty where the record is zero.
 */
function recordText(loopRecord: number): string {
  if (loopRecord === 0) return "";
  const noun = countedName(loopRecord, {
    one: "przejście",
    few: "przejścia",
    many: "przejść",
  });
  return ` · najdłużej bez śmierci: ${loopRecord} ${noun} z rzędu`;
}

/** The text of a line that stopped: with „po {m} min” only where it stopped in a catch-up. */
function stoppedText(line: AwayReportLine, generation: number): string {
  const after = line.stop?.away ? ` po ${line.minutes} min` : "";
  return `pętla stanęła${after} — ${DEATH_TEXT} Teraz to pokolenie ${generation}.`;
}

/**
 * The text of a line that went on: minutes, the waiting of a loop that waited, chest, the practice
 * waiting, as data orders them, empty parts out, and the loop record of the earning loop last. The
 * minutes, the waiting and the chest are those of the return, the practice and the loop record are
 * those of now.
 */
function goingText(
  line: AwayReportLine,
  waiting: Practice,
  loopRecord: number,
): string {
  const chest = (Object.keys(ITEMS) as ItemId[])
    .filter((id) => (line.chest[id] ?? 0) !== 0)
    .map((id) => signed(ITEMS[id].name, line.chest[id]!));
  const practice = (Object.keys(SKILLS) as SkillId[])
    .filter((id) => (waiting[id] ?? 0) > 0)
    .map((id) => `${SKILLS[id].name} +${waiting[id]}`);
  const parts = [`${line.minutes} min`];
  if (line.waited !== undefined) parts.push(reportWaitedText(line.waited));
  if (chest.length > 0) parts.push(`skrzynka: ${chest.join(", ")}`);
  if (practice.length > 0)
    parts.push(`wprawa do odebrania: ${practice.join(", ")}`);
  if (line.resurrectionUsed) parts.push("wskrzeszenie zużyte");
  return `${parts.join(" · ")}${recordText(loopRecord)}`;
}

/**
 * The lines of the report in the card of the character `characterId`, with no name before them, since
 * they stand in that character's card: the lines of its earning loops a death stopped first, in
 * `danger`, then a later line, in `text`, each group in the order of the report, and under them the
 * line of the camp, in `text` and with nothing to take, its practice being added. The practice of a
 * line that went on is read from the earning loop of the character as it stands now, and `takeFor`
 * names the character where some waits; its loop record, at the end of the line, is read from that
 * earning loop too and stands nowhere where it is zero. Pure.
 */
export function reportLinesOf(
  state: Pick<GameState, "awayReport" | "loops" | "camp">,
  characterId: CharacterId,
): ReportEntry[] {
  const own = state.awayReport.filter(
    (line) => line.characterId === characterId,
  );
  const loop = Object.hasOwn(state.loops, characterId)
    ? state.loops[characterId]
    : undefined;
  const entry = (line: AwayReportLine): ReportEntry => {
    if (line.stop !== null)
      return {
        text: stoppedText(line, line.stop.generation),
        danger: true,
        takeFor: null,
      };
    const waiting = loop === undefined ? {} : waitingPractice(loop);
    return {
      text: goingText(line, waiting, loop === undefined ? 0 : loop.loopRecord),
      danger: false,
      takeFor: Object.keys(waiting).length > 0 ? characterId : null,
    };
  };
  const camp = state.camp.report
    .filter((line) => line.characterId === characterId)
    .map((line) => ({
      text: campReportText(line, state.camp.leaveAtLeast),
      danger: false,
      takeFor: null,
    }));
  return [
    ...[
      ...own.filter((line) => line.stop !== null),
      ...own.filter((line) => line.stop === null),
    ].map(entry),
    ...camp,
  ];
}

/**
 * The sentence of a report with lines of the camp alone (D-1009): the camp worked, or, in `warning`,
 * its work stood all the minutes of every line. Null where no line of the camp stands.
 */
function campSummary(lines: CampReportLine[]): ReportSummary | null {
  if (lines.length === 0) return null;
  const stood = lines.every(
    (line) =>
      line.stops.reduce((sum, { minutes }) => sum + minutes, 0) >= line.minutes,
  );
  return stood
    ? { text: "Praca w obozie stała.", danger: false, warning: true }
    : { text: "Obóz pracował bez ciebie.", danger: false };
}

/** The verb of one kind of loop in the counting sentence, in the three forms a count takes. */
type CountedVerb = Parameters<typeof countedName>[1];

/** „2 pętle czekały” as the first part of the counting sentence, „2 czekały” after another one. */
function countedLoops(
  count: number,
  verb: CountedVerb,
  first: boolean,
): string {
  const form = countedName(
    count,
    first
      ? {
          one: `pętla ${verb.one}`,
          few: `pętle ${verb.few}`,
          many: `pętli ${verb.many}`,
        }
      : verb,
  );
  return `${count} ${form}`;
}

/**
 * The sentence above „Drużyna” that counts the lines of the report standing in the cards of the team
 * (D-246): a line of an earning loop a death stopped is a loop that stopped, a line whose loop waited
 * all its minutes a loop that waited, every other line a loop that went on, in that order; each count
 * declined, a part of zero left out, the noun only at the first part, „Bez ciebie” before it only where every
 * line is one of a return — a line that went on or one stopped in a catch-up — and the sentence in
 * `danger` where a loop stopped. The lines of the camp are not counted; with them alone the sentence
 * is that of the camp. Null where no line stands. Pure.
 */
export function reportSummary(
  state: Pick<GameState, "awayReport" | "team" | "camp">,
): ReportSummary | null {
  const inTeam = ({ characterId }: { characterId: CharacterId }) =>
    state.team.characters.some(({ id }) => id === characterId);
  const lines = state.awayReport.filter(inTeam);
  if (lines.length === 0) return campSummary(state.camp.report.filter(inTeam));
  const stopped = lines.filter((line) => line.stop !== null).length;
  const waited = lines.filter(
    (line) => line.stop === null && line.waited?.minutes === line.minutes,
  ).length;
  const kinds = [
    {
      count: stopped,
      verb: { one: "stanęła", few: "stanęły", many: "stanęło" },
      rest: "",
    },
    {
      count: waited,
      verb: { one: "czekała", few: "czekały", many: "czekało" },
      rest: " na komplet",
    },
    {
      count: lines.length - stopped - waited,
      verb: { one: "chodziła", few: "chodziły", many: "chodziło" },
      rest: " bez przeszkód",
    },
  ];
  const parts = kinds
    .filter(({ count }) => count > 0)
    .map(
      ({ count, verb, rest }, at) =>
        `${countedLoops(count, verb, at === 0)}${rest}`,
    );
  const returned = lines.every((line) => line.stop === null || line.stop.away);
  return {
    text: `${returned ? "Bez ciebie " : ""}${parts.join(", ")}.`,
    danger: stopped > 0,
  };
}

/** Whether the chest holds as many pieces as it can; read at drawing, never stored. Pure. */
export function reportChestFull(chest: Chest): boolean {
  return pieceCount(chest.pieces) >= BALANCE.chestCapacity;
}
