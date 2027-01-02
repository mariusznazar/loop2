/**
 * The strip „Podróż” over the regions of the screen Mapy (D-1470) and the picture of the three lands, which
 * the page of a journey holds too (D-272). Nothing runs when the module is imported.
 */
import type { ReactNode } from "react";
import { JOURNEY_LANDS, LANDS, type LandId } from "../sim/data/lands.js";
import type { RegionName } from "../sim/data/map-defs.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { journeysOpen } from "../sim/journey-opening.js";
import type { Character, CharacterId, GameState } from "../sim/types.js";
import { regionPictureStyle } from "./region-strips.js";
import { screenAddress } from "./screen-address.js";
import { tilesText } from "./journey-words.js";

/** The region whose picture shows a land: that of the map the land is shown as. */
const regionOfLand = (land: LandId): RegionName =>
  MAPS[LANDS[land].shownAs].region;

/**
 * The pictures of the three lands side by side, in the order the player reads them, with what stands on
 * them at their lower edge.
 */
export function LandsPicture({ children }: { children: ReactNode }) {
  return (
    <div className="journey-lands">
      <div className="journey-lands-pictures" aria-hidden="true">
        {JOURNEY_LANDS.map((land) => (
          <div
            key={land}
            className="journey-land-picture"
            style={regionPictureStyle(regionOfLand(land))}
          />
        ))}
      </div>
      {children}
    </div>
  );
}

/**
 * The character whose records the strip gives (D-1013, D-1470): the one picked in the switch, and with
 * „Cała drużyna” picked or no switch the one with the largest „Najdalej”, of equal ones the first in the
 * order of the team. Pure.
 */
export function recordsCharacter(
  characters: readonly Character[],
  viewerId: CharacterId | null,
): Character | undefined {
  const picked = characters.find((character) => character.id === viewerId);
  if (picked !== undefined) return picked;
  let farthest: Character | undefined;
  for (const character of characters) {
    if (farthest === undefined || character.farthest > farthest.farthest)
      farthest = character;
  }
  return farthest;
}

/**
 * The strip „Podróż” (D-1470): nothing before the journeys open; then the three lands and the link to the
 * page of a journey, or, while there is a journey, to its screen. In place of the lands' names it gives the
 * records of the character whose records it shows, where that character has been farther than the camp.
 */
export function JourneyStrip({
  solvedMaps,
  journey,
  characters,
  viewerId,
}: {
  solvedMaps: readonly MapId[];
  journey: GameState["journey"];
  characters: readonly Character[];
  viewerId: CharacterId | null;
}) {
  if (!journeysOpen(solvedMaps)) return null;
  const shown = recordsCharacter(characters, viewerId);
  return (
    <section className="journey-strip">
      <div className="region-head">
        <h3 className="section-heading">Podróż</h3>
        <span className="journey-strip-words">
          świat bez końca, za każdym razem nowy
        </span>
      </div>
      <LandsPicture>
        <div className="journey-lands-labels journey-strip-foot">
          {shown === undefined || shown.farthest === 0 ? (
            <span className="journey-strip-lands">
              {JOURNEY_LANDS.map((land) => LANDS[land].name).join(" · ")}
            </span>
          ) : (
            <span className="journey-strip-records">
              <span className="journey-strip-name">{shown.name}</span>
              {` · najdalej ${tilesText(shown.farthest)} · najdalej z powrotem ${shown.farthestReturn}`}
            </span>
          )}
          <a
            className="button main"
            href={screenAddress(
              journey === undefined
                ? { kind: "journeyPage" }
                : { kind: "journey", characterId: journey.character.id },
            )}
          >
            {journey === undefined ? "Wyrusz w podróż →" : "Wróć do podróży →"}
          </a>
        </div>
      </LandsPicture>
    </section>
  );
}
