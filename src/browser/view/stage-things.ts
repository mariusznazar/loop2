/**
 * What stands in the scene on the stage: the props, the furnace, those fed and the background
 * pictures of their group, the campfire, the dust, the creature, the met archetype, the glow of Otulina, the character, the
 * pictures of the spells, the signs of the lasting effects and the pieces of a broken weapon, each a
 * card with its picture.
 * They are drawn after the landscape in the order the timeline gives, with no test for depth, so no tree
 * covers any of them. A card has the place and the size the scene's pixels give it however far away it
 * stands, so its pixels stay equal while the camera is not closer (D-349). A figure of layers is a card for
 * each layer, all in the plane
 * of the line the figure stands on (D-711).
 */
import {
  DataTexture,
  FrontSide,
  Group,
  Mesh,
  MeshLambertMaterial,
  PlaneGeometry,
  SRGBColorSpace,
} from "three";
import type { Scene, Texture } from "three";
import type { QuarterTurns } from "../sim/data/figure-parts.js";
import { SCENE } from "../sim/data/scene.js";
import {
  USUAL_VIEW,
  placeInFrame,
  placeInScene,
  type ViewRect,
} from "./scene-closer-view.js";
import type { SceneLook } from "./scene-look.js";
import { spriteOf, type ScenePoint, type SceneSprite } from "./scene-sprite.js";
import type { SceneGlow, SceneShown } from "./scene-timeline.js";
import type { SceneFigure, SceneLayer, SceneThing } from "./scene-thing.js";
import { groundPlace } from "./stage-camera.js";
import { EDGE_SETTLED, textureOf } from "./stage-landscape.js";
import { lightFromGround, replacedIn } from "./stage-light.js";
import type { StageParts } from "./stage.js";

/** The half-axes of the core of the glow of Otulina, as a share of those of its rim. */
const GLOW_CORE = 0.6;

/**
 * How many times the light that falls on them the embers of a burning fire give of their own. Without it a light
 * part of a picture at the fire would be brighter than they are; with it they alone are bright enough to glow.
 */
const EMBER_LIGHT = 6;

/** The least opacity at which a thing throws its shadow. */
const SHADOW_FROM = 0.5;

type CardMaterial = MeshLambertMaterial & { map: Texture };

/**
 * A picture ready to be drawn: `x` and `y` are the left edge and the line of the thing it is of, in the
 * scene's pixels, and `inThing` its own left edge and the line it ends on, counted from those.
 */
type Card = Pick<SceneThing, "x" | "y" | "mirrored"> & {
  inThing: { x: number; y: number };
  width: number;
  height: number;
  geometry: PlaneGeometry;
  material: CardMaterial;
  throwsShadow: boolean;
  /** Stands in the plane of the characters, however high its lower edge is. */
  inAir?: boolean;
};

/** Where the card of a thing of one picture lies in it: nowhere else than the thing itself. */
const WHOLE = { x: 0, y: 0 };

/** The part of a cell that is all of it, in shares of the cell. */
const ALL = { left: 0, top: 0, width: 1, height: 1 };

/** A rectangle of a cell, in shares of the cell as drawn. */
type Share = typeof ALL;

export type StageThings = {
  /**
   * Sets the cards for one instant; `pixel` is how many pixels of the canvas one pixel of the frame takes,
   * and `view` the rectangle of the scene the frame shows, the whole of it without one.
   */
  show: (shown: SceneShown, pixel: number, view?: ViewRect) => void;
  /** Gives back all that is held of the graphics card. */
  release: () => void;
};

/**
 * The material of a card. With `grey`, the picture is drawn as CSS draws it under `grayscale(1)
 * brightness(0.55)` (D-316, D-322), which counts on the written values of a colour and not on its light;
 * it is done to the picture itself, before any light falls on it. One shader serves both, so the scene
 * does not wait for another to compile at the moment of a death; the embers of a burning fire are in it too.
 */
