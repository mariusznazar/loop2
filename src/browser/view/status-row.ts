import { ACTIONS } from "../sim/data/actions.js";
import { CONDITIONS } from "../sim/data/conditions.js";
import { CREATURES } from "../sim/data/creatures.js";
import { ITEMS } from "../sim/data/items.js";
import { SKILLS } from "../sim/data/skills.js";
import type { GameState, Pace, ShownRun, Understanding } from "../sim/types.js";
import { mapRunEnded } from "../sim/run-end.js";
import { journeyAdditions } from "../sim/journey-opening.js";
import { isRecipe } from "../sim/map-recipe.js";
import { shownRun } from "../sim/outing.js";
import { DISCOVERABLE_ITEMS } from "../sim/understanding.js";
import type { SolvingRequirement } from "../sim/solving.js";
import { archetypeWords } from "./archetype-words.js";
import { capitalized } from "./capitalized.js";
import { actionSentence } from "./rule-sentence.js";

const PAUSED_SUFFIX = " (pauza)";

/**
 * The clock in the header: „Minuta {game minute}”, with „ (pauza)” after it at every pause, the stop
 * at a discovery included (D-311, D-122); after a character's death and after a completion the game
 * minute of the end with no „ (pauza)”, since time stands still and „Pauza” is gone (D-62, D-132).
 * The character's action, the cause of a death and the text of a completion are „Teraz”'s (D-334),
 * not the clock's. Pure.
 */
export function clockText(run: ShownRun, paused: boolean): string {
  if (run.death) return `Minuta ${run.death.minute}`;
  if (run.completion) return `Minuta ${run.completion.minute}`;
  return `Minuta ${run.minute}${paused ? PAUSED_SUFFIX : ""}`;
}

const REQUIREMENT_NAMES = {
  streak: "Passa",
  defeatedAttacks: "Pokonane napaści",
} as const;

/**
 * The name of a requirement in the header: the words of its kind, for those fed the words of their
 * group, for the pieces in the backpack the
 * item's name and „ w plecaku”, for those made here „Zrobione tutaj: ” and the kit's or item's name,
 * for those extracted here „Wydobyte tutaj: ” and the item's name.
 */
function requirementName(requirement: SolvingRequirement): string {
  if (requirement.kind === "fedStreak")
    return `${capitalized(requirement.group.wellFed)} ${requirement.group.name}`;
  if (requirement.kind === "backpackItem")
    return `${capitalized(ITEMS[requirement.item].name)} w plecaku`;
  if (requirement.kind === "madeHere") {
    const name = requirement.kit?.name ?? ITEMS[requirement.parts[0].item].name;
    return `Zrobione tutaj: ${name}`;
  }
  if (requirement.kind === "extractedHere")
    return `Wydobyte tutaj: ${ITEMS[requirement.item].name}`;
  return REQUIREMENT_NAMES[requirement.kind];
}

/**
 * The words of a requirement of the solving condition in the header: its name and its numbers, „Passa
 * {streak}/{required}” for a streak, „Najedzeni wędrowcy {count}/{required}” or „Najedzone rysie
 * {count}/{required}” for those fed,
 * „Pokonane napaści {count}/{required}” for beaten attacks, „{Przedmiot} w
 * plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku 7/10”, and
 * „Zrobione tutaj: {przedmiot} {count}/{required}” for an order, such as „Zrobione tutaj: toporek 2/3”, and
 * „Wydobyte tutaj: {materiał} {count}/{required}” for extracted pieces, such as „Wydobyte tutaj: ruda 3/8”
 * (D-133). The count is the map run's current one, so after a death of cold the streak reads 0 and never the
 * longest one (D-135). Pure.
 */
export function requirementText(requirement: SolvingRequirement): string {
  return `${requirementName(requirement)} ${requirement.count}/${requirement.required}`;
}

/**
 * The share of a requirement's count in the number required, from 0 to 1, the length of the fill
 * of its bar (D-133); a count above the number required fills the bar whole and no further. Pure.
 */
export function requirementShare(requirement: SolvingRequirement): number {
  if (requirement.required <= 0) return 1;
  return Math.min(1, Math.max(0, requirement.count / requirement.required));
}

/**
 * The pause button's text: „Pauza” for a running map run, „Wznów” for a paused one, and null after
 * the end of the map run, in death or a completion, when time stands still and the button is gone
 * (D-62). Pure.
 */
export function pauseLabel(state: GameState): string | null {
  const run = shownRun(state);
  if (run && mapRunEnded(run)) return null;
  return state.paused ? "Wznów" : "Pauza";
}

/** The name of an item, of the campfire or of the furnace, with a capital first letter. */
function discoveredItemName(id: Understanding["items"][number]): string {
  return capitalized(DISCOVERABLE_ITEMS[id].name);
}

/** A creature's name with a capital first letter. */
function discoveredCreatureName(
  id: Understanding["creatures"][number],
): string {
  const name = CREATURES[id].name;
  return capitalized(name);
}

/**
 * The names of the discovered actions. What the journeys add to an action is named with it, in the
 * order of the data, to a player who knew the action too.
 */
function discoveredActions(actions: Understanding["actions"]): string[] {
  const added = journeyAdditions(actions);
  if (added.length === 0) return actions.map((kind) => ACTIONS[kind].label);
  return (Object.keys(ACTIONS) as Understanding["actions"]).flatMap((kind) => {
    const more = added.find((action) => action.kind === kind);
    if (more) return [actionSentence(more)];
    return actions.includes(kind) ? [ACTIONS[kind].label] : [];
  });
}

/**
 * The text of the band of a discovery for what a game minute revealed: „Odkryto: ” and the labels
 * of the actions and the names of the items, the campfire's and the furnace's included, then „Poznano: ” and the words
 * of the archetypes met (D-122, D-345), then „ W regułach można teraz sprawdzić: ” and the
 * conditions, each by its name alone; a part with nothing revealed is left out, and each sentence is
 * closed by a full stop. A dish that a recipe brought is named in a sentence of its own, „Poznano przepis: ”,
 * after „Odkryto: ” and not in it (D-135).
 * Pure.
 */
export function discoveryText(discovery: Understanding): string {
  const recipes = discovery.items.filter(isRecipe);
  const found = [
    ...discoveredActions(discovery.actions),
    ...discovery.items.filter((id) => !isRecipe(id)).map(discoveredItemName),
    ...discovery.creatures.map(discoveredCreatureName),
    ...discovery.trees.map((id) => `drzewo umiejętności ${SKILLS[id].name}`),
  ];
  const met = discovery.archetypes.map((id) => archetypeWords(id).lower);
  const checkable = discovery.conditions.map((kind) => CONDITIONS[kind].label);
  const sentences: string[] = [];
  if (found.length > 0) sentences.push(`Odkryto: ${found.join(", ")}.`);
  for (const id of recipes)
    sentences.push(`Poznano przepis: ${DISCOVERABLE_ITEMS[id].name}.`);
  if (met.length > 0) sentences.push(`Poznano: ${met.join(", ")}.`);
  if (checkable.length > 0)
    sentences.push(
      `W regułach można teraz sprawdzić: ${checkable.join(", ")}.`,
    );
  return sentences.join(" ");
}

/** What the header's buttons ask for; the app turns each into a simulation call. */
export type StatusRowControls = {
  /** „Pauza” or „Wznów”: pauses a running map run, resumes a paused one. */
  togglePause(): void;
  /** A button of the switch of the pace: the player picks the pace; paused or not, the pause stays as it is. */
  setPace(pace: Pace): void;
  restart(): void;
  end(): void;
};
