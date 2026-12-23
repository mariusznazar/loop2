// The Understanding a carried game holds (D-118, D-195, D-548): the held one joined with that of a new
// game, then completed by what follows from the discovery itself, repeated until nothing new comes.
import { ACTIONS } from "./data/actions.js";
import { CONDITIONS } from "./data/conditions.js";
import { CAMPFIRE } from "./data/campfire.js";
import { CREATURES } from "./data/creatures.js";
import { ITEMS } from "./data/items.js";
import type { Revelation } from "./data/revelations.js";
import { SKILLS, type GrownPair } from "./data/skills.js";
import type { Understanding } from "./types.js";

/** An entry of the data; the event that reveals it is its `revealedBy`, when it has one. */
type Revealable = object;

/** The event that reveals an entry of the data, or undefined where no event does. */
function revealedOf(entry: Revealable): Revelation | undefined {
  return "revealedBy" in entry
    ? (entry.revealedBy as Revelation | undefined)
    : undefined;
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
  items: { ...ITEMS, [CAMPFIRE.id]: CAMPFIRE },
  creatures: CREATURES,
  skills: SKILLS,
};

type Lists = Record<keyof Understanding, string[]>;

/** The held ids, then the ids of `more` that are not held yet, in their order. */
function joined(held: readonly string[], more: readonly string[]): string[] {
  return [...held, ...more.filter((id) => !held.includes(id))];
}

/** Whether the event of an entry is the discovery of an entry already held (D-195, D-548). */
function revealedByHeld(revelation: Revelation | undefined, lists: Lists) {
  switch (revelation?.kind) {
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
    default:
      return false;
  }
}

/** The ids of one list of the data that enter now, in the order of the data. */
function entering(
  data: Readonly<Record<string, Revealable>>,
  held: readonly string[],
  lists: Lists,
): string[] {
  return Object.entries(data)
    .filter(
      ([id, entry]) =>
        !held.includes(id) && revealedByHeld(revealedOf(entry), lists),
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
    actions: joined(
      lists.actions,
      entering(source.actions, lists.actions, lists),
    ),
    conditions: joined(
      lists.conditions,
      entering(source.conditions, lists.conditions, lists),
    ),
    items: joined(lists.items, entering(source.items, lists.items, lists)),
    creatures: joined(
      lists.creatures,
      entering(source.creatures, lists.creatures, lists),
    ),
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
 * whose event is the discovery of a held entry, an attack of any creature among these events, which
 * any held creature proves (D-548); no other event adds anything. Inputs are not changed.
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
