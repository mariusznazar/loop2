/**
 * What the scene shows of the turns of a fight (D-830, D-833): for each turn the announced blow, the step
 * of the side whose turn it is with the other side's reaction, the signs of the effects that last and, in
 * the last turn, how the fight ended. A round gives two looks, or one where the character's turn ended
 * the fight. A look holds no number of a rule and no amount of health, so two turns that show the same
 * picture have equal looks (D-831). It names no creature and no action: what an action does comes from
 * the data. Where the gear of the turns is told, a look holds what the character wears and wields too
 * (D-540). Pure, and it knows no time.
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
const SIGNS: readonly Sign[] = ["stun", "burn"];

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

/** The character's answer to a blow of the creature that hit: by whether it took health. */
type Taken = "hitTaken" | "hitHeldOff";

export type CreatureStep = Dressed & {
  side: "creature";
  action: CombatCreatureAction["kind"];
  tookHealth: boolean;
  /** The character's: the movement of the hurt or of a blow held off, or its readiness, or nothing. */
  answer: Taken | "readiness" | "stands";
  /**
   * The character's dodge: one the blow misses, or a failed one, in which the character jumps and is
   * hit; null with none, as where it lacked the strength for one.
   */
  dodge: "avoided" | "failed" | null;
  /** Whether „Kontra” wounded the creature at the dodge. */
  hurt: boolean;
  signs: Sign[];
};

export type CharacterStep = Dressed & {
  side: "character";
  action: ActionId;
  /** The thing an action of combat is done with: the weapon of a strike or a throw, the bandage of „Ucisk”. */
  thing: ItemId | null;
  tookHealth: boolean;
  broke: boolean;
  /** The creature's: `dodge` is one that lets the action pass; a failed dodge shows as the hurt. */
  answer: "hurt" | "dodge" | "balanceLost" | "losingTurn" | "stands";
  /** The character's answer to the creature's counterattack, which follows; null with none. */
  counter: Taken | null;
  signs: Sign[];
  /**
   * Present only at a blow or a throw at which a power of the weapon left a sign: the signs that stand
   * until the blow lands.
   */
  power?: { signsBefore: Sign[] };
};

/** The turn of a character that found no action: it stands, and the announcement goes on. */
export type WaitStep = Dressed & {
  side: "waits";
  answer: "stands";
  signs: Sign[];
};

/** The creature's fall; its signs end with the fight, so they stand on no image after it. */
export type FallStep = Dressed & { side: "fall"; signs: Sign[] };

export type TurnStep = CreatureStep | CharacterStep | WaitStep | FallStep;

/**
 * The blow the creature announced: its place in the creature's sequence, counted from 0, whose pose and
 * sign the data give, and whether the sign of its defence stands beside, while that defence can still
 * come.
 */
export type Announcement = { move: number; defends: boolean };

export type TurnLook = Dressed & {
  /** The signs that stand before the first step; `worn` is what is worn and wielded then. */
  startsWith: Sign[];
  /** Null in a round the creature loses. */
  announced: Announcement | null;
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
};

function shown({ signs }: Standing): Sign[] {
  return SIGNS.filter((sign) => signs.has(sign));
}

const taken = (damage: number): Taken =>
  damage > 0 ? "hitTaken" : "hitHeldOff";

function creatureStep(
  standing: Standing,
  action: CombatCreatureAction,
  characterActs: boolean,
): CreatureStep {
  const idle = characterActs ? "readiness" : "stands";
  const step = { side: "creature", action: action.kind } as const;
  const signs = shown(standing);
  if (action.kind !== "strike") {
    const none = { tookHealth: false, dodge: null, hurt: false };
    return { ...step, ...none, answer: idle, signs };
  }
  const { damage, missed, defence } = action;
  const dodged = defence?.kind === "dodge" ? defence : null;
  return {
    ...step,
    tookHealth: damage > 0,
    answer: missed ? idle : taken(damage),
    dodge: dodged && (dodged.avoided ? "avoided" : "failed"),
    hurt: (dodged?.damage ?? 0) > 0,
    signs,
  };
}

function answerTo(
  record: CombatCharacterAction,
  def: ActionDef,
  lost: boolean,
): CharacterStep["answer"] {
  if (record.missed) return "dodge";
  if (record.damage > 0) return "hurt";
  if (def.combat && "endsInFlight" in def.combat) return "balanceLost";
  return lost ? "losingTurn" : "stands";
}

/**
 * What the power that acted at a blow shows beside it, its sign added to those that stand; nothing where
 * that sign stands already, since „płomyk” adds nothing to be seen to a fire that burns.
 */
function powerShown(
  standing: Standing,
  power: CombatCharacterAction["power"],
): Pick<CharacterStep, "power"> {
  if (power === undefined) return {};
  const { sign, lasts } = POWER_SIGNS[power];
  const signsBefore = shown(standing);
  if (signsBefore.includes(sign)) return {};
  standing.signs.add(sign);
  if (!lasts) standing.ending.add(sign);
  return { power: { signsBefore } };
}

