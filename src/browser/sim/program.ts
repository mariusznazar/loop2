import {
  backpackCap,
  backpackCount,
  fitsSlot,
  gearSlots,
  holds,
  itemName,
  lacking,
  unknownPlace,
} from "./character.js";
import { itemTargets, takesItem } from "./action-targets.js";
import { attackPossibleWithin } from "./attack-cooldown.js";
import { BALANCE } from "./data/balance.js";
import { CAMPFIRE } from "./data/campfire.js";
import { ACTIONS, type ActionDef, type LastingEffect } from "./data/actions.js";
import { CONDITIONS, type ConditionDef } from "./data/conditions.js";
import {
  GEAR_PLACES,
  GEAR_SLOTS,
  WIELDING_SLOT,
  type GearPlace,
  type GearSlot,
} from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { type Carried, keptPieceByPiece, type Piece, putOn } from "./pieces.js";
import {
  hexDistance,
  nearestTile,
  neighbours,
  sameHex,
  tileAt,
} from "./hex.js";
import { RESOURCES, type ResourceId } from "./data/resources.js";
import { wrapLeft } from "./spells.js";
import {
  actionMinutes,
  branchActionAvailable,
  branchConditionAvailable,
  skillBonus,
  targetItem,
} from "./skills.js";
import { backpackTool, backpackToolKind } from "./tools.js";
import {
  BRANCH_NOT_BOUGHT,
  joinedConditionInRepertoire,
  outsideReason,
  type Reach,
  skillsOn,
} from "./understanding.js";
import {
  goneInCondition,
  goneRuleReason,
  holdsActionOfToday,
  isGonePart,
} from "./gone-parts.js";
import { blowsLostIn, repairedPiece, repairedWear } from "./wear.js";
import { patchRefusal, sharpenRefusal } from "./mending.js";
import {
  campfireHere,
  dismantleRefusal,
  greatRenewalRefusal,
  summonRefusal,
} from "./branch-actions.js";
import { enchantRefusal } from "./enchanting.js";
import { ENCHANTING_PIECE } from "./data/enchanting.js";
import type {
  Action,
  Activity,
  Backpack,
  CharacterSkills,
  Condition,
  ConditionContext,
  Gear,
  GroupId,
  Hex,
  JoinedCondition,
  MapRun,
  Program,
  ProgramRule,
  RuleId,
  RunCharacter,
  Tile,
} from "./types.js";

/** The part of a map run the program reads: never the generator, never the current activity. */
export type RunView = Pick<
  MapRun,
  | "tiles"
  | "character"
  | "campfires"
  | "body"
  | "natureEnergy"
  | "hasNatureEnergy"
  | "wrap"
  | "mapId"
  | "minute"
  | "attackCooldownStart"
  | "lastCombat"
> & {
  /**
   * The effects that stay on the creature, at most one of a kind, in a turn of an encounter; absent
   * outside a turn, so the signs of the rules never read them (D-309).
   */
  lasting?: Partial<Record<LastingEffect["kind"], LastingEffect>>;
};

/**
 * The nature energy a kind of action costs a character of `skills`, from the actions' data; 0 for one
 * that costs none. „Otul” costs 5 less for each rank of „Tańsza otulina” (D-379); a spell that a
 * „tańszy czar” branch names costs the amount of that branch less for each rank (D-497), and only
 * while the action is open to the character, so a branch that acts on the action of another branch
 * gives nothing before that branch is bought. Never below 0.
 */
function energyPrice(kind: Action["kind"], skills: CharacterSkills): number {
  const price = (ACTIONS[kind] as ActionDef).natureEnergy ?? 0;
  if (kind === "wrap")
    return Math.max(0, price - skillBonus(skills, "wrapEnergy"));
  const cheaper = branchActionAvailable(skills, kind)
    ? skillBonus(skills, "spellEnergy", kind)
    : 0;
  return Math.max(0, price - cheaper);
}

