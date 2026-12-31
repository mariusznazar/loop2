// What an action takes as its price (D-363, D-443): the pieces that leave the backpack, the nature
// energy and the use of a tool. It says what an action costs, never whether it can start.
import { itemTargets, takesItem } from "./action-targets.js";
import { cookingPieces } from "./cooking.js";
import { dressingPieces } from "./dressing.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { CAMPFIRE } from "./data/campfire.js";
import { ENCHANTING_PIECE } from "./data/enchanting.js";
import { FURNACE } from "./data/furnace.js";
import { WIELDING_SLOT } from "./data/gear.js";
import { ITEMS, type ItemDef, type ItemId } from "./data/items.js";
import { branchActionAvailable, skillBonus, targetItem } from "./skills.js";
import { backpackToolKind } from "./tools.js";
import type { Action, CharacterSkills } from "./types.js";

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

/** Whether actions of a kind have a price in nature energy: in the row of the kind or in a recipe. */
export function pricedInEnergy(kind: Action["kind"]): boolean {
  const row: ActionDef = ACTIONS[kind];
  return row.natureEnergy !== undefined || pricedByRecipe(kind);
}

/** Whether the price of a kind in nature energy stands in the recipe of its target (D-1016). */
function pricedByRecipe(kind: Action["kind"]): boolean {
  return (ACTIONS[kind] as ActionDef).itemTargets?.property === "recipe";
}

/** The nature energy the making of `item` takes, from its recipe; no branch changes it (D-1016). */
function makingEnergy(item: ItemId): number {
  return ITEMS[item].recipe?.natureEnergy ?? 0;
}

/**
 * The nature energy an action costs a character of `skills`: a spell's price, or that of the recipe
 * of a making; 0 for an action that costs none.
 */
export function natureEnergyCost(
  action: Action,
  skills: CharacterSkills,
): number {
  return pricedByRecipe(action.kind)
    ? makingEnergy(targetItem(action)!)
    : energyPrice(action.kind, skills);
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

/**
 * The sticks a lighting of a campfire of the kind `kind` uses up. No branch changes those of „Rozpal
 * latarenką” (D-560).
 */
export function campfireSticks(
  kind: "lightCampfire" | "flintCampfire" | "lanternCampfire",
  skills: CharacterSkills,
): number {
  switch (kind) {
    case "lightCampfire":
      return campfireLightCount(skills);
    case "flintCampfire":
      return flintLightCount(skills);
    case "lanternCampfire":
      return CAMPFIRE.light.count;
  }
}

/** What carrying out an action takes from the backpack and from the nature energy. */
export type ActionPrice = {
  /** The pieces it uses up, in the order they leave the backpack; none where it uses none. */
  pieces: { item: ItemId; count: number }[];
  /** The nature energy it takes; 0 for an action that costs none. */
  natureEnergy: number;
  /**
   * The tool it takes uses of, and how many: one use of the flint from the backpack for „Skrzesaj” and „Rozpal — piec”,
   * the uses of the tool of extraction for „Odłup” (D-953); absent for an action that takes none.
   */
  toolUse?: { item: ItemId; uses: number };
  /** The tool of extraction that „Rozłup” breaks, shown as one piece of it; it leaves no piece (D-953, D-954). */
  breaks?: ItemId;
};

/**
 * The tool of extraction a price names: the one `held` in the main hand, and otherwise the first item
 * of the data whose row names the main hand and holds a tool's uses, the pickaxe. Read from the marks,
 * not from a name (D-953). The main hand takes weapons and tools of extraction alone, so a tool
 * held there is one.
 */
function extractionTool(held?: ItemId | null): ItemId | undefined {
  if (held && ITEMS[held].tool !== undefined) return held;
  return (Object.keys(ITEMS) as ItemId[]).find(
    (id) => ITEMS[id].tool !== undefined && ITEMS[id].fits === WIELDING_SLOT,
  );
}

/**
 * What `actionPrice` takes from the backpack and the main hand, by the kind of the action: the pieces,
 * some perhaps of a count of 0, and what an extraction does to its tool. `target` is a target of the
 * kind, undefined for the bare verb. The use of a tool of the backpack stands in that tool's row.
 */
function priceOfKind(
  kind: Action["kind"],
  target: ItemId | undefined,
  skills: CharacterSkills,
  held?: ItemId | null,
): Omit<ActionPrice, "natureEnergy"> {
  const row: ItemDef | undefined =
    target === undefined ? undefined : ITEMS[target];
  switch (kind) {
    case "chip": {
      const tool = extractionTool(held);
      const uses = row?.extraction?.uses;
      if (tool === undefined || uses === undefined) return { pieces: [] };
      const spared = skillBonus(skills, "extractionUses");
      return {
        pieces: [],
        toolUse: { item: tool, uses: Math.max(0, uses - spared) },
      };
    }
    case "split":
      return {
        pieces: [],
        breaks: target === undefined ? undefined : extractionTool(held),
      };
    case "craftCampfire":
      return { pieces: [CAMPFIRE.craft] };
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire": {
      const count = campfireSticks(kind, skills);
      return { pieces: [{ item: CAMPFIRE.light.item, count }] };
    }
    case "craft":
      return { pieces: (row?.recipe?.uses ?? []).map((use) => ({ ...use })) };
    case "cookDish":
    case "cookPot":
      return {
        pieces: target === undefined ? [] : cookingPieces(kind, target),
      };
    case "dress":
      return { pieces: dressingPieces(target) };
    case "lightFurnace":
    case "rekindleFurnace":
      return { pieces: [FURNACE.light] };
    case "drop":
    case "lightItem":
    case "flintItem":
    case "feedCampfire":
    case "feedFurnace":
    case "eat":
    case "feed":
    case "tend":
    case "pressure":
    case "throwWeapon":
    case "reforge":
      return {
        pieces: target === undefined ? [] : [{ item: target, count: 1 }],
      };
    case "repair":
      return { pieces: row?.repair ? [{ ...row.repair.uses }] : [] };
    case "sharpen":
      return { pieces: row?.sharpen ? [{ ...row.sharpen.uses }] : [] };
    case "patch":
      return { pieces: row?.patch ? [{ ...row.patch.uses }] : [] };
    case "enchantFlame":
    case "enchantEmber":
    case "enchantFrost":
    case "enchantWarmth":
      return { pieces: [{ ...ENCHANTING_PIECE }] };
    // These use up no piece, which nothing in their rows says.
    case "explore":
    case "wander":
    case "walkTo":
    case "walkToCampfire":
    case "walkToFurnace":
    case "walkToWanderers":
    case "walkToCamp":
    case "gather":
    case "patrol":
    case "dismantleCampfire":
    case "strike":
    case "kick":
    case "dodge":
    case "spark":
    case "gust":
    case "gale":
    case "ember":
    case "frost":
    case "equip":
    case "wrap":
    case "sense":
    case "summon":
    case "renew":
    case "greatRenewal":
      return { pieces: [] };
  }
}

