// The character picked in the card „Wyślij na wyprawę” while the screen Mapy stands (D-329): a hook of
// the screen. Nothing here runs when the module is imported.
import { useState } from "react";
import type { MapId } from "../sim/data/maps.js";
import type { CharacterId, GameState } from "../sim/types.js";
import { pickAfter } from "./send-lines.js";

/**
 * The pick of the card and the change of it. With the whole team picked over the maps the card keeps its
 * own pick while the screen stands. With a character picked there, each opening of the page of a map picks
 * that character, and a pick made on the page lasts until the player leaves the page and changes neither of
 * the two others. In both, where the pick's character takes none, it passes to the first that takes one.
 */
export function useCardPick(
  state: GameState,
  viewerId: CharacterId | null,
  openMap: MapId | null,
): [CharacterId | null, (characterId: CharacterId) => void] {
  const [teamPick, setTeamPick] = useState<CharacterId | null>(null);
  const [pagePick, setPagePick] = useState<{
    mapId: MapId;
    characterId: CharacterId | null;
  } | null>(null);
  // The pick of the page that stands, or null where the page has none of its own yet or none stands.
  const onPage =
    viewerId !== null && pagePick !== null && pagePick.mapId === openMap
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
  if (viewerId === null || openMap === null) {
    if (pagePick !== null) setPagePick(null);
  } else if (onPage === null || onPage.characterId !== picked) {
    setPagePick({ mapId: openMap, characterId: picked });
  }
  return [
    picked,
    (characterId) => {
      if (viewerId === null) setTeamPick(characterId);
      else if (openMap !== null) setPagePick({ mapId: openMap, characterId });
    },
  ];
}
