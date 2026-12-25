/**
 * The landscape of the scene on the stage: the sky, the far strips, the ground with its repeated tile and
 * the marks on it, then the standing things and the side walls together. The places come from the layout
 * the stage is given and every size from `scene-depth.ts`, the same two the still picture is drawn from,
 * so the landscape does not move where the scene takes that picture's place (D-552).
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
import type { Scene, WebGLProgramParametersWithUniforms } from "three";
import { SCENE } from "../sim/data/scene.js";
import type { ScenePicture } from "../sim/data/scene.js";
import type {
  SceneGroundMark,
  SceneLayout,
} from "../sim/data/scene-landscape.js";
import {
  FAR_SCALE,
  groundPoint,
  markRow,
  stripBox,
  thingBox,
  wallBox,
} from "./scene-depth.js";
import type { FarScale, PictureBox } from "./scene-depth.js";
import type { SceneLook } from "./scene-look.js";
import { spriteOf } from "./scene-sprite.js";
import { FARTHEST_LINE, groundPlace } from "./stage-camera.js";
import { lightFromGround, replacedIn } from "./stage-light.js";
import type { BendByHeat } from "./stage-weather.js";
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
 * parts are drawn from the farthest to the nearest, and what stands in it is drawn after them, so nothing
 * of the landscape can cover that.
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

/** A corner of a net: its column in the frame and the point of the picture there, from its lower left corner. */
type NetCorner = { x: number; across: number; up: number };

/**
 * What lies flat on the ground as a net with a row for each line of the frame, and the picture right at
 * every corner of it. Between the corners the graphics card spreads the picture over the ground as it lies
 * in the world, which is right where the picture shrinks with the distance. Where it does not, the net
 * needs a column for each pixel of the picture too, so that every pixel has a mesh to itself.
 */
function netGeometry(
  { far, near, columns }: { far: number; near: number; columns: number },
  cornerAt: (line: number, column: number) => NetCorner,
): BufferGeometry {
  const lines = [far];
  for (let line = Math.floor(far) + 1; line < near; line++) lines.push(line);
  lines.push(near);

  const positions: number[] = [];
  const normals: number[] = [];
  const points: number[] = [];
  for (const line of lines)
    for (let column = 0; column <= columns; column++) {
      const { x, across, up } = cornerAt(line, column);
      positions.push(...groundPlace(x, line).position.toArray());
      normals.push(0, 1, 0);
      points.push(across, up);
    }
  const corners: number[] = [];
  for (let row = 0; row < lines.length - 1; row++)
    for (let column = 0; column < columns; column++) {
      const farther = row * (columns + 1) + column;
      const nearer = farther + columns + 1;
      corners.push(farther, nearer, farther + 1);
      corners.push(farther + 1, nearer, nearer + 1);
    }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(points, 2));
  geometry.setIndex(corners);
  return geometry;
}

/** The ground from the lower edge of the frame up to its end, with the pattern of its tile. */
function groundGeometry(
  tile: ScenePicture,
  end: number | null,
  farScale: FarScale,
  bent: boolean,
): BufferGeometry {
  const inPerspective = bent ? BENT.columns : 1;
  const columns = farScale === "equal" ? SCENE.width : inPerspective;
  return netGeometry(
    { far: end ?? FARTHEST_LINE, near: SCENE.height, columns },
    (line, column) => {
      const x = (column * SCENE.width) / columns;
      const point = groundPoint(x, line, farScale);
      return { x, across: point.x / tile.width, up: -point.y / tile.height };
    },
  );
}

function markGeometry(
  mark: SceneGroundMark,
  farScale: FarScale,
): BufferGeometry {
  const { near, far, mirrored } = mark;
  const columns = farScale === "equal" ? mark.picture.width : 1;
  return netGeometry({ far, near, columns }, (line, column) => {
    const { middle, width, down } = markRow(mark, line, farScale);
    const share = column / columns;
    return {
      x: middle + (share - 0.5) * width - EDGE_SETTLED,
      across: mirrored ? 1 - share : share,
      up: 1 - down,
    };
  });
}

/**
 * How finely the landscape is cut where the heat bends it: the rows of a card, no more than two pixels
 * high on the highest picture, and the columns of the ground, whose outer edges stay in place.
 */
const BENT = { rows: 64, columns: 42 };

/** An upright picture: the box it fills in the frame and the line of the ground it stands at. */
type Upright = {
  picture: ScenePicture;
  box: PictureBox;
  line: number;
  mirrored: boolean;
};

