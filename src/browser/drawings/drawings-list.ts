/**
 * What the drawings page shows (D-600): a pure function of the data the scene draws from and of the
 * variants found, which returns the groups of the page, each with its rows, their cells and the crop of the
 * group, and the outfits and the weapons the characters can be shown with. It knows no character, creature,
 * spell or thing by name, so whatever the data give appears by itself. Nothing runs when the module is
 * imported.
 */
import { ACTIONS } from "../sim/data/actions.js";
import { ARCHETYPES } from "../sim/data/archetypes.js";
import { CAMPFIRE } from "../sim/data/campfire.js";
import {
  CREATURE_MOVEMENTS,
  CREATURE_POSES,
} from "../sim/data/creature-movements.js";
import { CREATURES, MOVE_KINDS } from "../sim/data/creatures.js";
import { FED_GROUPS, FED_PEOPLE } from "../sim/data/fed-people.js";
import type { FedPersonDef } from "../sim/data/fed-people.js";
import {
  DEFENCE_SIGNS,
  EFFECT_SIGNS,
  MOVE_SIGNS,
  SPELL_PICTURES,
} from "../sim/data/fight-effects.js";
import { ARCHETYPE_FIGURES } from "../sim/data/figures.js";
import type { Figure } from "../sim/data/figures.js";
import { FURNACE } from "../sim/data/furnace.js";
import type { GearPlace } from "../sim/data/gear.js";
import { WEAPON_THINGS } from "../sim/data/held-things.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { MAPS } from "../sim/data/maps.js";
import type { MapDef } from "../sim/data/map-defs.js";
import { DOING_KINDS } from "../sim/data/movements.js";
import { RESOURCES } from "../sim/data/resources.js";
import {
  SCENE,
  SCENE_CREATURES,
  SCENE_DUST,
  SCENE_FED,
  SCENE_FIGHT,
  SCENE_FIRE,
  SCENE_FURNACE,
  SCENE_MAGES,
  SCENE_PROPS,
} from "../sim/data/scene.js";
import type {
  SceneLayerColumns,
  SceneLowFlame,
  ScenePicture,
  SceneSpot,
} from "../sim/data/scene.js";
import { SCENE_KINDS, SCENE_LAYOUTS } from "../sim/data/scene-landscape.js";
import type { SceneKind, SceneLayout } from "../sim/data/scene-landscape.js";
import { ARCHETYPE_LAYERS, WORN_PLACES } from "../sim/data/worn-things.js";
import type { WornPlace } from "../sim/data/worn-things.js";
import { mapLandscape } from "../view/map-landscape.js";
import type { LandscapeTables } from "../view/map-landscape.js";
import type { SceneHour } from "../view/scene-look.js";
import { GAME_MOVEMENTS } from "../view/scene-movement.js";
import { onceByFile } from "../view/scene-pictures.js";
import { spriteOf } from "../view/scene-sprite.js";
import type { SceneSprite } from "../view/scene-sprite.js";
import type { SceneMark } from "../view/scene-thing.js";
import type { StageLandscape } from "../view/stage.js";
import type { dressOf } from "../view/worn-layers.js";
import {
  clipCell,
  creatureRows,
  heldRows,
  signRows,
  spellRows,
} from "./clip-rows.js";
import type { ClipData, ClipDrawing, ClipRow } from "./clip-rows.js";
import {
  movementRows,
  picturesOfWardrobe,
  wardrobeOf,
} from "./movement-rows.js";
import type {
  MovementDrawing,
  MovementRowsData,
  Wardrobe,
} from "./movement-rows.js";

export type DrawingKind = "characters" | "creatures" | "things" | "landscapes";

/** One PNG of a variant: its name without `.png`, its address from the page and the size of a frame. */
export type VariantFile = {
  part: string;
  address: string;
  width: number;
  height: number;
  frames: number;
};

