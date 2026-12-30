/**
 * The former names of the game's data (D-549). An identifier of an action, a condition, a connective,
 * a place of the gear, an item, a skill, a branch, a map, a creature or an archetype that leaves the
 * data gets a row in the table of its catalogue, keyed by that identifier: `removed`, with the name
 * the player read for it (for an action or a condition its label alone), or `became`, with the
 * identifier that took its place, and for a condition also `opposite: true` where the element holds
 * in the second direction of that successor. A table holds what has left its catalogue since version 24 of the
 * saved game state. `formerIdentifier` in `former-names-lookup.ts` reads them.
 */
export type FormerEntry =
  { removed: string } | { became: string; opposite?: true };

/** The catalogues of the game's data that a former name can stand in. */
export type FormerCatalogue =
  | "actions"
  | "conditions"
  | "connectives"
  | "gearPlaces"
  | "items"
  | "skills"
  | "branches"
  | "maps"
  | "creatures"
  | "archetypes";

export const FORMER_NAMES: Readonly<
  Record<FormerCatalogue, Readonly<Record<string, FormerEntry>>>
> = {
  actions: { kickPaw: { became: "kick" } },
  conditions: { itemAtLeast: { became: "itemBelow", opposite: true } },
  connectives: {},
  gearPlaces: {},
  items: {},
  skills: { toolmaking: { removed: "Wytwarzanie prostych narzędzi" } },
  branches: {
    nimbleHands: { removed: "Sprawne ręce" },
    parry: { removed: "Parowanie" },
    pawKick: { removed: "Kop w łapę" },
    agileDodge: { removed: "Zwinny odskok" },
  },
  maps: {},
  creatures: {},
  archetypes: {},
};