/**
 * The price of an action for a character of `skills`, as the data gives it: what crafting and lighting
 * a campfire or a furnace use up, the nature energy of a making whose recipe names it (D-1016), and
 * that of a spell (D-175) with the ranks of „Tańsza otulina” of the character taken off „Otul” (D-363).
 * An action with a target is priced by it, given as `item`: „Wytwórz” by the recipe's pieces and energy
 * of its target, „Wyrzuć”, „Zjedz”, „Zasil”, „Dołóż do pieca”, „Zapal”, „Opatrz”, „Ucisk”, „Rzuć” and
 * „Przekuj” by one piece of it, „Napraw” by the piece the mark of repair of its target's row names
 * (D-363, D-443, D-145), „Zaklnij” by the wolf's fang whatever its target, also with none (D-792),
 * „Naostrz” by the piece the mark of sharpening of its target's row names (D-561), „Załataj” by the
 * fibre the mark of patching of its target's row names (D-561); „Skrzesaj” as „Zapal” with the same
 * target, and one use of the flint; the bare verb, with no target, uses up no piece, and the bare
 * „Zapal” takes no nature energy either, since its whole price is read at its target (D-363). An item
 * that is no target of the verb prices it as the bare verb (D-443). „Odłup” with a material as its
 * target is priced by the uses it takes of the tool of extraction, less the ranks of „Lekka ręka”, and
 * „Rozłup” by the tool it breaks; `held`, what the main hand holds, says which tool is named (D-953,
 * D-954). A strike has no price, whatever its target, and nor does any action of walking, gathering or
 * any other of combat but „Ucisk” and „Rzuć”. Pure.
 */
export function actionPrice(
  kind: Action["kind"],
  skills: CharacterSkills,
  item?: ItemId,
  held?: ItemId | null,
): ActionPrice {
  // „Odłup” and „Rozłup” take a material by its mark of extraction, whether a map of the data holds it
  // or not, so the price of a material reads from its row alone (D-953).
  const extracts =
    (ACTIONS[kind] as ActionDef).resourceTargets?.extraction === true;
  const target =
    item !== undefined &&
    (itemTargets(kind).includes(item) ||
      (extracts && ITEMS[item].extraction !== undefined))
      ? item
      : undefined;
  const natureEnergy =
    pricedByRecipe(kind) && target !== undefined
      ? makingEnergy(target)
      : kind === "lightItem" && target === undefined
        ? 0
        : energyPrice(kind, skills);
  const own = priceOfKind(kind, target, skills, held);
  const backpackUse =
    takesItem(kind) && target === undefined
      ? null
      : backpackToolKind(kind, target);
  const toolUse =
    own.toolUse ??
    (backpackUse === null ? undefined : { item: backpackUse, uses: 1 });
  return {
    pieces: own.pieces.filter((piece) => piece.count > 0),
    natureEnergy,
    ...(toolUse === undefined ? {} : { toolUse }),
    ...(own.breaks === undefined ? {} : { breaks: own.breaks }),
  };
}
