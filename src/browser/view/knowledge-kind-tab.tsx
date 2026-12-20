/**
 * The tab of a kind on the screen Wiedza (D-416, D-535, D-499): the grid of the tiles of its things, in the
 * order of discovery with the newest last, each tile the icon of its thing over its name and the plaque
 * „nowe” where the thing is new, and the card of the tile picked (`knowledge-card.tsx`). The grid's columns
 * are the stylesheet's (`knowledge-screen.css`): as many as the width holds in the computer layout, three in
 * the phone layout.
 *
 * The layout is read from the page area at 1280 px as the block over the screen reads it (`phoneLayout`,
 * `over-screen.tsx`), and drawn again when the width crosses it. In the computer layout the card stands beside
 * the grid, and the tile picked stands framed: the first tile at each entering of a tab, then the last tile the
 * player clicked, so the card never stands empty and a second click on the tile picked changes nothing. In the
 * phone layout no card stands beside the grid; a touch on a tile opens its card in a sheet from the bottom, the
 * shared block over the screen, and the tile whose sheet stands open alone stands framed. The sheet closes by
 * „✕”, by Escape, by a touch on its layer (which takes a second touch of the open tile too), by a scroll of the
 * page and by the passing to the computer layout, and the focus goes back to the tile that opened it. The window
 * passing to the computer layout stands the tile touched last, or the first, picked; the window passing to the
 * phone layout leaves no sheet open. The tab reads what it is given and no game state; the tile picked and the
 * sheet are its own state (D-407).
 *
 * The tab is built behind one boundary, `createKnowledgeKindTab`, as the other screens are: an element of
 * its own for the view to place, a first render that is synchronous, `update(tiles)` and `dispose()`.
 * Nothing runs when the module is imported.
 */
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ACTIONS } from "../sim/data/actions.js";
import { CAMPFIRE } from "../sim/data/campfire.js";
import { CREATURES } from "../sim/data/creatures.js";
import { ITEMS } from "../sim/data/items.js";
import type { MapId } from "../sim/types.js";
import { capitalized } from "./capitalized.js";
import { ReactButton } from "./controls/react-button.js";
import { KnowledgeCard, type CardThing } from "./knowledge-card.js";
import type { KnownTile } from "./knowledge-lines.js";
import { OverScreen, phoneLayout } from "./over-screen.js";

export type KnowledgeKindTabProps = {
  /** The things of the kind, in the order they stand. */
  tiles: readonly KnownTile[];
  /** The maps the player has solved, for the card of a creature (D-416). */
  solvedMaps: readonly MapId[];
};

export type KnowledgeKindTab = {
  /** The grid with its element, for the view to place. */
  element: HTMLElement;
  /** Draws the grid anew from the tiles it is given. */
  update(props: KnowledgeKindTabProps): void;
  /** Unmounts the grid and takes it out of the view. */
  dispose(): void;
};

/**
 * The thing of the game's data a tile stands for, by the key of the tile, which is the identifier of the
 * thing in its list of the data; `null` for a key no list holds.
 */
function cardThing(key: string): CardThing | null {
  if (key === CAMPFIRE.id) return { kind: "campfire" };
  if (Object.hasOwn(ACTIONS, key))
    return { kind: "action", id: key as keyof typeof ACTIONS };
  if (Object.hasOwn(ITEMS, key))
    return { kind: "item", id: key as keyof typeof ITEMS };
  if (Object.hasOwn(CREATURES, key))
    return { kind: "creature", id: key as keyof typeof CREATURES };
  return null;
}

/** The kind of the first thing of a tab, which tells one tab from another: the lists of two tabs share no key. */
function tabKind(tiles: readonly KnownTile[]): CardThing["kind"] | null {
  const first = tiles[0];
  return first === undefined ? null : (cardThing(first.key)?.kind ?? null);
}

/** Whether the page area is that of the phone layout, drawn again when its width crosses 1280 px (D-396). */
function usePhoneLayout(): boolean {
  const [phone, setPhone] = useState(phoneLayout);
  useEffect(() => {
    function onResize(): void {
      setPhone(phoneLayout());
    }
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return phone;
}

/** The card of the tile with the key given, or nothing for a key that is no tile of the tab. */
function CardOf({
  tile,
  solvedMaps,
}: {
  tile: KnownTile | undefined;
  solvedMaps: readonly MapId[];
}) {
  const thing = tile === undefined ? null : cardThing(tile.key);
  if (tile === undefined || thing === null) return null;
  return (
    <KnowledgeCard thing={thing} solvedMaps={solvedMaps} isNew={tile.isNew} />
  );
}

/** The tab of a kind: the grid of the tiles and the card of the tile picked, beside it or in a sheet. */
export function KnowledgeKindTab({ tiles, solvedMaps }: KnowledgeKindTabProps) {
  const phone = usePhoneLayout();
  const kind = tabKind(tiles);
  const [seenKind, setSeenKind] = useState(kind);
  // The tile the player clicked last, and the tile whose sheet stands open (the phone layout only).
  const [clicked, setClicked] = useState<string | null>(null);
  const [sheet, setSheet] = useState<string | null>(null);
  const openTile = useRef<HTMLButtonElement>(null);
  // Another tab entered: its first tile stands picked, and nothing of the tab before it is kept.
  if (seenKind !== kind) {
    setSeenKind(kind);
    setClicked(null);
    setSheet(null);
  }
  // The sheet belongs to the phone layout: the window passing to the computer layout leaves none to open again.
  if (!phone && sheet !== null) setSheet(null);
  const keyed = (key: string | null): KnownTile | undefined =>
    tiles.find((tile) => tile.key === key);
  const picked = keyed(clicked) ?? tiles[0];
  const framedKey = phone ? keyed(sheet)?.key : picked?.key;
  const sheetTile = phone ? keyed(sheet) : undefined;
  return (
    <div
      className={
        phone ? "knowledge-kind-body" : "knowledge-kind-body with-card"
      }
    >
      <ul className="knowledge-grid">
        {tiles.map((tile) => (
          <li key={tile.key} className="knowledge-grid-cell">
            <ReactButton
              kind="thing-tile"
              icon={tile.icon}
              text={tile.name}
              isNew={tile.isNew}
              expanded={tile.key === framedKey}
              buttonRef={tile.key === framedKey ? openTile : undefined}
              onClick={() => {
                setClicked(tile.key);
                if (phone) setSheet(tile.key);
              }}
            />
          </li>
        ))}
      </ul>
      {phone ? null : (
        <div className="card knowledge-card-beside">
          <CardOf tile={picked} solvedMaps={solvedMaps} />
        </div>
      )}
      {sheetTile === undefined ? null : (
        <OverScreen
          opener={openTile}
          label={`Karta: ${capitalized(sheetTile.name)}`}
          onClose={() => {
            setSheet(null);
          }}
          sheetOnPhone
          closeButton
        >
          <CardOf tile={sheetTile} solvedMaps={solvedMaps} />
        </OverScreen>
      )}
    </div>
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
      root.render(
        <KnowledgeKindTab tiles={props.tiles} solvedMaps={props.solvedMaps} />,
      );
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
