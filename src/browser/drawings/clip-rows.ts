/**
 * The rows the drawings page gives for what a fight draws from its own tables (D-600): the movements
 * of the animals (D-834), the pictures of the spells, the signs of the effects that last (D-833) and
 * the things the hand that strikes holds. A row plays images of sprites placed in the scene, timed as a movement
 * is (D-710). It knows no creature, spell, effect or thing by name, so whatever the data give appears
 * by itself. Nothing runs when the module is imported.
 */
import type { ActionDef } from "../sim/data/actions.js";
import type { CreatureImage } from "../sim/data/creature-movements.js";
import type {
  SpellPictures,
  EffectPicture,
} from "../sim/data/fight-effects.js";
import type { Things } from "../sim/data/figures.js";
import type { TimedMovement } from "../sim/data/movements.js";
import { WIELDING_SLOT } from "../sim/data/gear.js";
import { SCENE } from "../sim/data/scene.js";
import type { ScenePicture } from "../sim/data/scene.js";
import { spriteOf } from "../view/scene-sprite.js";
import type { SceneSprite } from "../view/scene-sprite.js";

/** One sprite of an image: its left edge and the line it ends on, in the scene's pixels. */
export type ClipSprite = {
  picture: SceneSprite;
  frame: number;
  x: number;
  y: number;
  faces: "right" | "left";
  mirrored: boolean;
};

export type ClipImage = { sprites: readonly ClipSprite[]; beats?: number };

export type ClipDrawing = { kind: "clip"; clip: TimedMovement<ClipImage> };

export type ClipCell = { label: string } & (
  | {
      drawing: ClipDrawing;
      loads: readonly { href: string; address: string }[];
    }
  | { missing: readonly string[] }
);

export type ClipRow = { key: string; label: string; cells: ClipCell[] };

/** A variant of a creature or of a held thing as far as a row reads it. */
type ClipVariant = {
  label: string;
  sink?: number;
  files: readonly {
    part: string;
    address: string;
    width: number;
    height: number;
    frames: number;
  }[];
};

export type ClipData = {
  creatures: Readonly<Record<string, Readonly<Record<string, ScenePicture>>>>;
  poses: Readonly<Record<string, ScenePicture>>;
  creatureMovements: Readonly<
    Record<string, Readonly<Record<string, TimedMovement<CreatureImage>>>>
  >;
  sinks: Readonly<Record<string, number>>;
  spells: Readonly<Partial<Record<string, SpellPictures>>>;
  signs: Readonly<Record<string, EffectPicture<unknown>>>;
  actions: Readonly<Record<string, Pick<ActionDef, "label" | "combat">>>;
  things: Things;
  names: {
    items: Readonly<
      Record<string, { name: string; weapon?: unknown; fits?: string }>
    >;
  };
};

const PRESENT_LABEL = "obecny";

/** The column of the middle of the waiting mage's frame, where every clip stands. */
const MIDDLE = SCENE.clearingX + SCENE.mageMiddle;

const DOING_LABELS: Readonly<Record<string, string>> = {
  bite: "ukąszenie",
  biteHeldOff: "zatrzymane ukąszenie",
  dodge: "unik",
  hurt: "trafienie",
  lostTurn: "stracona tura",
  threat: "groźba",
  balanceLost: "utrata równowagi",
  fall: "upadek",
  runIn: "nadbiega",
  runOff: "ucieka",
  blownOff: "odrzucenie",
};

const PICTURE_LABELS = { steady: "spokojny", flash: "błysk" } as const;

/** The names of the held things that are no item, to which the data give none. */
const HELD_LABELS: Readonly<Record<string, string>> = {
  spyglass: "luneta",
  staff: "kostur",
  sack: "worek",
  hearthStone: "kamień paleniska",
  hearthRing: "krąg paleniska",
  palmFlame: "płomień na dłoni",
  fireSteel: "krzesiwo w dłoni",
  dryGrass: "sucha trawa",
  splitLog: "szczapa",
  burningBranch: "płonąca gałąź",
  tinderBranch: "gałąź z hubką",
  bowl: "miseczka",
  berryBite: "kęs jagód",
  belt: "pas",
  hammer: "młotek",
  woodBlock: "klocek",
  cordedHandle: "trzonek ze sznurem",
  cordBall: "kłębek sznura",
  hatchet: "siekierka",
  needle: "igła",
  clothPiece: "kawałek tkaniny",
  lightRibbon: "wstęga światła",
  dowsingRod: "różdżka",
  lightOrb: "kula światła",
  plainHandle: "goły trzonek",
  crowbar: "łom",
  bell: "dzwonek",
  lightHoop: "obręcz światła",
};

