import {
  backpackCap,
  backpackCount,
  backpackRoom,
  holds,
  itemName,
  lacking,
  lackingFirst,
  shortOfOne,
  unknownPlace,
  resourcesLie,
} from "./character.js";
import { campfireSticks, natureEnergyCost } from "./action-price.js";
import { attackPossibleWithin } from "./attack-cooldown.js";
import {
  combatItem,
  combatPiece,
  healsInCombat,
  missingInCombat,
  otherInHand,
} from "./combat-pieces.js";
import { programConditionDef } from "./camp-programs.js";
import { BALANCE } from "./data/balance.js";
import { CAMPFIRE } from "./data/campfire.js";
import { FURNACE } from "./data/furnace.js";
import { ACTIONS, type ActionDef, type LastingEffect } from "./data/actions.js";
import { WIELDING_SLOT } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { equipRefusal } from "./equipping.js";
import { type Piece } from "./pieces.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import { hexDistance, neighbours, tileAt } from "./hex.js";
import { RESOURCES, type ResourceId } from "./data/resources.js";
import { wrapLeft } from "./spells.js";
import { placeHasEmptySlot } from "./gear-places.js";
import {
  branchActionAvailable,
  branchConditionAvailable,
  skillBonus,
  targetItem,
  skillsOn,
} from "./skills.js";
import { backpackTool, backpackToolKind } from "./tools.js";
import {
  BRANCH_NOT_BOUGHT,
  joinedConditionInRepertoire,
  outsideReason,
  type Reach,
} from "./understanding.js";
import {
  goneInCondition,
  goneRuleReason,
  holdsActionOfToday,
  isGonePart,
} from "./gone-parts.js";
import { isFunctionUse } from "./program-functions.js";
import { isOpposite } from "./rule-conditions.js";
import {
  campfireTarget,
  furnaceTarget,
  nearestCampfireMinutes,
  walkTarget,
} from "./walk-targets.js";
import { namedResources } from "./walk-things.js";
import { blowsLostIn } from "./wear.js";
import { patchRefusal, repairRefusal, sharpenRefusal } from "./mending.js";
import {
  campfireHere,
  dismantleRefusal,
  greatRenewalRefusal,
  summonRefusal,
} from "./branch-actions.js";
import { enchantRefusal } from "./enchanting.js";
import { cookingRefusal } from "./cooking.js";
import {
  feedFurnaceRefusal,
  furnaceHere,
  furnaceWorkRefusal,
  lightFurnaceRefusal,
  rekindleFurnaceRefusal,
  reforgeRefusal,
} from "./furnace.js";
import { extractionRefusal } from "./extraction.js";
import { fightCost } from "./fight-resources.js";
import { feedRefusal, lowestFedSatiety, walkToFedRefusal } from "./fed.js";
import type {
  Action,
  Activity,
  CharacterSkills,
  Condition,
  ConditionContext,
  FightTurn,
  GroupId,
  JoinedCondition,
  MapRun,
  Program,
  ProgramKind,
  ProgramRule,
  RuleId,
  RunCharacter,
} from "./types.js";

/** The part of a map run the program reads: never the generator, never the current activity. */
export type RunView = Pick<
  MapRun,
  | "tiles"
  | "character"
  | "campfires"
  | "furnace"
  | "fed"
  | "body"
  | "natureEnergy"
  | "hasNatureEnergy"
  | "wrap"
  | "dish"
  | "mapId"
  | "minute"
  | "attackCooldownStart"
  | "lastCombat"
> & {
  /**
   * The effects that stay on the creature, at most one of a kind, in a turn of an encounter; absent
   * outside one, so of the signs of the rules only those of the defence, read after the character's
   * first turn, know of them (D-309).
   */
  lasting?: Partial<Record<LastingEffect["kind"], LastingEffect>>;
};

/**
 * The steps „Wyczuj” reaches from the character's tile: the data's radius and one more for each rank of
 * „Dalsze wyczucie” of a character of `skills` (D-379).
 */
export function senseRadius(skills: CharacterSkills): number {
  return ACTIONS.sense.spell.radius + skillBonus(skills, "senseRadius");
}

/** The number a kind of condition takes, from the conditions' data. */
export type ConditionNumber = {
  defaultValue: number;
  min: number;
  max: number;
  /** The numbers taken lie on this step counted from `min`. */
  step: number;
};

