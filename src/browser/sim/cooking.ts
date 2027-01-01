/**
 * Why a cooking cannot start, what a cooking takes and leaves (D-1024, D-1023, D-1026). A cooking starts
 * only where a campfire burns on the character's tile in that game minute, or, for a character with
 * „Gotowanie na żarze”, once on the embers of a campfire that does not burn. The fire is asked first, and
 * only then the pieces of the dish. Pure: nothing here draws or changes the run, except the functions
 * that name what a start or a landing changes, which the run applies.
 */
import type { ActionsWith } from "./action-kinds.js";
import { lackingFirst, takenFrom } from "./character.js";
import { campfireHere } from "./branch-actions.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { type DishNeed, ITEMS, type ItemId } from "./data/items.js";
import { piecesFitting } from "./places.js";
import { drawnUnder } from "./random.js";
import { skillBonus } from "./skills.js";
import { skillsHere, type Standing } from "./surroundings.js";
import type { Action, Campfire, CharacterSkills, MapRun } from "./types.js";

/** The part of a map run a cooking reads: its map, campfires and character. */
type CookingState = Standing & Pick<MapRun, "campfires" | "character">;

/** The part of a map run a finished cooking changes: the character and the cooking generator. */
export type CookingLanding = Pick<MapRun, "character" | "cookingRandom">;

/** The actions that cook a dish, those whose target is a dish: „Ugotuj” and „Ugotuj w garnku”. */
export type CookingAction = ActionsWith<{ itemTargets: { property: "dish" } }>;

/** Whether the action cooks, as the target its row names says. */
export function cooksDish(action: Action): action is CookingAction {
  const { itemTargets }: ActionDef = ACTIONS[action.kind];
  return itemTargets?.property === "dish";
}

/**
 * The pieces a cooking of `dish` takes, in the order of its row: the row names the pieces of one portion,
 * and the portions of the action multiply each of them, so the pot takes three times the price of the bare
 * cooking (D-1026).
 */
export function cookingPieces(
  kind: CookingAction["kind"],
  dish: ItemId,
): { item: ItemId; count: number }[] {
  const { portions } = ACTIONS[kind].cooks;
  return ITEMS[dish].dish!.of.map(({ item, count }) => ({
    item,
    count: count * portions,
  }));
}

/**
 * The game minutes a dish works once eaten, from its row; null where the item is no dish (D-1023).
 * Readers ask here and not of the row, so that each effect a dish can hold is read in one place.
 */
export function dishMinutes(item: ItemId): number | null {
  const dish = ITEMS[item].dish;
  const effect = dish?.slows ?? dish?.hastens ?? dish?.strengthens;
  return effect?.minutes ?? null;
}

/**
 * The need a dish slows and the percent it slows it by, from its row; null where the item is no dish
 * or slows no need (D-1023). A working dish is read through this function, as `dishMinutes` is.
 */
export function dishSlowing(
  item: ItemId,
): { need: DishNeed; percent: number } | null {
  const slows = ITEMS[item].dish?.slows;
  return slows === undefined
    ? null
    : { need: slows.need, percent: slows.percent };
}

/**
 * The working dish after `item` is eaten: a dish sets its whole minutes anew, whatever dish worked
 * before, and ordinary food leaves the dish as it was (D-1023).
 */
export function dishEaten(dish: MapRun["dish"], item: ItemId): MapRun["dish"] {
  const minutes = dishMinutes(item);
  return minutes === null ? dish : { item, minutesLeft: minutes };
}

/**
 * The percent by which a dish hastens the return of nature energy, 0 where the item is no dish or
 * hastens none (D-377).
 */
export function dishHaste(item: ItemId): number {
  return ITEMS[item].dish?.hastens?.percent ?? 0;
}

/**
 * The action a dish strengthens and the damage it adds to it, from its row; null where the item is no
 * dish or strengthens none (D-1023).
 */
export function dishStrengthening(
  item: ItemId,
): { action: Action["kind"]; damage: number } | null {
  const strengthens = ITEMS[item].dish?.strengthens;
  return strengthens === undefined
    ? null
    : { action: strengthens.action, damage: strengthens.damage };
}

