/**
 * The texts of the end-of-run window (D-368): what each part of
 * the window says, from the game state and the run it holds, a map run or the journey shown in its
 * place. Pure: each function reads its arguments and draws nothing, and nothing runs when the module
 * is imported.
 */
import { ACTIONS } from "../sim/data/actions.js";
import { BALANCE } from "../sim/data/balance.js";
import { LANDS } from "../sim/data/lands.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { filledRule } from "../sim/function-variables.js";
import { type MapDef } from "../sim/data/map-defs.js";
import { journeyRestartShortage } from "../sim/journey.js";
import { opensJourneys } from "../sim/journey-opening.js";
import { journeyStanding } from "../sim/journey-tiles.js";
import { RETURNED_TO_CAMP } from "../sim/now-next.js";
import { mapRun, shownRun } from "../sim/outing.js";
import { innerRuleId, isFunctionUse } from "../sim/program-functions.js";
import { mapRunEnded } from "../sim/run-end.js";
import { solvingRequirements } from "../sim/solving.js";
import { MINUTE_KINDS } from "../sim/run-record.js";
import type {
  GameJourney,
  GameMapRun,
  GameState,
  MinuteKind,
  ProgramRule,
  RuleId,
  ShownRun,
} from "../sim/types.js";
import { runnerWords } from "./archetype-words.js";
import { practiceGains } from "./character-skills.js";
import { countedName } from "./counted-name.js";
import { discoveryBandText } from "./discovery-band-text.js";
import { fromCampText, tilesText } from "./journey-words.js";
import { archetypeDeathText } from "./now-lines.js";
import { ruleNumber } from "./program-editor.js";
import { ruleSentence } from "./rule-sentence.js";
import { requirementShare, requirementText } from "./status-row.js";
import { itemList, tripTexts } from "./trip-lines.js";
import { useText } from "./variable-words.js";

/** A line of the window and the role of its text (D-39). */
export type EndLine = { text: string; role: "text-secondary" | "danger" };

/** The title of the window and the role of its text: the heading role after a death (D-334). */
export type EndTitle = { text: string; role: "text-strong" | "positive" };

/** A longest count of the map run against the one the map asks, with the share of the bar's fill (D-135). */
export type StreakLine = {
  text: string;
  share: number;
  role: "text" | "positive";
};

/** The text of a discovery (D-122). */
export type DiscoveryLine = { text: string };

/** A rule of the copy that fired in no game minute of the map run (D-93). */
export type UnfiredRule = { number: string; text: string };

/** A piece of the bar of time: its label and its share in whole percent of the counted minutes. */
export type TimeShare = { label: string; percent: number };

/** A button of the way on: the map it opens and its text (D-132, D-53). */
export type WayOnButton = { mapId: MapId; text: string };

/** The kinds of minutes the walk joins, shown together as „W drodze”. */
const ON_THE_WAY: readonly MinuteKind[] = [
  "walkTo",
  "walkToCampfire",
  "walkToFurnace",
  "walkToWanderers",
  "walkToCamp",
  "wander",
];
const MINUTES_PER_HOUR = 60;
/** The least share, in whole percent, that gives a piece of its own in the bar of time. */
const PIECE_FLOOR_PERCENT = 8;
/** The most pieces of its own the bar of time shows; the rest stand in „reszta”. */
const MAX_PIECES = 5;

/** „Koniec przejścia” or „Koniec podróży”: the words over the title of the window. */
export function endName(run: ShownRun): string {
  return "world" in run ? "Koniec podróży" : "Koniec przejścia";
}

/**
 * The title: the words of the death's cause after a death; after a completion the map's completion
 * text, or that a journey's character returned to the camp; null while the run goes on.
 */
export function endTitle(state: GameState): EndTitle | null {
  const run = shownRun(state);
  if (!run || !mapRunEnded(run)) return null;
  if (run.death)
    return {
      text: archetypeDeathText(run.death.cause, runnerWords(state)),
      role: "text-strong",
    };
  const text =
    "world" in run ? RETURNED_TO_CAMP : MAPS[run.mapId].completionText;
  return { text, role: "positive" };
}

