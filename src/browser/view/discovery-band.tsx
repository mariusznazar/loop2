/**
 * The band of a discovery in React (D-122, D-312, D-39, D-44, D-279): the text of what a game
 * minute revealed in the role `discovery`, the sentence about the program rule the game wrote where
 * the copy holds it, and „Wznów”. It is a component with no boundary of its own: the screen of a map
 * run renders it above the program from the game state it was given and answers its one callback,
 * which is the screen's to carry out. It carries the mark of the step of the discovery and of the campfire
 * (D-482) and that of the windows of the archetypes met on a map, which stand over it at the meeting (D-1019).
 * Its text is `discoveryBandText`, which the chronicle writes into the entry of the discovery too (D-345). It
 * builds no element after the pattern of the DOM modules (D-265). Nothing runs when the module is imported.
 */
import type { HintElement } from "../sim/data/hints.js";
import { ARCHETYPE_WINDOWS } from "../sim/hints.js";
import { mapRunEnded } from "../sim/run-end.js";
import type { GameState } from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import { discoveryBandText } from "./discovery-band-text.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";

/** The name of the band for the tutorial: the element the steps of a discovery and of the campfire light up (D-482). */
const BAND_MARK: HintElement = "discoveryBand";

/** What the screen gives the band; every render gives it whole. */
export type DiscoveryBandProps = {
  /** The game state the band draws; it draws nothing while the state holds no discovery. */
  state: GameState;
  /** „Wznów”: the one resumption the „Wznów” of the header makes too (D-122). */
  onResume: () => void;
  /**
   * Whether the band is a card of its own (`.card`): in the phone layout, where the area of the program
   * round it draws no box; left out, it stands in that area's card.
   */
  card?: boolean;
};

/**
 * The band: the text of the discovery held by the game state, then the sentence about the rule the
 * game wrote, then „Wznów”. Nothing is drawn while the state holds no discovery, nor once the map
 * run has ended, in death or a completion: the end-of-run window then names that discovery (D-122).
 */
export function DiscoveryBand({
  state,
  onResume,
  card = false,
}: DiscoveryBandProps) {
  const text = discoveryBandText(state);
  if (text === null) return null;
  if (state.run !== null && mapRunEnded(state.run)) return null;
  return (
    <div
      className={card ? "discovery-band card" : "discovery-band"}
      {...{
        [TUTORIAL_MARKS.element]: BAND_MARK,
        [TUTORIAL_MARKS.window]: ARCHETYPE_WINDOWS.join(" "),
      }}
    >
      <p className="discovery-band-text">{text}</p>
      <ReactButton text="Wznów" variant="dense" onClick={() => onResume()} />
    </div>
  );
}
