// The Understanding a carried game holds (D-118, D-195, D-548): the held one joined with that of a new
// game, then completed by what follows from the discovery itself, from a crafting a held action proves
// and from a beating a held thing proves, repeated until nothing new comes.
import { ACTIONS } from "./data/actions.js";
import {
  CONDITIONS,
  revelationsOf,
  type RevealedBy,
} from "./data/conditions.js";
import { CREATURES, type CreatureId } from "./data/creatures.js";
import type { Revelation } from "./data/revelations.js";
import { SKILLS, type GrownPair } from "./data/skills.js";
import type { Understanding } from "./types.js";
import { DISCOVERABLE_ITEMS } from "./understanding.js";

/** An entry of the data; its `revealedBy`, when it has one, names the events that reveal it. */
type Revealable = object;

/** The events that reveal an entry of the data; none where no event does. */
function revealedOf(entry: Revealable): readonly Revelation[] {
  return revelationsOf(
    "revealedBy" in entry
      ? (entry.revealedBy as RevealedBy | undefined)
      : undefined,
  );
}

/**
 * The data the Understanding is completed by: today's by default, or made-up data given to a test.
 * Archetypes take no part: no archetype the data add with an event of its own is given (D-548).
 */
export type RevealingSource = {
  actions: Readonly<Record<string, Revealable>>;
  conditions: Readonly<Record<string, Revealable>>;
  items: Readonly<Record<string, Revealable>>;
  creatures: Readonly<Record<string, Revealable>>;
  skills: Readonly<Record<string, { readonly grownBy: readonly GrownPair[] }>>;
};

export const TODAY_REVEALING: RevealingSource = {
  actions: ACTIONS,
  conditions: CONDITIONS,
  items: DISCOVERABLE_ITEMS,
  creatures: CREATURES,
  skills: SKILLS,
};

type Lists = Record<keyof Understanding, string[]>;

/** The held ids, then the ids of `more` that are not held yet, in their order. */
function joined(held: readonly string[], more: readonly string[]): string[] {
  return [...held, ...more.filter((id) => !held.includes(id))];
}

/** The items the player has crafted for sure: those a held action is revealed by the crafting of (D-548). */
function provenCrafted(source: RevealingSource, lists: Lists): string[] {
  return lists.actions.flatMap((id) => {
    // A crafting that is one of several events is not proven by the held action.
    const [only, ...others] = revealedOf(source.actions[id] ?? {});
    return only?.kind === "crafted" && others.length === 0 ? [only.item] : [];
  });
}

/**
 * The creatures the player has beaten for sure: those whose beating alone reveals a held thing, since one
 * revealed by several events proves none of them (D-548).
 */
function provenBeaten(source: RevealingSource, lists: Lists): CreatureId[] {
  return lists.items.flatMap((id) => {
    const [only, ...others] = revealedOf(source.items[id] ?? {});
    return only?.kind === "beaten" && others.length === 0
      ? [only.creature]
      : [];
  });
}

/**
 * Whether an event of an entry is the discovery of an entry already held, or a crafting or a beating
 * that a held entry proves (D-195, D-548).
 */
function revealedByHeld(
  revelation: Revelation,
  lists: Lists,
  source: RevealingSource,
) {
  switch (revelation.kind) {
    case "crafted":
      return provenCrafted(source, lists).includes(revelation.item);
    case "craftedAny":
      return provenCrafted(source, lists).some(
        (item) => revelation.property in (source.items[item] ?? {}),
      );
    case "treeDiscovered":
      return lists.trees.includes(revelation.skill);
    case "attacked":
      return lists.creatures.includes(revelation.creature);
    // A held creature proves that some creature has attacked (D-548).
    case "attackedByAny":
      return lists.creatures.length > 0;
    case "met":
      return lists.archetypes.includes(revelation.archetype);
    case "tileHolds":
      return lists.items.includes(revelation.item);
    case "beaten":
      return provenBeaten(source, lists).includes(revelation.creature);
    default:
      return false;
  }
}

/** The ids of one list of the data of `source` that enter now, in the order of the data. */
function entering(
  list: "actions" | "conditions" | "items" | "creatures",
  lists: Lists,
  source: RevealingSource,
): string[] {
  const held = lists[list];
  return Object.entries(source[list])
    .filter(
      ([id, entry]) =>
        !held.includes(id) &&
        revealedOf(entry).some((revelation) =>
          revealedByHeld(revelation, lists, source),
        ),
    )
    .map(([id]) => id);
}

/** The lists with what follows from them once: a tree a held pair grows, and the entries they reveal. */
function followingFrom(lists: Lists, source: RevealingSource): Lists {
  const trees = Object.entries(source.skills)
    .filter(
      ([id, skill]) =>
        !lists.trees.includes(id) &&
        skill.grownBy.some(
          (pair) =>
            lists.actions.includes(pair.action) &&
            (pair.item === undefined || lists.items.includes(pair.item)),
        ),
    )
    .map(([id]) => id);
  return {
    trees: joined(lists.trees, trees),
    actions: joined(lists.actions, entering("actions", lists, source)),
    conditions: joined(lists.conditions, entering("conditions", lists, source)),
    items: joined(lists.items, entering("items", lists, source)),
    creatures: joined(lists.creatures, entering("creatures", lists, source)),
    archetypes: lists.archetypes,
  };
}

function sizeOf(lists: Lists): number {
  return Object.values(lists).reduce((total, list) => total + list.length, 0);
}

/**
 * The Understanding of a carried game: `held` joined with `newGame` (what a new game holds from its
 * start, so the condition „Zawsze” and the action „Eksploruj” are in it), then completed until a
 * round adds nothing. Only a tree that a held pair of verb and target grows enters, and only an entry
 * one of whose events is the discovery of a held entry, an attack of any creature among these events, which
 * any held creature proves, a crafting that a held action proves, or a beating that a held thing proves:
 * an action revealed by the crafting of one named item proves that item crafted, while neither an action
 * revealed by the crafting of any item of a list nor a held item proves a crafting, and a thing revealed
 * by the beating of one creature alone proves that beating (D-548). No other event adds anything. Inputs
 * are not changed.
 */
export function completedUnderstanding(
  held: Understanding,
  newGame: Understanding,
  source: RevealingSource = TODAY_REVEALING,
): Understanding {
  let lists: Lists = {
    trees: joined(held.trees, newGame.trees),
    actions: joined(held.actions, newGame.actions),
    conditions: joined(held.conditions, newGame.conditions),
    items: joined(held.items, newGame.items),
    creatures: joined(held.creatures, newGame.creatures),
    archetypes: joined(held.archetypes, newGame.archetypes),
  };
  for (;;) {
    const next = followingFrom(lists, source);
    if (sizeOf(next) === sizeOf(lists))
      return lists as unknown as Understanding;
    lists = next;
  }
}
