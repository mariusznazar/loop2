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
 * sheet are its own state (D-407). Each tab of a kind is a component of its own in the view, which gives it
 * a `key` of its kind, so the pick of a tab is forgotten when another tab stands. Nothing runs when the module
 * is imported.
 */
import { useEffect, useRef, useState } from "react";
import type { MapId } from "../sim/data/maps.js";
import { capitalized } from "./capitalized.js";
import { ReactButton } from "./controls/react-button.js";
import { KnowledgeCard } from "./knowledge-card.js";
import type { KnownTile } from "./knowledge-lines.js";
import { OverScreen, phoneLayout } from "./over-screen.js";

export type KnowledgeKindTabProps = {
  /** The things of the kind, in the order they stand. */
  tiles: readonly KnownTile[];
  /** The maps the player has solved, for the card of a creature (D-416). */
  solvedMaps: readonly MapId[];
};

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

/** The card of the tile, from the thing its list gave it, or nothing where no tile stands. */
function CardOf({
  tile,
  solvedMaps,
}: {
  tile: KnownTile | undefined;
  solvedMaps: readonly MapId[];
}) {
  if (tile === undefined) return null;
  return (
    <KnowledgeCard
      thing={tile.thing}
      solvedMaps={solvedMaps}
      isNew={tile.isNew}
    />
  );
}

/** The tab of a kind: the grid of the tiles and the card of the tile picked, beside it or in a sheet. */
export function KnowledgeKindTab({ tiles, solvedMaps }: KnowledgeKindTabProps) {
  const phone = usePhoneLayout();
  // The tile the player clicked last, and the tile whose sheet stands open (the phone layout only).
  const [clicked, setClicked] = useState<string | null>(null);
  const [sheet, setSheet] = useState<string | null>(null);
  const openTile = useRef<HTMLButtonElement>(null);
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
