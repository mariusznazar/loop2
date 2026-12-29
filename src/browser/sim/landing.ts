// The effects of an action of the character on the campfire, the furnace or the backpack when it
// ends, step 5 of D-71. They change with each new item or action, apart from the order of the game minute in
// `run.ts`, which reaches them only through `finishUse`.
import type { CombatVerb, MoveAction } from "./action-kinds.js";
import { eatenBody, paidNatureEnergy, tendedBody } from "./body.js";
import { BALANCE } from "./data/balance.js";
import { CAMPFIRE } from "./data/campfire.js";
import { FURNACE } from "./data/furnace.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { BRANCHES } from "./data/skills.js";
import { healingOf, skillBonus, targetItem } from "./skills.js";
import { equipped } from "./equipping.js";
import { campfireSticks, natureEnergyCost } from "./action-price.js";
import { countsAfterPiecesWent, madeOnOrder } from "./made-here.js";
import { madeInBackpack } from "./pieces.js";
import { nextRandom } from "./random.js";
import { backpackTool, backpackToolKind } from "./tools.js";
import { backpackPieceUsed, patched, repaired, sharpened } from "./mending.js";
import { campfireHere, dismantled, greatRenewed } from "./branch-actions.js";
import { cookingLanded } from "./cooking.js";
import { enchanted } from "./enchanting.js";
import { castWrap, renewed } from "./spells.js";
import {
  fedFurnace,
  furnaceHere,
  litFurnace,
  reforged,
  rekindledFurnace,
} from "./furnace.js";
import type {
  Action,
  Backpack,
  CharacterSkills,
  MapRun,
  RunCharacter,
} from "./types.js";

/** The backpack with `count` pieces of `item` taken out. */
function without(backpack: Backpack, item: ItemId, count: number): Backpack {
  return { ...backpack, [item]: backpack[item] - count };
}

/** The character with `count` pieces of `item` taken out of its backpack. */
function using(
  character: RunCharacter,
  item: ItemId,
  count: number,
): RunCharacter {
  return { ...character, backpack: without(character.backpack, item, count) };
}

/**
 * The character after „Wyrzuć — {rzecz}” (D-484), or null where the backpack holds no piece of `item`.
 * Of a kind kept piece by piece a piece without the mark of a made piece goes first, so that what
 * counts on an order map stays (D-474); with no marks that is the order of arrival, so no map is
 * asked.
 * Inputs are not changed.
 */
function dropped(character: RunCharacter, item: ItemId): RunCharacter | null {
  if (character.backpack[item] < 1) return null;
  // A counted kind has no piece in the list, so the index -1 leaves the list whole.
  const unmarked = character.backpackPieces.findIndex(
    (piece) => piece.kind === item && !piece.madeHere,
  );
  const taken =
    unmarked >= 0
      ? unmarked
      : character.backpackPieces.findIndex((piece) => piece.kind === item);
  return {
    ...character,
    backpack: without(character.backpack, item, 1),
    backpackPieces: character.backpackPieces.filter(
      (_, index) => index !== taken,
    ),
  };
}

/**
 * The character after the use its action takes from a tool of the backpack (D-561): the first such
 * piece worn by one use, gone from the backpack where that reaches its uses; the character as it is
 * for an action that takes no such use. Null where it takes one and the backpack holds no such tool.
 */
function toolUsed(
  character: RunCharacter,
  action: Action,
): RunCharacter | null {
  const target = targetItem(action);
  if (backpackToolKind(action.kind, target) === null) return character;
  const at = backpackTool(character, action.kind, target);
  if (at === null) return null;
  return { ...character, ...backpackPieceUsed(character, at) };
}

/**
 * The character and the flint's generator after a lighting takes its use (D-562): where a bought rank
 * of „Oszczędne krzesanie” spares it, the chance of the ranks is drawn from the flint's generator and,
 * when the draw falls under the chance, the use is not taken. Only „Skrzesaj” draws, not „Rozpal —
 * piec”, and with no rank nothing is drawn. Null where the use cannot be taken; the inputs are not changed.
 */
function flintUsed(
  character: RunCharacter,
  action: Action,
  skills: CharacterSkills,
  flintRandom: number,
): { character: RunCharacter; flintRandom: number } | null {
  const used = toolUsed(character, action);
  if (used === null) return null;
  const flintLighting =
    action.kind === "flintCampfire" || action.kind === "flintItem";
  const chance = flintLighting ? skillBonus(skills, "flintSpare") : 0;
  if (chance === 0) return { character: used, flintRandom };
  const draw = nextRandom(flintRandom);
  return {
    character: draw.value < chance ? character : used,
    flintRandom: draw.state,
  };
}