/**
 * The number a kind of condition takes in a program of `programKind`, whose range may be another at
 * the camp; null for a kind that takes none.
 */
export function conditionNumber(
  kind: Condition["kind"],
  programKind: ProgramKind = "map",
): ConditionNumber | null {
  const def = programConditionDef(programKind, kind);
  const { defaultValue, min, max, step } = def;
  if (
    defaultValue === undefined ||
    min === undefined ||
    max === undefined ||
    step === undefined
  )
    return null;
  return { defaultValue, min, max, step };
}

/** Decimal places a step has: 1 for 0.1, 0 for 1. */
function stepPlaces(step: number): number {
  return String(step).split(".")[1]?.length ?? 0;
}

/**
 * `value` on the nearest point of the step counted from the minimum, as the decimal with as many
 * places as the step has — 36.6, never 36.60000000000001. The range is not applied.
 */
export function onStep(value: number, number: ConditionNumber): number {
  const steps = Math.round((value - number.min) / number.step);
  // `+ 0` turns a -0 into 0.
  return (
    Number(
      (number.min + steps * number.step).toFixed(stepPlaces(number.step)),
    ) + 0
  );
}

function revealedHere(run: RunView): boolean {
  return tileAt(run.tiles, run.character.at)?.revealed === true;
}

/** The stock of a resource on the character's tile; an unrevealed tile counts as empty. */
export function stockHere(run: RunView, resource: ResourceId): number {
  const here = tileAt(run.tiles, run.character.at);
  if (!here || !here.revealed) return 0;
  return here.stock[resource] ?? 0;
}

/**
 * Whether a condition holds in the direction its kind names, and `null` where there is nothing
 * to ask about, so that it holds in neither direction (D-376).
 */
function kindHolds(
  run: RunView,
  condition: Condition,
  context?: ConditionContext,
): boolean | null {
  switch (condition.kind) {
    case "always":
      return true;
    case "emptyPlace":
      return placeHasEmptySlot(run.character.gear, condition.place);
    case "hereBelow":
      return stockHere(run, condition.resource) < condition.value;
    case "temperatureBelow":
      return run.body.temperature < condition.value;
    case "satietyBelow":
      return run.body.satiety < condition.value;
    case "fedSatietyBelow": {
      const lowest = lowestFedSatiety(run);
      return lowest === undefined ? null : lowest < condition.value;
    }
    case "natureEnergyBelow":
      // A character without nature energy has no energy below any number or from it up (D-175).
      return run.hasNatureEnergy ? run.natureEnergy < condition.value : null;
    case "staminaBelow":
      // Only a turn of a fight of a character with stamina gives one (D-151, D-1260).
      return context?.stamina === undefined
        ? null
        : context.stamina < condition.value;
    case "healthBelow":
      return (context?.health ?? run.body.health) < condition.value;
    case "opponentHealthBelow":
      return context?.opponentHealth === undefined
        ? null
        : context.opponentHealth < condition.value;
    case "opponentPrepares":
      if (context === undefined) return null;
      return condition.move === "guard"
        ? context.defends === true
        : context.announced === condition.move;
    case "itemBelow":
      return run.character.backpack[condition.item] < condition.value;
    case "backpackRoomBelow":
      return backpackRoom(run.character, run.mapId) < condition.value;
    case "campfireLeftBelow":
      return nearestCampfireMinutes(run) < condition.value;
    case "awayFromCampfire":
      return campfireHere(run) === undefined;
    case "furnaceLeftBelow":
      return (run.furnace?.minutesLeft ?? 0) < condition.value;
    case "awayFromFurnace":
      return furnaceHere(run) === undefined;
    case "attackPossibleWithin":
      return attackPossibleWithin(run, condition.value);
    case "dishBelow":
      // No working dish reads as 0 minutes, which every number from 1 up is above (D-376).
      return (run.dish?.minutesLeft ?? 0) < condition.value;
  }
}

/**
 * Whether a condition of a program rule holds now, in the direction it names: the opposite direction
 * holds exactly where that of its kind does not, save where there is nothing to ask about.
 */
export function conditionHolds(
  run: RunView,
  condition: Condition,
  context?: ConditionContext,
): boolean {
  const holds = kindHolds(run, condition, context);
  return holds !== null && holds !== isOpposite(condition);
}

