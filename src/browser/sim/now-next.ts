// The rows „Teraz” and „Potem” of the screen of a map run and of a journey: their types and the row
// „Teraz”. The function that names „Potem”, `nowAndNext`, runs the span of the game and reads the signs
// of the rules, so it stands in `run-readouts.ts` beside them; whoever reads the rows takes their types
// from this file.
import { MAPS } from "./data/maps.js";
import type { Action, DeathCause, RuleId, ShownRun } from "./types.js";
import type { CreatureId } from "./data/creatures.js";

/**
 * What „Teraz” names: an action under way with the rule it comes from, the game minutes left to it
 * and the game minutes in all; a wait; the creature fought in the minutes of an attack before the
 * minute of its resolution; the cause of the character's death; the completion with the text of the
 * map, or of the return to the camp.
 */
export type NowLine =
  | {
      kind: "action";
      ruleId: RuleId;
      action: Action;
      minutesLeft: number;
      minutes: number;
    }
  | { kind: "wait" }
  | { kind: "combat"; creatureId: CreatureId }
  | { kind: "death"; cause: DeathCause }
  | { kind: "completion"; text: string };

/** What „Potem” names: the rule that wins in the minute the action under way ends, or none. */
export type NextLine =
  { kind: "rule"; ruleId: RuleId; action: Action } | { kind: "none" };

/** What the rows „Teraz” and „Potem” of the screen of a run name. */
export type NowAndNext = { now: NowLine; next: NextLine };

/** What the game says of a journey that ended with the return of its character. */
export const RETURNED_TO_CAMP = "Postać wróciła do obozu";

/** The row „Teraz” of a run, as `nowAndNext` gives it. */
export function nowLine(run: ShownRun): NowLine {
  if (run.death) return { kind: "death", cause: run.death.cause };
  if (run.completion)
    return {
      kind: "completion",
      text: "world" in run ? RETURNED_TO_CAMP : MAPS[run.mapId].completionText,
    };
  if (run.activeCombat)
    return { kind: "combat", creatureId: run.activeCombat.creatureId };
  const current = run.current;
  if (current?.activity.kind !== "rule") return { kind: "wait" };
  return {
    kind: "action",
    ruleId: current.activity.ruleId,
    action: { ...current.activity.action },
    minutesLeft: Math.max(0, current.endMinute - run.minute),
    minutes: current.endMinute - current.startMinute,
  };
}
