/** The functions of the programs (D-1140) as the rules of the game read them. */
import type { FunctionUse, RuleAction } from "./types.js";

/** Whether what stands as the action of a rule is a use of a function. */
export function isFunctionUse(action: RuleAction): action is FunctionUse {
  return "use" in action;
}