/**
 * Whether a condition of one or of several holds now (D-491): a list „wszystkie” where every part of
 * it holds, a list „którykolwiek” where some part does, and a condition of the closed list as
 * `conditionHolds` gives. A gone part does not hold (D-547).
 */
export function joinedConditionHolds(
  run: RunView,
  condition: JoinedCondition,
  context?: ConditionContext,
): boolean {
  if (isGonePart(condition)) return false;
  if ("kind" in condition) return conditionHolds(run, condition, context);
  const holds = (part: JoinedCondition) =>
    joinedConditionHolds(run, part, context);
  return condition.connective === "all"
    ? condition.parts.every(holds)
    : condition.parts.some(holds);
}

/**
 * The mark beside a condition of one or of several (D-300): `true` where a condition of the closed list
 * holds now, `false` where it does not, and for a list the marks of its parts in its shape. Every part
 * is marked, also one after a part that already decided its list, which `joinedConditionHolds` never
 * reaches. A condition of a branch the character has not bought, or of a skill the map of the run
 * suppresses, is always `false` (D-120, D-300).
 */
export type JoinedMark = boolean | { parts: JoinedMark[] };

/** The mark beside a condition of one or of several, each part judged as `joinedConditionHolds` judges it. */
export function joinedConditionMark(
  run: RunView,
  condition: JoinedCondition,
  context?: ConditionContext,
): JoinedMark {
  if (isGonePart(condition)) return false;
  if ("kind" in condition)
    return (
      branchConditionAvailable(
        skillsOn(run.character.skills, run.mapId),
        condition.kind,
      ) && conditionHolds(run, condition, context)
    );
  return {
    parts: condition.parts.map((part) =>
      joinedConditionMark(run, part, context),
    ),
  };
}

/** The name of a resource on a map as the game writes it, in lower case: read from its row. */
function resourceName(resource: ResourceId): string {
  return RESOURCES[resource].name;
}

/**
 * „brakuje 1 × {narzędzie}” for an action that takes a use of a tool of the backpack where the
 * backpack holds none; null otherwise.
 */
function lackingTool(
  character: Pick<RunCharacter, "backpackPieces">,
  action: Action,
): string | null {
  const target = targetItem(action);
  const kind = backpackToolKind(action.kind, target);
  if (kind === null) return null;
  return backpackTool(character, action.kind, target) === null
    ? `brakuje 1 × ${itemName(kind)}`
    : null;
}

/**
 * „brakuje 1 × {rzecz}” for an action that asks for a thing in the backpack as it starts and finds
 * none (D-380); null otherwise.
 */
function lackingNeeded(
  backpack: RunCharacter["backpack"],
  kind: Action["kind"],
): string | null {
  const { needsInBackpack } = ACTIONS[kind] as ActionDef;
  return needsInBackpack === undefined
    ? null
    : shortOfOne(backpack, needsInBackpack);
}

/**
 * Whether an unrevealed tile lies within `radius` steps of the character's tile, which counts as one
 * of them (D-25): where none does, „Wyczuj” has nothing to reveal.
 */
function unrevealedWithin(run: RunView, radius: number): boolean {
  return run.tiles.some(
    (tile) =>
      !tile.revealed && hexDistance(tile.at, run.character.at) <= radius,
  );
}

/**
 * Why „Odnów — {rzecz}” cannot renew `item` now: null where it can. The spell has one reason,
 * „nic do naprawy”, for an empty main hand, another item in it and a piece of `item` in it that has lost
 * no blow; it has no threshold of lost blows, as „Napraw” has. `item` is a target of the action, so its
 * row carries the mark of repair.
 */
function renewRefusal(
  character: Pick<RunCharacter, "gear" | "gearPieces" | "wear">,
  item: ItemId,
): string | null {
  const worn =
    character.gear[WIELDING_SLOT] === item &&
    blowsLostIn(character, WIELDING_SLOT, item) > 0;
  return worn ? null : "nic do naprawy";
}

/**
 * Why an action cannot start now outside combat, in the words of the player: null where it can.
 * The first of these that holds is given: combat, then the world and the backpack, then the nature
 * energy a spell or a making costs, then a branch the character did not buy. Never draws: the wander generator
 * is left as it is.
 */
export function actionRefusal(run: RunView, action: Action): string | null {
  const refusal = worldRefusal(run, action) ?? energyRefusal(run, action);
  if (refusal !== null) return refusal;
  if (!branchActionAvailable(run.character.skills, action.kind))
    return BRANCH_NOT_BOUGHT;
  return null;
}