/**
 * The damage a dish adds to a blow of the action `kind`, 0 where the item is no dish or strengthens
 * another action or none (D-1023, D-144).
 */
export function dishDamage(item: ItemId, kind: Action["kind"]): number {
  const strengthening = dishStrengthening(item);
  return strengthening?.action === kind ? strengthening.damage : 0;
}

/** The bought ranks of the cook that the place where it stands lets act, as a cooking reads them. */
function cookingSkills(run: CookingState): CharacterSkills {
  return skillsHere(run);
}

/**
 * Whether the embers of `fire` serve one cooking: the campfire does not burn, its embers still last and
 * no cooking has used them, and the character bought „Gotowanie na żarze” (D-1024).
 */
export function servesOnEmbers(
  fire: Pick<Campfire, "emberMinutesLeft" | "embersUsed"> | undefined,
  skills: CharacterSkills,
): boolean {
  return (
    fire !== undefined &&
    fire.emberMinutesLeft > 0 &&
    !fire.embersUsed &&
    skillBonus(skills, "embers") > 0
  );
}

/**
 * Why a cooking cannot start now, null where it can. The fire comes first, as the reason "tu nie płonie
 * ognisko": a burning campfire on the tile serves, or the embers of one that does not burn, once, with
 * „Gotowanie na żarze”; a stick or a torch is no campfire. Then the pieces of the dish that the backpack
 * lacks, since a reason about the state of things stands before one about the backpack (D-380).
 */
export function cookingRefusal(
  run: CookingState,
  action: CookingAction,
): string | null {
  const fire = campfireHere(run);
  const burning = (fire?.minutesLeft ?? 0) > 0;
  if (!burning && !servesOnEmbers(fire, cookingSkills(run)))
    return "tu nie płonie ognisko";
  return lackingFirst(
    run.character.backpack,
    cookingPieces(action.kind, action.item),
  );
}

/** The fire whose embers a cooking has just started on: they serve no other (D-1024). */
export function embersSpent<
  T extends Pick<Campfire, "emberMinutesLeft" | "embersUsed">,
>(fire: T): T {
  return { ...fire, emberMinutesLeft: 0, embersUsed: true };
}

/**
 * The campfires after a cooking starts in `run`: a start at a campfire that does not burn uses its
 * embers, so that no later cooking uses them again; a start at a burning fire leaves them as they
 * are. Whatever the action does not cook, `run.campfires` comes back as it is. Inputs are not changed.
 */
export function campfiresStarted(
  run: CookingState,
  action: Action,
): MapRun["campfires"] {
  if (!cooksDish(action)) return run.campfires;
  const fire = campfireHere(run);
  if (fire === undefined || fire.minutesLeft > 0) return run.campfires;
  return run.campfires.map((campfire) =>
    campfire === fire ? embersSpent(campfire) : campfire,
  );
}

/**
 * The character and the cooking generator after a finished cooking of `action`: its pieces gone,
 * and its portions in the backpack, one for each portion of the action and one more where the draw
 * of „Dodatkowa porcja” falls under its chance. The draw is made once for the cooking, and only
 * where a rank is bought; a portion with no room is lost, `roomFor` telling the free places once
 * the pieces left: those of the backpack, or at the camp those of the chest. Null where the pieces
 * are no longer there. Inputs are not changed.
 */
export function cookingLanded<T extends CookingLanding>(
  state: T,
  action: CookingAction,
  skills: CharacterSkills,
  roomFor: (taken: CookingLanding["character"]) => number,
): T | null {
  const { character } = state;
  const backpack = takenFrom(
    character.backpack,
    cookingPieces(action.kind, action.item),
  );
  if (backpack === null) return null;
  const { portions } = ACTIONS[action.kind].cooks;
  const chance = skillBonus(skills, "extraPortion");
  const extra = drawnUnder(chance, state.cookingRandom);
  const made = extra.hit ? portions + 1 : portions;
  const taken = { ...character, backpack };
  const kept = Math.min(made, piecesFitting(action.item, roomFor(taken)));
  return {
    ...state,
    character: {
      ...taken,
      backpack: {
        ...taken.backpack,
        [action.item]: taken.backpack[action.item] + kept,
      },
    },
    cookingRandom: extra.state,
  };
}
