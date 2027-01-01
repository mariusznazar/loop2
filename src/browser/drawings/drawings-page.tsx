/**
 * The drawings page (D-600): the choice of the map, of the streak and of the outfit and the weapon of the
 * characters at the top, and under it every drawing of the list, by kind. The page loads the pictures,
 * gives them to the drawing unit and tells it each choice; what the unit draws on, the opener of the stage
 * and the loading of a picture come in as arguments. Nothing runs when the module is imported.
 */
import { useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ReactJoinedSwitch } from "../view/controls/react-joined-switch.js";
import { ReactSelectList } from "../view/controls/react-select-list.js";
import { errorWords } from "../view/last-resort.js";
import type { StagePictures } from "../view/stage.js";
import { DrawingGroupView } from "./drawing-rows.js";
import { DrawingsFoot } from "./drawings-foot.js";
import { createDrawingUnit } from "./drawing-unit.js";
import type {
  DrawingChoice,
  DrawingNews,
  DrawingUnit,
  DrawingUnitDeps,
} from "./drawing-unit.js";
import { drawingsList, drawnMaps } from "./drawings-list.js";
import type {
  DrawingGroup,
  DrawingKind,
  DrawingsData,
  DrawnMap,
  Variant,
} from "./drawings-list.js";
import { outfitsOf, weaponsOf } from "./outfit-choices.js";
import type { Outfit, WeaponChoice } from "./outfit-choices.js";

export type DrawingsPageDeps = Omit<DrawingUnitDeps, "pictures" | "tell"> & {
  /** Loads one picture by its address relative to the page, ready to be drawn; rejects where it cannot. */
  loadPicture: (address: string) => Promise<HTMLImageElement>;
};

/** The kinds in the order the page shows them, each with the heading of its section. */
const KINDS: readonly (readonly [DrawingKind, string])[] = [
  ["characters", "Postacie"],
  ["creatures", "Zwierzęta"],
  ["things", "Rzeczy"],
  ["landscapes", "Tła"],
];

/** The switch of the streak, 0 or the one the map asks for; its values are shares of the warmth (D-620). */
const STREAKS = [
  { value: 0, text: "0" },
  { value: 1, text: "wymagana" },
];

/** One line of the console for each failure that leaves the drawings undrawn, as the scene's host writes. */
function writeNotDrawn(code: string, error: unknown): void {
  const { kind } = errorWords(error);
  console.error(
    `drawings-not-drawn kind=${kind} code=${code} place=drawings/drawings-page.createDrawingsPage`,
  );
}