export type Variant = {
  kind: DrawingKind;
  identifier: string;
  label: string;
  /** Of a creature alone: rows of the scene from the ground line down to its frame's lower edge. */
  sink?: number;
  files: readonly VariantFile[];
};

type Sheets = Readonly<Record<string, ScenePicture>>;
/**
 * The motions of a figure, each a sheet, as a creature's are, or the columns it takes in the frames
 * pictures of its layers, as a character's are.
 */
type FigureMotions = Readonly<Record<string, ScenePicture | SceneLayerColumns>>;
type Named = Readonly<Record<string, { name: string }>>;

/** The data the scene draws from and the names it gives what it draws. */
export type DrawingsData = Omit<MovementRowsData, "names"> &
  Omit<ClipData, "names" | "things"> & {
    characters: Readonly<Record<string, FigureMotions>>;
    creatures: Readonly<Record<string, Sheets>>;
    sinks: Readonly<Record<string, number>>;
    props: Readonly<Record<string, Pick<SceneSpot, "picture" | "place">>>;
    fire: Pick<SceneSpot, "picture" | "place"> & { low: SceneLowFlame };
    furnace: Pick<SceneSpot, "picture" | "place">;
    fed: {
      /** The log, which stands with those of the group it names alone. */
      log: Pick<SceneSpot, "picture" | "place"> & { group: string };
      people: Readonly<Record<string, Pick<SceneSpot, "picture" | "place">>>;
      frames: { fed: number; hungry: number };
    };
    dust: ScenePicture;
    kinds: Readonly<Partial<Record<string, SceneKind>>>;
    layouts: Readonly<Partial<Record<string, SceneLayout>>>;
    maps: Readonly<
      Record<
        string,
        Pick<MapDef, "name" | "kind" | "layout" | "time" | "weather">
      >
    >;
    names: {
      characters: Named;
      creatures: Named;
      resources: Named;
      items: Readonly<
        Record<
          string,
          ClipData["names"]["items"][string] & { fits?: GearPlace }
        >
      >;
      doings: Named;
      campfire: { name: string; extinguished: { name: string } };
      furnace: { name: string };
      fedGroups: Named;
      fedPeople: Readonly<
        Record<
          string,
          Pick<FedPersonDef, "name" | "gender" | "hungry" | "group">
        >
      >;
    };
  };

export const GAME_DRAWINGS: DrawingsData = {
  characters: SCENE_MAGES,
  creatures: SCENE_CREATURES,
  sinks: SCENE_FIGHT.sink,
  props: SCENE_PROPS,
  fire: SCENE_FIRE,
  furnace: SCENE_FURNACE,
  fed: SCENE_FED,
  dust: SCENE_DUST,
  kinds: SCENE_KINDS,
  layouts: SCENE_LAYOUTS,
  maps: MAPS,
  ...GAME_MOVEMENTS,
  figures: ARCHETYPE_FIGURES,
  layers: ARCHETYPE_LAYERS,
  poses: CREATURE_POSES,
  creatureMovements: CREATURE_MOVEMENTS,
  spells: SPELL_PICTURES,
  signs: { ...EFFECT_SIGNS, ...MOVE_SIGNS, ...DEFENCE_SIGNS },
  actions: ACTIONS,
  names: {
    characters: ARCHETYPES,
    creatures: CREATURES,
    resources: RESOURCES,
    items: ITEMS,
    doings: DOING_KINDS,
    campfire: CAMPFIRE,
    furnace: FURNACE,
    fedGroups: FED_GROUPS,
    fedPeople: FED_PEOPLE,
  },
};

/** A sheet placed in the scene: its left edge and the line it ends on, in the scene's pixels. */
export type SpriteDrawing = {
  kind: "sprite";
  picture: SceneSprite;
  x: number;
  y: number;
  grey: boolean;
  /** Stands on its first frame although its sheet holds more, as the extinguished fire does. */
  still: boolean;
  mark?: SceneMark;
};

