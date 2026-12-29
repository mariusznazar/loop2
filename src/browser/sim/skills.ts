import { takesItem, type ItemAction } from "./action-targets.js";
import type { BranchEffect } from "./data/branch-effects.js";
import { rejudgedAfterBranch } from "./fault-marks.js";
import { ACTIONS } from "./data/actions.js";
import {
  ITEMS,
  type ItemId,
  type PieceKind,
  type PieceNumberName,
} from "./data/items.js";
import { mapRunEnded } from "./run-end.js";
import { toolShortening, type ToolGear } from "./tools.js";
import {
  BRANCHES,
  SKILLS,
  MINIMUM_ACTION_MINUTES,
  type BranchDef,
  type BranchId,
  type GrownPair,
  type SkillDef,
  type SkillId,
} from "./data/skills.js";
import type {
  Action,
  CharacterId,
  CharacterSkills,
  Condition,
  GameState,
  Practice,
} from "./types.js";
import type { GameResult } from "./game.js";

/** New characters own only practice and purchased ranks; all other skill values are derived. */
export function newSkills(
  predispositions: readonly SkillId[],
): CharacterSkills {
  return Object.fromEntries(
    predispositions.map((skill) => [skill, { practice: 0, ranks: {} }]),
  );
}

/** An independent snapshot for a map run, including each purchased-rank record. */
export function copySkills(skills: CharacterSkills): CharacterSkills {
  return Object.fromEntries(
    Object.entries(skills).map(([id, skill]) => [
      id,
      { practice: skill.practice, ranks: { ...skill.ranks } },
    ]),
  );
}

/** Each reached threshold grants one level and one point; unused practice remains visible. Points spent above those granted leave none (D-386). */
export function skillProgress(
  skills: CharacterSkills,
  id: SkillId,
): { level: number; next: number | null; points: number } {
  const skill = skills[id];
  const practice = skill?.practice ?? 0;
  const thresholds: readonly number[] = SKILLS[id].thresholds;
  const reached = thresholds.filter(
    (threshold) => practice >= threshold,
  ).length;
  const spent = Object.entries(BRANCHES).reduce(
    (sum, [branchId, branch]) =>
      sum +
      (branch.skill === id
        ? branch.costs
            .slice(0, skill?.ranks[branchId as BranchId] ?? 0)
            .reduce((total: number, cost: number) => total + cost, 0)
        : 0),
    0,
  );
  return {
    level: reached + 1,
    next: thresholds[reached] ?? null,
    points: Math.max(0, reached - spent),
  };
}

/** The rank in the branch's own skill, or zero for an unbought branch. */
export function branchRank(skills: CharacterSkills, id: BranchId): number {
  return skills[BRANCHES[id].skill]?.ranks[id] ?? 0;
}

/**
 * Whether the level of the branch's skill reaches the tier of the branch (D-494). The level comes
 * from practice alone, so no rank bought moves it.
 */
export function tierReached(skills: CharacterSkills, id: BranchId): boolean {
  const branch: BranchDef = BRANCHES[id];
  return skillProgress(skills, branch.skill).level >= branch.tier;
}

/**
 * Whether an effect that names actions reaches an action and its target: the action is among them
 * and, for an effect that shortens the pairs its branch's skill grows, the pair of the action and
 * its target is one of them. An effect that names no actions reaches every action.
 */
function reaches(
  branch: BranchDef,
  effect: BranchEffect,
  action?: Action["kind"],
  item?: ItemId,
): boolean {
  if (!("actions" in effect)) return true;
  if (!action || !effect.actions.includes(action)) return false;
  return (
    effect.kind !== "grownDuration" ||
    (SKILLS[branch.skill] as SkillDef).grownBy.some((pair) =>
      pairCovers(pair, action, item),
    )
  );
}

/**
 * Sum the purchased effects that apply to this action and its target, without storing derived
 * values. The branches are walked in the order of their data with no list made of them, since the
 * map runs of the game and of the balance instrument ask this at almost every game minute.
 */
