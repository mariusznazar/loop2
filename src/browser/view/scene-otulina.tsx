/**
 * The mark of Otulina in the scene (D-316, D-317, D-318): while Otulina lasts on the map run, one element
 * `scene-otulina` stands after the mage among the scene's elements, and it goes when Otulina ends or its
 * blows are gone. It reads the map run through `wrapLeft`, so it stands also in the player's pause and at
 * the three moments in which time stands still, as a state of the scene and no effect of an ordinary
 * event: nothing is kept from reading to reading. The element draws nothing and has no place: the glow
 * around the mage is the mage's own `::before`, behind its figure, which the stylesheet draws only while
 * this element stands after the mage (`.scene-mage:has(~ .scene-otulina)` in `run-screen.css`).
 */
import { wrapLeft } from "../sim/spells.js";
import type { GameState } from "../sim/types.js";

export function SceneOtulina({ state }: { state: GameState }) {
  if (state.run === null || wrapLeft(state.run) === null) return null;
  return <div className="scene-otulina" />;
}
