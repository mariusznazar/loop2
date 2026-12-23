/**
 * The landscape of the scene on the stage: the sky above the horizon, the ground with its repeated tile
 * of snow and the trees the stage is given. The places come from that landscape and every size from
 * `scene-depth.ts`, the same two the still picture is drawn from, so the forest does not move where the
 * scene takes that picture's place (D-552).
 */
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  FrontSide,
  Group,
  Mesh,
  MeshLambertMaterial,
  NearestFilter,
  PlaneGeometry,
  RepeatWrapping,
  SRGBColorSpace,
  Texture,
} from "three";
import type { Scene } from "three";
import { SCENE } from "../sim/data/scene.js";
import type { ScenePicture } from "../sim/data/scene.js";
import type { SceneTree } from "../sim/data/scene-landscape.js";
import { FAR_SCALE, HORIZON_LINE, snowPoint, treeSize } from "./scene-depth.js";
import { spriteOf } from "./scene-sprite.js";
import { FARTHEST_LINE, groundPlace } from "./stage-camera.js";
import { lightFromGround } from "./stage-light.js";
import type { StageParts } from "./stage.js";

/**
 * How far to the left of its place a picture stands, in the scene's pixels. A tree an odd number of
 * pixels wide has its edges in the middle of a pixel of the smaller scene, and so has any picture where
 * the screen gives a pixel of the scene no whole number of its own; there the graphics card may take
 * either neighbour. So small a move settles it, for a tree as in the still picture, and is seen nowhere
 * else.
 */
export const EDGE_SETTLED = 1 / 64;

/** The picture of a sprite's `href` as a texture whose pixels stay sharp. */
export function textureOf(
  href: string,
  pictures: StageParts["pictures"],
): Texture {
  const image = pictures.get(href);
  if (image === undefined) throw new Error(`The stage was given no ${href}.`);
  const texture = new Texture(image);
  texture.magFilter = NearestFilter;
  texture.minFilter = NearestFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * A material that covers what is drawn before it. Nothing of the landscape is tested for depth: its
 * parts are drawn from the farthest to the nearest, and what stands in the forest is drawn after them,
 * so no tree can cover it.
 */
function coverOf(texture: Texture): MeshLambertMaterial {
  return new MeshLambertMaterial({
    map: texture,
    alphaTest: 0.5,
    // A picture has no back, so its face throws the shadow.
    shadowSide: FrontSide,
    depthTest: false,
    depthWrite: false,
  });
}

/**
 * The ground as a net with a row for each line of the frame, and the pattern of the snow right at every
 * knot of it. Between the knots the graphics card spreads the pattern over the ground as it lies in the
 * world, which is right where the pattern shrinks with the distance. Where it does not, the net has a
 * column for each pixel of the scene too, so that every pixel of the pattern has a mesh to itself.
 */
function groundGeometry(snow: ScenePicture): BufferGeometry {
  const lines = [FARTHEST_LINE];
  for (let line = HORIZON_LINE + 1; line <= SCENE.height; line++)
    lines.push(line);
  const step = FAR_SCALE === "equal" ? 1 : SCENE.width;
  const columns: number[] = [];
  for (let x = 0; x <= SCENE.width; x += step) columns.push(x);

  const positions: number[] = [];
  const normals: number[] = [];
  const pattern: number[] = [];
  for (const line of lines)
    for (const x of columns) {
      positions.push(...groundPlace(x, line).position.toArray());
      normals.push(0, 1, 0);
      const point = snowPoint(x, line);
      // A texture is counted from its bottom edge up.
      pattern.push(point.x / snow.width, -point.y / snow.height);
    }
  const corners: number[] = [];
  for (let row = 0; row < lines.length - 1; row++)
    for (let column = 0; column < columns.length - 1; column++) {
      const far = row * columns.length + column;
      const near = far + columns.length;
      corners.push(far, near, far + 1, far + 1, near, near + 1);
    }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(pattern, 2));
  geometry.setIndex(corners);
  return geometry;
}

/** Puts a card of one unit, its zero in the middle of its lower edge, where the tree stands. */
function plant(card: Mesh, { picture, x, y, mirrored }: SceneTree): void {
  const { position, perPixel } = groundPlace(x - EDGE_SETTLED, y);
  const { width, height } = treeSize(picture, y);
  card.position.copy(position);
  card.scale.set((mirrored ? -width : width) * perPixel, height * perPixel, 1);
}

/** Puts the landscape the stage is given into the scene; returns the call that gives back what it holds of the graphics card. */
export function addLandscape(
  scene: Scene,
  {
    pictures,
    look,
    landscape,
  }: Pick<StageParts, "pictures" | "look" | "landscape">,
): () => void {
  const { kind, layout } = landscape;
  const snow = textureOf(spriteOf(kind.ground).href, pictures);
  snow.wrapS = RepeatWrapping;
  snow.wrapT = RepeatWrapping;
  const ground = new Mesh(groundGeometry(kind.ground), coverOf(snow));
  ground.receiveShadow = true;

  // One cover for each picture of a tree, however many trees stand on it.
  const treePictures = new Set<ScenePicture>(
    layout.things.map(({ picture }) => picture),
  );
  const covers = new Map<ScenePicture, MeshLambertMaterial>(
    [...treePictures].map((picture) => {
      const cover = coverOf(textureOf(spriteOf(picture).href, pictures));
      cover.onBeforeCompile = lightFromGround;
      return [picture, cover];
    }),
  );
  const card = new PlaneGeometry(1, 1).translate(0, 0.5, 0);
  // The sort keeps the order of the data where two stand on one line, as the still picture does.
  const trees = [...layout.things]
    .sort((a, b) => a.y - b.y)
    .map((tree, place) => {
      const mesh = new Mesh(card, covers.get(tree.picture));
      plant(mesh, tree);
      mesh.castShadow = true;
      mesh.renderOrder = place + 1;
      return mesh;
    });

  scene.background = new Color(look.sky);
  scene.add(new Group().add(ground, ...trees));

  return () => {
    ground.geometry.dispose();
    card.dispose();
    for (const cover of [ground.material, ...covers.values()]) {
      cover.map?.dispose();
      cover.dispose();
    }
  };
}