/**
 * What the end of a journey says of its way: after a death the land and the place where the character
 * died with the game minute, and after either end the farthest it went from the camp. Empty for a map run.
 */
export function journeyLines(run: ShownRun): string[] {
  if (!("world" in run)) return [];
  const farthest = `Najdalej w tej podróży: ${fromCampText(run.farthest)}${farthestRecord(run)}`;
  if (!run.death) return [farthest];
  const { land, tilesToCamp } = journeyStanding(run);
  const place = `${LANDS[land].name}, ${fromCampText(tilesToCamp)}, minuta ${run.death.minute}`;
  return [place, farthest];
}

/**
 * The record the journey's farthest sets: after a return „ · nowy rekord powrotu” where it went past the
 * threshold of practice of its start, after a death „ · nowy rekord” where it went past the farthest
 * from before the journey; empty otherwise (D-368).
 */
function farthestRecord(run: GameJourney): string {
  if (run.death)
    return run.farthest > run.farthestBefore ? " · nowy rekord" : "";
  return run.completion !== null && run.farthest > run.practiceFrom
    ? " · nowy rekord powrotu"
    : "";
}

/**
 * What a return says of the practice of its journey, beside the loot: „Wprawa: …” with the gains the
 * return pays, or „Bez wprawy: …” with the threshold of the journey's start, or with „poza obozem” at a
 * threshold of 0. Null where the journey has not returned, and after a death, which has no line of it.
 */
export function journeyPracticeLine(run: ShownRun): EndLine | null {
  if (!("world" in run) || run.death || run.completion === null) return null;
  const gains = practiceGains(run.practice);
  if (gains !== "") return { text: `Wprawa: ${gains}`, role: "text-secondary" };
  const reach =
    run.practiceFrom === 0
      ? "poza obozem"
      : `dalej niż ${fromCampText(run.practiceFrom)}`;
  return {
    text: `Bez wprawy: liczy się tylko to, co postać zrobi ${reach}.`,
    role: "text-secondary",
  };
}

/**
 * „Brakuje do kompletu: …” for the „Restart” of the journey shown in `state`, or null where it works
 * (D-179).
 */
export function journeyRestartMissing(
  state: GameState,
  journey: GameJourney,
): string | null {
  const missing = journeyRestartShortage(state, journey);
  return missing.length === 0
    ? null
    : `Brakuje do kompletu: ${itemList(missing)}.`;
}

/**
 * The longest streak of the map run against the streak its map asks, in the words of the requirement
 * with „najdłuższa” before them; null where the map asks no streak. Positive where the streak is met.
 */
export function longestStreakLine(
  run: GameMapRun,
  map: MapDef,
): StreakLine | null {
  return longestLine(
    { ...run, streak: run.longestStreak },
    map,
    "streak",
    "najdłuższa",
  );
}

/**
 * The longest stretch of minutes in which those fed stayed fed against what the map asks, with „najdłużej”
 * before the words of the requirement; null where the map does not ask for it. Positive where it is met.
 */
export function longestFedLine(
  run: GameMapRun,
  map: MapDef,
): StreakLine | null {
  return longestLine(
    { ...run, fedStreak: run.longestFedStreak },
    map,
    "fedStreak",
    "najdłużej",
  );
}

/** The bar of the requirement of `kind` for a run that holds its longest count in place of the one going on. */
function longestLine(
  longest: GameMapRun,
  map: MapDef,
  kind: "streak" | "fedStreak",
  lead: string,
): StreakLine | null {
  const found = solvingRequirements(longest, map).find(
    (requirement) => requirement.kind === kind,
  );
  if (!found) return null;
  return {
    text: `${lead} ${requirementText(found).toLowerCase()}`,
    share: requirementShare(found),
    role: found.met ? "positive" : "text",
  };
}

/**
 * The span of real time after which one used use of the resurrection returns, in the words of D-216:
 * „co godzinę”, „co 2 godziny”, „co 5 godzin” for a whole number of hours, the hours declined as the
 * game's counters are; „co {g} godz. {m} min” for hours and minutes; „co {m} min” below one hour. Pure.
 */