export function skillBonus(
  skills: CharacterSkills,
  kind: BranchEffect["kind"],
  action?: Action["kind"],
  item?: ItemId,
): number {
  let sum = 0;
  for (const id in BRANCHES) {
    const branch: BranchDef = BRANCHES[id as BranchId];
    const effect: BranchEffect = branch.effect;
    if (effect.kind !== kind || !reaches(branch, effect, action, item))
      continue;
    sum +=
      branchRank(skills, id as BranchId) *
      ("amount" in effect ? effect.amount : 1);
  }
  return sum;
}

/**
 * The health one piece of a healing item gives back to a character: the item's healing of the data
 * plus the bought healing of its tree, 5 for each rank of „Mocniejszy zwój” (D-145). An item the data
 * give no healing gives none.
 */
export function healingOf(skills: CharacterSkills, item: ItemId): number {
  const healing = ITEMS[item].healing;
  return healing ? healing.health + skillBonus(skills, "healing") : 0;
}

/**
 * The blows more that a character's bought ranks of „Mocne wiązanie” give an item (D-562): 5 for
 * each rank, for a weapon whose row carries the mark of binding and for no other item. The piece of
 * such a weapon kept piece by piece gets it added to the blows its data give at its making (D-473).
 */
export function bindingBlowsOf(skills: CharacterSkills, item: ItemId): number {
  const { binding, weapon } = ITEMS[item];
  return binding && weapon !== undefined
    ? skillBonus(skills, "bindingBlows")
    : 0;
}

/**
 * The number more that the bought ranks of a maker give a piece of `kind` at its making, for the
 * number `name` (D-473): `amount` for each rank of a branch whose effect names that number and whose
 * skill grows the making of the kind. A piece also carries the numbers its row marks as fixed, which
 * no branch moves (D-472): the caller asks only for the numbers the row draws.
 */
export function pieceNumberBonusOf(
  skills: CharacterSkills,
  kind: PieceKind,
  name: PieceNumberName,
): number {
  const growing = skillsGrowing("craft", kind);
  let sum = 0;
  for (const id in BRANCHES) {
    const branch: BranchDef = BRANCHES[id as BranchId];
    const effect: BranchEffect = branch.effect;
    if (
      effect.kind !== "pieceNumber" ||
      (effect.number !== name && effect.otherNumber !== name) ||
      !growing.includes(branch.skill)
    )
      continue;
    sum += branchRank(skills, id as BranchId) * effect.amount;
  }
  return sum;
}

/**
 * The target an action names for the minutes read here: the resource of „Zbierz”, which a tool may
 * serve, and otherwise the item of `targetItem`.
 */
export function actionTarget(action: Action): ItemId | undefined {
  return action.kind === "gather" ? action.resource : targetItem(action);
}

/**
 * The game minutes the data give an action, before the character's skills and tools: its own, or those
 * of the property of its target that its row names; null where they come from the tile of a step.
 */
export function dataMinutes(action: Action): number | null {
  const { minutes } = ACTIONS[action.kind];
  if (minutes === null || typeof minutes === "number") return minutes;
  const target = action as { item?: ItemId; resource?: ItemId };
  return ITEMS[(target.item ?? target.resource)!][minutes.fromTarget]!.minutes;
}

/**
 * Applies the run's duration bonuses, the minutes of a tool the gear holds for the action (D-387), and
 * the one-game-minute floor (D-374). `item` is the target of the action: a branch that shortens the
 * pairs its skill grows reaches the action only for a target among them, and a tool reaches it by its
 * verb and target. `gear` is the character's gear; without it no tool shortens the action.
 */
export function actionMinutes(
  base: number,
  action: Action["kind"],
  skills: CharacterSkills,
  item?: ItemId,
  gear?: ToolGear,
): number {
  return Math.max(
    MINIMUM_ACTION_MINUTES,
    base -
      skillBonus(skills, "duration", action) -
      skillBonus(skills, "grownDuration", action, item) -
      toolShortening(gear, action, item),
  );
}

/**
 * Whether the character bought every branch whose effect `opens` picks out; true where no branch does.
 * The branches are walked with no list made of them, as in `skillBonus`.
 */
