/**
 * The samples of the kinds of the shared button that stand on `highlight` as a thing set apart: the
 * tile of a slot of the gear, the item tile of the chest, the tile of a thing, the explanation
 * button and the sign at an edge (D-44, D-217, D-461, D-503, D-535). They are kept apart from `control-samples.tsx` so that each file stays under the
 * size limit of D-425; `CONTROLS` there spreads `TILE_KIND_CONTROLS` at the place its samples held.
 * Like every module of the page, it stands in `src/browser/kitchen-sink/`, so nothing of it is
 * compiled into what `npm run build` writes.
 */
import type { ReactNode } from "react";
import { RESOURCES } from "../sim/data/resources.js";
import { ReactButton } from "../view/controls/react-button.js";
import type { TileFace } from "../view/controls/react-button.js";
import { Forced, NOT_APPLYING, reason } from "./sample-parts.js";
import type { State } from "./sample-parts.js";
import { SOMEBODY_ICON } from "../view/credits.js";

/** Why a state does not apply to a tile of the gear, as the page states it. */
const TILE_NOT_APPLYING = {
  error: "Nie dotyczy: kafelek nie ma wpisu, który mógłby być błędny.",
  loading:
    "Nie dotyczy: kafelek nie czeka na serwer, a kontrolka tego rodzaju nie ma tekstu oczekiwania (D-461).",
  emptyItem:
    "Nie dotyczy: kafelek z przedmiotem ma ikonę; pusty kafelek miejsca jest w wierszu niżej (D-461).",
};

/** The icon file of the made-up item of the tile samples: the first resource's, never named here (D-18). */
const TILE_ICON = Object.values(RESOURCES)[0].icon;

/**
 * A tile of a slot of the gear in each state, chosen or not (D-44, D-461). A tile that holds an item
 * shows its icon, and it does not apply in the state empty; a tile of an empty slot shows its pale
 * name, which is its state empty, so that state applies to it. The item and the slot are made up.
 */
function tileSample(
  face: TileFace,
  selected: boolean,
  emptyReason: string | null,
) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(TILE_NOT_APPLYING.error);
    if (state === "loading") return reason(TILE_NOT_APPLYING.loading);
    if (state === "empty" && emptyReason !== null) return reason(emptyReason);
    return (
      <Forced state={state}>
        <ReactButton
          kind="tile"
          variant="slot"
          tile={face}
          selected={selected}
          disabled={state === "disabled"}
        />
      </Forced>
    );
  };
}

/** Why a state does not apply to an item tile, as the page states it (D-503). */
const ITEM_TILE_NOT_APPLYING = {
  empty:
    "Nie dotyczy: kafel jest jednym przedmiotem, nie listą; siatka bez przedmiotów nie ma kafli (D-503).",
  loading:
    "Nie dotyczy: kafel nie czeka na serwer, a kontrolka tego rodzaju nie ma tekstu oczekiwania (D-503).",
};

/**
 * An item tile of the chest in each state, with its count or without one, and with its details open or
 * shut. The item is made up; its count stands in the corner, and the tile names it for a reader of the
 * screen as the screen does, „{nazwa}: {n}”.
 */
function itemTileSample(count: string | undefined, expanded: boolean) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.buttonError);
    if (state === "empty") return reason(ITEM_TILE_NOT_APPLYING.empty);
    if (state === "loading") return reason(ITEM_TILE_NOT_APPLYING.loading);
    return (
      <Forced state={state}>
        <ReactButton
          kind="item-tile"
          icon={TILE_ICON}
          title={ITEM_NAME}
          label={count === undefined ? ITEM_NAME : `${ITEM_NAME}: ${count}`}
          count={count}
          expanded={expanded}
          disabled={state === "disabled"}
        />
      </Forced>
    );
  };
}

/**
 * Why a state does not apply to a tile of a thing, as the page states it (D-535). The
 * kind takes no disabled flag, so no state of the game can disable it.
 */
const THING_TILE_NOT_APPLYING = {
  error: "Nie dotyczy: kafel rzeczy nie ma wpisu, który mógłby być błędny.",
  empty:
    "Nie dotyczy: kafel jest jedną rzeczą, nie listą; siatka bez rzeczy nie ma kafli (D-535).",
  disabled:
    "Nie dotyczy: kafla rzeczy nie da się wyłączyć, bo ten rodzaj przycisku nie przyjmuje wyłączenia (D-535).",
  loading:
    "Nie dotyczy: kafel rzeczy nie czeka na serwer, a kontrolka tego rodzaju nie ma tekstu oczekiwania (D-535).",
};

/**
 * A tile of a thing in each state it can take, open or shut, with the plaque „nowe” or without it. The
 * tile keeps its look under the pointer (D-535), so its hover sample looks as its rest does; the name
 * and the thing are made up (D-45).
 */