/** The refusal of an action whose price the nature energy does not reach (D-177); null where it does. */
function energyRefusal(run: RunView, action: Action): string | null {
  return shortOfStrength(
    "energii natury",
    run.natureEnergy,
    natureEnergyCost(action, run.character.skills),
  );
}

/** „brak {zasób}: {ma} z {trzeba}” where what the character has does not reach the cost; else null. */
function shortOfStrength(
  resource: "energii natury" | "wytrzymałości",
  has: number,
  cost: number,
): string | null {
  return has < cost ? `brak ${resource}: ${Math.floor(has)} z ${cost}` : null;
}

/**
 * The refusal of an action of a fight whose cost the character's resource does not reach (D-177, D-1260):
 * the nature energy of a mage, the stamina of another; null where it does.
 */
function strengthRefusal(
  run: RunView,
  action: Action,
  stamina: number | undefined,
): string | null {
  const cost = fightCost(action, run.hasNatureEnergy, run.character.skills);
  if (run.hasNatureEnergy)
    return shortOfStrength("energii natury", run.natureEnergy, cost);
  return stamina === undefined
    ? null
    : shortOfStrength("wytrzymałości", stamina, cost);
}

/**
 * Why the furnace refuses the making of `item`, which lasts the minutes of its recipe; null for a
 * thing made anywhere.
 */
function workplaceRefusal(run: RunView, item: ItemId): string | null {
  const recipe = ITEMS[item].recipe!;
  if (recipe.workplace === undefined) return null;
  return furnaceWorkRefusal(run, recipe.minutes, "craft", item);
}

/** The refusal of an action by combat, the world or the backpack; null where none of them refuses. */
function worldRefusal(run: RunView, action: Action): string | null {
  const backpack = run.character.backpack;
  switch (action.kind) {
    case "wrap":
      return wrapLeft(run) === null ? null : "otulina trwa";
    case "sense":
      return unrevealedWithin(run, senseRadius(run.character.skills))
        ? null
        : "wokół wszystko odkryte";
    case "renew":
      return renewRefusal(run.character, action.item);
    case "explore": {
      const here = tileAt(run.tiles, run.character.at);
      return here !== undefined && !here.revealed
        ? null
        : "kafelek już odkryty";
    }
    case "wander":
      return neighbours(run.tiles, run.character.at).length > 0
        ? null
        : "nie ma dokąd iść";
    case "walkTo": {
      const resources = namedResources(action);
      const target = walkTarget(run, resources);
      if (target === null) return unknownPlace(resources);
      const { names, verb } = resourcesLie(resources);
      return target.minutes > 0 ? null : `${names} ${verb} już tutaj`;
    }
    case "walkToCampfire": {
      const target = campfireTarget(run);
      if (target === null) return "nie ma ogniska";
      return target.minutes > 0 ? null : "już przy ognisku";
    }
    case "walkToWanderers":
      return walkToFedRefusal(run);
    case "walkToFurnace": {
      const target = furnaceTarget(run);
      if (target === null) return "nie ma tu pieca";
      return target.minutes > 0 ? null : "już przy piecu";
    }
    case "lightFurnace":
      return (
        lightFurnaceRefusal(run) ??
        (holds(backpack, FURNACE.light)
          ? lackingTool(run.character, action)
          : lacking(backpack, FURNACE.light))
      );
    case "feedFurnace":
      return feedFurnaceRefusal(run) ?? shortOfOne(backpack, action.item);
    case "rekindleFurnace":
      return (
        rekindleFurnaceRefusal(run) ??
        (holds(backpack, FURNACE.light)
          ? null
          : lacking(backpack, FURNACE.light))
      );
    case "reforge":
      return reforgeRefusal(run, action.item);
    case "gather":
    case "patrol":
      if (stockHere(run, action.resource) <= 0)
        return `tu nie leży ${resourceName(action.resource)}`;
      return backpackCount(backpack) < backpackCap(run.character, run.mapId)
        ? null
        : "plecak pełny";
    case "chip":
    case "split":
      return extractionRefusal(
        run.character,
        run.mapId,
        stockHere(run, action.resource),
        action,
      );
    case "craftCampfire":
      if (!revealedHere(run)) return "kafelek nieodkryty";
      if (campfireHere(run) !== undefined) return "tu już stoi ognisko";
      return holds(backpack, CAMPFIRE.craft)
        ? null
        : lacking(backpack, CAMPFIRE.craft);
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire": {
      const campfire = campfireHere(run);
      if (campfire === undefined) return "tu nie stoi ognisko";
      if (campfire.minutesLeft > 0) return "ognisko już płonie";
      const count = campfireSticks(action.kind, run.character.skills);
      return holds(backpack, { item: CAMPFIRE.light.item, count })
        ? (lackingTool(run.character, action) ??
            lackingNeeded(backpack, action.kind))
        : lacking(backpack, CAMPFIRE.light);
    }
    case "lightItem":
    case "flintItem":
      if (!revealedHere(run)) return "kafelek nieodkryty";
      return (
        shortOfOne(backpack, action.item) ?? lackingTool(run.character, action)
      );
    case "dismantleCampfire":
      return dismantleRefusal(run);
    case "greatRenewal":
      return greatRenewalRefusal(run.character);
    case "summon":
      return summonRefusal(
        run,
        action.resource,
        senseRadius(run.character.skills),
      );
    case "feedCampfire":
      if ((campfireHere(run)?.minutesLeft ?? 0) <= 0)
        return "tu nie płonie ognisko";
      return shortOfOne(backpack, action.item);
    case "drop":
    case "eat":
      return shortOfOne(backpack, action.item);
    case "cookDish":
    case "cookPot":
      return cookingRefusal(run, action);
    case "feed":
      return feedRefusal(run, action.item);
    case "craft":
      return (
        workplaceRefusal(run, action.item) ??
        lackingFirst(backpack, ITEMS[action.item].recipe!.uses)
      );
    case "tend":
      if (run.body.health >= BALANCE.body.startHealth) return "zdrowie pełne";
      return shortOfOne(backpack, action.item);
    case "equip":
      return equipRefusal(run.character, action.item);
    case "repair":
      return repairRefusal(run.character, action.item);
    case "sharpen":
      return sharpenRefusal(run.character, action.item);
    case "patch":
      return patchRefusal(run.character, action.item);
    case "enchantFlame":
    case "enchantEmber":
    case "enchantFrost":
    case "enchantWarmth":
      return enchantRefusal(run.character, action);
    case "strike":
    case "throwWeapon":
    case "kick":
    case "dodge":
    case "pressure":
    case "spark":
    case "gust":
    case "gale":
    case "ember":
    case "frost":
      return "tylko w walce";
  }
}