/**
 * The kinds of tool of the backpack that the end of `action` can take a use from: the tools that
 * stand in for the piece a sharpening uses up (D-955), and otherwise the tool that serves the action.
 */
function toolKindsTaken(action: Action): readonly ItemId[] {
  if (action.kind === "sharpen") {
    const { item } = ITEMS[action.item].sharpen!.uses;
    return (Object.keys(ITEMS) as ItemId[]).filter(
      (kind) => ITEMS[kind].standsInFor === item,
    );
  }
  const kind = backpackToolKind(action.kind, targetItem(action));
  return kind === null ? [] : [kind];
}

/**
 * The kind of the tool of the backpack that the end of `action` broke, told from the character before
 * and after it; null where none broke.
 */
export function brokenTool(
  before: RunCharacter,
  after: RunCharacter,
  action: Action,
): ItemId | null {
  return (
    toolKindsTaken(action).find(
      (kind) => after.backpack[kind] < before.backpack[kind],
    ) ?? null
  );
}

/**
 * The actions whose end `finishUse` gives: every one but the moves and those that land on the tiles, which
 * `run.ts` lands itself, and those of a fight.
 */
export type UseAction = Exclude<
  Action,
  | MoveAction
  | CombatVerb
  | {
      kind:
        "explore" | "gather" | "patrol" | "chip" | "split" | "sense" | "summon";
    }
>;

type CampfireUse = Extract<
  UseAction,
  {
    kind:
      | "craftCampfire"
      | "lightCampfire"
      | "flintCampfire"
      | "lanternCampfire"
      | "dismantleCampfire"
      | "lightItem"
      | "flintItem"
      | "feedCampfire";
  }
>;

type FurnaceUse = Extract<
  UseAction,
  { kind: "lightFurnace" | "rekindleFurnace" | "feedFurnace" }
>;

/** What the end of an action of the character on the campfire, the furnace or the backpack changes. */
export type Landing = Pick<
  MapRun,
  | "character"
  | "madeHereCounts"
  | "body"
  | "natureEnergy"
  | "wrap"
  | "warmMeal"
  | "dish"
  | "campfires"
  | "burningItems"
  | "furnace"
  | "pieceRandom"
  | "flintRandom"
  | "cookingRandom"
>;

/**
 * The warm meal after food is eaten: with „Ciepły posiłek” on a tile whose campfire burns in this
 * moment, the minutes of the branch set anew, whatever was left of an earlier meal; otherwise the
 * meal as it was (D-58).
 */
function mealEaten(
  state: Landing,
  skills: CharacterSkills,
): MapRun["warmMeal"] {
  const here = campfireHere(state);
  return skillBonus(skills, "warmMeal") > 0 && here && here.minutesLeft > 0
    ? { minutesLeft: BRANCHES.warmMeal.effect.minutes }
    : state.warmMeal;
}

/**
 * The working dish after `item` is eaten: a dish sets its whole minutes anew, whatever dish worked
 * before, and ordinary food leaves the dish as it was (D-1023).
 */
function dishEaten(dish: MapRun["dish"], item: ItemId): MapRun["dish"] {
  const row = ITEMS[item].dish;
  return row ? { item, minutesLeft: row.slows.minutes } : dish;
}

