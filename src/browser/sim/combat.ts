import { tendedBody } from "./body.js";
import { thrownAway } from "./branch-actions.js";
import { copyGearPieces, copyPiece } from "./character.js";
import { combatItem, combatPiece, healsInCombat } from "./combat-pieces.js";
import {
  actsFirst,
  castInCombat,
  cutBlow,
  type Fight,
  isCombatSpell,
  leftOn,
  startedTurn,
  struckWrap,
} from "./combat-spells.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { BALANCE } from "./data/balance.js";
import type { ItemId } from "./data/items.js";
import {
  CREATURES,
  type CreatureAction,
  type CreatureId,
} from "./data/creatures.js";
import { afterFlame, powerAtBlow } from "./enchanting.js";
import {
  chooseCombatRule,
  combatDamage,
  conditionHolds,
  type RunView,
} from "./program.js";
import { equipped } from "./equipping.js";
import { putOn } from "./pieces.js";
import { healingOf, practiced, skillBonus } from "./skills.js";
import { skillsOn } from "./understanding.js";
import type {
  Body,
  CharacterSkills,
  CombatCharacterAction,
  CombatCreatureAction,
  CombatCreatureEffects,
  CombatExchange,
  CombatOutcome,
  CombatResult,
  ConditionContext,
  Gear,
  MapRun,
  Program,
  RunCharacter,
  WeaponPower,
} from "./types.js";
import { isWeapon, struck } from "./wear.js";
import {
  armourBlow,
  shieldBlow,
  shieldReduction,
  throughArmour,
} from "./worn.js";

/**
 * The context the program is judged in during the minutes of an attack, as a turn of combat takes it,
 * at the health of both sides as the attack finds them; undefined outside those minutes.
 */
export function attackContext(
  run: Pick<MapRun, "activeCombat" | "body">,
): ConditionContext | undefined {
  return run.activeCombat
    ? {
        health: run.body.health,
        opponentHealth: CREATURES[run.activeCombat.creatureId].health,
      }
    : undefined;
}