/** A ready motion of a character as a figure of layers, in the outfit the page has chosen. */
export type ReadyDrawing = {
  kind: "ready";
  figure: Pick<Figure, "frame" | "sink">;
  wardrobe: Wardrobe;
  columns: SceneLayerColumns;
  /** The left edge of the figure's frame and the line it ends on, in the scene's pixels. */
  x: number;
  y: number;
  grey: boolean;
};

/** What a map gives the stage: its landscape and the hour that lights it (D-620). */
export type MapScene = { landscape: StageLandscape; hour: SceneHour };

export type LandscapeDrawing = MapScene & { kind: "landscape" };

/** A picture of a drawing: the `href` the scene's code asks for and the address the page loads. */
export type PictureLoad = { href: string; address: string };

/** A drawing under its label, or the gap a variant leaves, naming the files that are missing. */
export type DrawingCell = { label: string } & (
  | {
      drawing:
        | SpriteDrawing
        | ReadyDrawing
        | LandscapeDrawing
        | MovementDrawing
        | ClipDrawing;
      loads: readonly PictureLoad[];
    }
  | { missing: readonly string[] }
);

/**
 * One motion of a figure, one movement of a character or a creature, one state of a thing, one picture
 * of a fight, one weapon or one background: the present drawing first. `kind` is
 * the kind of the group it belongs to, since a creature and a character share their motions' names and
 * not their tempos (D-600).
 */
export type DrawingRow = {
  kind: DrawingKind;
  key: string;
  label: string;
  cells: DrawingCell[];
};

/** The part of the frame a group is shown in, in the scene's pixels. */
export type Crop = { x: number; y: number; width: number; height: number };

/** One character, creature, thing, table of a fight or background with its variants. */
export type DrawingGroup = {
  kind: DrawingKind;
  identifier: string;
  label: string;
  crop: Crop;
  rows: DrawingRow[];
};

const PRESENT_LABEL = "obecny";
const DUST_LABEL = "pył";
/** How far above the ground line the dust of the page stands, so that its scraps clear the line. */
const DUST_UP = 3;
const MOTION_LABELS: Readonly<Record<string, string>> = {
  idle: "postój",
  run: "bieg",
  bite: "gryzienie",
  death: "śmierć",
};
/** The names of the signs of what a creature announces, which no action leaves. */
const ANNOUNCED_LABELS: Readonly<Record<string, string>> = {
  blow: MOVE_KINDS.blow.label,
  strongBlow: MOVE_KINDS.strongBlow.label,
  dodge: "unik",
  counterattack: "kontratak",
};
const FLAME_LABELS = { full: "pełny płomień", low: "mały płomień" };
/** The frames of the furnace's picture, in the order the file holds them. */
const FURNACE_LABELS = ["zimny", "płonie"];
const LOG_LABEL = "pień";
/** The word for one of those fed who is not hungry; the data hold only the word of hunger. */
const FED_WORDS = {
  masculine: "najedzony",
  feminine: "najedzona",
  neuter: "najedzone",
};

/** The column of the middle of the waiting mage's frame, where a figure and the dust stand. */
const MIDDLE = SCENE.clearingX + SCENE.mageMiddle;
const CROP = { width: 160, height: 104, margin: 8 };
const FRAME_CROP: Crop = {
  x: 0,
  y: 0,
  width: SCENE.width,
  height: SCENE.height,
};

const own = <Value>(
  record: Readonly<Record<string, Value>>,
  key: string,
): Value | undefined => (Object.hasOwn(record, key) ? record[key] : undefined);