/** The part of `landUse` for the campfire and for lighting a thing. */
function campfireUse<T extends Landing>(
  state: T,
  action: CampfireUse,
  skills: CharacterSkills,
): T {
  const { character } = state;
  const at = character.at;
  const here = campfireHere(state);
  const backpack = character.backpack;
  switch (action.kind) {
    case "craftCampfire": {
      const { item, count } = CAMPFIRE.craft;
      if (here || backpack[item] < count) return state;
      return {
        ...state,
        character: using(character, item, count),
        campfires: [
          ...state.campfires,
          {
            at: { ...at },
            minutesLeft: 0,
            emberMinutesLeft: 0,
            embersUsed: false,
          },
        ],
      };
    }
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire": {
      const { item } = CAMPFIRE.light;
      const count = campfireSticks(action.kind, skills);
      if (!here || here.minutesLeft > 0 || backpack[item] < count) return state;
      const sticksGone = using(character, item, count);
      // „Rozpal latarenką” takes no use of a tool. On a map its lantern is asked for only as it starts;
      // the camp asks for it again at its end and wears it there (D-560, D-1004).
      const paid =
        action.kind === "lanternCampfire"
          ? { character: sticksGone, flintRandom: state.flintRandom }
          : flintUsed(sticksGone, action, skills, state.flintRandom);
      if (paid === null) return state;
      return {
        ...state,
        character: paid.character,
        flintRandom: paid.flintRandom,
        campfires: state.campfires.map((campfire) =>
          campfire === here
            ? {
                ...campfire,
                minutesLeft: CAMPFIRE.burnMinutes,
                emberMinutesLeft: 0,
                embersUsed: false,
              }
            : campfire,
        ),
      };
    }
    case "dismantleCampfire": {
      const apart = dismantled(state);
      return apart === null ? state : { ...state, ...apart };
    }
    case "lightItem":
    case "flintItem": {
      const { item } = action;
      const lightable = ITEMS[item].lightable;
      if (!lightable || backpack[item] < 1) return state;
      const paid = flintUsed(
        using(character, item, 1),
        action,
        skills,
        state.flintRandom,
      );
      if (paid === null) return state;
      return {
        ...state,
        character: paid.character,
        flintRandom: paid.flintRandom,
        burningItems: [
          ...state.burningItems,
          { item, at: { ...at }, minutesLeft: lightable.burnMinutes },
        ],
      };
    }
    case "feedCampfire": {
      const fuel = ITEMS[action.item].fuel;
      if (!here || !fuel || backpack[action.item] < 1) return state;
      return {
        ...state,
        character: using(character, action.item, 1),
        campfires: state.campfires.map((campfire) =>
          campfire === here
            ? {
                ...campfire,
                minutesLeft:
                  campfire.minutesLeft +
                  fuel.burnMinutes +
                  skillBonus(skills, "fuel"),
                // A fire that burns again has no embers; whether they were used stays as it was (D-1024).
                emberMinutesLeft: 0,
              }
            : campfire,
        ),
      };
    }
  }
}

/**
 * The part of `landUse` for the furnace (D-994). No draw spares the flint here, as no branch of the flint
 * acts at a furnace (D-560).
 */
function furnaceUse<T extends Landing>(
  state: T,
  action: FurnaceUse,
  skills: CharacterSkills,
): T {
  const { character } = state;
  switch (action.kind) {
    case "lightFurnace": {
      const { item, count } = FURNACE.light;
      const furnace = litFurnace(state);
      if (furnace === null || character.backpack[item] < count) return state;
      const paid = flintUsed(
        using(character, item, count),
        action,
        skills,
        state.flintRandom,
      );
      if (paid === null) return state;
      return { ...state, character: paid.character, furnace };
    }
    case "rekindleFurnace": {
      const { item, count } = FURNACE.light;
      const furnace = rekindledFurnace(state);
      if (furnace === null || character.backpack[item] < count) return state;
      return { ...state, character: using(character, item, count), furnace };
    }
    case "feedFurnace": {
      const furnace = fedFurnace(state, action.item, skills);
      if (furnace === null || character.backpack[action.item] < 1) return state;
      return { ...state, character: using(character, action.item, 1), furnace };
    }
  }
}

/**
 * The end of crafting, lighting, feeding or eating, step 5 of D-71: its effect takes hold and the
 * pieces it uses leave the backpack, together. „Wytwórz” puts its piece in as the last of the
 * backpack and needs no room, since the recipe uses at least one piece (D-470, D-473). Where what
 * the action needs is no longer there, nothing changes, health full at the end of „Opatrz”
 * included. Every bought rank and every level read here comes from `skills`, those of the map
 * run's start that its map lets act (D-120). What „Wytwórz” makes of an item of `asked` is marked or
 * counted as made here (D-136).
 */
