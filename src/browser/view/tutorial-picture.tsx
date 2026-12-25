/**
 * The picture at the top of a window that opens a new part of the game (D-272, D-389, D-482): the middle of the
 * picture band of Siedziba, drawn by `Camp` with the campfire in the middle, the chest at its right and the
 * characters at the camp at its left, in their starting clothes (D-540), at twice its pixels and 96 px high. The amber layer over it is laid by
 * tutorial.css; the band's own stylesheet moves the fire and holds it still under the setting for reduced motion.
 * The picture is no control: it takes no click and no key, and no text stands on it.
 */
import type { GameState } from "../sim/types.js";
import { Camp } from "./camp.js";

export function TutorialPicture({ state }: { state: GameState }) {
  return (
    <div className="tutorial-picture">
      <Camp state={state} startingClothes />
    </div>
  );
}