function materialOf(
  map: Texture,
  { grey, embers }: { grey: boolean; embers: boolean },
): CardMaterial {
  const material = new MeshLambertMaterial({
    map,
    transparent: true,
    // Clear pixels throw no shadow; the test takes none of the pixels of the glow.
    alphaTest: 1 / 255,
    shadowSide: FrontSide,
    // The fog begins behind the farthest thing.
    fog: false,
    depthTest: false,
    depthWrite: false,
  });
  const greyShare = { value: grey ? 1 : 0 };
  // The shader knows an ember by its plain red; the wood beside it is brown and the stones are grey.
  const emberLight = { value: embers ? EMBER_LIGHT : 0 };
  material.onBeforeCompile = (shader) => {
    lightFromGround(shader);
    shader.uniforms.greyShare = greyShare;
    shader.uniforms.emberLight = emberLight;
    const declared = replacedIn(
      shader.fragmentShader,
      "void main() {",
      "uniform float greyShare;\nuniform float emberLight;\nvoid main() {",
    );
    shader.fragmentShader = replacedIn(
      declared,
      "#include <map_fragment>",
      `#include <map_fragment>
      float greyWritten = 0.55 * dot(
        sRGBTransferOETF( diffuseColor ).rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
      diffuseColor.rgb = mix( diffuseColor.rgb,
        sRGBTransferEOTF( vec4( vec3( greyWritten ), 1.0 ) ).rgb, greyShare );
      float ember = step( 5.0 * max( diffuseColor.g, diffuseColor.b ), diffuseColor.r );
      diffuseColor.rgb *= 1.0 + emberLight * ember;`,
    );
  };
  return Object.assign(material, { map });
}

/**
 * A card of one unit that shows one frame of a sheet, or the `share` of the frame, its zero in the middle of
 * its lower edge. Frames are counted along the lines of the sheet. The frame is mirrored first and turned
 * after, by quarter turns against the clock, by which corner of the cell goes to which corner of the card,
 * so no pixel is made anew (D-711).
 */
function frameGeometry(
  frame: number,
  { frames, rows = 1 }: Pick<SceneSprite, "frames" | "rows">,
  turns: QuarterTurns,
  mirrored: boolean,
  share: Share,
): PlaneGeometry {
  const geometry = new PlaneGeometry(1, 1).translate(0, 0.5, 0);
  const uv = geometry.getAttribute("uv");
  const [column, line] = [frame % frames, Math.floor(frame / frames)];
  for (let corner = 0; corner < uv.count; corner++) {
    const right = uv.getX(corner);
    const down = 1 - uv.getY(corner);
    // The corner of the mirrored frame that this corner of the card shows, from its left and top.
    const [across, below] = [
      [right, down],
      [1 - down, right],
      [1 - right, 1 - down],
      [down, 1 - right],
    ][turns];
    const inPart = mirrored ? 1 - across : across;
    const inFrame = share.left + inPart * share.width;
    const fromTop = share.top + below * share.height;
    uv.setXY(corner, (column + inFrame) / frames, 1 - (line + fromTop) / rows);
  }
  return geometry;
}

/**
 * The glow of Otulina as a picture with one pixel for each pixel of the scene: two bands of one colour, a
 * rim that fills the box and a core in it, each an ellipse holding the pixels whose middle lies in it.
 */
