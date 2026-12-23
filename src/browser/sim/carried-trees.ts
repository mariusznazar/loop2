// The skill trees a carried character keeps (D-545): a tree stays bought whole only where today's
// data still let every rank bought in it be held, and otherwise goes back empty with its points.
import {
  BRANCHES,
  SKILLS,
  type BranchDef,
  type SkillDef,
} from "./data/skills.js";
import { formerIdentifier, type FormerSource } from "./former-names-lookup.js";
import type { SkillId } from "./data/skills.js";
import type { Character, CharacterSkills } from "./types.js";

type Tree = NonNullable<CharacterSkills[SkillId]>;

/**
 * The data a tree is held against: today's by default, or made-up data given to a test. The former
 * names read the branches of `former.today`, which should hold the same branches as `branches`.
 */
export type TreeSource = {
  branches: Readonly<Record<string, BranchDef>>;
  skills: Readonly<Record<string, SkillDef>>;
  former?: FormerSource;
};

export const TODAY_TREES: TreeSource = { branches: BRANCHES, skills: SKILLS };

/** A tree that went back empty, named with its character for the notice (D-96). */
export type EmptiedTree = {
  characterId: number;
  characterName: string;
  skill: string;
  skillName: string;
};

export type KeptTrees = {
  skills: CharacterSkills;
  emptied: EmptiedTree[];
};

/**
 * The trees of a carried character under the data: each tree whose every bought branch can still be
 * held is kept whole, a branch that a former name points at stays bought under its new identifier,
 * and each other tree goes back empty and is named. The character and its skills are not changed.
 */
export function keptTrees(
  character: Pick<Character, "id" | "name" | "skills">,
  source: TreeSource = TODAY_TREES,
): KeptTrees {
  const skills: CharacterSkills = {};
  const emptied: EmptiedTree[] = [];
  for (const [id, tree] of Object.entries(character.skills) as [
    string,
    Tree | undefined,
  ][]) {
    if (tree === undefined) continue;
    const ranks = keptRanks(id, tree, source);
    skills[id as SkillId] = { practice: tree.practice, ranks: ranks ?? {} };
    if (ranks === undefined)
      emptied.push({
        characterId: character.id,
        characterName: character.name,
        skill: id,
        skillName: source.skills[id]?.name ?? id,
      });
  }
  return { skills, emptied };
}

/**
 * The ranks of one tree under the data, by the identifier each branch has now, or undefined where a
 * bought branch cannot be held. The points are compared as earned and spent: the thresholds the
 * practice reaches against the costs of the ranks, never against the points `skillProgress` shows.
 */
function keptRanks(
  skill: string,
  tree: Tree,
  source: TreeSource,
): Record<string, number> | undefined {
  const def = Object.hasOwn(source.skills, skill)
    ? source.skills[skill]
    : undefined;
  const earned = def?.thresholds.filter((t) => tree.practice >= t).length ?? 0;
  const ranks: Record<string, number> = {};
  let spent = 0;
  for (const [oldId, count] of Object.entries(tree.ranks)) {
    const rank = count ?? 0;
    if (rank <= 0) continue;
    const answer = formerIdentifier("branches", oldId, source.former);
    if (answer.kind === "gone") return undefined;
    const branch = Object.hasOwn(source.branches, answer.id)
      ? source.branches[answer.id]
      : undefined;
    if (
      def === undefined ||
      branch === undefined ||
      branch.skill !== skill ||
      rank > branch.costs.length ||
      branch.tier > earned + 1 ||
      ranks[answer.id] !== undefined
    )
      return undefined;
    ranks[answer.id] = rank;
    spent += branch.costs
      .slice(0, rank)
      .reduce((total: number, cost: number) => total + cost, 0);
  }
  return spent <= earned ? ranks : undefined;
}
