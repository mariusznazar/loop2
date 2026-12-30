/**
 * The stars of a clear night on the stage: single pixels of the scene on its sky, behind all it draws.
 * They stand still and in the same places on every map, since they follow from their numbers alone, so
 * they need no word of the time or of the setting for reduced motion. Their colour comes from the look
 * (D-553); how many there are and where they stand is geometry and stands here.
 */
import {
  CustomBlending,
  Group,
  MeshBasicMaterial,
  OneFactor,
  ZeroFactor,
} from "three";
import type { Scene } from "three";
import { SCENE } from "../sim/data/scene.js";
import { HORIZON_LINE } from "./scene-depth.js";
import type { SceneLook } from "./scene-look.js";
import { boxesMesh, shareOf } from "./stage-weather.js";

/** How many stars the sky has from the upper edge of the frame to the horizon; the landscape hides some. */
const STARS = 70;

/** Before the landscape, whose group has the order 0. */
const STAR_ORDER = -1;

/** The pixel of the scene each star fills. The two traits are ones under which no star touches another. */
export function starPlaces(): { x: number; y: number }[] {
  return Array.from({ length: STARS }, (_, number) => ({
    x: Math.floor(shareOf(number, 38) * SCENE.width),
    y: Math.floor(shareOf(number, 31) * HORIZON_LINE),
  }));
}

/**
 * Puts the stars of the look into the scene, where it has any; returns the call that gives back what they
 * hold of the graphics card. A star leaves the colour of the sky as it is and takes away the opacity of its
 * pixel, which whatever is drawn over it gives back. The finish shows the colour of the stars where the
 * picture stayed clear, after its blur, which would make a grey disc of a light pixel.
 */
export function addStars(
  scene: Scene,
  { stars }: Pick<SceneLook, "stars">,
): () => void {
  if (stars === null) return () => undefined;
  const material = new MeshBasicMaterial({
    blending: CustomBlending,
    blendSrc: ZeroFactor,
    blendDst: OneFactor,
    blendSrcAlpha: ZeroFactor,
    blendDstAlpha: ZeroFactor,
    fog: false,
    depthTest: false,
    depthWrite: false,
  });
  const places = starPlaces();
  const { mesh, set } = boxesMesh(material, places.length);
  set(
    places.map((place) => ({ ...place, width: 1, height: 1 })),
    1,
  );
  scene.add(Object.assign(new Group().add(mesh), { renderOrder: STAR_ORDER }));
  return () => {
    material.dispose();
    mesh.geometry.dispose();
  };
}