/** What the sheets and the figures of a row cover: each from its left edge and the line it ends on. */
function boxesOf({ cells }: DrawingRow) {
  return cells.flatMap((cell) => {
    if (!("drawing" in cell)) return [];
    const { drawing } = cell;
    if (drawing.kind === "sprite") {
      const { x, y, picture } = drawing;
      return [{ x, y, width: picture.width, height: picture.height }];
    }
    if (drawing.kind === "ready")
      return [{ x: drawing.x, y: drawing.y, ...drawing.figure.frame }];
    if (drawing.kind === "movement")
      return drawing.stands.map(({ x, y }) => ({
        x,
        y,
        ...drawing.figure.frame,
      }));
    if (drawing.kind === "clip")
      return drawing.clip.images.flatMap(({ sprites }) =>
        sprites.map(({ x, y, picture }) => ({
          x,
          y,
          width: picture.width,
          height: picture.height,
        })),
      );
    return [];
  });
}

/**
 * The crop of a group around the middle of its drawing: 160 × 104 down to the frame's lower edge,
 * grown where a drawing with its margin does not fit, and moved only as far as the frame's edge asks.
 */
function cropOf(middle: number, rows: readonly DrawingRow[]): Crop {
  let half = CROP.width / 2;
  let top = SCENE.height - CROP.height;
  for (const { x, y, width, height } of rows.flatMap(boxesOf)) {
    half = Math.max(
      half,
      Math.ceil(middle - (x - CROP.margin)),
      Math.ceil(x + width + CROP.margin - middle),
    );
    top = Math.max(0, Math.min(top, y - height - CROP.margin));
  }
  const width = Math.min(SCENE.width, 2 * half);
  const x = Math.min(
    SCENE.width - width,
    Math.max(0, Math.floor(middle - half)),
  );
  return { x, y: top, width, height: SCENE.height - top };
}

/** The variants of one thing of the game, in the order of their labels. */
function variantsOf(
  variants: readonly Variant[],
  kind: DrawingKind,
  identifier: string,
): Variant[] {
  return variants
    .filter((each) => each.kind === kind && each.identifier === identifier)
    .sort((a, b) => a.label.localeCompare(b.label, "en", { numeric: true }));
}

const fileOf = (variant: Variant, part: string): VariantFile | undefined =>
  variant.files.find((file) => file.part === part);

const gap = (variant: Variant, parts: readonly string[]): DrawingCell => ({
  label: variant.label,
  missing: parts.map((part) => `${part}.png`),
});

/** How one sheet is placed: the column of its middle, the line it ends on and how it is drawn. */
type Stands = {
  middle: number;
  line: number;
  grey?: boolean;
  still?: boolean;
  mark?: SceneMark;
};

function spriteCell(
  label: string,
  picture: SceneSprite,
  { middle, line, grey = false, still = false, mark }: Stands,
): DrawingCell {
  return {
    label,
    drawing: {
      kind: "sprite",
      picture,
      x: Math.floor(middle - picture.width / 2),
      y: line,
      grey,
      still,
      mark,
    },
    loads: [{ href: picture.href, address: picture.href }],
  };
}

/** In the place of each variant that part of its drawing, or the gap it leaves. */
function variantCells(
  variants: readonly Variant[],
  part: string,
  stands: (variant: Variant) => Stands,
): DrawingCell[] {
  return variants.map((variant) => {
    const file = fileOf(variant, part);
    if (file === undefined) return gap(variant, [part]);
    const { address: href, width, height, frames } = file;
    return spriteCell(
      variant.label,
      { href, width, height, frames },
      stands(variant),
    );
  });
}

/** The present sheet and, in the same place, that part of every variant or the gap it leaves. */
function cellsOf(
  present: ScenePicture,
  variants: readonly Variant[],
  part: string,
  stands: (variant: Variant | null) => Stands,
): DrawingCell[] {
  return [
    spriteCell(PRESENT_LABEL, spriteOf(present), stands(null)),
    ...variantCells(variants, part, stands),
  ];
}

/**
 * The present figure of a character in a ready motion, dressed in the chosen outfit, so it loads every
 * layer. A character the data give no figure or no layers has the gap instead.
 */
