/**
 * The lasting layer of Otulina around the mage (D-316, D-317, D-318): while Otulina lasts on the map run,
 * one element of the scene stands over the mage and under the tint, and it goes when Otulina ends or its
 * blows are gone. It reads the map run through `wrapLeft`, so it stands also in the player's pause and at
 * the three moments in which time stands still, as a state of the scene and no effect of an ordinary
 * event: nothing is kept from reading to reading. The element has a class and no look of its own; the
 * look is the stylesheet's, drawn in the next slice.
 */
import { wrapLeft } from "../sim/spells.js";
import type { GameState } from "../sim/types.js";

export function SceneOtulina({ state }: { state: GameState }) {
  if (state.run === null || wrapLeft(state.run) === null) return null;
  return <div className="scene-otulina" />;
}