/** Puts a card of one unit, its zero in the middle of its lower edge, where its picture fills its box. */
function plant(card: Mesh, { box, line, mirrored }: Upright): void {
  const { left, top, width, height } = box;
  const middle = left + width / 2;
  const { position, perPixel } = groundPlace(middle - EDGE_SETTLED, line);
  card.position.copy(position).setY((line - top - height) * perPixel);
  card.scale.set((mirrored ? -width : width) * perPixel, height * perPixel, 1);
}

/**
 * The far strips, farthest first. All stand as far away as the ground goes, whatever line they end on:
 * the light of the fire does not reach them there, as it would the foot of a slope behind the clearing.
 */
function stripsOf({ strips }: SceneLayout): Upright[] {
  return [...strips]
    .sort((a, b) => a.y - b.y)
    .map((strip) => ({ ...strip, box: stripBox(strip), line: FARTHEST_LINE }));
}

/** The standing things and the walls, farthest first; the sort keeps the order of the data on one line. */
function standingOf(
  { things, walls }: SceneLayout,
  farScale: FarScale,
): Upright[] {
  return [
    ...things.map((thing) => ({
      ...thing,
      box: thingBox(thing, farScale),
      line: thing.y,
    })),
    ...walls.map((wall) => ({ ...wall, box: wallBox(wall), line: wall.y })),
  ].sort((a, b) => a.line - b.line);
}

/**
 * How the foot of a far strip goes into the haze: how much of its height does, how many times the haze of
 * the whole strip lies at its very foot, up to all of it, and the least that lies there in clear air.
 */
const FOOT = { height: 0.6, haze: 4, least: 0.35 };

/**
 * The share of the colour of the sky at the very foot of a far strip, and the most the ground under it
 * takes; no more than the layout lets it.
 */
function footHazeOf(
  { haze }: SceneLook,
  { mostFootHaze = 1 }: SceneLayout,
): number {
  return Math.max(FOOT.least, Math.min(FOOT.haze * haze, mostFootHaze));
}

type HazedShader = Pick<
  WebGLProgramParametersWithUniforms,
  "fragmentShader" | "uniforms"
>;

/** Makes the shader of a far strip, which has no fog of its own, lose its foot in the colour of the sky. */
function hazeAtFoot(
  shader: HazedShader,
  look: SceneLook,
  layout: SceneLayout,
): void {
  shader.uniforms.footSky = { value: new Color(look.sky) };
  shader.uniforms.footHaze = { value: footHazeOf(look, layout) };
  const declared = replacedIn(
    shader.fragmentShader,
    "void main() {",
    "uniform vec3 footSky;\nuniform float footHaze;\nvoid main() {",
  );
  shader.fragmentShader = replacedIn(
    declared,
    "#include <opaque_fragment>",
    `#include <opaque_fragment>
    float footShare = 1.0 - smoothstep( 0.0, ${FOOT.height.toFixed(1)}, vMapUv.y );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, footSky, footHaze * footShare );`,
  );
}

/**
 * Makes the shader of the ground, and of what stands on it where the layout bounds the haze, hold its fog
 * back where a far strip stands: the fog would hide the far ground whole, and the strip would hang over a
 * band of plain sky. So the two meet in one haze.
 */
function holdFogBack(
  shader: HazedShader,
  look: SceneLook,
  layout: SceneLayout,
): void {
  shader.uniforms.mostFog = { value: footHazeOf(look, layout) };
  const declared = replacedIn(
    shader.fragmentShader,
    "void main() {",
    "uniform float mostFog;\nvoid main() {",
  );
  shader.fragmentShader = replacedIn(
    declared,
    "#include <fog_fragment>",
    `vec3 unfogged = gl_FragColor.rgb;
    #include <fog_fragment>
    gl_FragColor.rgb = mix( unfogged, fogColor, min( fogFactor, mostFog ) );`,
  );
}

/** One cover for each picture, however many elements show it. */
function coversOf(
  elements: readonly { picture: ScenePicture }[],
  coverFor: (picture: ScenePicture) => MeshLambertMaterial,
): Map<ScenePicture, MeshLambertMaterial> {
  const pictures = new Set(elements.map(({ picture }) => picture));
  return new Map([...pictures].map((picture) => [picture, coverFor(picture)]));
}