/** The images of a movement, of which the data give at least one. */
const nonEmpty = (images: ClipImage[]) => images as [ClipImage, ...ClipImage[]];

function clipCell(label: string, clip: TimedMovement<ClipImage>): ClipCell {
  const hrefs = new Set(
    clip.images.flatMap(({ sprites }) => sprites.map((s) => s.picture.href)),
  );
  return {
    label,
    drawing: { kind: "clip", clip },
    loads: [...hrefs].map((href) => ({ href, address: href })),
  };
}

/** A sprite that stands with its middle on the column of the clips, facing as its sheet is drawn. */
const centred = (
  picture: SceneSprite,
  frame: number,
  faces: ClipSprite["faces"] = "right",
): ClipSprite => ({
  picture,
  frame,
  x: Math.floor(MIDDLE - picture.width / 2),
  y: SCENE.groundLine,
  faces,
  mirrored: false,
});

/**
 * A movement of a creature on these sheets. The sheets of the animals face left, so a shift forward
 * goes to the left.
 */
function creatureClip(
  movement: TimedMovement<CreatureImage>,
  sheets: Readonly<Record<string, SceneSprite>>,
  sink: number,
): TimedMovement<ClipImage> {
  const images = movement.images.map(({ sheet, frame, shift, beats }) => {
    const placed = centred(sheets[sheet], frame, "left");
    const x = placed.x - (shift?.forward ?? 0);
    const y = placed.y + sink - (shift?.up ?? 0);
    return { sprites: [{ ...placed, x, y }], beats };
  });
  return { ...movement, images: nonEmpty(images) };
}

/**
 * The rows of a creature for its movements, in the order of the data. A variant draws a movement on
 * its own sheets and is a gap that names the sheets it lacks for it.
 */
export function creatureRows(
  data: ClipData,
  creature: string,
  variants: readonly ClipVariant[],
): ClipRow[] {
  if (!Object.hasOwn(data.creatureMovements, creature)) return [];
  const own: Readonly<Record<string, ScenePicture>> = {
    ...data.creatures[creature],
    ...(Object.hasOwn(data.poses, creature)
      ? { poses: data.poses[creature] }
      : {}),
  };
  const present = Object.fromEntries(
    Object.entries(own).map(([sheet, picture]) => [sheet, spriteOf(picture)]),
  );
  const sink = Object.hasOwn(data.sinks, creature) ? data.sinks[creature] : 0;
  return Object.entries(data.creatureMovements[creature]).map(
    ([doing, movement]) => {
      const used = [...new Set(movement.images.map(({ sheet }) => sheet))];
      const variantCell = (variant: ClipVariant): ClipCell => {
        const sheets: Record<string, SceneSprite> = {};
        const missing: string[] = [];
        for (const sheet of used) {
          const file = variant.files.find(({ part }) => part === sheet);
          if (file === undefined) missing.push(`${sheet}.png`);
          else {
            const { address: href, width, height, frames } = file;
            sheets[sheet] = { href, width, height, frames };
          }
        }
        return missing.length > 0
          ? { label: variant.label, missing }
          : clipCell(
              variant.label,
              creatureClip(movement, sheets, variant.sink ?? 0),
            );
      };
      return {
        key: `does-${doing}`,
        label: Object.hasOwn(DOING_LABELS, doing) ? DOING_LABELS[doing] : doing,
        cells: [
          clipCell(PRESENT_LABEL, creatureClip(movement, present, sink)),
          ...variants.map(variantCell),
        ],
      };
    },
  );
}

