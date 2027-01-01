/**
 * The strip „Podróż” over the regions of the screen Mapy (D-1470) and the picture of the three lands, which
 * the page of a journey holds too (D-272). Nothing runs when the module is imported.
 */
import type { ReactNode } from "react";
import { LANDS, landOfMap, type LandId } from "../sim/data/lands.js";
import type { RegionName } from "../sim/data/map-defs.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { journeysOpen } from "../sim/journey-opening.js";
import type { GameState } from "../sim/types.js";
import { regionPictureStyle } from "./region-strips.js";
import { screenAddress } from "./screen-address.js";
import { JOURNEY_LANDS } from "./tile-list.js";

/** The region whose picture shows a land: that of its first map. */
function regionOfLand(land: LandId): RegionName {
  const map = Object.values(MAPS).find((listed) => landOfMap(listed) === land);
  if (map === undefined) throw new Error(`no map of the land ${land}`);
  return map.region;
}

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
 * The strip „Podróż” (D-1470): nothing before the journeys open; then the three lands and the link to the
 * page of a journey, or, while there is a journey, to its screen.
 */
export function JourneyStrip({
  solvedMaps,
  journey,
}: {
  solvedMaps: readonly MapId[];
  journey: GameState["journey"];
}) {
  if (!journeysOpen(solvedMaps)) return null;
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
          <span className="journey-strip-lands">
            {JOURNEY_LANDS.map((land) => LANDS[land].name).join(" · ")}
          </span>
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