/** Loads each picture of the groups once, under the `href` the scene's code asks for. */
async function loadPictures(
  loadPicture: DrawingsPageDeps["loadPicture"],
  groups: readonly DrawingGroup[],
): Promise<StagePictures> {
  const addresses = new Map(
    groups
      .flatMap((group) => group.rows)
      .flatMap((row) => row.cells)
      .flatMap((cell) => ("loads" in cell ? cell.loads : []))
      .map(({ href, address }) => [href, address]),
  );
  const loaded = await Promise.all(
    [...addresses].map(async ([href, address]) => {
      // The game's data name a picture from the root of its server; a copy of the page may stand below one.
      const picture = await loadPicture(address.replace(/^\//, ""));
      return [href, picture] as const;
    }),
  );
  return new Map(loaded);
}

/**
 * The unit that draws the cells, told each choice; null until the pictures are loaded. `setCannotDraw`
 * gets true while the drawings cannot be shown (no context, a failed stage, a lost context, a picture
 * that does not load) and false again once every lost context is back.
 */
function useDrawingUnit(
  deps: DrawingsPageDeps,
  groups: readonly DrawingGroup[],
  choice: DrawingChoice,
  setCannotDraw: (cannot: boolean) => void,
): DrawingUnit | null {
  // The unit is made once and told of later choices, so a new one makes no new contexts.
  const [first] = useState(choice);
  const [unit, setUnit] = useState<DrawingUnit | null>(null);
  useEffect(() => {
    let ended = false;
    let made: DrawingUnit | null = null;
    const tell = (news: DrawingNews): void => {
      if (news.kind === "failed") writeNotDrawn("scene-error", news.error);
      else if (news.kind === "lost") writeNotDrawn("context-lost", null);
      setCannotDraw(news.kind !== "regained");
    };
    void loadPictures(deps.loadPicture, groups).then(
      (pictures) => {
        if (ended) return;
        try {
          made = createDrawingUnit({ ...deps, pictures, tell }, first);
        } catch (error: unknown) {
          writeNotDrawn("scene-error", error);
          setCannotDraw(true);
          return;
        }
        setUnit(made);
      },
      (error: unknown) => {
        if (ended) return;
        writeNotDrawn("pictures-missing", error);
        setCannotDraw(true);
      },
    );
    return () => {
      ended = true;
      made?.dispose();
    };
  }, [deps, groups, first, setCannotDraw]);
  useEffect(() => {
    unit?.choose(choice);
  }, [unit, choice]);
  return unit;
}

type PageProps = {
  deps: DrawingsPageDeps;
  /** The maps to choose from; their landscapes and hours stay the same objects, which the unit compares. */
  maps: readonly DrawnMap[];
  groups: readonly DrawingGroup[];
  outfits: readonly Outfit[];
  weapons: readonly WeaponChoice[];
};

/** A choice of one of the options of a list, under its name. */
function ListChoice({
  name,
  options,
  value,
  onChoose,
}: {
  name: string;
  options: readonly (readonly [string, string])[];
  value: string;
  onChoose: (value: string) => void;
}) {
  return (
    <div className="drawings-choice">
      <span className="part-name" aria-hidden="true">
        {name}
      </span>
      <ReactSelectList
        label={name}
        options={options}
        value={value}
        onChange={(event) => onChoose(event.target.value)}
      />
    </div>
  );
}

function Page({ deps, maps, groups, outfits, weapons }: PageProps) {
  const [map, setMap] = useState(maps[0].key);
  const [warmth, setWarmth] = useState(0);
  const [outfit, setOutfit] = useState(outfits[0].key);
  const [weapon, setWeapon] = useState(weapons[0].key);
  const { landscape, hour } = maps.find(({ key }) => key === map) ?? maps[0];
  const { gear } = outfits.find(({ key }) => key === outfit) ?? outfits[0];
  const { item } = weapons.find(({ key }) => key === weapon) ?? weapons[0];
  // The unit tells what the characters show by the object itself, so it is made anew with a choice alone.
  const shown = useMemo(() => ({ ...gear, mainHand: item }), [gear, item]);
  const choice = useMemo(
    () => ({ landscape, hour, warmth, gear: shown }),
    [landscape, hour, warmth, shown],
  );
  const [cannotDraw, setCannotDraw] = useState(false);
  const unit = useDrawingUnit(deps, groups, choice, setCannotDraw);
  return (
    <>
      <h1 className="drawings-title">Przegląd rysunków</h1>
      <div className="drawings-choices">
        <ListChoice
          name="Mapa"
          options={maps.map(({ key, name }) => [key, name] as const)}
          value={map}
          onChoose={setMap}
        />
        <div className="drawings-choice">
          <span className="part-name" aria-hidden="true">
            Passa
          </span>
          <ReactJoinedSwitch
            label="Passa"
            options={STREAKS}
            value={warmth}
            onChoose={setWarmth}
          />
        </div>
        <ListChoice
          name="Ubranie"
          options={outfits.map(({ key, label }) => [key, label] as const)}
          value={outfit}
          onChoose={setOutfit}
        />
        <ListChoice
          name="Broń"
          options={weapons.map(({ key, label }) => [key, label] as const)}
          value={weapon}
          onChoose={setWeapon}
        />
      </div>
      {cannotDraw && (
        <p className="drawings-cannot" role="status">
          Rysunków nie da się teraz pokazać.
        </p>
      )}
      {/* Kept in the document while hidden, so the cells stay with the unit that draws them. */}
      {KINDS.map(([kind, heading]) => (
        <section
          key={kind}
          className="card drawings-section"
          hidden={cannotDraw}
        >
          <h2 className="section-heading">{heading}</h2>
          <div className="drawing-groups">
            {groups
              .filter((group) => group.kind === kind)
              .map((group) => (
                <DrawingGroupView
                  key={group.identifier}
                  unit={unit}
                  group={group}
                />
              ))}
          </div>
        </section>
      ))}
      <DrawingsFoot />
    </>
  );
}

export type DrawingsPage = {
  /** The page, drawn already, to put into the document. */
  element: HTMLElement;
  /** Takes the page down and gives back all it draws with. */
  dispose: () => void;
};

/** Draws the page of what the data and the variants give; the drawings come once the pictures load. */
export function createDrawingsPage(
  deps: DrawingsPageDeps,
  data: DrawingsData,
  variants: readonly Variant[],
): DrawingsPage {
  const element = document.createElement("main");
  element.className = "app-main drawings-page";
  const root = createRoot(element);
  // Made once: the unit knows a row and a cell by the object itself.
  const groups = drawingsList(data, variants);
  const maps = drawnMaps(data);
  const outfits = outfitsOf(data);
  const weapons = weaponsOf(data);
  flushSync(() => {
    root.render(<Page {...{ deps, maps, groups, outfits, weapons }} />);
  });
  return { element, dispose: () => root.unmount() };
}
