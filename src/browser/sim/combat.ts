import { tendedBody } from "./body.js";
import { thrownAway } from "./branch-actions.js";
import { copyGearPieces, copyPiece } from "./character.js";
import { combatItem, combatPiece, healsInCombat } from "./combat-pieces.js";
import {
  castInCombat,
  type Fight,
  isCombatSpell,
  leftOn,
  struckWrap,
  underEffects,
} from "./combat-spells.js";
import { ACTIONS, type ActionDef, type CombatEffect } from "./data/actions.js";
import { BALANCE } from "./data/balance.js";
import type { ItemId } from "./data/items.js";
import {
  CREATURES,
  type CreatureDef,
  type CreatureId,
  type CreatureMove,
} from "./data/creatures.js";
import { afterFlame, powerAtBlow } from "./enchanting.js";
import { chooseCombatRule, combatDamage, type RunView } from "./program.js";
import { equipped } from "./equipping.js";
import { putOn } from "./pieces.js";
import { healingOf, practiced, skillBonus } from "./skills.js";
import { skillsOn } from "./understanding.js";
import type {
  Body,
  CharacterSkills,
  CombatCharacterAction,
  CombatCreatureAction,
  CombatExchange,
  CombatOutcome,
  CombatResult,
  ConditionContext,
  Gear,
  MapRun,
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
 * The context the program is judged in during the minutes of an attack, as the first turn of combat takes
 * it: the health of both sides as the attack finds them and the first move the creature announces;
 * undefined outside those minutes.
 */
export function attackContext(
  run: Pick<MapRun, "activeCombat" | "body">,
): ConditionContext | undefined {
  if (!run.activeCombat) return undefined;
  const { health, moves }: CreatureDef = CREATURES[run.activeCombat.creatureId];
  return {
    health: run.body.health,
    opponentHealth: health,
    announced: moves[0].kind,
  };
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
 * very character. A strike that `bounced` off a guard wears nothing, and a throw is lost there too
 * (D-1241).
 */
function afterBlow(
  character: RunCharacter,
  action: CombatCharacterAction["action"],
  bounced: boolean,
): { character: RunCharacter; broke: boolean } {
  const item = combatItem(action);
  const piece = combatPiece(character, action);
  if (item === null || piece === null || !isWeapon(item))
    return { character, broke: false };
  if ("throws" in (ACTIONS[action.kind] as ActionDef).combat!)
    return { character: thrownAway(character, piece.slot), broke: false };
  if (bounced) return { character, broke: false };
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

/** The map run as the program reads it in a turn: as the turns before left it. */
function viewOf(run: MapRun, fight: Fight): RunView {
  const { character, natureEnergy, wrap, lasting } = fight;
  return { ...run, character, natureEnergy, wrap, lasting };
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

/** What the creature's part of a turn leaves: `broken` names the armour its blow broke. */
type CreaturePart = {
  fight: Fight;
  record: CombatCreatureAction | null;
  broken: ItemId[];
};

/**
 * The creature carrying out `move`, the one it announced, or losing its turn where it announced none
 * (D-140). A blow the character `avoided` misses whole: it takes, wears and uses up nothing, and gives
 * the one practice of the dodge (D-144, D-193).
 */
function creatureMove(
  fight: Fight,
  move: CreatureMove | null,
  avoided: boolean,
): CreaturePart {
  if (move === null) return { fight, record: { kind: "lost" }, broken: [] };
  if (move.kind === "guard")
    return { fight, record: { kind: "guard" }, broken: [] };
  if (avoided) {
    const { characterHealth } = fight;
    return {
      fight: { ...fight, practice: practiced(fight.practice, "dodge") },
      record: { kind: "strike", damage: 0, characterHealth, missed: true },
      broken: [],
    };
  }
  const { fight: after, damage, broken } = blowHits(fight, move.damage);
  const { characterHealth } = after;
  return {
    fight: after,
    record: { kind: "strike", damage, characterHealth, missed: false },
    broken,
  };
}

/**
 * The creature's part of a turn: what its lasting effects do right before its move (`underEffects`), then
 * the move, none where the fire beat it. `effects` is what the fire did, for the record; no effect `ends`
 * in a turn that ended the fight.
 */
function creatureTurn(
  fight: Fight,
  move: CreatureMove | null,
  avoided: boolean,
): CreaturePart & { effects: Pick<CombatExchange, "creatureEffects"> } {
  const { fight: started, burnt } = underEffects(fight, move === null);
  const part: CreaturePart =
    started.creatureHealth === 0
      ? { fight: started, record: null, broken: [] }
      : creatureMove(started, move, avoided);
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

/**
 * Whether an action misses because the creature guards: one its data mark so, unless a bought branch
 * leads it through a guard, as „Rozbłysk” does „Iskra” (D-1241).
 */
function bouncesOff(
  move: CreatureMove | null,
  action: CombatCharacterAction["action"],
  skills: CharacterSkills,
): boolean {
  const { combat }: ActionDef = ACTIONS[action.kind];
  return (
    move?.kind === "guard" &&
    combat?.missesGuard === true &&
    skillBonus(skills, "throughGuard", action.kind) === 0
  );
}

/** What an action of the character does in its turn, for the fight and for the record of the turn. */
type Acted = Partial<
  Pick<CombatCharacterAction, "damage" | "refill" | "broke" | "power">
> & {
  fight: Fight;
  /** Whether the action was a dodge that the announced blow misses. */
  avoided?: boolean;
};

/**
 * A strike, a throw, a kick or a dodge against a creature that announced `move`. A strike takes its
 * weapon into an empty hand, deals its damage with the bought ranks and wears its weapon (D-457, D-145);
 * a throw takes its weapon the same way, deals its damage and loses it (D-774); after either the power of
 * that weapon acts (D-791). One that `bounced` off a guard deals no damage, gives no practice and starts
 * no power (D-1241). „Odskocz” avoids a blow of the kind its data name and then, with „Kontra”, deals the
 * damage of `counterDamage` (D-144).
 */
function fought(
  run: MapRun,
  fight: Fight,
  action: CombatCharacterAction["action"],
  move: CreatureMove | null,
  bounced: boolean,
): Acted {
  const { skills } = run.character;
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  if (!effect || "heals" in effect)
    throw new Error("combat: selected action has no combat effect");
  if ("avoids" in effect) {
    const avoided = move?.kind === effect.avoids;
    const damage = counterDamage(fight.character, skills, avoided);
    const creatureHealth = Math.max(0, fight.creatureHealth - damage);
    return { fight: { ...fight, creatureHealth }, damage, avoided };
  }
  const { character, refill } = withPiece(fight.character, action);
  const slot = combatPiece(character, action)?.slot;
  const piece = slot === undefined ? null : character.gearPieces[slot];
  const base = combatDamage(action, piece);
  if (base === null)
    throw new Error("combat: selected strike has no weapon to strike with");
  const blow = afterBlow(character, action, bounced);
  if (bounced)
    return { fight: { ...fight, character: blow.character }, refill };
  const damage = base + skillBonus(skills, "damage", action.kind);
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
    ...powerAtBlow(hit, piece, run.mapId),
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
  run: MapRun,
  fight: Fight,
  action: CombatCharacterAction["action"],
  move: CreatureMove | null,
  bounced: boolean,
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
  if (isCombatSpell(action.kind))
    return castInCombat(fight, action, skills, bounced);
  return fought(run, fight, action, move, bounced);
}

/** The effect an action throws a creature over with: only one in its guard that the action did not beat. */
function toppling(
  effect: CombatEffect | undefined,
  move: CreatureMove | null,
  fight: Fight,
): CombatEffect["topples"] {
  return move?.kind === "guard" && fight.creatureHealth > 0
    ? effect?.topples
    : undefined;
}

/**
 * The character's part of a turn against a creature that announced `move`, null where it loses the turn:
 * no action where it finds no feasible rule (D-146); otherwise the action of the first feasible rule,
 * picked from the map run as the turns before left it, and then the lasting effects its data give it to
 * leave on the creature (D-140, D-1241). `avoided` says whether the announced blow will miss.
 */
function characterTurn(
  run: MapRun,
  fight: Fight,
  program: Program,
  move: CreatureMove | null,
): { fight: Fight; action: CombatCharacterAction | null; avoided: boolean } {
  const rule = chooseCombatRule(
    viewOf(run, fight),
    program,
    fight.characterHealth,
    fight.creatureHealth,
    move?.kind,
  );
  if (!rule) return { fight, action: null, avoided: false };
  const action = { ...rule.action } as CombatCharacterAction["action"];
  const { skills } = run.character;
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  const bounced = bouncesOff(move, action, skills);
  const did = acted(run, fight, action, move, bounced);
  let next = did.fight;
  if (effect?.leaves && !bounced)
    next = leftOn(next, effect.leaves, action.kind, skills);
  const topples = toppling(effect, move, next);
  if (topples) next = leftOn(next, topples, action.kind, skills);
  return {
    fight: next,
    action: {
      ruleId: rule.id,
      action,
      refill: did.refill ?? false,
      damage: did.damage ?? 0,
      creatureHealth: next.creatureHealth,
      characterHealth: next.characterHealth,
      broke: did.broke ?? false,
      ...(did.power && { power: did.power }),
      bounced,
      toppled: topples !== undefined,
    },
    avoided: did.avoided ?? false,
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

/** The gear the character has after each side's part of a turn, whether that side acted or not. */
export type TurnGear = { creature: Gear; character: Gear };

/** The gear the two states of a fight hold, one after each side's part of a turn. */
function turnGear(afterCreature: Fight, afterCharacter: Fight): TurnGear {
  return {
    creature: { ...afterCreature.character.gear },
    character: { ...afterCharacter.character.gear },
  };
}

/**
 * One combat turn (D-140, D-146): the creature announces the next move of its sequence, none where it
 * loses the turn, the character acts, and the creature carries out what it announced, unless the
 * character's action beat it or fled by „Podmuch”. A lost turn leaves the creature at the move it would
 * have announced. `broken` names the armour the creature's blow broke.
 */
function combatTurn(
  run: MapRun,
  fight: Fight,
  creatureId: CreatureId,
  program: Program,
): {
  fight: Fight;
  exchange: CombatExchange;
  gear: TurnGear;
  broken: ItemId[];
} {
  const { moves }: CreatureDef = CREATURES[creatureId];
  const announced = fight.lasting.stun === undefined ? fight.nextMove : null;
  const move = announced === null ? null : moves[announced];
  const character = characterTurn(run, fight, program, move);
  if (outcomeOf(character.fight) !== "creatureDeparted")
    return {
      fight: character.fight,
      exchange: {
        announced,
        creatureAction: null,
        characterAction: character.action,
      },
      gear: turnGear(character.fight, character.fight),
      broken: [],
    };
  const creature = creatureTurn(character.fight, move, character.avoided);
  const nextMove =
    announced === null ? fight.nextMove : (announced + 1) % moves.length;
  return {
    fight: { ...creature.fight, nextMove },
    exchange: {
      announced,
      creatureAction: creature.record,
      characterAction: character.action,
      ...creature.effects,
    },
    gear: turnGear(creature.fight, character.fight),
    broken: creature.broken,
  };
}

/**
 * Resolves one encounter without changing the run, program or creature data. The turns read the
 * character's gear, backpack, blows lost by each kind of weapon, nature energy and Otulina as the turns
 * before left them, and the result gives them after the fight, with the pieces of the kinds kept piece
 * by piece the backpack and the gear hold (D-141). In a turn of a strike the empty hand takes its piece
 * before the blow and the weapon breaks after it (D-457, D-145), and the turn marks the break. The
 * encounter ends when a side reaches zero health, when „Podmuch” ends it in flight, or at the limit of
 * turns, each turn the creature lost counted in it (D-146, D-140). The turns read the character's skills
 * as the map of the map run lets them act (`skillsOn`, D-120).
 *
 * Beside the result it gives the gear each turn leaves, for the scene, and the armour each turn broke,
 * for the event of a broken piece. Both stay out of the result and its records, which the saved game
 * holds (D-481).
 */
export function resolveTurns(
  run: MapRun,
  creatureId: CreatureId,
  program: Program,
): {
  result: CombatResult;
  gearAfterTurns: TurnGear[];
  brokenInTurns: ItemId[][];
} {
  // The turns read this map run; their result holds no skills, so the character keeps its own.
  const skills = skillsOn(run.character.skills, run.mapId);
  const acting: MapRun = { ...run, character: { ...run.character, skills } };
  let fight: Fight = {
    characterHealth: run.body.health,
    creatureHealth: CREATURES[creatureId].health,
    nextMove: 0,
    flame: 0,
    powerActed: false,
    practice: {},
    character: acting.character,
    natureEnergy: run.natureEnergy,
    wrap: run.wrap,
    lasting: {},
    fled: false,
  };
  const exchanges: CombatExchange[] = [];
  const gearAfterTurns: TurnGear[] = [];
  const brokenInTurns: ItemId[][] = [];
  const ruleStarts: Record<number, number> = {};

  for (
    let turn = 0;
    turn < BALANCE.combatTurns && outcomeOf(fight) === "creatureDeparted";
    turn += 1
  ) {
    const turnResult = combatTurn(acting, fight, creatureId, program);
    fight = turnResult.fight;
    const ruleId = turnResult.exchange.characterAction?.ruleId;
    if (ruleId !== undefined)
      ruleStarts[ruleId] = (ruleStarts[ruleId] ?? 0) + 1;
    exchanges.push(turnResult.exchange);
    gearAfterTurns.push(turnResult.gear);
    brokenInTurns.push(turnResult.broken);
  }

  const { character } = fight;
  const result: CombatResult = {
    characterHealth: fight.characterHealth,
    creatureHealth: fight.creatureHealth,
    outcome: outcomeOf(fight),
    characterFirst: true,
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
  run: MapRun,
  creatureId: CreatureId,
  program: Program,
): CombatResult {
  return resolveTurns(run, creatureId, program).result;
}
