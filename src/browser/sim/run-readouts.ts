// What the screen of a map run, or of a journey in its place (`outing.ts`), reads of the game state:
// the signs of the copy's rules, the rows „Teraz” and „Potem”, and the turns of the attack under way.
// They read the state and change nothing, so they change with the screen and not with the commands of
// `game.ts` and `journey.ts`, from which they take only the span of the game, to read ahead.
import { attackContext, firstDefenceTurn, type TurnGear } from "./combat.js";
import { turnOfRule } from "./combat-rules.js";
import { advanceMinutes, type GameResult } from "./game.js";
import { advanceJourney } from "./journey.js";
import { nowLine, type NextLine, type NowAndNext } from "./now-next.js";
import { goneRuleReason } from "./gone-parts.js";
import { journeyIn, journeyShown, shownRun } from "./outing.js";
import {
  judgeProgram,
  type ProgramJudgement,
  type RuleJudgement,
} from "./program.js";
import { expandedProgram, useJudgement } from "./program-functions.js";
import { mapRunEnded } from "./run-end.js";
import { reachOf, type Reach } from "./understanding.js";
import { BALANCE } from "./data/balance.js";
import type {
  CombatResult,
  GameState,
  GroupId,
  Program,
  ProgramRule,
  RuleId,
  ShownRun,
} from "./types.js";

/**
 * What the row of the rule `rule` of the group `groupId`, a use of a function, shows in `judgement`,
 * the judging of `expanded` (D-1147). A use whose own condition holds a gone part is judged by its rules
 * as not met, so it takes first what a plain rule with a gone part takes: the amber bar, and no reason,
 * since the words stand in the line (D-547).
 */
export function judgedRow(
  rule: ProgramRule,
  groupId: GroupId,
  expanded: Program,
  judgement: ProgramJudgement,
): RuleJudgement {
  if (goneRuleReason(rule) !== null && judgement.groups[groupId] !== "unmet")
    return { bar: "blocked", reason: null };
  return useJudgement(rule.id, expanded, judgement);
}

/**
 * What the copy of the map run shows beside its rules: the judgement of every rule and rule group
 * and the rule whose action is being carried out. The rules of a function stand in the place of its
 * use, under the composed numbers of `expandedProgram`.
 */
export type RuleSigns = {
  /**
   * Every rule judged in the turn it works in: in the minutes of an attack a rule that defends on the
   * state the character's first turn leaves, every other on the state at the attack. Its winner is the
   * rule of the character's turn.
   */
  judgement: ProgramJudgement;
  /** The judging of the pick: in the minutes of an attack that of the character's first turn alone. */
  pick: ProgramJudgement;
  /**
   * The rule the defence picks in the creature's turn of the first round, beside the winner (D-309);
   * null where none defends and outside the minutes of an attack.
   */
  defence: ProgramJudgement["winner"];
  /**
   * The rule whose action is being carried out, where it is not the rule that wins now; null where
   * no action is being carried out or it is the winner's.
   */
  running: RuleId | null;
};

/**
 * The signs of the copy of the map run as it stands now, from `judgeProgram` over the whole copy.
 * In the minutes of an attack they are what the first round would judge at the health as it stands,
 * so no action is being carried out; after the map run ended they are counted on the stopped
 * minute. Null without a map run.
 */
export function ruleSigns(state: GameState): RuleSigns | null {
  const run = shownRun(state);
  if (!run) return null;
  const { program, functions } = run.copy;
  const expanded = expandedProgram(program, functions);
  const reach = reachOf(state);
  const combat = attackContext(run);
  const pick = judgeProgram(run, expanded, { reach, combat });
  const { judgement, defence } = bothTurns(run, expanded, reach, pick);
  const current = run.current;
  const carried =
    current?.activity.kind === "rule" &&
    (run.death !== null || run.minute < current.endMinute)
      ? current.activity.ruleId
      : null;
  return {
    judgement,
    pick,
    defence,
    running: carried === judgement.winner?.id ? null : carried,
  };
}

/**
 * `pick` with the rules that defend judged in the creature's turn, and the rule its defence picks;
 * outside the minutes of an attack `pick` as it is. A group takes the creature's turn's judging where
 * it holds there alone or holds nothing but rules that defend.
 */
function bothTurns(
  run: ShownRun,
  expanded: Program,
  reach: Reach,
  pick: ProgramJudgement,
): Pick<RuleSigns, "judgement" | "defence"> {
  if (!run.activeCombat) return { judgement: pick, defence: null };
  const turn = firstDefenceTurn(
    run,
    run.activeCombat.creatureId,
    expanded,
    reach.repertoire,
  );
  const after = judgeProgram(turn.view, expanded, {
    reach,
    combat: turn.context,
  });
  const groups = { ...pick.groups };
  const rules = { ...pick.rules };
  const marks = {
    groups: { ...pick.marks.groups },
    rules: { ...pick.marks.rules },
  };
  for (const group of expanded.groups) {
    const defending = group.rules.filter(
      (rule) => turnOfRule(rule) === "creature",
    );
    if (defending.length === 0) continue;
    for (const rule of defending) {
      rules[rule.id] = after.rules[rule.id];
      marks.rules[rule.id] = after.marks.rules[rule.id];
    }
    const holdsAfterAlone =
      pick.groups[group.id] === "unmet" && after.groups[group.id] !== "unmet";
    if (holdsAfterAlone || defending.length === group.rules.length) {
      groups[group.id] = after.groups[group.id];
      marks.groups[group.id] = after.marks.groups[group.id];
    }
    if (defending.some((rule) => rules[rule.id].bar === "go"))
      groups[group.id] = "go";
  }
  return {
    judgement: { groups, rules, winner: pick.winner, marks },
    defence: turn.strikes ? after.winner : null,
  };
}

