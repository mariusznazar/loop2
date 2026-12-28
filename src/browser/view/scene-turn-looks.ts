/**
 * What the scene shows of each turn of a fight (D-830, D-833): the steps of the turn, the signs of the
 * effects that last and, in the last turn, how the fight ended. A step is one side's action with the
 * other side's answer, in the order the fight took them. A look holds no number of a rule and no amount
 * of health, so two turns that show the same picture have equal looks (D-831). It names no creature and
 * no action: what an action does comes from the data. Where the gear of the turns is told, a look
 * holds what the character wears and wields too (D-540). Pure, and it knows no time.
 */
import { ACTIONS, type ActionDef, type ActionId } from "../sim/data/actions.js";
import type { LastingEffect } from "../sim/data/actions.js";
import { POWER_SIGNS } from "../sim/data/fight-effects.js";
import type { ItemId } from "../sim/data/items.js";
import { WIELDING_SLOT } from "../sim/data/gear.js";
import { WORN_PLACES } from "../sim/data/worn-things.js";
import type { TurnGear } from "../sim/combat.js";
import { combatItem } from "../sim/combat-pieces.js";
import type {
  CombatCharacterAction,
  CombatCreatureAction,
  CombatExchange,
  CombatOutcome,
  CombatResult,
  Gear,
} from "../sim/types.js";
import type { ShownPlace } from "./worn-layers.js";

export type Sign = LastingEffect["kind"];

/** The order the signs stand in a look, so that equal sets of them are equal. */
const SIGNS: readonly Sign[] = ["stun", "burn", "slow", "blowCut"];

/** The effects that take turns of the creature, the very next one first. */
const TAKES_TURNS: readonly Sign[] = ["stun", "slow"];

/** The items of the places a character shows; a place that holds none has no key. */
export type Worn = Partial<Record<ShownPlace, ItemId>>;

const SHOWN_PLACES = [
  ...Object.keys(WORN_PLACES),
  WIELDING_SLOT,
] as ShownPlace[];

/**
 * What a turn and a step of it hold of the clothes and the weapon; absent where the gear of the turns is
 * not told.
 */
type Dressed = { worn?: Worn };

export type CreatureStep = Dressed & {
  side: "creature";
  action: CombatCreatureAction["kind"];
  tookHealth: boolean;
  /** The character's: the movement of the hurt or of a blow held off, or its readiness, or nothing. */
  answer: "hitTaken" | "hitHeldOff" | "readiness" | "stands";
  signs: Sign[];
};

export type CharacterStep = Dressed & {
  side: "character";
  action: ActionId;
  /** The thing an action of combat is done with: the weapon of a strike or a throw, the bandage of „Ucisk”. */
  thing: ItemId | null;
  tookHealth: boolean;
  broke: boolean;
  /** The creature's. */
  answer: "hurt" | "balanceLost" | "losingTurn" | "stands";
  signs: Sign[];
  /**
   * Present only at a blow or a throw at which a power of the weapon left a sign: the signs that stand until the
   * blow lands, and whether the power takes the turn of the creature that comes after the blow.
   */
  power?: { signsBefore: Sign[]; takesTurn: boolean };
};

/** The creature's fall; its signs end with the fight, so they stand on no image after it. */
export type FallStep = Dressed & { side: "fall"; signs: Sign[] };

export type TurnStep = CreatureStep | CharacterStep | FallStep;

export type TurnLook = Dressed & {
  /** The signs that stand before the first step; `worn` is what is worn and wielded then. */
  startsWith: Sign[];
  /** Each holds what the character wears as it leaves it. */
  steps: TurnStep[];
  /** How the fight ended, in its last turn; null in every turn before. */
  outcome: CombatOutcome | null;
};

/** The signs as the turns read so far leave them. */
type Standing = {
  signs: Set<Sign>;
  /** The signs that go when the turn being read ends. */
  ending: Set<Sign>;
  /** The turns the creature is still to lose to the stun: its record does not say when it ends. */
  stunTurns: number;
};

function shown({ signs }: Standing): Sign[] {
  return SIGNS.filter((sign) => signs.has(sign));
}

function creatureStep(
  standing: Standing,
  action: CombatCreatureAction,
  characterActs: boolean,
): CreatureStep {
  // Slowing takes a turn of its own only with no stun on the creature, so a turn lost under a stun is
  // the stun's and one lost with none is the slowing's.
  if (action.kind === "lost" && standing.stunTurns > 0) {
    standing.stunTurns -= 1;
    if (standing.stunTurns === 0) standing.ending.add("stun");
  }
  const tookHealth = action.kind === "strike" && action.damage > 0;
  const idle = characterActs ? "readiness" : "stands";
  return {
    side: "creature",
    action: action.kind,
    tookHealth,
    answer:
      action.kind !== "strike" ? idle : tookHealth ? "hitTaken" : "hitHeldOff",
    signs: shown(standing),
  };
}

function answerTo(
  record: CombatCharacterAction,
  def: ActionDef,
  losing: boolean,
): CharacterStep["answer"] {
  if (record.damage > 0) return "hurt";
  if (def.combat && "endsInFlight" in def.combat) return "balanceLost";
  return losing ? "losingTurn" : "stands";
}