export function renewalSpanText(minutes: number): string {
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  const rest = minutes % MINUTES_PER_HOUR;
  if (hours === 0) return `co ${rest} min`;
  if (rest > 0) return `co ${hours} godz. ${rest} min`;
  const noun = countedName(hours, {
    one: "godzinę",
    few: "godziny",
    many: "godzin",
  });
  return hours === 1 ? `co ${noun}` : `co ${hours} ${noun}`;
}

/**
 * What the end gave or cost: after a completion the deposit the completion froze, after a death its
 * settlement with the resurrection (D-216): the uses left the settlement leaves against the count of
 * the balance data, read now, or the generation of a death with none left, or the words of a character
 * with no practice yet; null while the map run goes on or a death is unsettled.
 */
export function endCostLine(state: GameState): EndLine | null {
  const run = shownRun(state);
  if (!run) return null;
  if (run.death) {
    const settlement = run.deathSettlement;
    if (!settlement) return null;
    if (settlement.kind === "resurrectionUsed") {
      // Uses spent above the count of the data leave none to spend (D-386), never a negative count.
      const left = Math.max(BALANCE.resurrectionUses - settlement.usesSpent, 0);
      const span = renewalSpanText(BALANCE.resurrectionRenewalRealMinutes);
      const outing = "world" in run ? "z tej podróży" : "z tego przejścia";
      return {
        text: `Zużyte jedno użycie wskrzeszenia drużyny: wprawa ${outing} przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia ${left} z ${BALANCE.resurrectionUses}; zużyte wracają po kolei, jedno ${span} czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.`,
        role: "text-secondary",
      };
    }
    if (settlement.kind === "noPractice")
      return {
        text: "Postać nie miała jeszcze wprawy, więc śmierć nie zabrała drużynie żadnego użycia wskrzeszenia.",
        role: "text-secondary",
      };
    return {
      text: `Wskrzeszenie drużyny nie miało żadnego użycia: postać straciła całą wprawę i wykupione stopnie. Teraz to pokolenie ${settlement.generation}.`,
      role: "danger",
    };
  }
  const deposited = tripTexts(state).deposited;
  return deposited === null
    ? null
    : { text: deposited, role: "text-secondary" };
}

/**
 * The line of the use a first solving returned (D-216): „Wróciło jedno użycie wskrzeszenia drużyny:
 * pierwsze rozwiązanie tej mapy.” after a completion that returned a use, null otherwise, a completion
 * that found the stock of uses full included.
 */
export function endRenewalLine(state: GameState): EndLine | null {
  if (mapRun(state)?.completionSettlement?.kind !== "resurrectionRenewed")
    return null;
  return {
    text: "Wróciło jedno użycie wskrzeszenia drużyny: pierwsze rozwiązanie tej mapy.",
    role: "text-secondary",
  };
}

/** The text of the discovery the state holds; null where no discovery names anything. */
export function discoveryLine(state: GameState): DiscoveryLine | null {
  const text = discoveryBandText(state);
  if (!text) return null;
  return { text };
}

/**
 * The rules of the copy's program whose count is absent or 0, in the order of the program, each with
 * its number and the sentence of its row (D-93). A use of a function gives the function's rules that
 * never fired in it, each filled with the values of the use (D-1141) and under its number there, such
 * as „3.1.2” (D-292); a use of an empty function stands itself, under the function's name and values.
 */
export function unfiredRules(state: GameState): UnfiredRule[] {
  const run = shownRun(state);
  if (!run) return [];
  const counts = state.ruleCounts;
  const rules: UnfiredRule[] = [];
  const add = (id: RuleId, number: string, rule: ProgramRule, name = "") => {
    if ((counts?.[id] ?? 0) !== 0) return;
    const { condition, action } = ruleSentence(rule);
    rules.push({ number, text: `${condition} → ${action || name}` });
  };
  run.copy.program.groups.forEach((group, groupIndex) => {
    group.rules.forEach((rule, ruleIndex) => {
      const number = ruleNumber(groupIndex, ruleIndex);
      const use = isFunctionUse(rule.action) ? rule.action : null;
      const held = run.copy.functions?.find((each) => each.id === use?.use);
      if (!use || !held) add(rule.id, number, rule);
      else if (held.rules.length === 0)
        add(rule.id, number, rule, useText(held, use, "map"));
      else
        held.rules.forEach((own, at) =>
          add(
            innerRuleId({ user: rule.id, inner: own.id }),
            `${number}.${at + 1}`,
            filledRule(own, held, use),
          ),
        );
    });
  });
  return rules;
}

