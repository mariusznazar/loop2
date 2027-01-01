import { paidNatureEnergy, tendedBody } from "./body.js";
import { thrownAway } from "./branch-actions.js";
import { copyGearPieces, copyPiece } from "./character.js";
import { combatItem, combatPiece, healsInCombat } from "./combat-pieces.js";
import { rulesOfRound } from "./combat-rules.js";
import {
  castInCombat,
  type Fight,
  isCombatSpell,
  leftOn,
  struckWrap,
  underEffects,
} from "./combat-spells.js";
import { dishDamage } from "./cooking.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { BALANCE } from "./data/balance.js";
import type { ItemId } from "./data/items.js";
import {
  type CreatureDef,
  type CreatureDefence,
  type CreatureId,
  type CreatureMove,
} from "./data/creatures.js";
import { afterFlame, powerAtBlow } from "./enchanting.js";
import { opponentOf } from "./opponent.js";
import {
  chooseCombatRule,
  combatDamage,
  dodgeOutOfStrength,
  type RunView,
} from "./program.js";
import { equipped } from "./equipping.js";
import {
  characterFightPool,
  creatureFightPool,
  fightCost,
} from "./fight-resources.js";
import { putOn } from "./pieces.js";
import { dodgeDraw, type DodgeSide } from "./random.js";
import { healingOf, practiced, skillBonus } from "./skills.js";
import { skillsHere, suppressedHere } from "./surroundings.js";
import { programInRepertoire, type Repertoire } from "./understanding.js";
import type {
  Body,
  CharacterSkills,
  CombatCharacterAction,
  CombatCreatureAction,
  CombatDefence,
  CombatExchange,
  CombatOutcome,
  CombatReaction,
  CombatResult,
  CombatStrength,
  ConditionContext,
  FightTurn,
  Gear,
  MapRun,
  OutingRun,
  Program,
  RunCharacter,
} from "./types.js";
import { isWeapon, struck } from "./wear.js";
import {
  armourBlow,
  shieldBlow,
  shieldReduction,
  throughProtection,
} from "./worn.js";

/**
 * The context the program is judged in during the minutes of an attack, as the character's first turn
 * takes it: the health of both sides as the attack finds them, what the creature announces first and the
 * stamina the fight starts with; undefined outside those minutes.
 */
export function attackContext(
  run: Pick<
    MapRun,
    "activeCombat" | "body" | "hasNatureEnergy" | "natureEnergy"
  >,
): ConditionContext | undefined {
  if (!run.activeCombat) return undefined;
  const { creatureId } = run.activeCombat;
  const { health, moves } = opponentOf(run.activeCombat);
  const stamina = startingStamina(run);
  return {
    health: run.body.health,
    opponentHealth: health,
    announced: moves[0].kind,
    defends: canDefend(creatureId, creatureFightPool(creatureId)?.start),
    turn: "character",
    ...(stamina !== null && { stamina }),
  };
}

/** The stamina a character starts a fight with; null for one that fights with nature energy (D-1260). */
function startingStamina(
  run: Pick<MapRun, "hasNatureEnergy" | "natureEnergy">,
): number | null {
  const pool = characterFightPool(run.hasNatureEnergy, run.natureEnergy);
  return pool.resource === "stamina" ? pool.start : null;
}

/** Whether a creature with this stamina, none for one without a defence, can pay for a defence (D-1262). */
function canDefend(
  creatureId: CreatureId,
  stamina: number | null | undefined,
): boolean {
  const pool = creatureFightPool(creatureId);
  return pool !== null && (stamina ?? 0) >= pool.cost;
}

/**
 * The character before `action`: where the action uses an item and none of its slots holds it, with
 * one piece of it taken from the backpack into the first empty one of them (D-457), and whether it
 * was; otherwise the very character.
 */
function withPiece(
  character: RunCharacter,
  action: CombatCharacterAction["action"],
): { character: RunCharacter; refill: boolean } {
  const item = combatItem(action);
  const piece = combatPiece(character, action);
  if (item === null || piece === null || !piece.refill)
    return { character, refill: false };
  return {
    character: { ...character, ...putOn(character, piece.slot, item) },
    refill: true,
  };
}