/**
 * What the power that acted at a blow shows beside it, its sign added to those that stand; nothing where
 * that sign stands already, since „płomyk” adds nothing to be seen to a fire that burns.
 */
function powerShown(
  standing: Standing,
  power: CombatCharacterAction["power"],
  takesTurn: boolean,
): Pick<CharacterStep, "power"> {
  if (power === undefined) return {};
  const { sign, lasts } = POWER_SIGNS[power];
  const signsBefore = shown(standing);
  if (signsBefore.includes(sign)) {
    // The effect of the power takes the place of one that ends in this very turn.
    if (lasts) standing.ending.delete(sign);
    return {};
  }
  standing.signs.add(sign);
  if (!lasts) standing.ending.add(sign);
  return { power: { signsBefore, takesTurn } };
}

/**
 * The step of the character's action. The creature goes on losing its turn where it loses the turn,
 * except where the character acts first and this very action is what takes it.
 */
function characterStep(
  standing: Standing,
  record: CombatCharacterAction,
  lost: boolean,
  characterFirst: boolean,
): CharacterStep {
  const def = ACTIONS[record.action.kind] as ActionDef;
  const leaves = def.combat?.leaves;
  const left = leaves?.kind ?? (record.power && POWER_SIGNS[record.power].sign);
  const takesThisTurn =
    characterFirst &&
    left !== undefined &&
    TAKES_TURNS.includes(left) &&
    !standing.signs.has("stun");
  if (leaves !== undefined) {
    standing.signs.add(leaves.kind);
    standing.ending.delete(leaves.kind);
    if (leaves.kind === "stun") standing.stunTurns = leaves.turns;
  }
  const power = powerShown(standing, record.power, lost && takesThisTurn);
  return {
    side: "character",
    action: record.action.kind,
    thing: combatItem(record.action),
    tookHealth: record.damage > 0,
    broke: record.broke,
    answer: answerTo(record, def, lost && !takesThisTurn),
    signs: shown(standing),
    ...power,
  };
}

function turnSteps(
  standing: Standing,
  exchange: CombatExchange,
  characterFirst: boolean,
): TurnStep[] {
  const { creatureAction, characterAction, creatureEffects } = exchange;
  const lost = creatureAction?.kind === "lost";
  const character = () => {
    if (characterAction === null) return [];
    return [characterStep(standing, characterAction, lost, characterFirst)];
  };
  const creature = () => {
    // The record says an effect ends in the turn that is its last, also where the creature does nothing.
    if (creatureEffects?.burn?.ends) standing.ending.add("burn");
    if (creatureEffects?.slow?.ends) standing.ending.add("slow");
    if (creatureAction === null) return [];
    const acts = characterAction !== null;
    return [creatureStep(standing, creatureAction, acts)];
  };
  // The order matters for the signs: each side reads them as the one before it left them.
  if (characterFirst) return [...character(), ...creature()];
  return [...creature(), ...character()];
}

/** The items of `gear` that show, their keys in one order, so that equal ones write the same. */
function wornOf(gear: Gear): Worn {
  return Object.fromEntries(
    SHOWN_PLACES.flatMap((place) => {
      const item = gear[place];
      return item ? [[place, item]] : [];
    }),
  );
}

/**
 * What the turns of a fight show. `start` is the gear of the run, with which the fight begins, and
 * `after` the gear each turn leaves; with no `after` the looks say nothing of the clothes and the weapon.
 */
export function turnLooks(
  result: Pick<CombatResult, "exchanges" | "characterFirst" | "outcome">,
  start?: Gear,
  after?: readonly TurnGear[],
): TurnLook[] {
  const { exchanges, characterFirst, outcome } = result;
  const standing: Standing = {
    signs: new Set(),
    ending: new Set(),
    stunTurns: 0,
  };
  let worn = after && start && wornOf(start);
  return exchanges.map((exchange, index) => {
    const startsWith = shown(standing);
    const steps = turnSteps(standing, exchange, characterFirst);
    const last = index === exchanges.length - 1;
    // Fire that beats the creature has no step of its own: the fall follows the steps the turn has.
    if (last && outcome === "creatureDefeated")
      steps.push({ side: "fall", signs: shown(standing) });
    for (const sign of standing.ending) standing.signs.delete(sign);
    standing.ending.clear();
    const begins = worn;
    const dressed = steps.map((step) => {
      if (after === undefined) return step;
      // The fall changes nothing of the gear.
      if (step.side !== "fall") worn = wornOf(after[index][step.side]);
      return { ...step, worn };
    });
    return {
      startsWith,
      ...(begins && { worn: begins }),
      steps: dressed,
      outcome: last ? outcome : null,
    };
  });
}

/** Whether two turns show the same: exactly when their looks are equal. */
export function sameTurnLook(one: TurnLook, other: TurnLook): boolean {
  // Every look is built here with its keys in one order, so equal looks write the same text.
  return JSON.stringify(one) === JSON.stringify(other);
}