/**
 * What the rows „Teraz” and „Potem” of the screen of a map run name, null without a map run.
 * „Teraz”, in this precedence: after a death its cause; after a completion the completion with the
 * text of the map; from the minute of an attack through the minute before its resolution, the
 * creature fought; otherwise, from the resolution minute on, the action under way, as the
 * pick that started it left it in `current` (D-147). The game minutes left to an action run from
 * the game minute of the map run to its end, so a paused map run reads as a running one at the same
 * minute; a wait names no rule and no minutes.
 *
 * „Potem” (D-335) is forecast by running the game's own minutes on the state, with the generators
 * it holds, up to the minute the action under way ends, and reading the pick there; the state is
 * not changed. Where an attack, a discovery, a death or the completion falls in those minutes, or
 * the map run has ended, „Potem” is the winner of `ruleSigns` for the state now, so that the row
 * does not betray an attack, a discovery or an end before it comes (D-335, D-308, D-309).
 */
export function nowAndNext(state: GameState): NowAndNext | null {
  const known = forecasts.get(state);
  if (known !== undefined) return known;
  const [run, signs] = [shownRun(state), ruleSigns(state)];
  const next = run && signs ? nextLine(state, run, signs) : null;
  const lines = run && next ? { now: nowLine(run), next } : null;
  forecasts.set(state, lines);
  return lines;
}

/** The lines of each state read, run once: a state is never changed in place (the rows and the plaques read one state). */
const forecasts = new WeakMap<GameState, NowAndNext | null>();

/**
 * The shown state after a span of game minutes of the run it holds. A journey passes them by its own
 * rules, so its state is the whole game for the length of the span.
 */
function advanceShown(
  state: GameState,
  minutes: number,
): GameResult & { gearAfterTurns?: TurnGear[] } {
  const journey = journeyIn(state);
  if (!journey) return advanceMinutes(state, minutes);
  const passed = advanceJourney({ ...state, run: null, journey }, minutes);
  return { ...passed, state: journeyShown(passed.state)! };
}

/** What „Potem” names, as `nowAndNext` gives it: the forecast of the pick, or the winner now. */
function nextLine(state: GameState, run: ShownRun, signs: RuleSigns): NextLine {
  const current = run.current;
  const winner = signs.judgement.winner;
  const winnerNow: NextLine = winner
    ? { kind: "rule", ruleId: winner.id, action: { ...winner.action } }
    : { kind: "none" };
  if (mapRunEnded(run) || run.activeCombat) return winnerNow;
  const minutes = current ? current.endMinute - run.minute : 0;
  if (!current || minutes < 1) return winnerNow;
  const forecast = advanceShown(state, minutes);
  const after = shownRun(forecast.state);
  if (
    !after ||
    mapRunEnded(after) ||
    forecast.events.some(
      (event) => event.kind === "attacked" || event.kind === "discovered",
    ) ||
    after.current?.startMinute !== current.endMinute
  )
    return winnerNow;
  return pickedLine(after.current);
}

/** The rule an activity picked by the game carries out, or none where it is a wait. */
function pickedLine(current: ShownRun["current"]): NextLine {
  return current?.activity.kind === "rule"
    ? {
        kind: "rule",
        ruleId: current.activity.ruleId,
        action: { ...current.activity.action },
      }
    : { kind: "none" };
}

/**
 * What the attack under way comes to: the turns with their outcome and the gear each of them leaves,
 * or none of them because the map is solved in an earlier minute of the attack (D-71), or none counted
 * yet because the attack ends farther away than a fight lasts, or no attack under way.
 */
export type EncounterTurns =
  | { kind: "turns"; result: CombatResult; gearAfterTurns: TurnGear[] }
  | { kind: "mapSolvedFirst" }
  | { kind: "notYet" }
  | { kind: "noEncounter" };

/**
 * The turns the attack under way resolves to with the program as it stands, the whole encounter from
 * its first turn in whichever of its minutes it is asked. The state is not changed.
 */
export function encounterTurns(state: GameState): EncounterTurns {
  const known = countedTurns.get(state);
  if (known !== undefined) return known;
  const turns = countTurns(state);
  countedTurns.set(state, turns);
  return turns;
}

/** The turns of each state asked for, counted once, as the forecasts above are. */
const countedTurns = new WeakMap<GameState, EncounterTurns>();

/** The turns `encounterTurns` gives, counted by passing the minutes of the attack. */
function countTurns(state: GameState): EncounterTurns {
  const run = shownRun(state);
  if (!run?.activeCombat || mapRunEnded(run)) return { kind: "noEncounter" };
  // A saved game changed by hand may end its fight at any minute (D-386), and passing all the
  // minutes up to it would hang the page.
  if (run.activeCombat.resolveMinute - run.minute > BALANCE.combatMinutes)
    return { kind: "notYet" };
  // The game's own minutes, so that the turns read the campfires and the tiles as they will stand
  // in the minute of the turns (D-141); one by one, since a span stops at a discovery.
  let passed = state;
  let gearAfterTurns: TurnGear[] | undefined;
  while (passed.run!.activeCombat)
    ({ state: passed, gearAfterTurns } = advanceShown(passed, 1));
  const result = passed.run!.lastCombat!.result;
  // The minute that gives the result gives the gear of its turns.
  return result
    ? { kind: "turns", result, gearAfterTurns: gearAfterTurns! }
    : { kind: "mapSolvedFirst" };
}