function chooseCreatureAction(
  run: RunView,
  creatureId: CreatureId,
  health: number,
  opponentHealth: number,
): CreatureAction {
  const creature = CREATURES[creatureId];
  const context = { health, opponentHealth };
  const selected = creature.rules.find((rule) =>
    conditionHolds(run, rule.condition, context),
  );
  if (!selected)
    throw new Error(`combat: ${creatureId} has no applicable rule`);
  return selected.action;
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

/** The map run as the program and the creature read it in a turn: as the turns before left it. */
function viewOf(run: MapRun, fight: Fight): RunView {
  const { character, natureEnergy, wrap, lasting } = fight;
  return { ...run, character, natureEnergy, wrap, lasting };
}

/**
 * The action of the creature in a turn it does not lose: its rule's action, a strike taking the
 * pending reduction, then the waiting „płomyk” (D-791), then the shield's reduction, then the armour's
 * (`throughArmour`, D-1021) and last the cut of „Kopnij w łapę” (`cutBlow`, D-771), its damage floored
 * at zero, one practice of the dodge where a reduction of „Odskocz” took some of it (D-144, D-193),
 * the shield and the armour one blow more worn where the blow reached them with damage above 0 after
 * the pending reduction (D-481), `broken` naming the armour that blow broke, and one blow of Otulina
 * with „Druga skóra” whatever damage it dealt (D-141), and a dodge leaving the reduction and
 * „płomyk” pending (D-144, D-791).
 */
function creatureAction(
  run: MapRun,
  fight: Fight,
  creatureId: CreatureId,
): { fight: Fight; record: CombatCreatureAction; broken: ItemId[] } {
  const creature = CREATURES[creatureId];
  const action = chooseCreatureAction(
    viewOf(run, fight),
    creatureId,
    fight.creatureHealth,
    fight.characterHealth,
  );
  if (action.kind !== "strike")
    return { fight, record: { kind: "dodge" }, broken: [] };
  const afterDodge = Math.max(
    0,
    creature.strikeDamage - fight.pendingReduction,
  );
  const damage = cutBlow(
    fight.lasting,
    creature.strikeDamage,
    throughArmour(
      fight.character,
      Math.max(
        0,
        afterFlame(afterDodge, fight.flame) - shieldReduction(fight.character),
      ),
    ),
  );
  const characterHealth = Math.max(0, fight.characterHealth - damage);
  const dodged =
    fight.pendingDodge &&
    Math.min(fight.pendingReduction, creature.strikeDamage) > 0;
  const struckGear =
    afterDodge > 0
      ? armourBlow(shieldBlow(fight.character))
      : { character: fight.character, broken: [] };
  return {
    fight: {
      ...fight,
      character: struckGear.character,
      characterHealth,
      pendingReduction: 0,
      pendingDodge: false,
      flame: 0,
      wrap: struckWrap(fight.wrap),
      practice: dodged ? practiced(fight.practice, "dodge") : fight.practice,
    },
    record: { kind: "strike", damage, characterHealth },
    broken: struckGear.broken,
  };
}

/** The effects of a turn whose creature's part ended the fight: none of them `ends` there. */
function unended(effects: CombatCreatureEffects): CombatCreatureEffects {
  const { burn, slow } = effects;
  return {
    ...(burn && { burn: { ...burn, ends: false } }),
    ...(slow && { slow: { ...slow, ends: false } }),
  };
}

/**
 * The creature's part of a turn: what the lasting effects do at its start (`startedTurn`), then its
 * action, none where the fire beat it and a lost one where a stun or slowing takes the turn (D-140).
 * `effects` is what burning and slowing did, for the record.
 */
function creatureTurn(
  run: MapRun,
  fight: Fight,
  creatureId: CreatureId,
): {
  fight: Fight;
  record: CombatCreatureAction | null;
  broken: ItemId[];
  effects: { creatureEffects?: CombatCreatureEffects };
} {
  const started = startedTurn(fight);
  const acted =
    started.fight.creatureHealth === 0
      ? { fight: started.fight, record: null, broken: [] }
      : started.lost
        ? {
            fight: started.fight,
            record: { kind: "lost" as const },
            broken: [],
          }
        : creatureAction(run, started.fight, creatureId);
  const { effects } = started;
  if (effects === undefined) return { ...acted, effects: {} };
  const ended = outcomeOf(acted.fight) !== "creatureDeparted";
  return {
    ...acted,
    effects: { creatureEffects: ended ? unended(effects) : effects },
  };
}

/**
 * The fight after a blow that a bought rank of its branch weakens (D-144, D-498): „Parowanie” after
 * „Uderz”, „Podcięcie” after „Kopnij”. The weakening replaces the waiting reduction with its source, which
 * is not a dodge and gives no practice of it. A weakening weaker than the waiting reduction, as with no
 * rank bought, leaves the fight as it was, the waiting reduction and its source staying.
 */
function weakenedAfter(
  fight: Fight,
  skills: CharacterSkills,
  action: CombatCharacterAction["action"],
): Fight {
  const weakening = skillBonus(skills, "weakening", action.kind);
  if (weakening === 0 || weakening < fight.pendingReduction) return fight;
  return { ...fight, pendingReduction: weakening, pendingDodge: false };
}

/**
 * The damage „Odskocz” deals to the creature at the moment of the dodge with bought ranks of „Kontra”:
 * none for a character with a shield in the second hand at that moment (D-144, D-498).
 */
function counterDamage(
  character: RunCharacter,
  skills: CharacterSkills,
): number {
  return shieldReduction(character) === 0
    ? skillBonus(skills, "dodgeDamage")
    : 0;
}

/**
 * The character's part of a turn: no action where it finds no feasible rule (D-146); otherwise the
 * action of the first feasible rule, picked from the map run as the turns before left it. „Załóż”
 * puts its piece on (D-458); „Ucisk” uses up its piece and gives back health (D-144); a spell of
 * combat acts as `castInCombat` gives; a strike takes its weapon into an empty hand, deals its
 * damage with the bought ranks and wears its weapon (D-457, D-145); „Rzuć” takes its weapon the
 * same way, deals its damage and loses it (D-774); after either the power of that weapon acts
 * (D-791); „Odskocz” sets the reduction of the next damaging strike and, with „Kontra”, deals the
 * damage of `counterDamage` (D-144); „Kopnij w łapę” deals no damage, wears nothing and gives one
 * practice of its tree (D-771). Whatever the action,
 * it then leaves on the creature the lasting effect its data give it (D-140).
 */
function characterTurn(
  run: MapRun,
  fight: Fight,
  program: Program,
): { fight: Fight; action: CombatCharacterAction | null } {
  const rule = chooseCombatRule(
    viewOf(run, fight),
    program,
    fight.characterHealth,
    fight.creatureHealth,
  );
  if (!rule) return { fight, action: null };
  const action = { ...rule.action } as CombatCharacterAction["action"];
  const skills = run.character.skills;
  let next: Fight;
  let damage = 0;
  let refill = false;
  let broke = false;
  let power: WeaponPower | undefined;
  if (action.kind === "equip") {
    // „Załóż” takes the turn and changes the gear and the backpack at once: no damage, no practice.
    const put = equipped(fight.character, action.item);
    if (put === null)
      throw new Error("combat: selected equip cannot be carried out");
    next = { ...fight, character: { ...fight.character, ...put } };
  } else if (healsInCombat(action.kind)) {
    // „Ucisk” uses up its piece and gives back health: no damage, one practice of its tree.
    const turn = healed(
      fight.character,
      action,
      { ...run.body, health: fight.characterHealth },
      skills,
    );
    refill = turn.refill;
    next = {
      ...fight,
      character: turn.character,
      characterHealth: turn.health,
      practice: practiced(
        fight.practice,
        action.kind,
        combatItem(action) ?? undefined,
      ),
    };
  } else if (isCombatSpell(action.kind)) {
    ({ fight: next, damage } = castInCombat(fight, action, skills));
  } else {
    const effect = (ACTIONS[action.kind] as ActionDef).combat;
    if (!effect || "heals" in effect)
      throw new Error("combat: selected action has no combat effect");
    const armed = withPiece(fight.character, action);
    refill = armed.refill;
    const struckFrom = combatPiece(armed.character, action)?.slot;
    const base = combatDamage(
      action,
      struckFrom === undefined ? null : armed.character.gearPieces[struckFrom],
    );
    if (base !== null) {
      damage = base + skillBonus(skills, "damage", action.kind);
      const blow = afterBlow(armed.character, action);
      broke = blow.broke;
      next = {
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
      next = weakenedAfter(next, skills, action);
      const struckPiece =
        struckFrom === undefined
          ? null
          : armed.character.gearPieces[struckFrom];
      ({ fight: next, power } = powerAtBlow(next, struckPiece, run.mapId));
    } else if ("reducesNextDamageBy" in effect) {
      damage = counterDamage(armed.character, skills);
      next = {
        ...fight,
        character: armed.character,
        creatureHealth: Math.max(0, fight.creatureHealth - damage),
        pendingReduction:
          effect.reducesNextDamageBy + skillBonus(skills, "reduction"),
        pendingDodge: true,
      };
    } else if (!("strikes" in effect)) {
      // An action that only leaves its effect, „Kopnij w łapę”: no damage, one practice of its tree.
      next = {
        ...fight,
        practice: practiced(fight.practice, action.kind),
      };
    } else {
      throw new Error("combat: selected strike has no weapon to strike with");
    }
  }
  next = leftOn(next, action.kind, skills);
  return {
    fight: next,
    action: {
      ruleId: rule.id,
      action,
      refill,
      damage,
      creatureHealth: next.creatureHealth,
      characterHealth: next.characterHealth,
      broke,
      ...(power && { power }),
    },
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
 * One combat turn (D-146, D-140): the creature that attacked acts first and the character answers,
 * unless the creature's action killed it; or, where `characterFirst`, the character acts first and the
 * creature answers, unless the character's action beat it or fled by „Podmuch”, the turn then holding
 * no action of the creature. Where the fire beats the creature at the start of its turn, neither side
 * acts after it (D-140, D-146). `broken` names the armour the creature's blow broke.
 */
function combatTurn(
  run: MapRun,
  fight: Fight,
  creatureId: CreatureId,
  program: Program,
  characterFirst: boolean,
): {
  fight: Fight;
  exchange: CombatExchange;
  gear: TurnGear;
  broken: ItemId[];
} {
  if (characterFirst) {
    const character = characterTurn(run, fight, program);
    if (outcomeOf(character.fight) !== "creatureDeparted")
      return {
        fight: character.fight,
        exchange: { creatureAction: null, characterAction: character.action },
        gear: turnGear(character.fight, character.fight),
        broken: [],
      };
    const creature = creatureTurn(run, character.fight, creatureId);
    return {
      fight: creature.fight,
      exchange: {
        creatureAction: creature.record,
        characterAction: character.action,
        ...creature.effects,
      },
      gear: turnGear(creature.fight, character.fight),
      broken: creature.broken,
    };
  }
  const creature = creatureTurn(run, fight, creatureId);
  if (outcomeOf(creature.fight) !== "creatureDeparted")
    return {
      fight: creature.fight,
      exchange: {
        creatureAction: creature.record,
        characterAction: null,
        ...creature.effects,
      },
      gear: turnGear(creature.fight, creature.fight),
      broken: creature.broken,
    };
  const character = characterTurn(run, creature.fight, program);
  return {
    fight: character.fight,
    exchange: {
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
 * turns, each turn whose creature's action a stun or slowing took counted in it (D-146, D-140). A character
 * with „Rozbłysk” acts first in every turn, and the result says so (D-140). The order and the turns
 * read the character's skills as the map of the map run lets them act (`skillsOn`, D-120).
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
  const characterFirst = actsFirst(skills);
  let fight: Fight = {
    characterHealth: run.body.health,
    creatureHealth: CREATURES[creatureId].health,
    pendingReduction: 0,
    pendingDodge: false,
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
    const turnResult = combatTurn(
      acting,
      fight,
      creatureId,
      program,
      characterFirst,
    );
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
    characterFirst,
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