/** A picture of a fight in its own motion, its cells in place: where they go in a fight, the scene says. */
function effectClip(effect: EffectPicture<unknown>): TimedMovement<ClipImage> {
  const picture = spriteOf(effect.picture);
  const images = effect.images.map(({ cell, beats }) => ({
    sprites: [centred(picture, cell)],
    beats,
  }));
  return { ...effect, images: nonEmpty(images) };
}

const effectRow = (
  key: string,
  label: string,
  effect: EffectPicture<unknown>,
): ClipRow => ({
  key,
  label,
  cells: [clipCell(PRESENT_LABEL, effectClip(effect))],
});

/** A row for each of the two pictures of each spell, named by the action that casts it. */
export function spellRows({ spells, actions }: ClipData): ClipRow[] {
  return Object.entries(spells).flatMap(([id, pictures]) => {
    if (pictures === undefined) return [];
    const name = Object.hasOwn(actions, id) ? actions[id].label : id;
    return (["steady", "flash"] as const).map((each) =>
      effectRow(
        `${id}-${each}`,
        `${name} · ${PICTURE_LABELS[each]}`,
        pictures[each],
      ),
    );
  });
}

/** A row for each sign, named by the actions that leave its effect, which the data give no other name. */
export function signRows({ signs, actions }: ClipData): ClipRow[] {
  return Object.entries(signs).map(([kind, sign]) => {
    const names = Object.values(actions)
      .filter((action) => action.combat?.leaves?.kind === kind)
      .map((action) => action.label);
    return effectRow(kind, names.join(", ") || kind, sign);
  });
}

/** The name of a held thing's picture, as its variants are filed: its file name without the ending. */
const pictureName = ({ file }: ScenePicture): string =>
  file.replace(/\.png$/, "");

/** The frames of each picture of a thing a hand holds and the width of one, by its name. */
export function heldPictures({
  things,
}: Pick<ClipData, "things">): Record<
  string,
  { frames: number; width: number }
> {
  return Object.fromEntries(
    Object.values(things).flatMap((thing) =>
      thing === undefined
        ? []
        : [
            [
              pictureName(thing.picture),
              { frames: thing.picture.frames, width: thing.picture.width },
            ],
          ],
    ),
  );
}

/** The straight and the slanted drawing of a thing on one picture, side by side. */
function heldClip(
  picture: SceneSprite,
  cells: readonly number[],
): TimedMovement<ClipImage> {
  // About the middle column, a pixel apart on each side of it.
  const left = MIDDLE - (cells.length * (picture.width + 2)) / 2;
  const sprites = cells.map((cell, index) => ({
    ...centred(picture, cell),
    x: Math.floor(left + index * (picture.width + 2) + 1),
  }));
  return {
    images: nonEmpty([{ sprites }]),
    beatMs: 1,
    repeats: false,
    still: 0,
  };
}

/**
 * A row for each thing the hand that strikes holds, a weapon or not, and for each other thing whose
 * picture has a variant, so that none is read and left unshown: its straight and its slanted drawing,
 * of the game and of each variant of the picture.
 */
export function heldRows(
  { things, names }: ClipData,
  variantsOfPicture: (name: string) => readonly ClipVariant[],
): ClipRow[] {
  return Object.entries(things).flatMap(([id, thing]) => {
    if (thing === undefined) return [];
    const item = Object.hasOwn(names.items, id) ? names.items[id] : undefined;
    const struckWith =
      item?.weapon !== undefined || item?.fits === WIELDING_SLOT;
    const variants = variantsOfPicture(pictureName(thing.picture));
    if (!struckWith && variants.length === 0) return [];
    const cells = [...new Set([thing.straight.cell, thing.slanted.cell])];
    const variantCell = ({ label, files }: ClipVariant): ClipCell => {
      const file = files.find(({ part }) => part === "picture");
      if (file === undefined) return { label, missing: ["picture.png"] };
      const { address: href, width, height, frames } = file;
      return clipCell(label, heldClip({ href, width, height, frames }, cells));
    };
    const present = clipCell(
      PRESENT_LABEL,
      heldClip(spriteOf(thing.picture), cells),
    );
    return [
      {
        key: id,
        label: item?.name ?? HELD_LABELS[id] ?? id,
        cells: [present, ...variants.map(variantCell)],
      },
    ];
  });
}