/**
 * Whether an action can start now. A spell needs at least the nature energy it costs, as the other
 * actions need their pieces. Never draws: the wander generator is left as it is.
 */
export function actionFeasible(run: RunView, action: Action): boolean {
  return actionRefusal(run, action) === null;
}

/**
 * The damage an action of combat deals before the character's bought ranks: the damage the data give
 * the action, or, for a strike, the damage of the piece it strikes with where its weapon is kept piece
 * by piece, `piece` being the piece of the slot it strikes from, and the damage the data give the weapon
 * where it is counted in pieces (D-144, D-471); for a throw, the damage of its piece times the
 * multiplier of the action's data (D-774); null for an action that deals none, which a strike with a
 * target that is no weapon would be. A strike or a throw with a weapon kept piece by piece and no piece
 * of it in `piece` is a fault of the caller.
 */
export function combatDamage(
  action: Action,
  piece: Piece | null,
): number | null {
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  if (!effect) return null;
  if ("damage" in effect) return effect.damage;
  if ("strikes" in effect || "throws" in effect) {
    const item = targetItem(action);
    if (item === undefined) return null;
    const weapon = ITEMS[item].weapon;
    if (weapon === undefined) return null;
    if (!keptPieceByPiece(item)) return weapon.damage;
    if (piece === null || piece.kind !== item)
      throw new Error(`combat: no piece of ${item} to strike with`);
    const multiplier = "throws" in effect ? effect.multiplier : 1;
    return piece.numbers.damage! * multiplier;
  }
  return null;
}