function thingTileSample(isNew: boolean, expanded: boolean) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(THING_TILE_NOT_APPLYING.error);
    if (state === "empty") return reason(THING_TILE_NOT_APPLYING.empty);
    if (state === "disabled") return reason(THING_TILE_NOT_APPLYING.disabled);
    if (state === "loading") return reason(THING_TILE_NOT_APPLYING.loading);
    return (
      <Forced state={state}>
        <ReactButton
          kind="thing-tile"
          icon={TILE_ICON}
          text={THING_NAME}
          isNew={isNew}
          expanded={expanded}
        />
      </Forced>
    );
  };
}

/**
 * The explanation button in a state, the text of the plaque of the resurrection, with its explanation
 * shut or open, and with the text in `danger` where the screen marks it (D-217).
 */
function explainSample(text: string, danger: boolean, expanded: boolean) {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.buttonError);
    if (state === "empty") return reason(NOT_APPLYING.buttonEmpty);
    if (state === "loading") return reason(NOT_APPLYING.buttonLoading);
    return (
      <Forced state={state}>
        <ReactButton
          kind="explain"
          text={text}
          danger={danger}
          expanded={expanded}
          disabled={state === "disabled"}
        />
      </Forced>
    );
  };
}

/** Why a state does not apply to the sign at an edge, as the page states it. */
const EDGE_SIGN_NOT_APPLYING = {
  disabled:
    "Nie dotyczy: znak stoi tylko wtedy, gdy za krawędzią coś jest, więc nie bywa wyłączony (D-331).",
  loading:
    "Nie dotyczy: znak nie czeka na serwer, a kontrolka tego rodzaju nie ma tekstu oczekiwania (D-44).",
};

/** The sign at an edge of a side in each state (D-44); what it says is made up. */
function edgeSignSample(side: "left" | "right") {
  return (state: State): ReactNode => {
    if (state === "error") return reason(NOT_APPLYING.buttonError);
    if (state === "empty") return reason(NOT_APPLYING.buttonEmpty);
    if (state === "loading") return reason(EDGE_SIGN_NOT_APPLYING.loading);
    if (state === "disabled") return reason(EDGE_SIGN_NOT_APPLYING.disabled);
    return (
      <Forced state={state}>
        <ReactButton
          kind="edge-sign"
          side={side}
          icon={SOMEBODY_ICON.icon}
          label="Przewiń: przykładowy przedmiot"
        />
      </Forced>
    );
  };
}

/** The made-up item of the chest samples, its name and its icon. */
const ITEM_NAME = "Przykładowy przedmiot";
const ITEM_TILE: TileFace = {
  icon: TILE_ICON,
  name: "Ręka główna: przykładowy przedmiot",
};
const SLOT_TILE: TileFace = { slotName: "Ręka główna" };

/** The made-up thing of the tile samples of a thing: its name, its icon the first resource's. */
const THING_NAME = "Przykładowa rzecz";

export const TILE_KIND_CONTROLS: readonly (readonly [
  string,
  (state: State) => ReactNode,
])[] = [
  [
    "Kafelek z przedmiotem",
    tileSample(ITEM_TILE, false, TILE_NOT_APPLYING.emptyItem),
  ],
  [
    "Kafelek z przedmiotem wybrany",
    tileSample(ITEM_TILE, true, TILE_NOT_APPLYING.emptyItem),
  ],
  ["Kafelek pustego miejsca", tileSample(SLOT_TILE, false, null)],
  ["Kafelek pustego miejsca wybrany", tileSample(SLOT_TILE, true, null)],
  ["Kafel przedmiotu", itemTileSample("3", false)],
  ["Kafel przedmiotu otwarty", itemTileSample("3", true)],
  ["Kafel przedmiotu bez liczby", itemTileSample(undefined, false)],
  ["Kafel rzeczy", thingTileSample(false, false)],
  ["Kafel rzeczy otwarty", thingTileSample(false, true)],
  ["Kafel rzeczy nowe", thingTileSample(true, false)],
  ["Kafel rzeczy nowe otwarty", thingTileSample(true, true)],
  ["Przycisk objaśnienia", explainSample("♥ Wskrzeszenia 3 z 3", false, false)],
  [
    "Przycisk objaśnienia otwarty",
    explainSample("♥ Wskrzeszenia 3 z 3", false, true),
  ],
  [
    "Przycisk objaśnienia bez użyć",
    explainSample("♥ Wskrzeszenia 0 z 3", true, false),
  ],
  ["Znak przy lewej krawędzi", edgeSignSample("left")],
  ["Znak przy prawej krawędzi", edgeSignSample("right")],
];