/** The label of a kind of minute in the bar of time. */
function labelOf(kind: MinuteKind): string {
  if (kind === "wait") return "Czeka";
  if (kind === "combat") return "Walka";
  if (ON_THE_WAY.includes(kind)) return "W drodze";
  return ACTIONS[kind].label;
}

/** A part of a whole in whole percent. */
function percentOf(part: number, whole: number): number {
  return Math.round((part * 100) / whole);
}

/**
 * The bar of time: the counted minutes by what the character did, the largest first. A label with at
 * least 8 % of the counted minutes is a piece of its own, at most five pieces; the rest, if any, stands
 * in „reszta”. Empty where no minute was counted.
 */
export function timeShares(run: ShownRun): TimeShare[] {
  const totals = new Map<string, number>();
  for (const kind of MINUTE_KINDS) {
    const minutes = run.minutesByAction[kind];
    if (minutes === 0) continue;
    const label = labelOf(kind);
    totals.set(label, (totals.get(label) ?? 0) + minutes);
  }
  const counted = [...totals.values()].reduce(
    (sum, minutes) => sum + minutes,
    0,
  );
  if (counted === 0) return [];
  const ranked = [...totals].sort(([, a], [, b]) => b - a);
  const pieces = ranked
    .filter(([, minutes]) => minutes * 100 >= PIECE_FLOOR_PERCENT * counted)
    .slice(0, MAX_PIECES);
  const shares: TimeShare[] = pieces.map(([label, minutes]) => ({
    label,
    percent: percentOf(minutes, counted),
  }));
  const rest = counted - pieces.reduce((sum, [, minutes]) => sum + minutes, 0);
  if (rest > 0)
    shares.push({ label: "reszta", percent: percentOf(rest, counted) });
  return shares;
}

/**
 * The rows of the trip and the terrain: what the character entered with, the revealed tiles, of all of
 * the map or, on a journey, whose world has no bounds, their count alone, and the minutes on the way.
 */
export function tripRows(run: ShownRun): string[] {
  const entered =
    run.enteredWith.length === 0
      ? "weszła z pustym plecakiem"
      : `weszła z ${itemList(run.enteredWith)}`;
  const revealed =
    "world" in run
      ? tilesText(run.world.revealed.size)
      : `${run.tiles.filter((tile) => tile.revealed).length} z ${run.tiles.length} kafelków`;
  const onTheWay = ON_THE_WAY.reduce(
    (sum, kind) => sum + run.minutesByAction[kind],
    0,
  );
  return [entered, `odsłonięto ${revealed}`, `w drodze ${onTheWay} min`];
}

/**
 * „Otwarte: podróż →” after the solving that opened the journeys, a completion of their opening map
 * that was not solved at the start of the map run; null otherwise (D-368, D-53).
 */
export function journeyWayText(run: ShownRun): string | null {
  if ("world" in run || !run.completion) return null;
  if (!opensJourneys(run.mapId) || run.solvedMapRun) return null;
  return "Otwarte: podróż →";
}

/**
 * The buttons of the way to other maps: after a completion of a map run, one for each map whose opening
 * map is the completed one; none after a death and none at the end of a journey.
 */
export function wayOnButtons(run: ShownRun): WayOnButton[] {
  if ("world" in run || !run.completion) return [];
  const maps: Record<string, MapDef> = MAPS;
  return Object.entries(maps)
    .filter(([, map]) => map.opensAfter === run.mapId)
    .map(([mapId, map]) => ({
      mapId: mapId as MapId,
      text: `Otwarte: ${map.name} →`,
    }));
}