/** Puts the landscape the stage is given into the scene; returns the call that gives back what it holds of the graphics card. */
export function addLandscape(
  scene: Scene,
  {
    pictures,
    look,
    landscape,
    bend = null,
  }: Pick<StageParts, "pictures" | "look" | "landscape"> & {
    /** Makes a shader tremble in the heat; null or left out where the air is still. */
    bend?: BendByHeat | null;
  },
  farScale: FarScale = FAR_SCALE,
): () => void {
  const { kind, layout } = landscape;
  const flatCoverOf = (texture: Texture) => {
    const cover = coverOf(texture);
    if (bend !== null) cover.onBeforeCompile = bend;
    return cover;
  };
  const groundCoverOf = (texture: Texture) => {
    const cover = flatCoverOf(texture);
    if (layout.strips.length > 0)
      cover.onBeforeCompile = (shader) => {
        bend?.(shader);
        holdFogBack(shader, look, layout);
      };
    return cover;
  };
  const textureFor = (picture: ScenePicture) =>
    textureOf(spriteOf(picture).href, pictures);
  const uprightCover = (picture: ScenePicture) => {
    const cover = flatCoverOf(textureFor(picture));
    cover.onBeforeCompile = (shader) => {
      lightFromGround(shader);
      bend?.(shader);
    };
    return cover;
  };
  // A layout that bounds the haze shows its strips down to the ground, so what stands before them may not
  // be hidden whole: it would leave a hole of plain sky in that ground.
  const standingCover = (picture: ScenePicture) => {
    const cover = uprightCover(picture);
    if (layout.mostFootHaze !== undefined)
      cover.onBeforeCompile = (shader) => {
        lightFromGround(shader);
        bend?.(shader);
        holdFogBack(shader, look, layout);
      };
    return cover;
  };
  const stripCover = (picture: ScenePicture) => {
    const cover = uprightCover(picture);
    // At its distance the fog is whole and would hide it, so it takes its share of the sky apart.
    cover.fog = false;
    cover.color.setScalar(1 - look.haze);
    cover.emissive.set(look.sky);
    cover.emissiveIntensity = look.haze;
    cover.onBeforeCompile = (shader) => {
      lightFromGround(shader);
      bend?.(shader);
      hazeAtFoot(shader, look, layout);
    };
    return cover;
  };
  const rows = bend === null ? 1 : BENT.rows;
  const card = new PlaneGeometry(1, 1, 1, rows).translate(0, 0.5, 0);
  const planted = (
    uprights: readonly Upright[],
    covers: ReturnType<typeof coversOf>,
  ) =>
    uprights.map((upright) => {
      const mesh = new Mesh(card, covers.get(upright.picture));
      plant(mesh, upright);
      return mesh;
    });

  const strips = stripsOf(layout);
  const stripCovers = coversOf(strips, stripCover);
  const tile = textureFor(kind.ground);
  tile.wrapS = RepeatWrapping;
  tile.wrapT = RepeatWrapping;
  const groundCover = groundCoverOf(tile);
  const ground = new Mesh(
    groundGeometry(kind.ground, layout.groundEnd, farScale, bend !== null),
    groundCover,
  );
  const markCovers = coversOf(layout.marks, (picture) =>
    groundCoverOf(textureFor(picture)),
  );
  const marks = [...layout.marks]
    .sort((a, b) => a.near - b.near)
    .map(
      (mark) =>
        new Mesh(markGeometry(mark, farScale), markCovers.get(mark.picture)),
    );
  const standing = standingOf(layout, farScale);
  const standingCovers = coversOf(standing, standingCover);
  const standingMeshes = planted(standing, standingCovers);

  for (const mesh of [ground, ...marks]) mesh.receiveShadow = true;
  for (const mesh of standingMeshes) mesh.castShadow = true;
  const drawn = [
    ...planted(strips, stripCovers),
    ground,
    ...marks,
    ...standingMeshes,
  ];
  drawn.forEach((mesh, place) => {
    mesh.renderOrder = place;
  });
  scene.background = new Color(look.sky);
  scene.add(new Group().add(...drawn));

  return () => {
    for (const { geometry } of [ground, ...marks]) geometry.dispose();
    card.dispose();
    for (const cover of [
      groundCover,
      ...stripCovers.values(),
      ...markCovers.values(),
      ...standingCovers.values(),
    ]) {
      cover.map?.dispose();
      cover.dispose();
    }
  };
}
