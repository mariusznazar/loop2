import { ACTIONS } from "../sim/data/actions.js";
import { CREATED_ARCHETYPE } from "../sim/data/archetypes.js";
import { CREATURES } from "../sim/data/creatures.js";
import { ITEMS } from "../sim/data/items.js";
import type { NowAndNext, NowLine } from "../sim/now-next.js";
import type {
  Action,
  DeathCause,
  GameState,
  Program,
  RuleId,
} from "../sim/types.js";
import { type ArchetypeWords, archetypeWords } from "./archetype-words.js";
import { ruleNumber } from "./program-editor.js";
import { actionSentence } from "./rule-sentence.js";

/** The word that opens the row „Teraz” (D-334). */
export const NOW_LABEL = "Teraz";

/** The word that opens the row „Potem”. */
export const NEXT_LABEL = "Potem";

/** What „Teraz” says of a wait, and the chronicle at the start of one (D-334, D-340). */
export const WAIT_TEXT = "Czeka — żadna reguła nie pasuje";
/** What „Teraz” says of a map run that stands in the pause of its first game minute while a rule would win (D-334). */
export const PAUSE_WAIT_TEXT = "Czeka — pauza";
const NO_WINNER_TEXT = "żadna reguła nie pasuje — postać stanie";
/** The ends of the death texts after the word of the archetype (D-334, D-344, D-368). */
const DEATH_ENDINGS: Record<DeathCause, string> = {
  cold: "zamarzł",
  hunger: "umarł z głodu",
  combat: "zginął w walce",
};

/**
 * The words of a death by its cause in the mage's words. Kept for the judging rows alone, which still
 * say „mag zamarzł” until they take the words of the archetype too (D-329); the other texts of a death
 * take `archetypeDeathText`.
 */
const DEATH_TEXTS: Record<DeathCause, string> = {
  cold: "Mag zamarzł",
  hunger: "Mag umarł z głodu",
  combat: "Mag zginął w walce",
};

/** The words of a death by its cause in the mage's words, for the judging rows alone. */
export function deathText(cause: DeathCause): string {
  return DEATH_TEXTS[cause];
}

/**
 * The words of a death by its cause in the words of the character's archetype, with a capital first
 * letter, as „Rzemieślnik zamarzł”: „Teraz” says them after the death, the chronicle in the entry of the
 * death and the title of the end-of-run window (D-334, D-344, D-368). Pure.
 */
export function archetypeDeathText(
  cause: DeathCause,
  words: ArchetypeWords,
): string {
  return `${words.capital} ${DEATH_ENDINGS[cause]}`;
}
/** Between the parts at the right of a row; the row draws each part whole, so a narrow row breaks at it. */
export const PART_SEPARATOR = " · ";

/**
 * What the row „Teraz” draws: the file name of an icon of `assets/icons/` or null for none, the text,
 * the role of the text's colour and the text at the right or null for none (D-334).
 */
export type NowRow = {
  icon: string | null;
  text: string;
  role: "text" | "positive";
  right: string | null;
};

/** What the row „Potem” draws after its label, as `NowRow` gives it (D-335). */
export type NextRow = {
  icon: string | null;
  text: string;
  role: "text" | "warning";
  right: string | null;
};

/** The parts of the two rows. */
export type NowRows = { now: NowRow; next: NextRow };

/** „reguła 2.1” for the rule as the editor numbers it in the program, or null when the program lacks it. */
function ruleLabel(program: Program, ruleId: RuleId): string | null {
  for (const [groupIndex, group] of program.groups.entries()) {
    const ruleIndex = group.rules.findIndex((rule) => rule.id === ruleId);
    if (ruleIndex >= 0) return `reguła ${ruleNumber(groupIndex, ruleIndex)}`;
  }
  return null;
}

function joined(parts: (string | null)[]): string | null {
  const present = parts.filter((part): part is string => part !== null);
  return present.length === 0 ? null : present.join(PART_SEPARATOR);
}