/**
 * Why a rule's action cannot be carried out in the turn of a fight with this context: null where it can.
 * Only an action of combat can, and one the data mark as also carried out in combat, „Załóż”, which is refused as it is outside it (D-140, D-458); one whose
 * effect is not cast again while it lasts is refused first, as long as it lasts (D-582, D-309); one that
 * heals is refused at full health (D-144, D-380); an action of combat that uses an item needs a
 * piece of it in one of its slots or, where one of them is empty, in the backpack (D-457), and a
 * strike or a throw with another weapon in the hand names that weapon before it names its own lack; a healing one
 * whose pockets are full and whose item lies in the backpack names the full pockets (D-380); and each
 * needs its cost in the character's resource as the turns before left it (D-141, D-177).
 */
function combatRefusal(
  run: RunView,
  action: Action,
  { health, stamina }: ConditionContext,
): string | null {
  const def = ACTIONS[action.kind] as ActionDef;
  if (def.alsoInCombat) return actionRefusal(run, action);
  if (!def.combat) return "trwa walka";
  const { leaves } = def.combat;
  if (leaves?.recast === "refused" && run.lasting?.[leaves.kind] !== undefined)
    return "trwa walka";
  if (healsInCombat(action.kind) && health >= BALANCE.body.startHealth)
    return "zdrowie pełne";
  const item = combatItem(action);
  if (item !== null && combatPiece(run.character, action) === null)
    return (
      otherInHand(run.character, action) ??
      missingInCombat(run.character, action, item)
    );
  // A character without nature energy has no spell (D-175), so the cost of one is asked of the energy.
  return energyRefusal(run, action) ?? strengthRefusal(run, action, stamina);
}

/**
 * What the bar at a rule or a rule group says: `go` where its condition holds and it can start (of
 * a rule group, where one of its rules can), `blocked` where the condition holds and it cannot,
 * `unmet` where the condition does not hold.
 */
export type ConditionBar = "go" | "blocked" | "unmet";

/** What one rule shows: its bar and, where it is `blocked`, the reason in the player's words. */
export type RuleJudgement = { bar: ConditionBar; reason: string | null };

/** What the pick judged of a program, rule by rule and group by group. */
export type ProgramJudgement = {
  groups: Record<GroupId, ConditionBar>;
  rules: Record<RuleId, RuleJudgement>;
  /** The rule the pick takes: the first whose bar is `go`; null where none is. */
  winner: (ProgramRule & { action: Action }) | null;
  /**
   * The mark beside each condition of each rule group and rule judged, in the shape of its condition
   * (D-300); a rule or group the pick passes over has none.
   */
  marks: {
    groups: Record<GroupId, JoinedMark>;
    rules: Record<RuleId, JoinedMark>;
  };
};

export type JudgeOptions = {
  /**
   * What the character can use and what the Understanding knows of it (`reachOf`). The repertoire is
   * checked before the condition: a rule outside it is `blocked` with its reason, a group whose
   * condition lies outside it counts as one whose condition does not hold. Left out where the program
   * is already reduced to the repertoire.
   */
  reach?: Reach;
  /** What a turn of a fight is judged by: judges as that turn does. */
  combat?: ConditionContext;
  /** Stops after the winner: the rules and groups below it are not judged. */
  throughWinner?: boolean;
};

/**
 * Whose turn of a round a rule works in: „Odskocz” in the creature's, every other action of combat in
 * the character's (D-1263). Null for a rule whose action is carried out outside a fight, whether it
 * works in one too, as „Załóż”, or not, and for a use of a function.
 */
export function turnOfRule({
  action,
}: Pick<ProgramRule, "action">): FightTurn | null {
  if (isGonePart(action) || isFunctionUse(action)) return null;
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  if (effect === undefined) return null;
  return "avoids" in effect ? "creature" : "character";
}

/**
 * What one rule of a group that holds shows. A rule that works in the other turn of a round is passed
 * over, `blocked` with no reason.
 */
function judgeRule(
  run: RunView,
  rule: ProgramRule,
  options: JudgeOptions,
): RuleJudgement {
  const { reach, combat } = options;
  // A gone part comes before every other reason, with a reach or without one, and after it a thing of a
  // use that does not fit the rule of the function (D-310, D-547, D-1202).
  const gone = goneRuleReason(rule);
  if (gone !== null || !holdsActionOfToday(rule))
    return { bar: "blocked", reason: gone };
  if (reach) {
    const outside = outsideReason(reach, rule, run.character.skills, run.mapId);
    if (outside !== null) return { bar: "blocked", reason: outside };
  }
  if (!joinedConditionHolds(run, rule.condition, combat))
    return { bar: "unmet", reason: null };
  // In the creature's turn only a rule that defends acts, in the character's every other one.
  if (
    combat &&
    (turnOfRule(rule) === "creature") !== (combat.turn === "creature")
  )
    return { bar: "blocked", reason: null };
  const reason = combat
    ? combatRefusal(run, rule.action, combat)
    : actionRefusal(run, rule.action);
  return reason === null
    ? { bar: "go", reason: null }
    : { bar: "blocked", reason };
}