/** The nature energy an action costs a character of `skills`; 0 for an action that costs none. */
export function natureEnergyCost(
  action: Action,
  skills: CharacterSkills,
): number {
  return energyPrice(action.kind, skills);
}

/**
 * The steps „Wyczuj” reaches from the character's tile: the data's radius and one more for each rank of
 * „Dalsze wyczucie” of a character of `skills` (D-379).
 */
export function senseRadius(skills: CharacterSkills): number {
  return ACTIONS.sense.spell.radius + skillBonus(skills, "senseRadius");
}

/**
 * The sticks lighting a campfire uses up: the data's count, none for a character with the bought
 * branch „Czysty płomień” (D-63).
 */
export function campfireLightCount(skills: CharacterSkills): number {
  return skillBonus(skills, "cleanFlame") > 0 ? 0 : CAMPFIRE.light.count;
}

/**
 * The sticks „Skrzesaj — ognisko” uses up: the data's count, none for a character with the bought
 * branch „Sucha hubka” (D-562). „Zapal — ognisko” keeps its count whatever the flint branches.
 */
export function flintLightCount(skills: CharacterSkills): number {
  return skillBonus(skills, "cleanFlint") > 0 ? 0 : CAMPFIRE.light.count;
}

/** What carrying out an action takes from the backpack and from the nature energy. */
export type ActionPrice = {
  /** The pieces it uses up, in the order they leave the backpack; none where it uses none. */
  pieces: { item: ItemId; count: number }[];
  /** The nature energy it takes; 0 for an action that costs none. */
  natureEnergy: number;
  /** The tool of the backpack it takes one use of; absent for an action that takes none. */
  toolUse?: ItemId;
};

/**
 * The price of an action for a character of `skills`, as the data gives it: what crafting and
 * lighting a campfire use up, and the nature energy of a spell (D-175) with the ranks of „Tańsza
 * otulina” of the character taken off „Otul” (D-363). An action with a target
 * is priced by it, given as `item`: „Wytwórz” by the recipe's pieces of its target, „Wyrzuć”, „Zjedz”,
 * „Zasil”, „Zapal”, „Opatrz”, „Ucisk” and „Rzuć” by one piece of it, „Napraw” by the piece the mark
 * of repair of its target's row names (D-363, D-443, D-145), „Zaklnij” by the wolf's fang whatever its
 * target, also with none (D-792), „Naostrz” by the piece the mark of sharpening of its
 * target's row names (D-561), „Załataj” by the fibre the mark of patching of its target's row names (D-561);
 * „Skrzesaj” as „Zapal” with the same target, and one
 * use of the flint; the bare verb, with no target, uses up no piece,
 * and the bare „Zapal” takes no nature energy either, since its whole price is read at its target
 * (D-363). An item that is no target of the verb prices it as the bare verb (D-443). A strike has no
 * price, whatever its target, and nor does any action of walking, gathering or any other of combat
 * but „Ucisk” and „Rzuć”.
 * Pure.
 */
