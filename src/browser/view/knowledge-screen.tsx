/**
 * The boundary of the screen Wiedza (D-416, D-531, D-534; `#/wiedza`) that the page holds: an element of
 * its own for the page to place, a first render that is synchronous, `update(props)`, `focus()` and
 * `dispose()`. The page calls them from an event handler or the continuation of an answer, never from
 * render or an effect. The screen draws its frame, the title, the bar of tabs and the content of the tab
 * picked, in the view `knowledge-view.tsx` builds; this boundary gives the view the counts the game held
 * before the player's entering of the screen (D-531), so that the things beyond them stand as new.
 * Nothing runs when the module is imported.
 */
import type { GameState, KnowledgeSeen } from "../sim/types.js";
import { createKnowledgeView } from "./knowledge-view.js";

/** What the page gives the screen; every call of `update` gives it whole. */
export type KnowledgeScreenProps = {
  /** The game state the screen draws; its Understanding and its solved maps are read. */
  state: GameState;
};

export type KnowledgeScreenOptions = {
  props: KnowledgeScreenProps;
  /**
   * The counts the game held before the player's entering of the screen (D-531); where none is
   * given, the counts the state holds now, so that nothing counts as new.
   */
  seen?: KnowledgeSeen;
};

export type KnowledgeScreen = {
  /** The screen with its element, for the page to place. */
  element: HTMLElement;
  /** Draws the screen anew from what the page gives; the counts seen at the entering are kept. */
  update(props: KnowledgeScreenProps): void;
  /** Moves keyboard focus to the screen, for the page to call when a change of screen opens it. */
  focus(): void;
  /** Unmounts the screen and takes it out of the page. */
  dispose(): void;
};

/**
 * Builds the screen in an element of its own, for the page to place. The render is synchronous, so
 * the screen stands in the element when this returns. Each screen is a new root: nothing it holds
 * outlives `dispose()`.
 */
export function createKnowledgeScreen(
  options: KnowledgeScreenOptions,
): KnowledgeScreen {
  const view = createKnowledgeView({
    props: options.props,
    seen: options.seen,
  });
  return {
    element: view.element,
    update(props: KnowledgeScreenProps): void {
      view.update(props);
    },
    focus(): void {
      view.focus();
    },
    dispose(): void {
      view.dispose();
    },
  };
}