function glowTexture(
  { width, height }: SceneGlow,
  { colour, coreOpacity, rimOpacity }: SceneLook["otulinaGlow"],
): DataTexture {
  const pixels = new Uint8Array(width * height * 4);
  for (let row = 0; row < height; row++)
    for (let column = 0; column < width; column++) {
      const reach = Math.hypot(
        (2 * column + 1) / width - 1,
        (2 * row + 1) / height - 1,
      );
      const opacity =
        reach <= GLOW_CORE ? coreOpacity : reach <= 1 ? rimOpacity : 0;
      pixels.set(
        [
          colour >> 16,
          (colour >> 8) & 255,
          colour & 255,
          Math.round(opacity * 255),
        ],
        (row * width + column) * 4,
      );
    }
  const texture = new DataTexture(pixels, width, height);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Where the part of a layer lies in its cell as mirrored and turned, from the left and top of that cell,
 * and its size there.
 */
function partAsSeen(
  { picture, turns, mirrored }: SceneLayer,
  { left, top, width, height }: NonNullable<SceneLayer["part"]>,
) {
  const [w, h] = [picture.width, picture.height];
  const from = mirrored ? w - left - width : left;
  const [right, under] = [w - from - width, h - top - height];
  const [x, y, across, down] = [
    [from, top, width, height],
    [top, right, height, width],
    [right, under, width, height],
    [under, from, height, width],
  ][turns];
  return { x, y, width: across, height: down };
}

/** The value under the key, made at its first use. */
function kept<Value>(
  values: Map<string, Value>,
  key: string,
  make: () => Value,
): Value {
  const found = values.get(key);
  if (found !== undefined) return found;
  const made = make();
  values.set(key, made);
  return made;
}

/** The place of the scene nearest to the given one that the view shows on a whole pixel of the canvas. */
function onWholePixel(
  place: ScenePoint,
  pixel: number,
  view: ViewRect,
): ScenePoint {
  const { x, y } = placeInFrame(place, view);
  const whole = (at: number) => Math.round(at * pixel) / pixel;
  return placeInScene({ x: whole(x), y: whole(y) }, view);
}

/**
 * Puts a card at its place. The edges of its thing are rounded to whole pixels of the canvas, so a figure
 * on its way keeps equal pixels, and the card lies whole pixels of the scene from them, so no layer of a
 * figure parts from another. What stands below the ground line, such as the sheet of a creature with empty rows
 * under its feet, stands in the plane of the characters and only reaches lower.
 */
function setCard(mesh: Mesh, card: Card, pixel: number, view: ViewRect): void {
  const { width, height, mirrored } = card;
  const whole = onWholePixel(card, pixel, view);
  const x = whole.x - EDGE_SETTLED + card.inThing.x;
  const stood = whole.y;
  const y = stood + card.inThing.y;
  const line = card.inAir
    ? SCENE.groundLine
    : Math.min(stood, SCENE.groundLine);
  const { position, perPixel } = groundPlace(x + width / 2, line);
  mesh.geometry = card.geometry;
  mesh.material = card.material;
  mesh.castShadow = card.throwsShadow;
  mesh.position.copy(position).setY((line - y) * perPixel);
  mesh.scale.set((mirrored ? -width : width) * perPixel, height * perPixel, 1);
}

/** Adds the place of the things to the scene, over its landscape; it is empty until the first `show`. */
export function addThings(
  scene: Scene,
  { pictures, look }: Pick<StageParts, "pictures" | "look">,
): StageThings {
  const group = new Group();
  group.renderOrder = 1;
  scene.add(group);
  const meshes: Mesh[] = [];
  const textures = new Map<string, Texture>();
  const materials = new Map<string, CardMaterial>();
  const geometries = new Map<string, PlaneGeometry>();

  const geometryOf = (
    frame: number,
    sheet: Pick<SceneSprite, "frames" | "rows">,
    turns: QuarterTurns = 0,
    mirrored = false,
    share: Share = ALL,
  ) => {
    const { left, top, width, height } = share;
    const { frames, rows = 1 } = sheet;
    const key = `${frame}/${frames}/${rows} ${turns} ${mirrored} ${left},${top},${width},${height}`;
    return kept(geometries, key, () =>
      frameGeometry(frame, sheet, turns, mirrored, share),
    );
  };

  function pictureMaterial(href: string, grey: boolean, embers: boolean) {
    const map = kept(textures, href, () => textureOf(href, pictures));
    return kept(materials, `${href} ${grey} ${embers}`, () =>
      materialOf(map, { grey, embers }),
    );
  }

  function thingCard({
    picture,
    frame,
    x,
    y,
    mirrored,
    grey,
    mark,
    opacity = 1,
  }: SceneThing): Card {
    const { href, width, height } = picture;
    // Only a burning flame has embers; dust and a grey fire have none.
    const embers = !grey && (mark === "full-flame" || mark === "small-flame");
    const material = pictureMaterial(href, grey, embers);
    // No other thing of the instant shares it, since every prop has a picture of its own (D-720).
    material.opacity = opacity;
    const geometry = geometryOf(frame, picture);
    // Flames and dust let the light through, and a spell and a sign are no solid things, so they throw no
    // shadow. A grey fire is out: its stones and wood shade the ground as any prop does.
    // A shadow is whole or none, so that of a prop coming or going turns where it is half visible (D-1012).
    const throwsShadow = (grey || mark === undefined) && opacity >= SHADOW_FROM;
    const inAir = mark === "spell" || mark === "sign";
    return {
      ...{ x, y, inThing: WHOLE, width, height },
      ...{ mirrored, geometry, material, throwsShadow, inAir },
    };
  }

  /** The card of a layer. Its cell is turned and mirrored by the card's picture, never by the card. */
  function layerCard(figure: SceneFigure, layer: SceneLayer): Card {
    const { picture, cell, turns } = layer;
    const part = layer.part ?? {
      ...{ left: 0, top: 0 },
      ...{ width: picture.width, height: picture.height },
    };
    const seen = partAsSeen(layer, part);
    const share = {
      left: part.left / picture.width,
      top: part.top / picture.height,
      width: part.width / picture.width,
      height: part.height / picture.height,
    };
    // The frame reaches `sink` rows below the line the figure stands on.
    const top = figure.sink - figure.height;
    return {
      x: figure.x,
      y: figure.y,
      inThing: { x: layer.x + seen.x, y: top + layer.y + seen.y + seen.height },
      width: seen.width,
      height: seen.height,
      mirrored: false,
      geometry: geometryOf(cell, picture, turns, layer.mirrored, share),
      material: pictureMaterial(spriteOf(picture).href, figure.grey, false),
      throwsShadow: true,
    };
  }

  function glowCard(glow: SceneGlow): Card {
    const { x, y, width, height } = glow;
    const key = `glow ${width}×${height}`;
    const map = kept(textures, key, () => glowTexture(glow, look.otulinaGlow));
    const material = kept(materials, key, () =>
      materialOf(map, { grey: false, embers: false }),
    );
    const geometry = geometryOf(0, { frames: 1 });
    return {
      x,
      y,
      inThing: WHOLE,
      width,
      height,
      mirrored: false,
      geometry,
      material,
      throwsShadow: false,
    };
  }

  /** The cards from the lowest to the topmost, the glow right under all those of the character. */
  function cardsOf({ things, character, glow }: SceneShown): Card[] {
    return things.flatMap((thing) => {
      const own =
        "layers" in thing
          ? thing.layers.map((layer) => layerCard(thing, layer))
          : [thingCard(thing)];
      return thing === character && glow !== null
        ? [glowCard(glow), ...own]
        : own;
    });
  }

  return {
    show(shown, pixel, view = USUAL_VIEW) {
      const cards = cardsOf(shown);
      while (meshes.length < cards.length) {
        const mesh = new Mesh();
        mesh.renderOrder = meshes.length;
        meshes.push(mesh);
        group.add(mesh);
      }
      meshes.forEach((mesh, index) => {
        const card = cards.at(index);
        mesh.visible = card !== undefined;
        if (card !== undefined) setCard(mesh, card, pixel, view);
      });
    },
    release() {
      for (const held of [textures, materials, geometries])
        for (const one of held.values()) one.dispose();
    },
  };
}
