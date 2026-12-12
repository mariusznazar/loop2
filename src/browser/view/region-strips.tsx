// The strips of the regions in the tab „Krainy” of the screen Mapy (D-325, D-331, D-149).
import type { MapId } from "../sim/types.js";
import type { StripLayout } from "./strip-lines.js";

export type RegionStripsProps = {
  /** The maps the player has solved, from the game state. */
  solvedMaps: readonly MapId[];
  /** The layout of the screen, which sets the geometry of each strip. */
  layout: StripLayout;
  /** The text typed in the search; a circle of an open map it does not find stands dimmed. */
  query: string;
};

export function RegionStrips(props: RegionStripsProps) {
  void props;
  return <div className="region-strips" />;
}