/**
 * The character after `action` dealt its blow: for a throw, with the piece thrown gone from its
 * slot (D-774); for a strike, with the weapon it struck with worn by one blow, in its piece where
 * it is kept piece by piece, and broken out of its slot at its limit, the piece with it (D-145,
 * D-471), and whether it broke; for an action that strikes with no weapon, as „Kopnij” does, the
 * very character.
 */
function afterBlow(
  character: RunCharacter,
  action: CombatCharacterAction["action"],
): { character: RunCharacter; broke: boolean } {
  const item = combatItem(action);
  const piece = combatPiece(character, action);
  if (item === null || piece === null || !isWeapon(item))
    return { character, broke: false };
  if ("throws" in (ACTIONS[action.kind] as ActionDef).combat!)
    return { character: thrownAway(character, piece.slot), broke: false };
  return struck(character, item, piece.slot);
}

/**
 * A turn of an action that heals by its target, „Ucisk — {rzecz}” (D-144): the piece of the first slot
 * of its place that holds the item, or one taken there from the backpack in the same turn, used up,
 * and the health it gives back to `body`, the body at the health of the turn, as „Opatrz” gives it
 * with the same item and the character's skills, never above full health.
 */
function healed(
  character: RunCharacter,
  action: CombatCharacterAction["action"],
  body: Body,
  skills: CharacterSkills,
): { character: RunCharacter; refill: boolean; health: number } {
  const item = combatItem(action);
  const taken = withPiece(character, action);
  const piece = combatPiece(taken.character, action);
  if (item === null || piece === null)
    throw new Error("combat: selected healing has no piece to use");
  return {
    character: {
      ...taken.character,
      gear: { ...taken.character.gear, [piece.slot]: null },
    },
    refill: taken.refill,
    health: tendedBody(body, healingOf(skills, item)).health,
  };
}

/** The attack a round belongs to and what it is played by. */
type Round = {
  run: OutingRun;
  program: Program;
  creatureId: CreatureId;
  /** The creature with the numbers it has in this fight. */
  creature: CreatureDef;
  /** Counted from 1. */
  number: number;
};

/** The fight after the character paid `cost` in its resource, which reaches it (D-1260). */
function paid(fight: Fight, cost: number): Fight {
  return fight.stamina === null
    ? { ...fight, natureEnergy: paidNatureEnergy(fight.natureEnergy, cost) }
    : { ...fight, stamina: fight.stamina - cost };
}

/** The fight after the creature paid for one defence. */
function defencePaid(fight: Fight, creatureId: CreatureId): Fight {
  const { cost } = creatureFightPool(creatureId)!;
  return { ...fight, creatureStamina: fight.creatureStamina! - cost };
}

/** The fight after what comes back to both sides at the end of a round (D-1260). */
function regained(fight: Fight, { run, creatureId }: Round): Fight {
  const own = characterFightPool(run.hasNatureEnergy, run.natureEnergy);
  const pool = creatureFightPool(creatureId);
  const more = (
    has: number,
    { max, regain }: { max: number; regain: number },
  ) => Math.min(max, has + regain);
  return {
    ...fight,
    ...(fight.stamina === null
      ? { natureEnergy: more(fight.natureEnergy, own) }
      : { stamina: more(fight.stamina, own) }),
    creatureStamina: pool && more(fight.creatureStamina!, pool),
  };
}

function strengthOf(fight: Fight): CombatStrength {
  return {
    character: fight.stamina ?? fight.natureEnergy,
    creature: fight.creatureStamina,
  };
}

/** Whether the dodge of `side` in this round succeeds with a `chance` in percent (D-1261). */
function dodges(
  { run, number }: Round,
  side: DodgeSide,
  chance: number,
): boolean {
  const minute = run.activeCombat?.attackMinute ?? run.minute;
  return dodgeDraw(run.seed, minute, number, side) * 100 < chance;
}

/** What a turn of this round is judged by; `defends` is what the creature announced. */
function turnContext(
  fight: Fight,
  move: CreatureMove | null,
  defends: boolean,
  turn: FightTurn,
): ConditionContext & { opponentHealth: number } {
  return {
    health: fight.characterHealth,
    opponentHealth: fight.creatureHealth,
    announced: move?.kind,
    defends,
    turn,
    ...(fight.stamina !== null && { stamina: fight.stamina }),
  };
}

/** The map run as the program reads it in a turn: as the turns before left it. */
function viewOf(run: OutingRun, fight: Fight): RunView {
  const { character, natureEnergy, wrap, lasting } = fight;
  return { ...run, character, natureEnergy, wrap, lasting };
}