function openingsBought(
  skills: CharacterSkills,
  opens: (effect: BranchEffect) => boolean,
): boolean {
  for (const id in BRANCHES) {
    if (
      opens(BRANCHES[id as BranchId].effect) &&
      branchRank(skills, id as BranchId) === 0
    )
      return false;
  }
  return true;
}

/** An action opened by a branch requires the character's purchase. */
export function branchActionAvailable(
  skills: CharacterSkills,
  action: Action["kind"],
): boolean {
  return openingsBought(
    skills,
    (effect) => effect.kind === "action" && effect.action === action,
  );
}

/** A condition of the program opened by a branch requires the character's purchase (D-119). */
export function branchConditionAvailable(
  skills: CharacterSkills,
  condition: Condition["kind"],
): boolean {
  return openingsBought(
    skills,
    (effect) => effect.kind === "condition" && effect.condition === condition,
  );
}

/** The item an action names as its target; undefined for an action that takes no item. */
export function targetItem(action: Action): ItemId | undefined {
  return takesItem(action.kind) ? (action as ItemAction).item : undefined;
}

/**
 * Whether a pair of a character skill covers an action's verb and target: the verb is the same and
 * the pair names no item, which covers every target of its verb, or names the action's item.
 */
export function pairCovers(
  pair: GrownPair,
  action: Action["kind"],
  item?: ItemId,
): boolean {
  return (
    pair.action === action && (pair.item === undefined || pair.item === item)
  );
}

/** The character skills, in the order of the data, whose pairs cover an action's verb and target. */
export function skillsGrowing(
  action: Action["kind"],
  item?: ItemId,
): SkillId[] {
  return (Object.keys(SKILLS) as SkillId[]).filter((skill) =>
    (SKILLS[skill] as SkillDef).grownBy.some((pair) =>
      pairCovers(pair, action, item),
    ),
  );
}

/**
 * One successful effect grants one practice, regardless of pieces moved or tiles revealed, to the
 * character skill whose pair covers the action's verb and, for an action that takes an item, its
 * item.
 */
export function practiced(
  practice: Practice,
  action: Action["kind"],
  item?: ItemId,
): Practice {
  const id = skillsGrowing(action, item)[0];
  return id ? { ...practice, [id]: (practice[id] ?? 0) + 1 } : practice;
}

/** Combines successful effects without changing either input. */
export function sumPractice(left: Practice, right: Practice): Practice {
  const result = { ...left };
  for (const id of Object.keys(right) as SkillId[])
    result[id] = (result[id] ?? 0) + right[id]!;
  return result;
}

/**
 * Whether a character has no practice yet: none in any of its skills, no rank of any branch bought,
 * and none in `gathered`, the practice gathered at its earning loop.
 */
export function hasNoPractice(
  skills: CharacterSkills,
  gathered: Practice,
): boolean {
  return (
    Object.values(gathered).every((practice) => (practice ?? 0) === 0) &&
    Object.values(skills).every(
      (skill) =>
        (skill?.practice ?? 0) === 0 &&
        Object.values(skill?.ranks ?? {}).every((rank) => (rank ?? 0) === 0),
    )
  );
}

/** Pays a completed run into the character's existing skills, leaving ranks intact. */
export function paidPractice(
  skills: CharacterSkills,
  practice: Practice,
): CharacterSkills {
  return Object.fromEntries(
    Object.entries(skills).map(([id, skill]) => [
      id,
      { ...skill, practice: skill.practice + (practice[id as SkillId] ?? 0) },
    ]),
  );
}

/**
 * Whether the game takes a purchase now (D-200): always but while a manual map run goes on, neither
 * paused nor ended. A map run that waits in a pause, or has ended and waits for „Restart” or
 * „Zakończ”, leaves purchases open; it keeps the skills of its start, so a purchase changes nothing
 * in it.
 */
export function purchaseOpen(state: GameState): boolean {
  const run = state.run;
  return run === null || state.paused || mapRunEnded(run);
}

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
  if (!purchaseOpen(state)) return { state, events: [] };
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
  if (!purchaseOpen(state)) return { state, events: [] };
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
