// What a game minute reveals to the Understanding (D-121, D-25, D-541): the revealing events that
// happened in the minute, read from the map runs and the events of the minute. `discover` in
// `understanding.ts` takes them in; this file imports nothing from `understanding.ts`, so the
// Understanding can use it without a cycle of imports.
import { addsBy, isCombatVerb, movesCharacter } from "./action-kinds.js";
import { BALANCE } from "./data/balance.js";
import { ITEMS, type ItemId, type TargetProperty } from "./data/items.js";
import type { Revelation } from "./data/revelations.js";
import { backpackCap, backpackCount } from "./character.js";
import { groundTile } from "./ground.js";
import { sameHex } from "./hex.js";
import type { GameEvent } from "./run.js";
import { suppressedHere } from "./surroundings.js";
import type { Action, OutingRun } from "./types.js";

/** Whether two revealing events are the same event, including its named item, creature or archetype. */
export function sameRevelation(
  a: Revelation,
  b: {
    kind: string;
    item?: string;
    creature?: string;
    skill?: string;
    archetype?: string;
    property?: string;
  },
): boolean {
  return (
    a.kind === b.kind &&
    ("item" in a ? "item" in b && a.item === b.item : !("item" in b)) &&
    ("creature" in a
      ? "creature" in b && a.creature === b.creature
      : !("creature" in b)) &&
    ("archetype" in a ? a.archetype === b.archetype : !("archetype" in b)) &&
    ("skill" in a ? a.skill === b.skill : !("skill" in b)) &&
    ("property" in a ? a.property === b.property : !("property" in b))
  );
}

/** The first event of `kind` among the events of a minute. */
function eventOf<K extends GameEvent["kind"]>(
  events: readonly GameEvent[],
  kind: K,
): Extract<GameEvent, { kind: K }> | undefined {
  return events.find(
    (event): event is Extract<GameEvent, { kind: K }> => event.kind === kind,
  );
}

/**
 * The items lying on the tiles the events of a minute revealed, each as its revealing event, in the
 * order of the data: what a revealed tile adds to the Understanding (D-121).
 */
function tileHoldings(
  after: OutingRun,
  events: readonly GameEvent[],
): Revelation[] {
  const revealed = events.filter((event) => event.kind === "tileRevealed");
  return (Object.keys(ITEMS) as ItemId[])
    .filter((item) =>
      revealed.some((event) =>
        Object.hasOwn(groundTile(after, event.at)!.stock, item),
      ),
    )
    .map((item): Revelation => ({ kind: "tileHolds", item }));
}

/**
 * The meeting of the archetype whose figure stands on a tile the events of a minute revealed, whatever
 * revealed it (D-541).
 */
function meetings(
  after: OutingRun,
  events: readonly GameEvent[],
): Revelation[] {
  const { figure } = after;
  const revealed =
    figure !== null &&
    events.some(
      (event) => event.kind === "tileRevealed" && sameHex(event.at, figure.at),
    );
  return revealed ? [{ kind: "met", archetype: figure.archetype }] : [];
}

/** Whether some recipe of the data uses the item. */
function usedByARecipe(item: ItemId): boolean {
  return Object.values(ITEMS).some((def) =>
    def.recipe?.uses.some((use) => use.item === item),
  );
}

/** Whether the things of the backpack take as many places as its height. */
function backpackIsFull(run: OutingRun): boolean {
  return (
    backpackCount(run.character.backpack) >=
    backpackCap(run.character, suppressedHere(run))
  );
}

/**
 * The events of the first crafting of any item of a list that a crafting of `item` is: one for each
 * property its row holds, since an event of revelations.ts names its list by such a property (D-121).
 */
function craftingsOfAny(item: ItemId): Revelation[] {
  return (Object.keys(ITEMS[item]) as TargetProperty[]).map((property) => ({
    kind: "craftedAny",
    property,
  }));
}

/** What the pieces that entered the backpack in the minute reveal, gathered, summoned or extracted. */
function gathered(before: OutingRun, after: OutingRun): Revelation[] {
  const entered = (Object.keys(ITEMS) as ItemId[]).filter(
    (item) => after.character.backpack[item] > before.character.backpack[item],
  );
  return [
    ...entered.map((item): Revelation => ({ kind: "gathered", item })),
    ...(entered.some(usedByARecipe)
      ? [{ kind: "ingredientCollected" } as const]
      : []),
  ];
}

/** Whether a campfire burns after the minute on a tile where none burned before it. */
function campfireStarted(before: OutingRun, after: OutingRun): boolean {
  return after.campfires.some(
    ({ at, minutesLeft }) =>
      minutesLeft > 0 &&
      !before.campfires.some(
        (held) => held.minutesLeft > 0 && sameHex(held.at, at),
      ),
  );
}

/**
 * Whether a thing was lit in the minute: one burns with all its minutes left, which a thing lit earlier
 * no longer does, each minute taking one before the activity ends.
 */
function thingLit(after: OutingRun): boolean {
  return after.burningItems.some(
    ({ item, minutesLeft }) =>
      minutesLeft === ITEMS[item].lightable?.burnMinutes,
  );
}

