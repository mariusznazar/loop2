/**
 * The tab of a kind on the screen Wiedza (D-416, D-535): the grid of the tiles of its things, in the
 * order of discovery with the newest last, each tile the icon of its thing over its name and the plaque
 * „nowe” where the thing is new. The grid's columns are the stylesheet's (`knowledge-screen.css`): as
 * many as the width holds in the computer layout, three in the phone layout. A click on a tile does
 * nothing yet: its card comes with a later slice. The tab reads what it is given and no game state.
 *
 * The tab is built behind one boundary, `createKnowledgeKindTab`, as the other screens are: an element
 * of its own for the view to place, a first render that is synchronous, `update(tiles)` and `dispose()`.
 * Nothing runs when the module is imported.
 */
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ReactButton } from "./controls/react-button.js";
import type { KnownTile } from "./knowledge-lines.js";

export type KnowledgeKindTabProps = {
  /** The things of the kind, in the order they stand. */
  tiles: readonly KnownTile[];
};

export type KnowledgeKindTab = {
  /** The grid with its element, for the view to place. */
  element: HTMLElement;
  /** Draws the grid anew from the tiles it is given. */
  update(props: KnowledgeKindTabProps): void;
  /** Unmounts the grid and takes it out of the view. */
  dispose(): void;
};

/** The grid of the tiles of one kind of things. */
export function KnowledgeKindTab({ tiles }: KnowledgeKindTabProps) {
  return (
    <ul className="knowledge-grid">
      {tiles.map((tile) => (
        <li key={tile.key} className="knowledge-grid-cell">
          <ReactButton
            kind="thing-tile"
            icon={tile.icon}
            text={tile.name}
            isNew={tile.isNew}
          />
        </li>
      ))}
    </ul>
  );
}

/** Builds the tab in an element of its own, for the view to place; the first render is synchronous. */
export function createKnowledgeKindTab(
  options: KnowledgeKindTabProps,
): KnowledgeKindTab {
  const element = document.createElement("div");
  element.className = "knowledge-kind-tab";
  const root = createRoot(element);
  let disposed = false;
  function draw(props: KnowledgeKindTabProps): void {
    flushSync(() => {
      root.render(<KnowledgeKindTab tiles={props.tiles} />);
    });
  }
  draw(options);
  return {
    element,
    update(props: KnowledgeKindTabProps): void {
      if (!disposed) draw(props);
    },
    dispose(): void {
      disposed = true;
      root.unmount();
      element.remove();
    },
  };
}
