/**
 * The light of the scene on the stage: the light of the hour of its map, by night that of the moon, the
 * light of the burning campfire and of the burning furnace, the shadows on the ground and the fog behind the clearing. Colours and
 * strengths come from the look (D-553); where the light comes from, how far it reaches and the kind of
 * shadow are geometry and stand here. A picture is flat, so the light changes the colours of its pixels
 * and never their places.
 */
import {
  AmbientLight,
  DirectionalLight,
  Fog,
  Group,
  PCFShadowMap,
  PointLight,
  Vector3,
} from "three";
import type {
  Scene,
  WebGLProgramParametersWithUniforms,
  WebGLRenderer,
} from "three";
import {
  SCENE,
  SCENE_FED,
  SCENE_FIRE,
  SCENE_FURNACE,
  SCENE_PROPS,
} from "../sim/data/scene.js";
import { depthOfLine } from "./scene-depth.js";
import type { SceneLook } from "./scene-look.js";
import type { SceneShown } from "./scene-timeline.js";
import type { SceneThing } from "./scene-thing.js";
import { groundPlace } from "./stage-camera.js";
import type { StageLandscape, StageParts } from "./stage.js";

/** The length the strengths of the fire and of the fog are told for, in pixels of the scene. */
const STRENGTH_LENGTH = 16;

/**
 * Where the sun or the moon stands, seen from the scene: to the right and on the side of the camera, so
 * that shadows fall to the left and away, and low enough for them to come out from behind what throws them.
 */
const SUN = new Vector3(1.3, 1, 0.9).normalize();

/** How far from the middle of the ground the sun is set; everything that throws a shadow is nearer to the ground than that. */
const SUN_DISTANCE = 1000;

/** The kind of shadow: soft at its edge, drawn from a picture of so many pixels, blurred over some of them. */
const SHADOW = { width: 2048, height: 1024, radius: 2 };

/**
 * The light of a fire, of the campfire or of the furnace, hangs so far above it that the ground around takes it at a slant and the lit place
 * has no hard middle. From `range` on there is none of it.
 */
const FIRE_LIGHT = { up: 32, range: 256, decay: 1.2 };

/** Where the scene puts the props, the fire, the furnace, those fed and the background pictures of their groups. */
const PLACED = [
  SCENE_FIRE,
  SCENE_FURNACE,
  ...Object.values(SCENE_FED.backgrounds).flat(),
  ...Object.values(SCENE_FED.people),
  ...Object.values(SCENE_PROPS),
];

/** The farthest line of the ground on which one of them stands. */
const FARTHEST_THING_LINE = Math.min(...PLACED.map(({ place }) => place.y));

/** The nearest whole line of the ground behind the shadow of every one of them. */
const LINE_BEHIND_SHADOWS = lineBehindShadows();

export type StageLight = {
  /** Sets the lights of the campfire and of the furnace for one instant. */
  show: (shown: SceneShown) => void;
  /** Gives back all that is held of the graphics card. */
  release: () => void;
};

/** A shader of the library no longer holds the text the scene changes it at. */
class StageShaderTextError extends Error {
  constructor(mark: string) {
    super(`A shader of the library holds no "${mark}".`);
    this.name = "StageShaderTextError";
  }
}

/**
 * The text of a shader with `by` in the place of `mark`. An update of the library may change that text,
 * and `String.replace` would then do nothing and say nothing, so a missing mark is a fault of the scene.
 */
export function replacedIn(text: string, mark: string, by: string): string {
  if (!text.includes(mark)) throw new StageShaderTextError(mark);
  return text.replace(mark, by);
}

/**
 * Makes the shader of an upright picture light it as the ground it stands on: each column of it takes the
 * light of the ground right under it, whatever its sheet has below its feet. By its own face a flat
 * picture would take nothing of a light behind it, so a figure in front of the fire would stay cold, and
 * its colours would part from those of the ground.
 */
export function lightFromGround(
  shader: Pick<WebGLProgramParametersWithUniforms, "vertexShader">,
): void {
  shader.vertexShader = replacedIn(
    shader.vertexShader,
    "#include <fog_vertex>",
    `#include <fog_vertex>
    vec4 litPlace = modelMatrix * vec4( position, 1.0 );
    litPlace.y = 0.0;
    vViewPosition = - ( viewMatrix * litPlace ).xyz;
    vNormal = ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz;`,
  );
}

/** Makes the renderer draw shadows; asked for before its first drawing. */
export function drawShadows(renderer: WebGLRenderer): void {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
}

function lineBehindShadows(): number {
  const farthest = Math.max(
    ...PLACED.map(({ picture, place }) => {
      const height = picture.height * groundPlace(0, place.y).perPixel;
      return depthOfLine(place.y) + (height * SUN.z) / SUN.y;
    }),
  );
  let line = FARTHEST_THING_LINE;
  while (depthOfLine(line) < farthest) line--;
  return line;
}