/**
 * Judges the rule groups of a program in order, each only while its condition holds and has no gone
 * part, and the rules
 * of each in order: the one function the pick, the combat pick and what the program shows beside its
 * rules all come from, and so are the marks beside their conditions (D-300). The winner is the first rule
 * whose bar is `go`. A rule in a group whose condition does not hold is `unmet` with no reason. Inputs
 * are not changed.
 */
export function judgeProgram(
  run: RunView,
  program: Program,
  options: JudgeOptions = {},
): ProgramJudgement {
  const { reach, combat, throughWinner = false } = options;
  const groups: Record<GroupId, ConditionBar> = {};
  const rules: Record<RuleId, RuleJudgement> = {};
  const groupMarks: Record<GroupId, JoinedMark> = {};
  const ruleMarks: Record<RuleId, JoinedMark> = {};
  let winner: ProgramJudgement["winner"] = null;
  for (const group of program.groups) {
    if (throughWinner && winner !== null) break;
    groupMarks[group.id] = joinedConditionMark(run, group.condition, combat);
    // A gone part passes the group over whole, also where „którykolwiek” holds without it (D-547).
    const holds =
      goneInCondition(group.condition).length === 0 &&
      (!reach ||
        joinedConditionInRepertoire(reach.repertoire, group.condition)) &&
      joinedConditionHolds(run, group.condition, combat);
    if (!holds) {
      groups[group.id] = "unmet";
      for (const rule of group.rules) {
        rules[rule.id] = { bar: "unmet", reason: null };
        ruleMarks[rule.id] = joinedConditionMark(run, rule.condition, combat);
      }
      continue;
    }
    let goes = false;
    for (const rule of group.rules) {
      if (throughWinner && winner !== null) break;
      ruleMarks[rule.id] = joinedConditionMark(run, rule.condition, combat);
      const judged = judgeRule(run, rule, options);
      rules[rule.id] = judged;
      if (judged.bar !== "go" || !holdsActionOfToday(rule)) continue;
      goes = true;
      winner ??= rule;
    }
    groups[group.id] = goes ? "go" : "blocked";
  }
  return {
    groups,
    rules,
    winner,
    marks: { groups: groupMarks, rules: ruleMarks },
  };
}

/** The first feasible rule of the first qualifying group, both conditions holding; else a wait. */
export function chooseActivity(run: RunView, program: Program): Activity {
  const { winner } = judgeProgram(run, program, { throughWinner: true });
  return winner
    ? { kind: "rule", ruleId: winner.id, action: { ...winner.action } }
    : { kind: "wait" };
}

/**
 * The first feasible rule of a turn of a fight, or none: in the character's turn, which a call that names
 * no turn asks about, one with an action other than „Odskocz”, in the creature's one with „Odskocz”
 * (D-1263). `announced` is the kind of the blow announced, where one is.
 */
export function chooseCombatRule(
  run: RunView,
  program: Program,
  health: number,
  opponentHealth: number,
  announced?: ConditionContext["announced"],
  more: Pick<ConditionContext, "turn" | "defends" | "stamina"> = {},
): ProgramJudgement["winner"] {
  const { winner } = judgeProgram(run, program, {
    combat: { ...more, health, opponentHealth, announced },
    throughWinner: true,
  });
  return winner;
}

/**
 * Whether a rule with „Odskocz” would defend in the creature's turn that `combat` describes but for the
 * cost, which the character's resource does not reach.
 */
export function dodgeOutOfStrength(
  run: RunView,
  program: Program,
  combat: ConditionContext,
): boolean {
  const short = strengthRefusal(run, { kind: "dodge" }, combat.stamina);
  if (short === null) return false;
  // Every rule judged in the creature's turn but one with „Odskocz” is passed over with no reason.
  const { rules } = judgeProgram(run, program, {
    combat: { ...combat, turn: "creature" },
  });
  return Object.values(rules).some(({ reason }) => reason === short);
}