/** The rule the program picks in the turn with this context (D-1263). */
function pickedRule(
  view: RunView,
  program: Program,
  context: ReturnType<typeof turnContext>,
): ReturnType<typeof chooseCombatRule> {
  const { health, opponentHealth, announced } = context;
  return chooseCombatRule(
    view,
    program,
    health,
    opponentHealth,
    announced,
    context,
  );
}

/**
 * A blow of the creature that hit the character: the waiting „płomyk” taken off it (D-791), then the
 * protection of the shield and the armour (`throughProtection`), each of them one blow more worn (D-481),
 * `broken` naming the armour that blow broke, and one blow of Otulina with „Druga skóra” whatever damage
 * it dealt (D-141).
 */
function blowHits(
  fight: Fight,
  strength: number,
): { fight: Fight; damage: number; broken: ItemId[] } {
  const damage = throughProtection(
    fight.character,
    afterFlame(strength, fight.flame),
  );
  const { character, broken } = armourBlow(shieldBlow(fight.character));
  return {
    fight: {
      ...fight,
      character,
      characterHealth: Math.max(0, fight.characterHealth - damage),
      flame: 0,
      wrap: struckWrap(fight.wrap),
    },
    damage,
    broken,
  };
}

/** What the character's defence does to the creature's blow, picked before the blow. */
type Defence =
  | { kind: "dodge"; ruleId: number; avoided: boolean }
  | { kind: "noStrength" }
  | null;

/**
 * The defence of the character in the creature's turn: the first feasible rule with „Odskocz”, read on
 * the state the character's turn left (D-1263), and whether its dodge succeeds.
 */
function pickedDefence(
  round: Round,
  fight: Fight,
  move: CreatureMove,
  defends: boolean,
): Defence {
  const { run, program } = round;
  const view = viewOf(run, fight);
  const context = turnContext(fight, move, defends, "creature");
  const rule = pickedRule(view, program, context);
  if (rule !== null) {
    const { dodgeChance } = ACTIONS[rule.action.kind] as ActionDef;
    const avoided = dodges(round, "character", dodgeChance!);
    return { kind: "dodge", ruleId: rule.id, avoided };
  }
  return dodgeOutOfStrength(view, program, context)
    ? { kind: "noStrength" }
    : null;
}

/** What the creature's turn leaves: `broken` names the armour its blow broke. */
type CreaturePart = {
  fight: Fight;
  record: CombatCreatureAction | null;
  broken: ItemId[];
};

/**
 * The creature striking the blow it announced, against the `defence` of the character. A dodge is paid
 * for whether it succeeds or not; a blow it avoided misses whole: it takes, wears and uses up nothing, and
 * gives the one practice of the dodge and the damage of „Kontra” (D-144, D-193).
 */
function creatureBlow(
  { run }: Round,
  fight: Fight,
  move: CreatureMove,
  defence: Defence,
): CreaturePart {
  const { skills } = run.character;
  let after = fight;
  let record: CombatDefence | null = null;
  if (defence?.kind === "dodge") {
    const { avoided } = defence;
    const damage = counterDamage(fight.character, skills, avoided);
    const cost = fightCost({ kind: "dodge" }, run.hasNatureEnergy, skills);
    after = {
      ...paid(fight, cost),
      creatureHealth: Math.max(0, fight.creatureHealth - damage),
      practice: avoided ? practiced(fight.practice, "dodge") : fight.practice,
    };
    record = { ...defence, damage, creatureHealth: after.creatureHealth };
  } else if (defence !== null) record = defence;
  const missed = record?.kind === "dodge" && record.avoided;
  const blow = missed
    ? { fight: after, damage: 0, broken: [] }
    : blowHits(after, move.damage);
  return {
    fight: blow.fight,
    record: {
      kind: "strike",
      damage: blow.damage,
      characterHealth: blow.fight.characterHealth,
      missed,
      defence: record,
    },
    broken: blow.broken,
  };
}

/**
 * The creature's turn: what its lasting effects do right before its blow (`underEffects`), then the blow,
 * none where the fire beat it, or its lost turn where it announced none (D-140). `effects` is what the
 * fire did, for the record; no effect `ends` in a turn that ended the fight.
 */
