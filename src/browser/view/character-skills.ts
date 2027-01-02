import {
  BRANCHES,
  SKILLS,
  type BranchDef,
  type BranchId,
  type SkillId,
} from "../sim/data/skills.js";
import {
  branchRank,
  paidPractice,
  skillProgress,
  tierReached,
} from "../sim/skills.js";
import type { Character, Practice } from "../sim/types.js";
import { countedName } from "./counted-name.js";

/**
 * The row of a known tree on the screen Postać (D-199), in its columns: the tree's name, „poziom
 * {p}”, the share of the bar of practice, filled by the practice against the next threshold and full
 * after the last, „{wprawa} / {próg}” or „najwyższy” after the last threshold, „{k} pkt” where points
 * wait to be spent and null where none do, and „+{n} pkt czeka w pętli” where the practice waiting in
 * the character's earning loop gives new points to spend, null where it gives none.
 */
export type TreeRow = {
  name: string;
  level: string;
  share: number;
  amount: string;
  points: string | null;
  waiting: string | null;
};

/**
 * The row of the known tree `id` of the character, with `waiting` the practice that waits in its
 * earning loop, `{}` for a character in none. Pure.
 */
export function treeRow(
  character: Character,
  id: SkillId,
  waiting: Practice,
): TreeRow {
  const progress = skillProgress(character.skills, id);
  const practice = character.skills[id]?.practice ?? 0;
  const after = skillProgress(paidPractice(character.skills, waiting), id);
  const gained = after.points - progress.points;
  return {
    name: SKILLS[id].name,
    level: `poziom ${progress.level}`,
    share: progress.next === null ? 1 : Math.min(1, practice / progress.next),
    amount:
      progress.next === null ? "najwyższy" : `${practice} / ${progress.next}`,
    points: progress.points > 0 ? `${progress.points} pkt` : null,
    waiting: gained > 0 ? `+${gained} pkt czeka w pętli` : null,
  };
}

/**
 * A number of a branch's preview as the player reads it: at most six decimals, with a decimal comma
 * and no trailing zeros, so the computer's rounding (0.15000000000000002) never shows.
 */
function previewNumber(value: number): string {
  return String(Number(value.toFixed(6))).replace(".", ",");
}

/**
 * The value a branch with a numeric preview gives at `rank` bought steps, 0 for none, with its unit:
 * its value with no step plus its change for each step, never below its floor. A unit of one string
 * stands as the data give it; a unit of three forms stands in the form the value takes in Polish by
 * the rule of `countedName` („1 cios”, „4 ciosy”, „5 ciosów”). A value above 0 of a preview that gives
 * the most the branch gives stands with „do ” before it („do 3 min skrócenia”). The screen Postać
 * writes „teraz → po kupnie” from it and the screen Wiedza the line of the branch's steps (D-199,
 * D-416). Pure.
 */
export function rankValue(
  preview: NonNullable<BranchDef["preview"]>,
  rank: number,
): string {
  const value = Math.max(
    preview.minimum ?? -Infinity,
    preview.base + preview.step * rank,
  );
  const unit =
    typeof preview.unit === "string"
      ? preview.unit
      : countedName(value, preview.unit);
  const lead = preview.atMost === true && value > 0 ? "do " : "";
  return `${lead}${previewNumber(value)} ${unit}`;
}

/**
 * The words of a tile of a branch on the screen Postać (D-199), each part on its own: the name, the
 * ranks bought (at most all ranks) and all ranks, the dots of the ranks (●●○), the description, „teraz {v} → po kupnie
 * {v}” (the value alone once fully bought, null at a branch with no number, and the sentence that it
 * adds nothing where a bought branch leaves it so), the price of the next
 * rank (null once fully bought), and the heading of its tier „od poziomu {n}” with whether the
 * character's level of the skill reaches that tier (D-494, D-496).
 */