function readyCell(
  data: DrawingsData,
  character: string,
  columns: SceneLayerColumns,
  { middle, line, grey = false }: Stands,
): DrawingCell {
  const figure = own(data.figures, character);
  const wardrobe = wardrobeOf(data.layers, character);
  if (figure === undefined || wardrobe === undefined)
    return { label: PRESENT_LABEL, missing: ["warstwy"] };
  return {
    label: PRESENT_LABEL,
    drawing: {
      kind: "ready",
      figure,
      wardrobe,
      columns,
      x: Math.floor(middle - figure.frame.width / 2),
      y: line + figure.sink,
      grey,
    },
    loads: onceByFile(picturesOfWardrobe(wardrobe, "frames")).map((picture) => {
      const { href } = spriteOf(picture);
      return { href, address: href };
    }),
  };
}

/**
 * A character or a creature: a row for each motion of its present drawing, and after them the rows of
 * its movements: the described ones of a character, or the creature's own.
 */
function figureGroup(
  kind: "characters" | "creatures",
  identifier: string,
  sheets: FigureMotions,
  data: DrawingsData,
  variants: readonly Variant[],
): DrawingGroup {
  const found = variantsOf(variants, kind, identifier);
  const sink = (variant: Variant | null) =>
    kind === "characters"
      ? 0
      : variant === null
        ? (own(data.sinks, identifier) ?? 0)
        : (variant.sink ?? 0);
  const sheetRows: DrawingRow[] = Object.entries(sheets).map(
    ([motion, present]) => {
      const stands = (variant: Variant | null) => ({
        middle: MIDDLE,
        line: SCENE.groundLine + sink(variant),
        // The death of a character is grey; the fallen creature is not, as in the scene.
        grey: kind === "characters" && motion === "death",
      });
      return {
        kind,
        key: motion,
        label: own(MOTION_LABELS, motion) ?? motion,
        cells:
          "file" in present
            ? cellsOf(present, found, motion, stands)
            : [
                readyCell(data, identifier, present, stands(null)),
                ...variantCells(found, motion, stands),
              ],
      };
    },
  );
  const labels = found.map((variant) => variant.label);
  const stands = { middle: MIDDLE, line: SCENE.groundLine };
  const movements =
    kind === "characters"
      ? movementRows(data, identifier, labels, stands)
      : creatureRows(data, identifier, found);
  const rows = [...sheetRows, ...movements.map((row) => ({ kind, ...row }))];
  return {
    kind,
    identifier,
    label: own(data.names[kind], identifier)?.name ?? identifier,
    crop: cropOf(MIDDLE, rows),
    rows,
  };
}

function thingGroup(
  identifier: string,
  label: string,
  middle: number,
  rows: DrawingRow[],
): DrawingGroup {
  return {
    kind: "things",
    identifier,
    label,
    crop: cropOf(middle, rows),
    rows,
  };
}

/** A prop has one state, which stands where the data put the present picture. */
function propGroup(
  identifier: string,
  { picture, place }: DrawingsData["props"][string],
  data: DrawingsData,
  variants: readonly Variant[],
): DrawingGroup {
  const label = own(data.names.resources, identifier)?.name ?? identifier;
  const middle = place.x + picture.width / 2;
  const cells = cellsOf(
    picture,
    variantsOf(variants, "things", identifier),
    "picture",
    () => ({ middle, line: place.y }),
  );
  return thingGroup(identifier, label, middle, [
    { kind: "things", key: "picture", label, cells },
  ]);
}