export function actionPrice(
  kind: Action["kind"],
  skills: CharacterSkills,
  item?: ItemId,
): ActionPrice {
  const target =
    item !== undefined && itemTargets(kind).includes(item) ? item : undefined;
  const natureEnergy =
    kind === "lightItem" && target === undefined
      ? 0
      : energyPrice(kind, skills);
  const pieces: ActionPrice["pieces"] = [];
  switch (kind) {
    case "craftCampfire":
      pieces.push(CAMPFIRE.craft);
      break;
    case "lightCampfire":
      pieces.push({
        item: CAMPFIRE.light.item,
        count: campfireLightCount(skills),
      });
      break;
    case "flintCampfire":
      pieces.push({
        item: CAMPFIRE.light.item,
        count: flintLightCount(skills),
      });
      break;
    case "craft":
      if (target !== undefined)
        pieces.push(
          ...(ITEMS[target].recipe?.uses ?? []).map((use) => ({ ...use })),
        );
      break;
    case "drop":
    case "lightItem":
    case "flintItem":
    case "feedCampfire":
    case "eat":
    case "tend":
    case "pressure":
    case "throwWeapon":
      if (target !== undefined) pieces.push({ item: target, count: 1 });
      break;
    case "repair": {
      const repair = target === undefined ? undefined : ITEMS[target].repair;
      if (repair !== undefined) pieces.push({ ...repair.uses });
      break;
    }
    case "sharpen": {
      const sharpen = target === undefined ? undefined : ITEMS[target].sharpen;
      if (sharpen !== undefined) pieces.push({ ...sharpen.uses });
      break;
    }
    case "patch": {
      const patch = target === undefined ? undefined : ITEMS[target].patch;
      if (patch !== undefined) pieces.push({ ...patch.uses });
      break;
    }
    case "enchantFlame":
    case "enchantEmber":
    case "enchantFrost":
    case "enchantWarmth":
      pieces.push({ ...ENCHANTING_PIECE });
      break;
    default:
      break;
  }
  const toolUse =
    takesItem(kind) && target === undefined
      ? null
      : backpackToolKind(kind, target);
  return {
    pieces: pieces.filter((piece) => piece.count > 0),
    natureEnergy,
    ...(toolUse === null ? {} : { toolUse }),
  };
}

/** The number a kind of condition takes, from the conditions' data. */
export type ConditionNumber = {
  defaultValue: number;
  min: number;
  max: number;
  /** The numbers taken lie on this step counted from `min`. */
  step: number;
};