function creatureTurn(
  round: Round,
  fight: Fight,
  move: CreatureMove | null,
  defends: boolean,
): CreaturePart & { effects: Pick<CombatExchange, "creatureEffects"> } {
  const { fight: started, burnt } = underEffects(fight, move === null);
  let part: CreaturePart;
  if (started.creatureHealth === 0)
    part = { fight: started, record: null, broken: [] };
  else if (move === null)
    part = { fight: started, record: { kind: "lost" }, broken: [] };
  else {
    const defence = pickedDefence(round, fight, move, defends);
    part = creatureBlow(round, started, move, defence);
  }
  if (burnt === undefined) return { ...part, effects: {} };
  const ends = burnt.ends && outcomeOf(part.fight) === "creatureDeparted";
  return {
    ...part,
    effects: { creatureEffects: { burn: { ...burnt, ends } } },
  };
}

/**
 * The damage „Odskocz” deals to the creature at the moment of a dodge that `avoided` its blow, with
 * bought ranks of „Kontra”: none for a character with a shield in the second hand (D-144, D-498).
 */
function counterDamage(
  character: RunCharacter,
  skills: CharacterSkills,
  avoided: boolean,
): number {
  return avoided && shieldReduction(character) === 0
    ? skillBonus(skills, "dodgeDamage")
    : 0;
}

/** What an action of the character does in its turn, for the fight and for the record of the turn. */
type Acted = Partial<
  Pick<CombatCharacterAction, "damage" | "refill" | "broke" | "power">
> & {
  fight: Fight;
};

/**
 * A strike, a throw or a kick. A strike takes its weapon into an empty hand, deals its damage with the
 * bought ranks and wears its weapon (D-457, D-145); a throw takes its weapon the same way, deals its damage
 * and loses it (D-774); after either the power of that weapon acts (D-791). A working dish adds its damage
 * to the action it strengthens (D-1023). One the creature dodged, `missed`, deals no damage, gives no
 * practice, wears no weapon and starts no power (D-1262).
 */
function fought(
  run: OutingRun,
  fight: Fight,
  action: CombatCharacterAction["action"],
  missed: boolean,
): Acted {
  const { skills } = run.character;
  const { character, refill } = withPiece(fight.character, action);
  if (missed) return { fight: { ...fight, character }, refill };
  const slot = combatPiece(character, action)?.slot;
  const piece = slot === undefined ? null : character.gearPieces[slot];
  const base = combatDamage(action, piece);
  if (base === null)
    throw new Error("combat: selected strike has no weapon to strike with");
  const blow = afterBlow(character, action);
  const damage =
    base +
    skillBonus(skills, "damage", action.kind) +
    (run.dish === null ? 0 : dishDamage(run.dish.item, action.kind));
  const hit: Fight = {
    ...fight,
    character: blow.character,
    creatureHealth: Math.max(0, fight.creatureHealth - damage),
    practice:
      damage > 0
        ? practiced(
            fight.practice,
            action.kind,
            combatItem(action) ?? undefined,
          )
        : fight.practice,
  };
  return {
    ...powerAtBlow(hit, piece, suppressedHere(run)),
    damage,
    refill,
    broke: blow.broke,
  };
}

/**
 * What the action picked does in the turn, but for the effects it leaves on the creature. „Załóż” puts
 * its piece on (D-458) and „Ucisk” uses up its piece and gives back health (D-144), each taking the
 * turn; a spell of combat acts as `castInCombat` gives, and any other action as `fought` does.
 */
function acted(
  run: OutingRun,
  fight: Fight,
  action: CombatCharacterAction["action"],
  missed: boolean,
): Acted {
  const { skills } = run.character;
  if (action.kind === "equip") {
    const put = equipped(fight.character, action.item);
    if (put === null)
      throw new Error("combat: selected equip cannot be carried out");
    return { fight: { ...fight, character: { ...fight.character, ...put } } };
  }
  if (healsInCombat(action.kind)) {
    const turn = healed(
      fight.character,
      action,
      { ...run.body, health: fight.characterHealth },
      skills,
    );
    return {
      fight: {
        ...fight,
        character: turn.character,
        characterHealth: turn.health,
        practice: practiced(
          fight.practice,
          action.kind,
          combatItem(action) ?? undefined,
        ),
      },
      refill: turn.refill,
    };
  }
  if (isCombatSpell(action.kind)) return castInCombat(fight, action, skills);
  return fought(run, fight, action, missed);
}