export type BranchCard = {
  name: string;
  rank: number;
  maxRank: number;
  dots: string;
  description: string;
  value: string | null;
  price: number | null;
  tier: string;
  tierReached: boolean;
};

/**
 * The sentence a bought branch of the character puts in place of the preview of `branch`, which then
 * adds nothing (D-199); null where none does.
 */
function voidedNote(character: Character, branch: BranchDef): string | null {
  for (const id of Object.keys(BRANCHES) as BranchId[]) {
    const { voids }: BranchDef = BRANCHES[id];
    if (
      voids?.effect === branch.effect.kind &&
      branchRank(character.skills, id) > 0
    )
      return voids.note;
  }
  return null;
}

/** The tile of the branch `id` of the character, every part read from the data. Pure. */
export function branchCard(character: Character, id: BranchId): BranchCard {
  const branch: BranchDef = BRANCHES[id];
  const rank = branchRank(character.skills, id);
  const maxRank = branch.costs.length;
  // A rank above the prices, which a change of the data that drops a price leaves, reads as full (D-386).
  const filled = Math.min(rank, maxRank);
  let value = voidedNote(character, branch);
  if (value === null && branch.preview) {
    value = `teraz ${rankValue(branch.preview, rank)}`;
    if (rank < maxRank)
      value += ` → po kupnie ${rankValue(branch.preview, rank + 1)}`;
  }
  return {
    name: branch.name,
    rank: filled,
    maxRank,
    dots: "●".repeat(filled) + "○".repeat(maxRank - filled),
    description: branch.description,
    value,
    price: branch.costs[rank] ?? null,
    tier: `od poziomu ${branch.tier}`,
    tierReached: tierReached(character.skills, id),
  };
}

/**
 * A tier of an open tree on the screen Postać (D-199): the heading „od poziomu {n}” its branches
 * share, whether the character's level of the skill reaches it, and the tiles of its branches.
 */
export type BranchTier = {
  heading: string;
  reached: boolean;
  tiles: { id: BranchId; card: BranchCard }[];
};

/**
 * The tiers of the tree `tree` of the character, from the lowest level up, the branches of a tier in
 * the order of the data. Pure.
 */
export function branchTiers(character: Character, tree: SkillId): BranchTier[] {
  const ids = (Object.keys(BRANCHES) as BranchId[])
    .filter((id) => BRANCHES[id].skill === tree)
    .sort((a, b) => BRANCHES[a].tier - BRANCHES[b].tier);
  const tiers: BranchTier[] = [];
  for (const id of ids) {
    const card = branchCard(character, id);
    let last = tiers.at(-1);
    if (last?.heading !== card.tier) {
      last = { heading: card.tier, reached: card.tierReached, tiles: [] };
      tiers.push(last);
    }
    last.tiles.push({ id, card });
  }
  return tiers;
}

/**
 * The line of the practice of a map run (D-201): its positive gains in the order of the skills' data,
 * or an empty line before the first effect. A run that pays its practice reads „Wprawa w tym
 * przejściu: …”; a manual run of a map its character completed, which pays none (D-489), reads „Wprawa zebrana w tym
 * przejściu, która nie wejdzie do umiejętności: …”. Pure.
 */
export function practiceText(practice: Practice, paid: boolean): string {
  const gains = practiceGains(practice);
  if (gains === "") return "";
  const lead = paid
    ? "Wprawa w tym przejściu"
    : "Wprawa zebrana w tym przejściu, która nie wejdzie do umiejętności";
  return `${lead}: ${gains}`;
}

/** The gains of a practice in the order of the skills' data, „Eksploracja +3 · …”; empty where none. Pure. */
export function practiceGains(practice: Practice): string {
  return (Object.keys(SKILLS) as SkillId[])
    .filter((id) => (practice[id] ?? 0) > 0)
    .map((id) => `${SKILLS[id].name} +${practice[id]}`)
    .join(" · ");
}
