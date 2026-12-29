/**
 * The card of one thing of Wiedza (D-416, D-534, D-535): the icon, the name and the description from the game's
 * data, the plaque „nowe” where the thing is new, the facts and the closing sentence of its kind as
 * `knowledge-card-facts.ts` gives them. It draws the shared content `ThingDetails` with no count in the chest and
 * no numbers of a piece; the window around it stands with the screen that shows it. Nothing runs when the module
 * is imported.
 */
import { ACTIONS, type ActionId } from "../sim/data/actions.js";
import { CAMPFIRE } from "../sim/data/campfire.js";
import { CREATURES, type CreatureId } from "../sim/data/creatures.js";
import { FURNACE } from "../sim/data/furnace.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import type { MapId } from "../sim/data/maps.js";
import { capitalized } from "./capitalized.js";
import {
  actionFacts,
  campfireFacts,
  creatureFacts,
  furnaceFacts,
  type CardFacts,
  itemFacts,
} from "./knowledge-card-facts.js";
import { BASE_NUMBERS_SENTENCE } from "./knowledge-facts.js";
import { ThingDetails } from "./item-details.js";
import { actionLook, type IconLook } from "./icon-look.js";

/** The thing a card shows: an action, an item, the campfire, the furnace or a creature, by its identifier in the data. */
export type CardThing =
  | { kind: "action"; id: ActionId }
  | { kind: "item"; id: ItemId }
  | { kind: "campfire" }
  | { kind: "furnace" }
  | { kind: "creature"; id: CreatureId };

export type KnowledgeCardProps = {
  thing: CardThing;
  /** The maps the player has solved: a creature's „Skąd” names the maps they open and no others (D-416). */
  solvedMaps: readonly MapId[];
  /** Whether the thing is new since the player's last visit to the screen: its plaque stands beside its name. */
  isNew?: boolean;
};

/** The values a card draws, taken from the data of the thing's kind. */
type CardValues = {
  look: IconLook;
  name: string;
  description: string;
  facts: CardFacts;
};

function cardValues(
  thing: CardThing,
  solvedMaps: readonly MapId[],
): CardValues {
  switch (thing.kind) {
    case "action": {
      const def = ACTIONS[thing.id];
      return {
        look: actionLook(thing.id),
        name: capitalized(def.label),
        description: def.description,
        facts: actionFacts(thing.id),
      };
    }
    case "item": {
      const row = ITEMS[thing.id];
      return {
        look: { icon: row.icon },
        name: capitalized(row.name),
        description: row.description,
        facts: itemFacts(thing.id),
      };
    }
    case "campfire":
      return {
        look: { icon: CAMPFIRE.icon },
        name: capitalized(CAMPFIRE.name),
        description: CAMPFIRE.description,
        facts: campfireFacts(),
      };
    case "furnace":
      return {
        look: { icon: FURNACE.icon },
        name: capitalized(FURNACE.name),
        description: FURNACE.description,
        facts: furnaceFacts(),
      };
    case "creature": {
      const row = CREATURES[thing.id];
      return {
        look: { icon: row.icon },
        name: capitalized(row.name),
        description: row.description,
        facts: creatureFacts(thing.id, solvedMaps),
      };
    }
  }
}

/** The card of one thing of Wiedza: the shared content with its facts and, where the kind gives one, the closing sentence. */
export function KnowledgeCard({
  thing,
  solvedMaps,
  isNew = false,
}: KnowledgeCardProps) {
  const values = cardValues(thing, solvedMaps);
  return (
    <ThingDetails
      {...values.look}
      name={values.name}
      description={values.description}
      piece={null}
      facts={values.facts.facts}
      inChest={null}
      isNew={isNew}
      closing={values.facts.closingSentence ? BASE_NUMBERS_SENTENCE : undefined}
    />
  );
}
