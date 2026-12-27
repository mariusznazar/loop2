// The rule group the game makes with no name from the player.
import type { GroupId, RuleGroup } from "./types.js";

/** An empty rule group numbered `id`, named „Grupa {id}”, under „Zawsze” (D-91, D-123). */
export function numberedGroup(id: GroupId): RuleGroup {
  return { id, name: `Grupa ${id}`, condition: { kind: "always" }, rules: [] };
}