/** The defence the creature gives against an action: none against one its data do not name (D-1262). */
function defenceAgainst(
  { defence }: CreatureDef,
  action: CombatCharacterAction["action"],
): CreatureDefence | undefined {
  const against: readonly string[] = defence?.against ?? [];
  return against.includes(action.kind) ? defence : undefined;
}

/**
 * The fight after „Podcięcie”: an action that `met` a defence, one the creature did not dodge, takes the
 * turns its bought ranks give (D-498). Lost turns count from the next one, so the announced blow stays.
 */
function thrownOver(
  fight: Fight,
  action: CombatCharacterAction["action"],
  met: boolean,
  skills: CharacterSkills,
): Fight {
  const turns = met ? skillBonus(skills, "throwsOver", action.kind) : 0;
  if (turns === 0) return fight;
  const stun = { kind: "stun", turns, recast: "refused" } as const;
  return leftOn(fight, stun, action.kind, skills);
}

/**
 * What the creature that `defence` defends does at once after an action, `missed` where it dodged it, and
 * what that leaves (D-1262). It pays for a dodge that failed too, and a beaten one gives no counterattack.
 * A counterattack answers only the actions its data name; any other then only takes the stamina of the
 * defence, and so does an action that `drains` it, which the creature does not defend against.
 */
function reacted(
  { creatureId }: Round,
  fight: Fight,
  action: CombatCharacterAction["action"],
  defence: CreatureDefence | undefined,
  missed: boolean,
  drains: boolean,
): { fight: Fight; reaction: CombatReaction | null; broken: ItemId[] } {
  const drained = drains && fight.creatureHealth > 0;
  if (defence === undefined && !drained)
    return { fight, reaction: null, broken: [] };
  const tired = defencePaid(fight, creatureId);
  if (defence === undefined)
    return { fight: tired, reaction: { kind: "drained" }, broken: [] };
  if (defence.kind === "dodge")
    return {
      fight: tired,
      reaction: { kind: "dodge", avoided: missed },
      broken: [],
    };
  if (fight.creatureHealth === 0) return { fight, reaction: null, broken: [] };
  const provoking: readonly string[] = defence.strikesBackAt;
  if (!provoking.includes(action.kind))
    return { fight: tired, reaction: { kind: "drained" }, broken: [] };
  const { fight: struckBack, damage, broken } = blowHits(tired, defence.damage);
  const { characterHealth } = struckBack;
  return {
    fight: struckBack,
    reaction: { kind: "counterattack", damage, characterHealth },
    broken,
  };
}

/** What the character's turn leaves: `broken` names the armour a counterattack broke. */
type CharacterPart = {
  fight: Fight;
  action: CombatCharacterAction | null;
  broken: ItemId[];
};

/**
 * The character's turn against a creature that announced `move`, null where it loses the turn, and that
 * can defend where `defends`: no action where it finds no feasible rule (D-146); otherwise the action of
 * the first feasible rule, picked from the map run as the turns before left it and paid for whatever
 * comes of it, then the lasting effects its data and its bought branches leave on the creature (D-140,
 * D-498), and the creature's reaction.
 */
function characterTurn(
  round: Round,
  fight: Fight,
  move: CreatureMove | null,
  defends: boolean,
): CharacterPart {
  const { run, program } = round;
  const context = turnContext(fight, move, defends, "character");
  const rule = pickedRule(viewOf(run, fight), program, context);
  if (!rule) return { fight, action: null, broken: [] };
  const action = { ...rule.action } as CombatCharacterAction["action"];
  const { skills } = run.character;
  const defence = defends ? defenceAgainst(round.creature, action) : undefined;
  const missed =
    defence?.kind === "dodge" && dodges(round, "creature", defence.chance);
  // A spell takes its nature energy as it is cast (`castInCombat`).
  const start = isCombatSpell(action.kind)
    ? fight
    : paid(fight, fightCost(action, run.hasNatureEnergy, skills));
  const did = acted(run, start, action, missed);
  const leaves = (ACTIONS[action.kind] as ActionDef).combat?.leaves;
  const left = leaves
    ? leftOn(did.fight, leaves, action.kind, skills)
    : did.fight;
  const met = defence !== undefined && !missed;
  const after = thrownOver(left, action, met, skills);
  const drains =
    defends && skillBonus(skills, "drainsDefence", action.kind) > 0;
  const answer = reacted(round, after, action, defence, missed, drains);
  return {
    fight: answer.fight,
    action: {
      ruleId: rule.id,
      action,
      refill: did.refill ?? false,
      damage: did.damage ?? 0,
      creatureHealth: after.creatureHealth,
      characterHealth: after.characterHealth,
      broke: did.broke ?? false,
      ...(did.power && { power: did.power }),
      missed,
      reaction: answer.reaction,
    },
    broken: answer.broken,
  };
}