function iconOf(action: Action): string {
  return ACTIONS[action.kind].icon;
}

/**
 * The words an action gives as it starts, in „Teraz” and in the chronicle (D-458): „Zakłada {rzecz}”
 * for „Załóż”, from the status of its data and the name of its item, and otherwise the action's
 * sentence. Pure.
 */
export function startWords(action: Action): string {
  if (action.kind === "equip")
    return `${ACTIONS.equip.status} ${ITEMS[action.item].name}`;
  return actionSentence(action);
}

function nowRow(
  line: NowLine,
  program: Program,
  words: ArchetypeWords,
): NowRow {
  switch (line.kind) {
    case "action":
      return {
        icon: iconOf(line.action),
        text: startWords(line.action),
        role: "text",
        right: joined([
          ruleLabel(program, line.ruleId),
          `zostało ${line.minutesLeft} z ${line.minutes} min`,
        ]),
      };
    case "wait":
      return { icon: null, text: WAIT_TEXT, role: "text", right: null };
    case "combat":
      return {
        icon: null,
        text: `Walczy z ${CREATURES[line.creatureId].nameWith}`,
        role: "text",
        right: null,
      };
    case "death":
      return {
        icon: null,
        text: archetypeDeathText(line.cause, words),
        role: "text",
        right: null,
      };
    case "completion":
      return { icon: null, text: line.text, role: "positive", right: null };
  }
}

/**
 * Whether „Teraz” reads „Czeka — pauza” (D-334): the map run stands paused at its first game minute, no
 * minute of the character's action has passed, and a rule of the program would win — the action the
 * simulation has picked for that minute, or the wait with a rule that wins at the next. A first minute with
 * no winning rule is a wait as any other. Pure.
 */
export function waitsInPause(state: GameState, lines: NowAndNext): boolean {
  if (state.run === null || !state.paused || state.run.minute !== 0)
    return false;
  if (lines.now.kind === "action") return true;
  return lines.now.kind === "wait" && lines.next.kind === "rule";
}

/**
 * The parts of the rows „Teraz” and „Potem” for what `nowAndNext` names, with the program of the copy
 * of the map run, which numbers the rules as the editor does (D-334, D-335). Where `inPause` is true
 * (`waitsInPause`), „Teraz” reads the pause with no rule, no minutes and no icon. `words` are the words
 * of the map run's character, which a death names; a caller that names none gets the words of the
 * archetype a new character takes (`CREATED_ARCHETYPE`), so that a caller with no character at hand
 * still names one the game has (D-334). Pure.
 */
export function nowRows(
  lines: NowAndNext,
  program: Program,
  inPause = false,
  words: ArchetypeWords = archetypeWords(CREATED_ARCHETYPE),
): NowRows {
  const next = lines.next;
  return {
    now: inPause
      ? { icon: null, text: PAUSE_WAIT_TEXT, role: "text", right: null }
      : nowRow(lines.now, program, words),
    next:
      next.kind === "rule"
        ? {
            icon: iconOf(next.action),
            text: actionSentence(next.action),
            role: "text",
            right: ruleLabel(program, next.ruleId),
          }
        : { icon: null, text: NO_WINNER_TEXT, role: "warning", right: null },
  };
}

/**
 * The share the progress bar of „Teraz” fills, from 0 to 1: the game minutes of the action under way
 * that have passed of its minutes in all, and the fraction of a minute that `carryMs`, the real time
 * the clock has carried since the last whole minute (`realMsCarry` of the game state, 1000 for a
 * minute), holds, so the bar fills as the bar over the mage's head does and the two bars of one action
 * never part (D-334, D-320). Null for every line but an action, so a wait, a fight, a death and a
 * completion carry no bar. Pure.
 */
export function nowProgress(line: NowLine, carryMs = 0): number | null {
  if (line.kind !== "action") return null;
  const passed = line.minutes - line.minutesLeft + carryMs / 1000;
  return Math.min(1, Math.max(0, passed / line.minutes));
}