/** The campfire: its full flame, its small one and, grey from the full sheet, the extinguished fire. */
function fireGroup(
  { fire, names }: DrawingsData,
  variants: readonly Variant[],
): DrawingGroup {
  const found = variantsOf(variants, "things", "campfire");
  const middle = fire.place.x + fire.picture.width / 2;
  const row = (
    key: string,
    label: string,
    part: "full" | "low",
    picture: ScenePicture,
    look: Omit<Stands, "middle" | "line">,
  ): DrawingRow => ({
    kind: "things",
    key,
    label,
    cells: cellsOf(picture, found, part, () => ({
      middle: fire.place.x + picture.width / 2,
      line: fire.place.y,
      ...look,
    })),
  });
  return thingGroup("campfire", names.campfire.name, middle, [
    row("full", FLAME_LABELS.full, "full", fire.picture, {
      mark: "full-flame",
    }),
    row("low", FLAME_LABELS.low, "low", fire.low.picture, {
      mark: "small-flame",
    }),
    row(
      "extinguished",
      names.campfire.extinguished.name,
      "full",
      fire.picture,
      {
        grey: true,
        still: true,
        mark: "full-flame",
      },
    ),
  ]);
}

/** A row of one frame of a picture, standing still where the scene draws it. */
function frameRow(
  key: string,
  label: string,
  { picture, place }: Pick<SceneSpot, "picture" | "place">,
  frame: number,
  look: { ownLight?: true } = {},
): DrawingRow {
  const sprite = {
    picture: spriteOf(picture),
    frame,
    x: place.x,
    y: place.y,
    faces: "right" as const,
    mirrored: false,
    ...look,
  };
  const cell = clipCell(PRESENT_LABEL, {
    images: [{ sprites: [sprite] }],
    beatMs: 1,
    repeats: false,
    still: 0,
  });
  return { kind: "things", key, label, cells: [cell] };
}

/** The furnace: its cold frame and its burning one. */
function furnaceGroup({ furnace, names }: DrawingsData): DrawingGroup {
  const rows = FURNACE_LABELS.map((label, frame) =>
    // The second frame is the burning one, which casts its light here as in the game (D-600).
    frameRow(
      String(frame),
      label,
      furnace,
      frame,
      frame === 1 ? { ownLight: true } : {},
    ),
  );
  const middle = furnace.place.x + furnace.picture.width / 2;
  return thingGroup("furnace", names.furnace.name, middle, rows);
}

/** A group of those fed: its log where it has one, then each of its own fed and hungry. */
function fedGroup(group: string, { fed, names }: DrawingsData): DrawingGroup {
  const { log, people, frames } = fed;
  const rows = [
    ...(log.group === group ? [frameRow("log", LOG_LABEL, log, 0)] : []),
    ...Object.entries(people).flatMap(([id, spot]) => {
      const person = names.fedPeople[id];
      if (person.group !== group) return [];
      const { name, gender, hungry } = person;
      const word = FED_WORDS[gender as keyof typeof FED_WORDS];
      return [
        frameRow(`${id}-fed`, `${name}, ${word}`, spot, frames.fed),
        frameRow(`${id}-hungry`, `${name}, ${hungry}`, spot, frames.hungry),
      ];
    }),
  ];
  // All those fed share the place of the log, so every group is cropped round its middle.
  const middle = log.place.x + log.picture.width / 2;
  return thingGroup(group, names.fedGroups[group].name, middle, rows);
}

function dustGroup(
  { dust }: DrawingsData,
  variants: readonly Variant[],
): DrawingGroup {
  const cells = cellsOf(
    dust,
    variantsOf(variants, "things", "dust"),
    "picture",
    () => ({
      middle: MIDDLE,
      line: SCENE.groundLine - DUST_UP,
      mark: "dust",
    }),
  );
  return thingGroup("dust", DUST_LABEL, MIDDLE, [
    { kind: "things", key: "picture", label: DUST_LABEL, cells },
  ]);
}

/** The pictures of a fight's own tables and the held things, a group of rows each; none where empty. */
function fightGroups(
  data: DrawingsData,
  variants: readonly Variant[],
): DrawingGroup[] {
  const groups: [string, string, ClipRow[]][] = [
    ["spells", "czary", spellRows(data)],
    [
      "signs",
      "znaki",
      signRows(data).map((row) => ({
        ...row,
        label: own(ANNOUNCED_LABELS, row.key) ?? row.label,
      })),
    ],
    [
      "weapons",
      "broń",
      heldRows(data, (name) => variantsOf(variants, "things", name)),
    ],
  ];
  return groups.flatMap(([identifier, label, rows]) => {
    if (rows.length === 0) return [];
    const kinded = rows.map((row) => ({ kind: "things" as const, ...row }));
    return [thingGroup(identifier, label, MIDDLE, kinded)];
  });
}