/** The step of the character's action, `lost` where the creature loses the round. */
function characterStep(
  standing: Standing,
  record: CombatCharacterAction,
  lost: boolean,
): CharacterStep {
  const def = ACTIONS[record.action.kind] as ActionDef;
  const leaves = def.combat?.leaves;
  if (leaves !== undefined) standing.signs.add(leaves.kind);
  const power = powerShown(standing, record.power);
  const { reaction } = record;
  return {
    side: "character",
    action: record.action.kind,
    thing: combatItem(record.action),
    tookHealth: record.damage > 0,
    broke: record.broke,
    answer: answerTo(record, def, lost),
    counter: reaction?.kind === "counterattack" ? taken(reaction.damage) : null,
    signs: shown(standing),
    ...power,
  };
}

/** One turn of a round before the clothes: its steps and what stands before them. */
type Turn = Pick<TurnLook, "startsWith" | "announced" | "steps"> & {
  side: keyof TurnGear;
};

/** Reads a turn: its steps, then the signs that end with it go. */
function turnOf(
  standing: Standing,
  side: Turn["side"],
  announced: Turn["announced"],
  steps: () => TurnStep[],
): Turn {
  const startsWith = shown(standing);
  const read = steps();
  for (const sign of standing.ending) standing.signs.delete(sign);
  standing.ending.clear();
  return { side, startsWith, announced, steps: read };
}

/**
 * The turns of a round: the character's, and the creature's unless the character's turn ended the fight.
 * The creature's turn holds no step of its own where the fire beat it before its blow.
 */
function roundTurns(standing: Standing, exchange: CombatExchange): Turn[] {
  const { creatureAction, characterAction, creatureEffects } = exchange;
  const move = exchange.announced;
  const lost = move === null;
  // The stars stand through a round the creature loses, and after a spell that leaves them.
  standing.signs.delete("stun");
  if (lost) standing.signs.add("stun");
  const announced = (defends: boolean): Announcement | null =>
    move === null ? null : { move, defends };
  const { defends } = exchange;
  const character = turnOf(standing, "character", announced(defends), () => [
    characterAction === null
      ? { side: "waits", answer: "stands", signs: shown(standing) }
      : characterStep(standing, characterAction, lost),
  ]);
  if (creatureAction === null && creatureEffects === undefined)
    return [character];
  // A creature reacts once in a round, so one that did has no defence to come.
  const after = announced(defends && !characterAction?.reaction);
  const creature = turnOf(standing, "creature", after, () => {
    // The record says an effect ends in the turn that is its last, also where the creature does nothing.
    if (creatureEffects?.burn?.ends) standing.ending.add("burn");
    if (creatureAction === null) return [];
    const acts = characterAction !== null;
    return [creatureStep(standing, creatureAction, acts)];
  });
  return [character, creature];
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
 * `after` the gear each turn of each round leaves; with no `after` the looks say nothing of the clothes
 * and the weapon.
 */
export function turnLooks(
  result: Pick<CombatResult, "exchanges" | "outcome">,
  start?: Gear,
  after?: readonly TurnGear[],
): TurnLook[] {
  const { exchanges, outcome } = result;
  const standing: Standing = { signs: new Set(), ending: new Set() };
  let worn = after && start && wornOf(start);
  return exchanges.flatMap((exchange, round) => {
    const turns = roundTurns(standing, exchange);
    return turns.map(({ side, startsWith, announced, steps }, turn) => {
      const last = round === exchanges.length - 1 && turn === turns.length - 1;
      // Fire that beats the creature has no step of its own: the fall follows the steps the turn has.
      if (last && outcome === "creatureDefeated")
        steps.push({ side: "fall", signs: shown(standing) });
      const begins = worn;
      const dressed = steps.map((step) => {
        if (after === undefined) return step;
        // The fall changes nothing of the gear.
        if (step.side !== "fall") worn = wornOf(after[round][side]);
        return { ...step, worn };
      });
      return {
        startsWith,
        announced,
        ...(begins && { worn: begins }),
        steps: dressed,
        outcome: last ? outcome : null,
      };
    });
  });
}

/** The first turn that shows something else than before; null where none does. */
export function firstChanged(
  before: readonly TurnLook[],
  looks: readonly TurnLook[],
): number | null {
  const count = Math.max(before.length, looks.length);
  for (let index = 0; index < count; index += 1) {
    const [old, read] = [before.at(index), looks.at(index)];
    if (!old || !read || !sameTurnLook(old, read)) return index;
  }
  return null;
}

/** Whether two turns show the same: exactly when their looks are equal. */
export function sameTurnLook(one: TurnLook, other: TurnLook): boolean {
  // Every look is built here with its keys in one order, so equal looks write the same text.
  return JSON.stringify(one) === JSON.stringify(other);
}
