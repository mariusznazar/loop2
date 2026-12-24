/**
 * What the stage draws last, over the warmth, the gold and the cold layer: the frost on the edges of the
 * frame and, over it, the specks of light of a completion (D-315, D-372). Both are squares of whole
 * pixels of the scene on its grid, sharp and in the colours of their tokens, with no light, fog, glow or
 * blur. The shape of the frost and that of a speck are geometry and stand here.
 */
import {
  DataTexture,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  PlaneGeometry,
  SRGBColorSpace,
} from "three";
import type { WebGLRenderer } from "three";
import { SCENE } from "../sim/data/scene.js";
import type { SceneLook } from "./scene-look.js";
import type { SceneShown, SceneSpeckShown } from "./scene-timeline.js";

/**
 * The teeth of the frost's inner edge along one edge of the frame, each row of teeth as one period of
 * it, counted from the left or from the top: `#` is a tooth. The lower teeth reach one pixel over the
 * solid band and the higher ones two, and the periods differ, so the edge is ragged.
 */
type FrostTeeth = { lower: string; higher: string };

const FROST_TEETH = {
  top: { lower: "###..", higher: ".##...." },
  bottom: { lower: "..###", higher: "....##." },
  left: { lower: "###...", higher: "...##..." },
  right: { lower: "..###.", higher: "##...#.." },
} as const satisfies Record<string, FrostTeeth>;

/** The crystals: single squares in two lattices of different periods. */
const CRYSTAL_LATTICES = [
  { everyX: 13, x: 4, everyY: 9, y: 3 },
  { everyX: 11, x: 8, everyY: 7, y: 5 },
] as const;

/**
 * Whether one edge holds the pixel `inward` pixels from it and `along` it, with the frost `depth`
 * pixels thick: in the solid band, two pixels thinner than the frost, or in a tooth above it.
 */
function edgeHolds(
  { lower, higher }: FrostTeeth,
  inward: number,
  along: number,
  depth: number,
): boolean {
  return (
    inward < depth - 2 ||
    (inward < depth - 1 && lower[along % lower.length] === "#") ||
    (inward < depth && higher[along % higher.length] === "#")
  );
}

function frostHolds(x: number, y: number, depth: number): boolean {
  const { top, bottom, left, right } = FROST_TEETH;
  return (
    edgeHolds(top, y, x, depth) ||
    edgeHolds(bottom, SCENE.height - 1 - y, x, depth) ||
    edgeHolds(left, x, y, depth) ||
    edgeHolds(right, SCENE.width - 1 - x, y, depth)
  );
}

/**
 * The colour of the frost at a pixel; null where none lies. The fill and the crystals keep one pixel
 * inside the inner edge, so what they leave of the frost is its outline.
 */
function frostColour(
  x: number,
  y: number,
  thickness: number,
  { fill, outline, crystal }: SceneLook["frost"],
): number | null {
  if (!frostHolds(x, y, thickness)) return null;
  if (!frostHolds(x, y, thickness - 1)) return outline;
  const crystalled = CRYSTAL_LATTICES.some(
    (lattice) =>
      x % lattice.everyX === lattice.x && y % lattice.everyY === lattice.y,
  );
  return crystalled ? crystal : fill;
}

/**
 * Paints one pixel of the scene, opaque, into a picture of the whole frame. The rows of such a picture
 * run from the bottom of the frame up.
 */
function paint(picture: DataView, x: number, y: number, colour: number): void {
  const pixel = (SCENE.height - 1 - y) * SCENE.width + x;
  picture.setUint32(pixel * 4, colour * 256 + 255);
}

/**
 * Paints a speck: a light pixel and, at its right, a dark one. On dark ground the light one stands out
 * and on light ground the dark one, so the specks need no word of the ground they rise over.
 */
function paintSpeck(
  picture: DataView,
  { x, y }: SceneSpeckShown,
  { light, dark }: SceneLook["specks"],
): void {
  paint(picture, x, y, light);
  paint(picture, x + 1, y, dark);
}

export type StageOverlay = {
  /** Draws the frost and the specks of one instant over what stands on the canvas. */
  draw: (shown: Pick<SceneShown, "strengths" | "specks">) => void;
  /** Gives back all that is held of the graphics card. */
  release: () => void;
};

export function createOverlay(
  renderer: WebGLRenderer,
  look: Pick<SceneLook, "frost" | "specks">,
): StageOverlay {
  const { width, height } = SCENE;
  // The frost alone, kept while its thickness stays, and the picture drawn, with the specks on it.
  const frost = new Uint8Array(width * height * 4);
  const pixels = new Uint8Array(frost.length);
  const texture = new DataTexture(pixels, width, height);
  texture.colorSpace = SRGBColorSpace;
  const material = new MeshBasicMaterial({
    map: texture,
    // A pixel of the picture is either opaque or left out, so nothing is mixed with what lies under.
    alphaTest: 0.5,
    depthTest: false,
    depthWrite: false,
  });
  const cover = new Mesh(new PlaneGeometry(2, 2), material);
  cover.frustumCulled = false;
  // The camera of the library's own measures sees from -1 to 1 both ways, the size of the cover.
  const facing = new OrthographicCamera();
  cover.position.z = -1;

  let frosted = 0;
  let painted = "";

  function paintFrost(thickness: number): void {
    const picture = new DataView(frost.buffer);
    frost.fill(0);
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const colour = frostColour(x, y, thickness, look.frost);
        if (colour !== null) paint(picture, x, y, colour);
      }
    frosted = thickness;
  }

  return {
    draw({ strengths, specks }) {
      const thickness = strengths.frost;
      if (thickness === 0 && specks.length === 0) return;
      const asked = JSON.stringify([thickness, specks]);
      if (asked !== painted) {
        if (thickness !== frosted) paintFrost(thickness);
        pixels.set(frost);
        const picture = new DataView(pixels.buffer);
        for (const speck of specks) paintSpeck(picture, speck, look.specks);
        texture.needsUpdate = true;
        painted = asked;
      }
      renderer.autoClear = false;
      renderer.setRenderTarget(null);
      renderer.render(cover, facing);
      renderer.autoClear = true;
    },
    release() {
      texture.dispose();
      material.dispose();
      cover.geometry.dispose();
    },
  };
}