/**
 * How the encounter stands after a turn (D-146): the character dead, the creature beaten, the
 * character fled by „Podmuch”, or neither, which at the limit of turns is the creature's leaving.
 */
function outcomeOf(fight: Fight): CombatOutcome {
  if (fight.characterHealth === 0) return "characterDied";
  if (fight.creatureHealth === 0) return "creatureDefeated";
  return fight.fled ? "characterFled" : "creatureDeparted";
}

/** The map run as the turns read it: the character's skills as the place where it stands lets them act (D-120). */
function actingIn(run: OutingRun): OutingRun {
  const skills = skillsHere(run);
  return { ...run, character: { ...run.character, skills } };
}

/**
 * The creature of the fight of `run`, with the numbers of the distance from the camp where that fight
 * began.
 */
function opponentIn(run: OutingRun, creatureId: CreatureId): CreatureDef {
  const tilesToCamp = run.activeCombat?.tilesToCamp;
  return opponentOf({ creatureId, tilesToCamp });
}

/** The fight against `creatureId` as the first round finds it. */
function startingFight(run: OutingRun, creatureId: CreatureId): Fight {
  return {
    characterHealth: run.body.health,
    creatureHealth: opponentIn(run, creatureId).health,
    stamina: startingStamina(run),
    creatureStamina: creatureFightPool(creatureId)?.start ?? null,
    nextMove: 0,
    flame: 0,
    powerActed: false,
    practice: {},
    character: run.character,
    natureEnergy: run.natureEnergy,
    wrap: run.wrap,
    lasting: {},
    fled: false,
  };
}

/**
 * What a rule of the defence is judged by in the first round: the map run and the context of the
 * creature's turn as the character's first turn leaves them, and whether the creature gets to
 * strike, which it does not where that turn ended the fight or the fire beats it first (D-309).
 * That turn is picked from `program` as far as `repertoire`, that of the character, holds it.
 */
export function firstDefenceTurn(
  run: OutingRun,
  creatureId: CreatureId,
  program: Program,
  repertoire: Repertoire,
): { view: RunView; context: ConditionContext; strikes: boolean } {
  const acting = actingIn(run);
  const usable = programInRepertoire(program, repertoire);
  const creature = opponentIn(acting, creatureId);
  const round = {
    run: acting,
    program: usable,
    creatureId,
    creature,
    number: 1,
  };
  const fight = startingFight(acting, creatureId);
  const { moves } = creature;
  const move = moves[fight.nextMove];
  const defends = canDefend(creatureId, fight.creatureStamina);
  const after = characterTurn(round, fight, move, defends).fight;
  return {
    view: viewOf(acting, after),
    context: turnContext(after, move, defends, "creature"),
    strikes:
      outcomeOf(after) === "creatureDeparted" &&
      underEffects(after, false).fight.creatureHealth > 0,
  };
}

/** The gear the character has after each turn of a round, whether that side acted or not. */
export type TurnGear = { creature: Gear; character: Gear };

/** The gear the two states of a fight hold, one after each turn of a round. */
function turnGear(afterCreature: Fight, afterCharacter: Fight): TurnGear {
  return {
    creature: { ...afterCreature.character.gear },
    character: { ...afterCharacter.character.gear },
  };
}

/**
 * One round (D-140, D-146): the creature announces the next blow of its sequence and whether it can
 * defend, neither where it loses the turn; the character takes its turn and the creature its own, unless
 * the character's turn ended the fight; and then strength comes back to both, unless the fight ended. A
 * lost turn leaves the creature at the blow it would have announced. `broken` names the armour the
 * creature's blows broke.
 */