function landscapeCell(
  label: string,
  { landscape, hour }: MapScene,
  addressOf: (picture: ScenePicture) => string,
): DrawingCell {
  const { kind, layout } = landscape;
  const pictures = new Set([
    kind.ground,
    ...[
      ...layout.strips,
      ...layout.marks,
      ...layout.things,
      ...layout.walls,
    ].map((element) => element.picture),
  ]);
  return {
    label,
    drawing: { kind: "landscape", landscape, hour },
    loads: [...pictures].map((picture) => ({
      href: spriteOf(picture).href,
      address: addressOf(picture),
    })),
  };
}

/**
 * A variant of a landscape: the present layout on the present ground, in the light of the map that
 * gives the layout, each of its elements with the variant's picture. That picture names the variant's
 * address as its file, so the scene's code asks for it under `/sprites/`, and the cell's loads say
 * where it is.
 */
function variantLandscapeCell(
  { landscape: { kind, layout }, hour }: MapScene,
  variant: Variant,
): DrawingCell {
  const swapped = new Map<string, ScenePicture>();
  const missing: string[] = [];
  for (const [key, { file }] of Object.entries(kind.pictures)) {
    const found = fileOf(variant, key);
    if (found === undefined) {
      missing.push(key);
      continue;
    }
    const { address, width, height, frames } = found;
    swapped.set(file, { file: address, width, height, frames });
  }
  if (missing.length > 0) return gap(variant, missing);
  const redrawn = <Element extends { picture: ScenePicture }>(
    elements: readonly Element[],
  ): Element[] =>
    elements.map((element) => ({
      ...element,
      picture: swapped.get(element.picture.file) ?? element.picture,
    }));
  return landscapeCell(
    variant.label,
    {
      hour,
      landscape: {
        kind,
        layout: {
          ...layout,
          strips: redrawn(layout.strips),
          marks: redrawn(layout.marks),
          things: redrawn(layout.things),
          walls: redrawn(layout.walls),
        },
      },
    },
    (picture) =>
      picture === kind.ground ? spriteOf(picture).href : picture.file,
  );
}

/** A map whose place is drawn: its key and name in the data and what it gives the stage. */
export type DrawnMap = MapScene & { key: string; name: string };

/**
 * The maps whose kind and layout are both in the tables, in the order of the data; a map without them
 * is left out. The game's own tables hold every kind and layout, so only tables made up for a test
 * leave a map out.
 */
export function drawnMaps({ kinds, layouts, maps }: DrawingsData): DrawnMap[] {
  // Partial only so that a map left out can be told; the maps taken are those the tables hold.
  const tables = { kinds, layouts } as LandscapeTables;
  return Object.entries(maps).flatMap(([key, map]) => {
    if (!own(kinds, map.kind) || !own(layouts, map.layout)) return [];
    const { name, time, weather } = map;
    const landscape = mapLandscape(map, tables);
    return [{ key, name, landscape, hour: { time, weather } }];
  });
}

/**
 * The backgrounds of one kind of place: a cell for each of its maps whose layout is drawn, in the
 * order of the data, then the variants, each in the layout of the first of those maps. A background
 * is shown in the whole frame: its elements and ground reach from edge to edge.
 */