function landUse<T extends Landing>(
  state: T,
  action: UseAction,
  skills: CharacterSkills,
  asked: readonly ItemId[],
): T {
  const { character } = state;
  const backpack = character.backpack;
  switch (action.kind) {
    case "eat": {
      const food = ITEMS[action.item].food;
      if (!food || backpack[action.item] < 1) return state;
      return {
        ...state,
        character: using(character, action.item, 1),
        body: eatenBody(
          state.body,
          food.satiety + skillBonus(skills, "nourishment", "eat"),
        ),
        warmMeal: mealEaten(state, skills),
        dish: dishEaten(state.dish, action.item),
      };
    }
    case "craft": {
      const recipe = ITEMS[action.item].recipe;
      if (!recipe || recipe.uses.some((use) => backpack[use.item] < use.count))
        return state;
      // The minutes of the furnace are asked at the start alone: it may go out in this very minute.
      if (recipe.workplace !== undefined && furnaceHere(state) === undefined)
        return state;
      const crafted = recipe.uses.reduce(
        (kept, use) => without(kept, use.item, use.count),
        backpack,
      );
      const made = madeInBackpack(
        crafted,
        character.backpackPieces,
        action.item,
        skills,
        state.pieceRandom,
      );
      // The rule of the counts in `finishUse` still holds after the one made here is added: the
      // number and the backpack both rise by it.
      const onOrder = madeOnOrder(
        made.backpackPieces,
        state.madeHereCounts,
        action.item,
        asked,
      );
      return {
        ...state,
        character: {
          ...character,
          backpack: made.backpack,
          backpackPieces: onOrder.backpackPieces,
        },
        madeHereCounts: onOrder.madeHereCounts,
        pieceRandom: made.state,
      };
    }
    case "drop": {
      const kept = dropped(character, action.item);
      return kept === null ? state : { ...state, character: kept };
    }
    case "equip": {
      const put = equipped(character, action.item);
      if (put === null) return state;
      return { ...state, character: { ...character, ...put } };
    }
    case "repair": {
      const mended = repaired(character, action.item);
      if (mended === null) return state;
      return { ...state, character: { ...character, ...mended } };
    }
    case "sharpen": {
      const sharper = sharpened(character, action.item);
      if (sharper === null) return state;
      return { ...state, character: { ...character, ...sharper } };
    }
    case "patch": {
      const patch = patched(character, action.item);
      if (patch === null) return state;
      return { ...state, character: { ...character, ...patch } };
    }
    case "enchantFlame":
    case "enchantEmber":
    case "enchantFrost":
    case "enchantWarmth": {
      const spell = enchanted(character, action);
      if (spell === null) return state;
      return { ...state, character: { ...character, ...spell } };
    }
    case "tend": {
      const healing = ITEMS[action.item].healing;
      if (
        !healing ||
        backpack[action.item] < 1 ||
        state.body.health >= BALANCE.body.startHealth
      )
        return state;
      return {
        ...state,
        character: using(character, action.item, 1),
        body: tendedBody(state.body, healingOf(skills, action.item)),
      };
    }
    case "wrap":
      return { ...state, wrap: castWrap(skills) };
    case "renew": {
      const renewal = renewed(character, action.item, skills);
      return renewal === null ? state : { ...state, character: renewal };
    }
    case "greatRenewal": {
      const mended = greatRenewed(character);
      return mended === null ? state : { ...state, character: mended };
    }
    case "cookDish":
    case "cookPot": {
      const cooked = cookingLanded(state, action, skills);
      return cooked === null ? state : cooked;
    }
    case "reforge": {
      const kept = reforged(state, action.item);
      return kept === null ? state : { ...state, character: kept };
    }
    case "lightFurnace":
    case "rekindleFurnace":
    case "feedFurnace":
      return furnaceUse(state, action, skills);
    case "craftCampfire":
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire":
    case "dismantleCampfire":
    case "lightItem":
    case "flintItem":
    case "feedCampfire":
      return campfireUse(state, action, skills);
  }
}

/**
 * The end of an action on the campfire, the furnace or the backpack, as `landUse` gives it, with the
 * price in nature energy of a spell or of a making (D-1016) taken together with its pieces where its
 * effect takes hold, and the counts of what was made here lowered to the pieces left, whatever the action
 * took (D-484). `asked` holds the items the map of the map run asks to be made on it. Where the energy no
 * longer reaches the price, or the effect does not take hold, nothing changes and nothing is paid:
 * the very value it got comes back, by which the caller tells an effect that took hold. Fields of
 * `state` beyond those of a landing come back as they were.
 */
export function finishUse<T extends Landing>(
  state: T,
  action: UseAction,
  skills: CharacterSkills,
  asked: readonly ItemId[],
): T {
  const cost = natureEnergyCost(action, skills);
  if (state.natureEnergy < cost) return state;
  const landed = landUse(state, action, skills, asked);
  if (landed === state) return landed;
  return {
    ...landed,
    madeHereCounts: countsAfterPiecesWent(
      landed.madeHereCounts,
      landed.character.backpack,
    ),
    natureEnergy:
      cost === 0
        ? landed.natureEnergy
        : paidNatureEnergy(landed.natureEnergy, cost),
  };
}