function combatRound(
  round: Round,
  fight: Fight,
): {
  fight: Fight;
  exchange: CombatExchange;
  gear: TurnGear;
  broken: ItemId[];
} {
  const { creatureId } = round;
  const { moves } = round.creature;
  const loses = fight.lasting.stun !== undefined;
  const announced = loses ? null : fight.nextMove;
  const move = announced === null ? null : moves[announced];
  const defends = !loses && canDefend(creatureId, fight.creatureStamina);
  const character = characterTurn(round, fight, move, defends);
  const goesOn = outcomeOf(character.fight) === "creatureDeparted";
  const creature = goesOn
    ? creatureTurn(round, character.fight, move, defends)
    : { fight: character.fight, record: null, broken: [], effects: {} };
  const ended =
    outcomeOf(creature.fight) === "creatureDeparted"
      ? regained(creature.fight, round)
      : creature.fight;
  const nextMove =
    announced === null ? fight.nextMove : (announced + 1) % moves.length;
  return {
    fight: { ...ended, nextMove },
    exchange: {
      announced,
      defends,
      creatureAction: creature.record,
      characterAction: character.action,
      ...creature.effects,
      strengths: {
        afterCharacter: strengthOf(character.fight),
        afterCreature: strengthOf(creature.fight),
        afterReturn: strengthOf(ended),
      },
    },
    gear: turnGear(creature.fight, character.fight),
    broken: [...character.broken, ...creature.broken],
  };
}

/**
 * Resolves one encounter without changing the run, program or creature data. The turns read the
 * character's gear, backpack, blows lost by each kind of weapon, nature energy and Otulina as the turns
 * before left them, and the result gives them after the fight, with the pieces of the kinds kept piece
 * by piece the backpack and the gear hold (D-141). In a turn of a strike the empty hand takes its piece
 * before the blow and the weapon breaks after it (D-457, D-145), and the turn marks the break. The
 * encounter ends when a side reaches zero health, when „Podmuch” ends it in flight, or at the limit of
 * rounds, each round the creature lost counted in it (D-146, D-140). The turns read the character's skills
 * as the place where it stands lets them act (`skillsHere`, D-120).
 *
 * Beside the result it gives the gear each turn leaves, for the scene, and the armour each turn broke,
 * for the event of a broken piece. Both stay out of the result and its records, which the saved game
 * holds (D-481).
 */
export function resolveTurns(
  run: OutingRun,
  creatureId: CreatureId,
  program: Program,
): {
  result: CombatResult;
  gearAfterTurns: TurnGear[];
  brokenInTurns: ItemId[][];
} {
  // The turns read this map run; their result holds no skills, so the character keeps its own.
  const acting = actingIn(run);
  let fight = startingFight(acting, creatureId);
  const creature = opponentIn(acting, creatureId);
  const exchanges: CombatExchange[] = [];
  const gearAfterTurns: TurnGear[] = [];
  const brokenInTurns: ItemId[][] = [];
  const ruleStarts: Record<number, number> = {};

  for (
    let number = 1;
    number <= BALANCE.combatTurns && outcomeOf(fight) === "creatureDeparted";
    number += 1
  ) {
    const played = combatRound(
      { run: acting, program, creatureId, creature, number },
      fight,
    );
    fight = played.fight;
    for (const ruleId of rulesOfRound(played.exchange))
      ruleStarts[ruleId] = (ruleStarts[ruleId] ?? 0) + 1;
    exchanges.push(played.exchange);
    gearAfterTurns.push(played.gear);
    brokenInTurns.push(played.broken);
  }

  const { character } = fight;
  const result: CombatResult = {
    characterHealth: fight.characterHealth,
    creatureHealth: fight.creatureHealth,
    outcome: outcomeOf(fight),
    exchanges,
    ruleStarts,
    practice: fight.practice,
    gear: { ...character.gear },
    backpack: { ...character.backpack },
    backpackPieces: character.backpackPieces.map(copyPiece),
    gearPieces: copyGearPieces(character.gearPieces),
    wear: { ...character.wear },
    natureEnergy: fight.natureEnergy,
    wrap: fight.wrap && { ...fight.wrap },
  };
  return { result, gearAfterTurns, brokenInTurns };
}

/** The result `resolveTurns` gives for the encounter, without the gear of its turns. */
export function resolveCombat(
  run: OutingRun,
  creatureId: CreatureId,
  program: Program,
): CombatResult {
  return resolveTurns(run, creatureId, program).result;
}
