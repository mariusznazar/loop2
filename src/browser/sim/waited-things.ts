// What a waiting earning loop lacks of its whole set, who sees to each thing and whether the camp
// uses it (D-244). All of it is read from programs, never from what a character does at the moment,
// which changes all the time. It changes nothing given.
import { campProgramFor, cooksAt } from "./camp-pick.js";
import { programMayHold } from "./camp-programs.js";
import { campCharacterOf } from "./camp-state.js";
import { backpackCap } from "./character.js";
import { cookingPieces } from "./cooking.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { CAMPFIRE } from "./data/campfire.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { MAPS } from "./data/maps.js";
import { isGonePart, workingEntries } from "./gone-parts.js";
import { isAtCamp, mapOfLoop, runOfLoop } from "./loop-state.js";
import { campfireSticks } from "./action-price.js";
import { backpackToolKind } from "./tools.js";
import { tripKomplet } from "./trip.js";
import type { Action, Character, CharacterId, GameState } from "./types.js";

/** One thing missing from the whole set a waiting loop waits for (D-244). */
export type WaitedThing = {
  item: ItemId;
  /** How many the chest holds, fewer than `needed`. */
  held: number;
  needed: number;
  /** Characters at the camp whose camp program makes or cooks it, the waiting one included; team order. */
  makers: { characterId: CharacterId; stands: boolean }[];
  /** Other characters in an earning loop that brings it and who are no makers; team order. */
  bringers: { characterId: CharacterId; waits: boolean }[];
  /** The camp uses it and leaves fewer than `needed`, so the player is to be told to leave that many. */
  hintLeave: boolean;
};

/** A character at the camp with the actions of the rules of its camp program it can carry out. */
type AtCamp = {
  character: Character;
  /** Null with no camp program, which leaves the character to eat by itself (D-1004). */
  actions: Action[] | null;
};

/** The characters at the camp in the order of the team, those whose loop waits among them. */
function atCamp(state: GameState): AtCamp[] {
  return state.team.characters
    .filter(({ id }) => isAtCamp(state, id))
    .map((character) => {
      const program = campProgramFor(state, character);
      const actions =
        program &&
        program.groups.flatMap(({ rules }) =>
          rules.flatMap(({ action }) =>
            !isGonePart(action) &&
            programMayHold("camp", action) &&
            // The cut to the repertoire keeps a cooking the character still passes over (D-126).
            ((action.kind !== "cookDish" && action.kind !== "cookPot") ||
              cooksAt(character, action))
              ? [action]
              : [],
          ),
        );
      return { character, actions };
    });
}

/** The things an action at the camp takes from the chest or wears out. */
function takenBy(action: Action, skills: Character["skills"]): ItemId[] {
  switch (action.kind) {
    case "eat":
    case "feedCampfire":
      return [action.item];
    case "craft":
      return ITEMS[action.item].recipe!.uses.map(({ item }) => item);
    case "cookDish":
    case "cookPot":
      return [cookingPieces(action.kind, action.item).item];
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire": {
      const tool =
        backpackToolKind(action.kind) ??
        (ACTIONS[action.kind] as ActionDef).needsInBackpack;
      const sticks = campfireSticks(action.kind, skills);
      return [
        ...(sticks > 0 ? [CAMPFIRE.light.item] : []),
        ...(tool === undefined ? [] : [tool]),
      ];
    }
    default:
      return [];
  }
}

function campUses(camp: readonly AtCamp[], item: ItemId): boolean {
  return camp.some(({ character, actions }) =>
    actions === null
      ? ITEMS[item].food !== undefined
      : actions.some((action) =>
          takenBy(action, character.skills).includes(item),
        ),
  );
}

function makersOf(
  state: GameState,
  camp: readonly AtCamp[],
  item: ItemId,
): WaitedThing["makers"] {
  return camp
    .filter(({ actions }) =>
      actions?.some(
        (action) =>
          (action.kind === "craft" ||
            action.kind === "cookDish" ||
            action.kind === "cookPot") &&
          action.item === item,
      ),
    )
    .map(({ character: { id } }) => ({
      characterId: id,
      stands: campCharacterOf(state, id).stop !== null,
    }));
}

/** The characters in an earning loop, among `others`, whose list „Wynieś” holds the thing. */
function bringersOf(
  state: GameState,
  others: readonly CharacterId[],
  item: ItemId,
): WaitedThing["bringers"] {
  return others.flatMap((id) => {
    const loop = state.loops[id];
    const brings = loop
      ? workingEntries(loop.program.tripPlan.bring).some(
          (entry) => entry.item === item,
        )
      : false;
    return brings
      ? [{ characterId: id, waits: runOfLoop(loop!) === null }]
      : [];
  });
}

/**
 * One entry for each thing the whole set of the character's waiting loop lacks, in the order of the
 * list „Zabierz”; none for a character with no loop, one on its map and one whose set is whole.
 */
export function waitedThings(
  state: GameState,
  characterId: CharacterId,
): WaitedThing[] {
  const loop = state.loops[characterId];
  const waiter = state.team.characters.find(({ id }) => id === characterId);
  if (!waiter || !loop || runOfLoop(loop) !== null) return [];
  const missing = tripKomplet(
    loop.program.tripPlan,
    backpackCap(waiter),
    MAPS[mapOfLoop(loop)],
  )
    .map(({ item, count }) => ({
      item,
      held: state.team.chest.pieces[item] ?? 0,
      needed: count,
    }))
    .filter(({ held, needed }) => held < needed);
  if (missing.length === 0) return [];
  const camp = atCamp(state);
  return missing.map((thing) => {
    const makers = makersOf(state, camp, thing.item);
    // A character that makes and brings stands only among those who make.
    const others = state.team.characters
      .map(({ id }) => id)
      .filter(
        (id) =>
          id !== characterId &&
          !makers.some((maker) => maker.characterId === id),
      );
    const left = state.camp.leaveAtLeast[thing.item] ?? 0;
    return {
      ...thing,
      makers,
      bringers: bringersOf(state, others, thing.item),
      hintLeave: left < thing.needed && campUses(camp, thing.item),
    };
  });
}
