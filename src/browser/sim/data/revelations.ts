import type { ArchetypeId } from "./archetypes.js";
import type { ItemId, TargetProperty } from "./items.js";
import type { CreatureId } from "./creatures.js";
import type { SkillId } from "./skills.js";

/**
 * An event that reveals actions, conditions, items, creatures or archetypes to the player. The events
 * name content by its data identifiers, so no identifier of the content leaves the data.
 */
export type Revelation =
  /** The first game minute in which the body temperature is below the chill threshold. */
  | { kind: "chilled" }
  /** The first finished exploration. */
  | { kind: "explored" }
  /** A revealed tile that holds the item; each further revealed tile adds its own. */
  | { kind: "tileHolds"; item: ItemId }
  /** The first piece of the item gathered, brought by „Przywołaj” or extracted (D-121, D-958). */
  | { kind: "gathered"; item: ItemId }
  /**
   * The first piece of any item that a recipe uses to enter the backpack: gathered, brought by a patrol
   * or by „Przywołaj”, extracted or taken from the loot of a beaten creature (D-121, D-480, D-958).
   */
  | { kind: "ingredientCollected" }
  /** The first piece of the item crafted with „Wytwórz”. */
  | { kind: "crafted"; item: ItemId }
  /** The first piece crafted with „Wytwórz” of any item whose row holds the property (D-121). */
  | { kind: "craftedAny"; property: TargetProperty }
  /** The first campfire crafted. */
  | { kind: "campfireCrafted" }
  /** The first game minute passed on a map whose data hold a furnace (D-998). */
  | { kind: "furnaceEntered" }
  /** The first finished lighting of a furnace, which takes it from cold to burning (D-998). */
  | { kind: "furnaceLit" }
  /** The first game minute passed on a map whose data hold somebody to feed (D-1093). */
  | { kind: "fedEntered" }
  /** The completion of a map whose data give the recipe of the item (D-1006). */
  | { kind: "recipeGiven"; item: ItemId }
  /** The first finished „Zapal”, of a campfire or of an item: the spell lights a fire (D-121). */
  | { kind: "lit" }
  /**
   * The first finished lighting that starts a fire, by the spell „Zapal”, by the flint „Skrzesaj” or with
   * the lantern, „Rozpal latarenką”, of a campfire or of an item; a fire started by any of these ways
   * reveals „Zasil” (D-121).
   */
  | { kind: "kindled" }
  /** A skill tree revealed with its first discovered action. */
  | { kind: "treeDiscovered"; skill: SkillId }
  /** An attack of the named creature, which reveals the creature and what only it brings (D-121). */
  | { kind: "attacked"; creature: CreatureId }
  /** An attack of any creature, which reveals the set of combat (D-143). */
  | { kind: "attackedByAny" }
  /** The first game minute in which the backpack is full (D-121). */
  | { kind: "backpackFull" }
  /**
   * The first beaten attack of the creature, read in the game minute its turns resolve, whether or not
   * the backpack had room for what it leaves (D-128, D-480).
   */
  | { kind: "beaten"; creature: CreatureId }
  /** The meeting of the archetype: a revealed tile on which its figure stands (D-541). */
  | { kind: "met"; archetype: ArchetypeId };