/** The revealing events of the end of `action` in the minute; none where it reveals nothing. */
function revealedByEnd(
  action: Action,
  before: OutingRun,
  after: OutingRun,
  events: readonly GameEvent[],
): Revelation[] {
  if (movesCharacter(action) || isCombatVerb(action)) return [];
  // A summoned piece reveals what the same thing gathered reveals (D-121), and so does an extracted one
  // (D-958); a missed „Odłup” puts nothing into the backpack.
  if (addsBy(action, "gathers") || addsBy(action, "brings"))
    return gathered(before, after);
  switch (action.kind) {
    case "explore":
      return [
        { kind: "explored" },
        ...tileHoldings(after, events),
        ...meetings(after, events),
      ];
    case "sense":
      return [...tileHoldings(after, events), ...meetings(after, events)];
    case "craftCampfire":
      return after.campfires.length > before.campfires.length
        ? [{ kind: "campfireCrafted" }]
        : [];
    case "lightCampfire":
    case "lightItem":
    case "flintCampfire":
    case "flintItem":
    case "lanternCampfire": {
      const started =
        action.kind === "lightItem" || action.kind === "flintItem"
          ? thingLit(after)
          : campfireStarted(before, after);
      if (!started) return [];
      // Only the spell's lighting reveals the condition; a fire started by the flint or with the lantern
      // reveals „Zasil” alone (D-121, D-1017).
      return action.kind === "lightCampfire" || action.kind === "lightItem"
        ? [{ kind: "lit" }, { kind: "kindled" }]
        : [{ kind: "kindled" }];
    }
    case "craft":
      return after.character.backpack[action.item] >
        before.character.backpack[action.item]
        ? [
            { kind: "crafted", item: action.item },
            ...craftingsOfAny(action.item),
          ]
        : [];
    // The end of these reveals nothing, which nothing in their rows says.
    case "drop":
    case "dismantleCampfire":
    case "feedCampfire":
    case "lightFurnace":
    case "feedFurnace":
    case "rekindleFurnace":
    case "reforge":
    case "eat":
    case "feed":
    case "cookDish":
    case "cookPot":
    case "dress":
    case "tend":
    case "equip":
    case "repair":
    case "sharpen":
    case "patch":
    case "wrap":
    case "renew":
    case "greatRenewal":
    case "enchantFlame":
    case "enchantEmber":
    case "enchantFrost":
    case "enchantWarmth":
      return [];
  }
}

/**
 * The revealing events that happened in a game minute, read from the map run before the minute and
 * after it up to the pick, and from the events of that minute: the chill from the body after its
 * step; a full backpack from the map run after the minute, as the chill is, though not in the minute
 * of a death; a furnace of the map and those fed on it from the map run after the minute, and the
 * furnace's lighting from the furnace before and after it (D-998, D-1093); a finished exploration from its revealed tile and the items that tile holds; a landing
 * „Wyczuj” from the items the tiles it revealed hold, with no exploration (D-25); either of the two
 * also the meeting of an archetype whose figure stands on a tile it revealed (D-541); a gathering,
 * a „Przywołaj”, an „Odłup” or a „Rozłup” from the pieces that entered the backpack; a crafting from the campfire put on the
 * tile, and a „Wytwórz” from the piece of its target that entered the backpack; a lighting by the
 * spell from its successful effect, which reveals the condition and a fire started, and a lighting by
 * the flint or with the lantern from its successful effect, which reveals a fire started alone (D-121,
 * D-1017); a piece of an item
 * some recipe uses from the pieces that entered the backpack by a gathering, a patrol, a
 * „Przywołaj” or an extraction, or that the loot of a beaten creature took into it, and not from loot lost for want of
 * room (D-121, D-480). The effect of an action takes hold only where the character lives, so in the
 * minute of death only the body's event happens.
 */
export function happened(
  before: OutingRun,
  after: OutingRun,
  events: readonly GameEvent[],
): Revelation[] {
  const found: Revelation[] = [];
  if (after.body.temperature < BALANCE.body.chilledBelow)
    found.push({ kind: "chilled" });
  if (after.death) return found;
  if (backpackIsFull(after)) found.push({ kind: "backpackFull" });
  // A map run holds a furnace exactly on a map whose data hold one, and only a finished lighting
  // takes it from cold to burning.
  if (after.furnace) found.push({ kind: "furnaceEntered" });
  // Those fed are seen from the entry, as a furnace is (D-1093).
  if (after.fed) found.push({ kind: "fedEntered" });
  if (before.furnace?.minutesLeft === 0 && after.furnace!.minutesLeft > 0)
    found.push({ kind: "furnaceLit" });

  const attacked = eventOf(events, "attacked");
  if (attacked)
    found.push(
      { kind: "attackedByAny" },
      { kind: "attacked", creature: attacked.creature },
    );
  // The turns of an encounter resolve beaten in this minute: the creature of the encounter is beaten (D-128).
  const resolved = eventOf(events, "combatEnded");
  if (resolved?.outcome === "creatureDefeated" && after.lastCombat)
    found.push({ kind: "beaten", creature: after.lastCombat.creatureId });
  const looted = eventOf(events, "looted");
  if (looted?.taken.some((piece) => usedByARecipe(piece.item)))
    found.push({ kind: "ingredientCollected" });

  const finished = eventOf(events, "activityFinished");
  if (finished?.activity.kind !== "rule") return found;
  found.push(...revealedByEnd(finished.activity.action, before, after, events));
  return found;
}