/**
 * Fits the picture of the shadows to the ground in the frame, from the lower edge to the farthest thing or
 * wall of the layout, and at least as far as the shadows of the props reach.
 */
function fitShadows(
  sun: DirectionalLight,
  { things, walls }: StageLandscape["layout"],
): void {
  const far = Math.min(
    LINE_BEHIND_SHADOWS,
    ...[...things, ...walls].map(({ y }) => y),
  );
  const corners = [far, SCENE.height].flatMap((line) =>
    [0, SCENE.width].map((x) => groundPlace(x, line).position),
  );
  const { camera } = sun.shadow;
  camera.position.copy(sun.position);
  camera.lookAt(sun.target.position);
  camera.updateMatrixWorld();
  const seen = corners.map((corner) => camera.worldToLocal(corner));
  camera.left = Math.min(...seen.map(({ x }) => x));
  camera.right = Math.max(...seen.map(({ x }) => x));
  camera.bottom = Math.min(...seen.map(({ y }) => y));
  camera.top = Math.max(...seen.map(({ y }) => y));
  camera.near = 0;
  camera.far = Math.max(...seen.map(({ z }) => -z)) + 1;
  camera.updateProjectionMatrix();
}

/** The sun, whose light alone the shadows take away. */
function sunOf(
  { daylightSide, shadowStrength }: SceneLook,
  layout: StageLandscape["layout"],
): DirectionalLight {
  const sun = new DirectionalLight(daylightSide.colour, daylightSide.strength);
  sun.position.copy(SUN).multiplyScalar(SUN_DISTANCE);
  sun.castShadow = true;
  sun.shadow.intensity = shadowStrength;
  sun.shadow.mapSize.set(SHADOW.width, SHADOW.height);
  sun.shadow.radius = SHADOW.radius;
  fitShadows(sun, layout);
  return sun;
}

/**
 * The fog, of the colour of the sky. It begins behind the farthest thing, so everything that is not the
 * forest keeps its colours, and is whole where the look's strength for each `STRENGTH_LENGTH` adds up to 1.
 */
function fogOf({ sky, fogStrength }: SceneLook): Fog {
  const start = depthOfLine(FARTHEST_THING_LINE);
  return new Fog(sky, start, start + STRENGTH_LENGTH / fogStrength);
}

/** The share of the full light of the fire that a thing gives: none, unless it is the burning campfire. */
function flameShare(
  { mark, grey }: SceneThing,
  { firelight }: SceneLook,
): number {
  if (grey) return 0;
  if (mark === "full-flame") return 1;
  return mark === "small-flame" ? firelight.smallShare : 0;
}

/** The light of a fire at no strength, until a thing that burns is shown. */
function fireLightOf({ firelight }: SceneLook): PointLight {
  return new PointLight(
    firelight.colour,
    0,
    FIRE_LIGHT.range,
    FIRE_LIGHT.decay,
  );
}

/** Lights the light over the middle of the thing, at `share` of the look's full strength. */
function lightOver(
  light: PointLight,
  { x, y, picture }: SceneThing,
  share: number,
  { firelight }: SceneLook,
): void {
  light.intensity =
    share * firelight.strength * STRENGTH_LENGTH ** FIRE_LIGHT.decay;
  light.position.copy(groundPlace(x + picture.width / 2, y).position);
  light.position.y += FIRE_LIGHT.up;
}

/** Puts the light and the fog into the scene; no fire burns until the first `show`. */
export function addLight(
  scene: Scene,
  { look, landscape }: Pick<StageParts, "look" | "landscape">,
): StageLight {
  const { daylightAbove } = look;
  // The ground throws the light of the sky back, so it comes from all sides alike.
  const sky = new AmbientLight(daylightAbove.colour, daylightAbove.strength);
  const sun = sunOf(look, landscape.layout);
  const fire = fireLightOf(look);
  const furnace = fireLightOf(look);
  scene.fog = fogOf(look);
  scene.add(new Group().add(sky, sun, sun.target, furnace, fire));

  return {
    show({ things }) {
      // With no fire a light stays in the scene at no strength: taken out, it would make every shader
      // compile anew at the moment a fire is lit.
      fire.intensity = 0;
      furnace.intensity = 0;
      for (const thing of things) {
        // A figure of layers is no flame.
        if ("layers" in thing) continue;
        const share = flameShare(thing, look);
        if (share > 0) lightOver(fire, thing, share, look);
        if (thing.ownLight) lightOver(furnace, thing, 1, look);
      }
    },
    release() {
      sun.dispose();
    },
  };
}
