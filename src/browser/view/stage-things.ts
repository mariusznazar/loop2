/**
 * What stands in the scene on the stage: the props, the campfire, the dust, the creature, the met
 * archetype, the glow of Otulina, the character and the cloud of a scuffle, each a card with its picture.
 * They are drawn after the landscape in the order the timeline gives, with no test for depth, so no tree
 * covers any of them. A card has the place and the size the scene's pixels give it however far away it
 * stands, so its pixels stay equal (D-349).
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
import {
  SCENE,
  SCENE_DUST,
  SCENE_FIRE,
  SCENE_MAGES,
} from "../sim/data/scene.js";
import type { ScenePicture } from "../sim/data/scene.js";
import type { SceneLook } from "./scene-look.js";
import { spriteOf } from "./scene-sprite.js";
import type { SceneGlow, SceneShown, SceneThing } from "./scene-timeline.js";
import { groundPlace } from "./stage-camera.js";
import { EDGE_SETTLED, textureOf } from "./stage-landscape.js";
import { lightFromGround, replacedIn } from "./stage-light.js";
import type { StageParts } from "./stage.js";

/** The half-axes of the core of the glow of Otulina, as a share of those of its rim. */
const GLOW_CORE = 0.6;

/** The pictures of a character. A met archetype is drawn from them too, before the character. */
const CHARACTER_HREFS: ReadonlySet<string> = new Set(
  Object.values(SCENE_MAGES)
    .flatMap((sheets) => Object.values<ScenePicture>(sheets))
    .map((sheet) => spriteOf(sheet).href),
);

/** The pictures of the campfire, which have embers in them. */
const FIRE_HREFS: ReadonlySet<string> = new Set(
  [SCENE_FIRE.picture, SCENE_FIRE.low.picture].map(
    (picture) => spriteOf(picture).href,
  ),
);

/** The pictures of what throws no shadow while it is not grey: flames and dust, which let the light through. */
const SHADOWLESS_HREFS: ReadonlySet<string> = new Set([
  ...FIRE_HREFS,
  spriteOf(SCENE_DUST).href,
]);

/**
 * How many times the light that falls on them the embers of a burning fire give of their own. Without it a
 * white beard at the fire would be brighter than they are; with it they alone are bright enough to glow.
 */
const EMBER_LIGHT = 6;

type CardMaterial = MeshLambertMaterial & { map: Texture };

/** A picture ready to be drawn: its left edge and the line it ends on, in the scene's pixels. */
type Card = Pick<SceneThing, "x" | "y" | "mirrored"> & {
  width: number;
  height: number;
  geometry: PlaneGeometry;
  material: CardMaterial;
  throwsShadow: boolean;
};

export type StageThings = {
  /** Sets the cards for one instant; `pixel` is how many pixels of the canvas one pixel of the scene takes. */
  show: (shown: SceneShown, pixel: number) => void;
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

/** A card of one unit that shows one frame of a sheet, its zero in the middle of its lower edge. */
function frameGeometry(frame: number, frames: number): PlaneGeometry {
  const geometry = new PlaneGeometry(1, 1).translate(0, 0.5, 0);
  const uv = geometry.getAttribute("uv");
  for (let corner = 0; corner < uv.count; corner++)
    uv.setX(corner, (frame + uv.getX(corner)) / frames);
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

/**
 * Puts a card at its place. Its edges are rounded to whole pixels of the canvas, so a figure on its way
 * keeps equal pixels. What stands below the ground line, such as the sheet of a creature with empty rows
 * under its feet, stands in the plane of the characters and only reaches lower.
 */
function setCard(mesh: Mesh, card: Card, pixel: number): void {
  const { width, height, mirrored } = card;
  const x = Math.round(card.x * pixel) / pixel - EDGE_SETTLED;
  const y = Math.round(card.y * pixel) / pixel;
  const line = Math.min(y, SCENE.groundLine);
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

  const geometryOf = (frame: number, frames: number) =>
    kept(geometries, `${frame}/${frames}`, () => frameGeometry(frame, frames));

  function thingCard({
    picture,
    frame,
    x,
    y,
    mirrored,
    grey,
  }: SceneThing): Card {
    const { href, width, height, frames } = picture;
    const map = kept(textures, href, () => textureOf(href, pictures));
    const material = kept(materials, `${href} ${grey}`, () =>
      materialOf(map, { grey, embers: !grey && FIRE_HREFS.has(href) }),
    );
    const geometry = geometryOf(frame, frames);
    // A grey fire is out: its stones and wood shade the snow as any prop does.
    const throwsShadow = grey || !SHADOWLESS_HREFS.has(href);
    return { x, y, width, height, mirrored, geometry, material, throwsShadow };
  }

  function glowCard(glow: SceneGlow): Card {
    const { x, y, width, height } = glow;
    const key = `glow ${width}×${height}`;
    const map = kept(textures, key, () => glowTexture(glow, look.otulinaGlow));
    const material = kept(materials, key, () =>
      materialOf(map, { grey: false, embers: false }),
    );
    const geometry = geometryOf(0, 1);
    return {
      x,
      y,
      width,
      height,
      mirrored: false,
      geometry,
      material,
      throwsShadow: false,
    };
  }

  /** The cards from the lowest to the topmost, the glow right under the character. */
  function cardsOf({ things, glow }: SceneShown): Card[] {
    const cards = things.map(thingCard);
    if (glow !== null) {
      const character = things
        .map(({ picture }) => CHARACTER_HREFS.has(picture.href))
        .lastIndexOf(true);
      cards.splice(character, 0, glowCard(glow));
    }
    return cards;
  }

  return {
    show(shown, pixel) {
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
        if (card !== undefined) setCard(mesh, card, pixel);
      });
    },
    release() {
      for (const held of [textures, materials, geometries])
        for (const one of held.values()) one.dispose();
    },
  };
}