function landscapeGroup(
  identifier: string,
  kind: SceneKind,
  data: DrawingsData,
  variants: readonly Variant[],
): DrawingGroup {
  const drawn = drawnMaps(data).filter(
    ({ landscape }) => landscape.kind === kind,
  );
  const cells = drawn.map((map) =>
    landscapeCell(map.name, map, (picture) => spriteOf(picture).href),
  );
  const [first] = drawn;
  if (first !== undefined)
    cells.push(
      ...variantsOf(variants, "landscapes", identifier).map((variant) =>
        variantLandscapeCell(first, variant),
      ),
    );
  return {
    kind: "landscapes",
    identifier,
    label: kind.name,
    crop: FRAME_CROP,
    rows: [{ kind: "landscapes", key: identifier, label: kind.name, cells }],
  };
}

/** The groups of the page: the characters, the creatures, the things and the backgrounds. */
export function drawingsList(
  data: DrawingsData,
  variants: readonly Variant[],
): DrawingGroup[] {
  return [
    ...Object.entries(data.characters).map(([identifier, sheets]) =>
      figureGroup("characters", identifier, sheets, data, variants),
    ),
    ...Object.entries(data.creatures).map(([identifier, sheets]) =>
      figureGroup("creatures", identifier, sheets, data, variants),
    ),
    ...Object.entries(data.props).map(([identifier, prop]) =>
      propGroup(identifier, prop, data, variants),
    ),
    fireGroup(data, variants),
    furnaceGroup(data),
    ...Object.keys(data.names.fedGroups).map((group) => fedGroup(group, data)),
    dustGroup(data, variants),
    ...fightGroups(data, variants),
    ...Object.entries(data.kinds).flatMap(([identifier, kind]) =>
      kind === undefined
        ? []
        : [landscapeGroup(identifier, kind, data, variants)],
    ),
  ];
}

/** The items the characters wear and wield, as the view shows them. */
export type OutfitGear = NonNullable<Parameters<typeof dressOf>[1]>;

/** One choice of the weapon in the hand of all characters; an empty hand where null. */
export type WeaponChoice = {
  key: string;
  label: string;
  item: OutfitGear["mainHand"];
};

/** The weapons to choose from: none and each one the data hold a picture of in the hand. */
export function weaponsOf({ names }: DrawingsData): WeaponChoice[] {
  return [
    { key: "none", label: "bez broni", item: null },
    ...(Object.keys(WEAPON_THINGS) as ItemId[]).map((id) => ({
      key: id,
      label: own(names.items, id)?.name ?? id,
      item: id,
    })),
  ];
}

/** One choice of the outfit of all characters. */
export type Outfit = { key: string; label: string; gear: OutfitGear | null };

const STARTING_OUTFIT: Outfit = {
  key: "start",
  label: "ubranie startowe",
  gear: null,
};

/**
 * The outfits to choose from: the starting clothes, each worn item alone and one full outfit for each
 * item of the torso, with the first item of every other place. An item is offered where a character has
 * layers for it, in the order of the data.
 */
export function outfitsOf({ layers, names }: DrawingsData): Outfit[] {
  const drawn = Object.values(layers).flatMap((each) =>
    Object.keys(each?.worn ?? {}),
  );
  const items = Object.entries(names.items).flatMap(([id, { name, fits }]) =>
    fits !== undefined && Object.hasOwn(WORN_PLACES, fits) && drawn.includes(id)
      ? [{ id, name, place: fits as WornPlace }]
      : [],
  );
  const firsts = new Map<WornPlace, string>();
  for (const { place, id } of items)
    if (!firsts.has(place)) firsts.set(place, id);
  // The ids are those of the items' table, which the gear holds.
  const gearOf = (worn: Iterable<[WornPlace, string]>) =>
    Object.fromEntries(worn) as OutfitGear;
  return [
    STARTING_OUTFIT,
    ...items.map(({ id, name, place }) => ({
      key: `item:${id}`,
      label: name,
      gear: gearOf([[place, id]]),
    })),
    ...items
      .filter(({ place }) => place === "torso")
      .map(({ id, name }) => ({
        key: `full:${id}`,
        label: `komplet: ${name}`,
        gear: gearOf(new Map([...firsts, ["torso", id]])),
      })),
  ];
}