/** The number a kind of condition takes; null for a kind that takes none. */
export function conditionNumber(
  kind: Condition["kind"],
): ConditionNumber | null {
  const def: ConditionDef = CONDITIONS[kind];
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
function stockHere(run: RunView, resource: ResourceId): number {
  const here = tileAt(run.tiles, run.character.at);
  if (!here || !here.revealed) return 0;
  return here.stock[resource] ?? 0;
}

/**
 * Minutes of burning left to the nearest campfire by game minutes of walking, the one on the
 * character's tile included; 0 where there is none or it is extinguished.
 */
function nearestCampfireMinutes(run: RunView): number {
  const target = campfireTarget(run);
  if (!target) return 0;
  const campfire = run.campfires.find((each) =>
    sameHex(each.at, target.tile.at),
  );
  return campfire?.minutesLeft ?? 0;
}

/**
 * The places of the gear that some item of the data fits, in the order of the places (D-459): the
 * targets of the condition „Puste — {miejsce}”, read from the items' rows at each call, so a place
 * gains its target when an item starts to fit it.
 */
export function fittedPlaces(): GearPlace[] {
  const fitted = new Set(Object.values(ITEMS).map((item) => item.fits));
  return (Object.keys(GEAR_PLACES) as GearPlace[]).filter((place) =>
    fitted.has(place),
  );
}

/**
 * Whether a place of the gear holds nothing (D-459): one of its slots is empty, so „Kieszeń” holds
 * while one of the three pockets is empty. A place no slot has is never empty; the program check
 * refuses such a place before it is ever read.
 */
function placeHasEmptySlot(gear: Gear, place: GearPlace): boolean {
  return (Object.keys(GEAR_SLOTS) as GearSlot[]).some(
    (slot) => GEAR_SLOTS[slot] === place && gear[slot] === null,
  );
}

/** Whether a condition of a program rule holds now. */
export function conditionHolds(
  run: RunView,
  condition: Condition,
  context?: ConditionContext,
): boolean {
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
    case "natureEnergyBelow":
      // A character without nature energy has no energy to hold below any number (D-175).
      return run.hasNatureEnergy && run.natureEnergy < condition.value;
    case "healthBelow":
      return (context?.health ?? run.body.health) < condition.value;
    case "opponentHealthBelow":
      return (
        context?.opponentHealth !== undefined &&
        context.opponentHealth < condition.value
      );
    case "itemBelow":
      return run.character.backpack[condition.item] < condition.value;
    case "itemAtLeast":
      return run.character.backpack[condition.item] >= condition.value;
    case "campfireLeftBelow":
      return nearestCampfireMinutes(run) < condition.value;
    case "awayFromCampfire":
      return campfireHere(run) === undefined;
    case "attackPossibleWithin":
      return attackPossibleWithin(run, condition.value);
  }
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

/** The tile a walk to a resource heads for: the nearest revealed tile holding some of it. */
export function walkTarget(
  run: RunView,
  resource: ResourceId,
): { tile: Tile; minutes: number; next: Hex } | null {
  return nearestTile(
    walkingTiles(run),
    run.character.at,
    (tile) => tile.revealed && (tile.stock[resource] ?? 0) > 0,
  );
}

/**
 * The tile a walk to a campfire heads for: the nearest by minutes of walking holding a campfire,
 * burning or not. Every campfire of the map run is known: the character made each one.
 */
export function campfireTarget(
  run: RunView,
): { tile: Tile; minutes: number; next: Hex } | null {
  return nearestTile(walkingTiles(run), run.character.at, (tile) =>
    run.campfires.some((campfire) => sameHex(campfire.at, tile.at)),
  );
}

function walkingTiles(run: RunView): Tile[] {
  return run.tiles.map((tile) => ({
    ...tile,
    stepMinutes: actionMinutes(
      tile.stepMinutes,
      "walkTo",
      run.character.skills,
    ),
  }));
}

/** The name of a resource on a map as the game writes it, in lower case: read from its row. */
function resourceName(resource: ResourceId): string {
  return RESOURCES[resource].name;
}

/** „brakuje 1 × {item}” where the backpack holds no piece of `item`; null where it holds one. */
function shortOfOne(backpack: Backpack, item: ItemId): string | null {
  const need = { item, count: 1 };
  return holds(backpack, need) ? null : lacking(backpack, need);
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
 * The slot „Załóż — {rzecz}” puts `item` into (D-458): the first empty slot of the item's place, so
 * the first empty pocket for an item of a pocket; where none is empty, the one slot of a place that
 * has only one, whatever it holds. Null where the place has several slots and every one is taken, and
 * where the item fits no place, which the program check never lets be a target.
 */
export function equipSlot(gear: Gear, item: ItemId): GearSlot | null {
  const slots = gearSlots().filter((slot) => fitsSlot(item, slot));
  return (
    slots.find((slot) => gear[slot] === null) ??
    (slots.length === 1 ? slots[0] : null)
  );
}

/**
 * Why „Napraw — {rzecz}” cannot repair `item` now (D-380, D-145): null where it can. The hand comes
 * first: another item in the main hand, „w ręku: {rzecz}”, or none, „w ręku: nic”, since the repair
 * takes nothing into an empty hand; then the wear, „za małe zużycie: {n} z {m} ciosów”, {n} being the
 * blows the item in the hand has lost — those of the piece the hand holds, for a kind kept piece by
 * piece (D-471) — and {m} the blows the mark of repair of its row gives back, which it must have lost at
 * least; then the lack of the piece the repair uses up. A reason about the state of things stands
 * before the lack in the backpack. `item` is a target of the action, so its row carries the mark.
 */
function repairRefusal(
  character: Pick<RunCharacter, "gear" | "gearPieces" | "backpack" | "wear">,
  item: ItemId,
): string | null {
  const repair = ITEMS[item].repair!;
  const held = character.gear[WIELDING_SLOT];
  if (held === null) return "w ręku: nic";
  if (held !== item) return `w ręku: ${itemName(held)}`;
  const lost = blowsLostIn(character, WIELDING_SLOT, item);
  if (lost < repair.blows)
    return `za małe zużycie: ${lost} z ${repair.blows} ciosów`;
  return holds(character.backpack, repair.uses)
    ? null
    : lacking(character.backpack, repair.uses);
}

/**
 * The backpack, the pieces of the gear and the counts of blows after „Napraw — {rzecz}” repaired the
 * `item` in the main hand (D-145): the piece the repair uses up taken out of the backpack and the blows
 * its mark gives back taken off the wear of the item in the hand — of its piece, where the item is kept
 * piece by piece (D-471), and of the count of its kind otherwise; null where it cannot be carried out,
 * in the cases `repairRefusal` names. Inputs are not changed.
 */
export function repaired(
  character: Pick<RunCharacter, "gear" | "gearPieces" | "backpack" | "wear">,
  item: ItemId,
): Pick<RunCharacter, "backpack" | "gearPieces" | "wear"> | null {
  if (repairRefusal(character, item) !== null) return null;
  const { uses } = ITEMS[item].repair!;
  const backpack = {
    ...character.backpack,
    [uses.item]: character.backpack[uses.item] - uses.count,
  };
  if (!keptPieceByPiece(item))
    return {
      backpack,
      gearPieces: character.gearPieces,
      wear: repairedWear(character.wear, item),
    };
  return {
    backpack,
    gearPieces: {
      ...character.gearPieces,
      [WIELDING_SLOT]: repairedPiece(character.gearPieces[WIELDING_SLOT]!),
    },
    wear: character.wear,
  };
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
 * Why „Załóż — {rzecz}” cannot put a piece of `item` on (D-380, D-458), in the player's words: null
 * where it can. A reason about the state of a slot stands before the lack in the backpack. An item kept
 * piece by piece that a slot it fits already holds is refused „już założone” in any case, also with
 * every pocket taken; a counted item of a pocket fills the pockets one by one.
 */
function equipRefusal(
  character: Pick<RunCharacter, "gear" | "backpack">,
  item: ItemId,
): string | null {
  const held =
    keptPieceByPiece(item) &&
    gearSlots().some(
      (slot) => fitsSlot(item, slot) && character.gear[slot] === item,
    );
  if (held) return `już założone: ${itemName(item)}`;
  const slot = equipSlot(character.gear, item);
  if (slot === null) return "kieszenie pełne";
  if (character.gear[slot] === item) return `już założone: ${itemName(item)}`;
  return shortOfOne(character.backpack, item);
}

/**
 * The gear, the backpack and their pieces after „Załóż — {rzecz}” puts one piece of `item` from the
 * backpack into its slot and the piece that slot held, if any, into the backpack (D-458), so the count
 * of the backpack never rises; of a kind kept piece by piece it takes the first piece of the backpack
 * and puts the piece of the slot back as the last (D-474). Null where it cannot, in the cases
 * `equipRefusal` names. Inputs are not changed.
 */
export function equipped(character: Carried, item: ItemId): Carried | null {
  const slot = equipSlot(character.gear, item);
  if (slot === null || equipRefusal(character, item) !== null) return null;
  return putOn(character, slot, item);
}

/**
 * Why an action cannot start now outside combat, in the words of the player: null where it can.
 * The first of these that holds is given: combat, then the world and the backpack, then the nature
 * energy a spell costs, then a branch the character did not buy. Never draws: the wander generator
 * is left as it is.
 */
export function actionRefusal(run: RunView, action: Action): string | null {
  const refusal = worldRefusal(run, action) ?? energyRefusal(run, action);
  if (refusal !== null) return refusal;
  if (!branchActionAvailable(run.character.skills, action.kind))
    return BRANCH_NOT_BOUGHT;
  return null;
}

/** The refusal of a spell whose price the nature energy does not reach (D-177); null where it does. */
function energyRefusal(run: RunView, action: Action): string | null {
  const cost = natureEnergyCost(action, run.character.skills);
  return run.natureEnergy < cost
    ? `brak energii natury: ${Math.floor(run.natureEnergy)} z ${cost}`
    : null;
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
      const target = walkTarget(run, action.resource);
      if (target === null) return unknownPlace(action.resource);
      return target.minutes > 0
        ? null
        : `${resourceName(action.resource)} leży już tutaj`;
    }
    case "walkToCampfire": {
      const target = campfireTarget(run);
      if (target === null) return "nie ma ogniska";
      return target.minutes > 0 ? null : "już przy ognisku";
    }
    case "gather":
    case "patrol":
      if (stockHere(run, action.resource) <= 0)
        return `tu nie leży ${resourceName(action.resource)}`;
      return backpackCount(backpack) < backpackCap(run.character)
        ? null
        : "plecak pełny";
    case "craftCampfire":
      if (!revealedHere(run)) return "kafelek nieodkryty";
      if (campfireHere(run) !== undefined) return "tu już stoi ognisko";
      return holds(backpack, CAMPFIRE.craft)
        ? null
        : lacking(backpack, CAMPFIRE.craft);
    case "lightCampfire":
    case "flintCampfire": {
      const campfire = campfireHere(run);
      if (campfire === undefined) return "tu nie stoi ognisko";
      if (campfire.minutesLeft > 0) return "ognisko już płonie";
      const count =
        action.kind === "flintCampfire"
          ? flintLightCount(run.character.skills)
          : campfireLightCount(run.character.skills);
      return holds(backpack, { item: CAMPFIRE.light.item, count })
        ? lackingTool(run.character, action)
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
    case "craft": {
      const piece = ITEMS[action.item].recipe!.uses.find(
        (use) => !holds(backpack, use),
      );
      return piece === undefined ? null : lacking(backpack, piece);
    }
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
    case "kickPaw":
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
 * The item a combat action uses: the target of an action that strikes, throws or heals by its target,
 * as „Uderz — {rzecz}”, „Rzuć — {broń}” and „Ucisk — {rzecz}” do; null for one that uses none.
 */
export function combatItem(action: Action): ItemId | null {
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  if (!effect) return null;
  if ("heals" in effect || "strikes" in effect || "throws" in effect)
    return targetItem(action) ?? null;
  return null;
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
 * The slots a combat action that uses an item takes its piece from, in their order: those of the place
 * its data name, the pockets for „Ucisk”, and otherwise the main hand, the one slot „Uderz — {rzecz}”
 * and „Rzuć — {broń}” take their weapon from (D-456, D-774).
 */
function pieceSlots(kind: Action["kind"]): GearSlot[] {
  const effect = (ACTIONS[kind] as ActionDef).combat;
  if (effect && "place" in effect)
    return gearSlots().filter((slot) => GEAR_SLOTS[slot] === effect.place);
  return [WIELDING_SLOT];
}

/**
 * Where a combat action that uses an item takes its piece from (D-144, D-456, D-457): the first of its
 * slots that holds the item, with `refill` false; where none does, the first of them that is empty and
 * that the item fits (D-456), with `refill` true, where the backpack holds a piece of the item, which
 * the action takes into that slot before it acts, in the same turn; and null where neither is so, or
 * the action uses no item: no other slot gives the piece, and an item that fits none of its slots is
 * never taken into one.
 */
export function combatPiece(
  character: Pick<RunCharacter, "gear" | "backpack">,
  action: Action,
): { slot: GearSlot; refill: boolean } | null {
  const item = combatItem(action);
  if (item === null) return null;
  const slots = pieceSlots(action.kind);
  const held = slots.find((slot) => character.gear[slot] === item);
  if (held !== undefined) return { slot: held, refill: false };
  const empty = slots.find(
    (slot) => character.gear[slot] === null && fitsSlot(item, slot),
  );
  if (empty !== undefined && character.backpack[item] > 0)
    return { slot: empty, refill: true };
  return null;
}

/** Whether an action of combat heals by its target, as „Ucisk — {rzecz}” does. */
export function healsInCombat(kind: Action["kind"]): boolean {
  const effect = (ACTIONS[kind] as ActionDef).combat;
  return effect !== undefined && "heals" in effect;
}

/**
 * The reason a combat action that uses `item` finds no piece of it in its slots, beside the one of a
 * strike or a throw with another weapon in the hand: „kieszenie pełne” for a healing action from the pockets, of an
 * item that fits a pocket, where the backpack holds the item, since no pocket is empty or holds it
 * (D-380); „brakuje 1 × {rzecz}” otherwise, the item lacking in the backpack as well.
 */
function missingInCombat(
  character: Pick<RunCharacter, "backpack">,
  action: Action,
  item: ItemId,
): string {
  const fitsPocket = pieceSlots(action.kind).some((slot) =>
    fitsSlot(item, slot),
  );
  if (
    healsInCombat(action.kind) &&
    fitsPocket &&
    shortOfOne(character.backpack, item) === null
  )
    return "kieszenie pełne";
  return `brakuje 1 × ${itemName(item)}`;
}

/**
 * Why a rule's action cannot be carried out in a combat turn at `health`, the health of the side that
 * picks in that turn: null where it can. Only an action of combat can, and one the data mark as also
 * carried out in combat, „Załóż”, which is refused as it is outside it (D-140, D-458); one whose
 * effect is not cast again while it lasts is refused first, as long as it lasts (D-582, D-309); one that
 * heals is refused at full health (D-144, D-380); an action of combat that uses an item needs a
 * piece of it in one of its slots or, where one of them is empty, in the backpack (D-457), and a
 * strike or a throw with another weapon in the hand names that weapon before it names its own lack; a healing one
 * whose pockets are full and whose item lies in the backpack names the full pockets (D-380); a spell of
 * combat needs the nature energy of its price as the turns before left it (D-141, D-177).
 */
function combatRefusal(
  run: RunView,
  action: Action,
  health: number,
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
  return energyRefusal(run, action);
}

/**
 * Why a strike or a throw cannot start for what its slot holds: „w ręku: {rzecz}”, {rzecz} being the
 * item of that slot where it is not the weapon the action names, which it never swaps (D-144, D-774); null for
 * an action that neither strikes nor throws and for a slot that is empty. A state of the hand comes before the
 * lack of the weapon (D-380).
 */
function otherInHand(
  character: Pick<RunCharacter, "gear">,
  action: Action,
): string | null {
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  if (!effect || !("strikes" in effect || "throws" in effect)) return null;
  const item = combatItem(action);
  const held = pieceSlots(action.kind)
    .map((slot) => character.gear[slot])
    .find((piece): piece is ItemId => piece !== null && piece !== item);
  return held === undefined ? null : `w ręku: ${itemName(held)}`;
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
  /** The health of the side that picks and of its opponent: judges as a combat turn does. */
  combat?: ConditionContext;
  /** Stops after the winner: the rules and groups below it are not judged. */
  throughWinner?: boolean;
};

/** What one rule of a group that holds shows. */
function judgeRule(
  run: RunView,
  rule: ProgramRule,
  options: JudgeOptions,
): RuleJudgement {
  const { reach, combat } = options;
  // A gone part comes before every other reason, with a reach or without one (D-310, D-547).
  const gone = goneRuleReason(rule);
  if (gone !== null || !holdsActionOfToday(rule))
    return { bar: "blocked", reason: gone };
  if (reach) {
    const outside = outsideReason(reach, rule, run.character.skills, run.mapId);
    if (outside !== null) return { bar: "blocked", reason: outside };
  }
  if (!joinedConditionHolds(run, rule.condition, combat))
    return { bar: "unmet", reason: null };
  const reason = combat
    ? combatRefusal(run, rule.action, combat.health)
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

/** The first feasible combat rule at the actor's current health, or no action this exchange. */
export function chooseCombatRule(
  run: RunView,
  program: Program,
  health: number,
  opponentHealth: number,
): ProgramJudgement["winner"] {
  const { winner } = judgeProgram(run, program, {
    combat: { health, opponentHealth },
    throughWinner: true,
  });
  return winner;
}
