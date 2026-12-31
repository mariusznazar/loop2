import { BRANCHES, type BranchDef, type BranchId } from "./data/skills.js";
import { rejudgedAfterBranch } from "./fault-marks.js";
import type { GameResult } from "./game.js";
import {
  branchRank,
  purchaseOpen,
  skillProgress,
  tierReached,
} from "./skills.js";
import type { CharacterId, GameState } from "./types.js";

/**
 * Buys the next rank of a branch for a character, into the team's character alone, never into the
 * map run of the state. Refuses while purchases are closed (`purchaseOpen`), and refuses unknown
 * trees, missing skills, branches whose tier is not reached (D-494) and unaffordable ranks.
 */
export function buyBranch(
  state: GameState,
  characterId: number,
  branchId: BranchId,
): GameResult {
  if (!purchaseOpen(state, characterId)) return { state, events: [] };
  const branch: BranchDef | undefined = Object.hasOwn(BRANCHES, branchId)
    ? BRANCHES[branchId]
    : undefined;
  const character = state.team.characters.find(
    (entry) => entry.id === characterId,
  );
  if (
    !branch ||
    !character?.skills[branch.skill] ||
    !state.understanding.trees.includes(branch.skill)
  )
    return { state, events: [] };
  const rank = branchRank(character.skills, branchId);
  const cost = branch.costs[rank];
  if (
    cost === undefined ||
    !tierReached(character.skills, branchId) ||
    skillProgress(character.skills, branch.skill).points < cost
  )
    return { state, events: [] };
  const skill = character.skills[branch.skill]!;
  const skills = {
    ...character.skills,
    [branch.skill]: {
      ...skill,
      ranks: { ...skill.ranks, [branchId]: rank + 1 },
    },
  };
  return {
    state: rejudgedAfterBranch({
      ...state,
      team: {
        ...state.team,
        characters: state.team.characters.map((entry) =>
          entry === character ? { ...entry, skills } : entry,
        ),
      },
    }),
    events: [],
  };
}

/**
 * Takes back the last bought rank of a branch of a character (D-492), as `buyBranch` buys one. It refuses
 * while purchases are closed (`purchaseOpen`, D-200), an unknown character or branch, and a branch with no
 * rank bought. Otherwise the rank's points come back, since the points spent are counted from the ranks
 * held; a branch left with no rank has no entry among the ranks; and the character's count of judging
 * resets rises by one (D-463), which never falls. The skills of a map run going on or waiting are kept.
 */
export function takeBackBranch(
  state: GameState,
  characterId: CharacterId,
  branchId: BranchId,
): GameResult {
  if (!purchaseOpen(state, characterId)) return { state, events: [] };
  const branch: BranchDef | undefined = Object.hasOwn(BRANCHES, branchId)
    ? BRANCHES[branchId]
    : undefined;
  const character = state.team.characters.find(
    (entry) => entry.id === characterId,
  );
  if (!branch || !character?.skills[branch.skill]) return { state, events: [] };
  const rank = branchRank(character.skills, branchId);
  if (rank === 0) return { state, events: [] };
  const skill = character.skills[branch.skill]!;
  const ranks = { ...skill.ranks };
  if (rank === 1) delete ranks[branchId];
  else ranks[branchId] = rank - 1;
  const skills = {
    ...character.skills,
    [branch.skill]: { ...skill, ranks },
  };
  return {
    state: rejudgedAfterBranch({
      ...state,
      team: {
        ...state.team,
        characters: state.team.characters.map((entry) =>
          entry === character
            ? {
                ...entry,
                skills,
                judgingResets: entry.judgingResets + 1,
              }
            : entry,
        ),
      },
    }),
    events: [],
  };
}
