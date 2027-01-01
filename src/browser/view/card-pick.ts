// The character picked over the maps and the character picked in a card that sends one: on the screen Mapy,
// „Wyślij na wyprawę” (D-329, D-1015), and on the page of a journey, „Wyślij w podróż” (D-1470). Nothing
// here runs when the module is imported.
import { useState, useSyncExternalStore } from "react";
import type { MapId } from "../sim/data/maps.js";
import type { CharacterId, GameState } from "../sim/types.js";
import { pickAfter } from "./send-lines.js";

/**
 * The character picked in the switch of the screen Mapy, or null for „Cała drużyna”: a memory of the page
 * (D-407), so that the page of a journey reads the pick the switch holds. Who ends the pick is the page's
 * to say (D-325).
 */
export function createViewerMemory() {
  let viewerId: CharacterId | null = null;
  const listeners = new Set<() => void>();
  return {
    get: () => viewerId,
    set: (next: CharacterId | null): void => {
      viewerId = next;
      for (const listener of [...listeners]) listener();
    },
    subscribe: (listener: () => void): (() => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export type ViewerMemory = ReturnType<typeof createViewerMemory>;

/** The character the switch holds in the game `state`: none where the team has no switch or lacks it (D-1013). */
export function useViewer(
  memory: ViewerMemory,
  state: GameState,
): CharacterId | null {
  const viewerId = useSyncExternalStore(memory.subscribe, memory.get);
  const { characters } = state.team;
  return characters.length < 2 ||
    !characters.some((character) => character.id === viewerId)
    ? null
    : viewerId;
}

/**
 * The pick of the card and the change of it. With the whole team picked over the maps the card keeps its
 * own pick while the screen stands. With a character picked there, each opening of a page that holds a
 * card, of a map or of a journey, picks that character, and a pick made on the page lasts until the player
 * leaves the page and changes neither of the two others. In both, where the pick's character takes none,
 * it passes to the first that takes one.
 */
export function useCardPick(
  state: GameState,
  viewerId: CharacterId | null,
  openPage: MapId | "journey" | null,
): [CharacterId | null, (characterId: CharacterId) => void] {
  const [teamPick, setTeamPick] = useState<CharacterId | null>(null);
  const [pagePick, setPagePick] = useState<{
    page: MapId | "journey";
    characterId: CharacterId | null;
  } | null>(null);
  // The pick of the page that stands, or null where the page has none of its own yet or none stands.
  const onPage =
    viewerId !== null && pagePick !== null && pagePick.page === openPage
      ? pagePick
      : null;
  const wanted =
    viewerId === null
      ? teamPick
      : onPage === null
        ? viewerId
        : onPage.characterId;
  const picked = pickAfter(state, wanted);
  if (viewerId === null && picked !== teamPick) setTeamPick(picked);
  if (viewerId === null || openPage === null) {
    if (pagePick !== null) setPagePick(null);
  } else if (onPage === null || onPage.characterId !== picked) {
    setPagePick({ page: openPage, characterId: picked });
  }
  return [
    picked,
    (characterId) => {
      if (viewerId === null) setTeamPick(characterId);
      else if (openPage !== null) setPagePick({ page: openPage, characterId });
    },
  ];
}
