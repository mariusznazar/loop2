/**
 * The weather of the scene on the stage: the grains of snow and of dust over the characters, the soft
 * bands of mist between the landscape and the props, and the heat that bends the landscape. All of it
 * follows from the time it is asked for, so one instant always gives one picture and time 0 is already
 * full. Colours and opacities come from the look (D-553); how many grains there are, how large they are
 * and how they move is geometry and stands here.
 */
import {
  BufferAttribute,
  BufferGeometry,
  DataTexture,
  Group,
  LinearFilter,
  Mesh,
  MeshLambertMaterial,
  PlaneGeometry,
  Vector4,
} from "three";
import type {
  Material,
  Scene,
  Texture,
  WebGLProgramParametersWithUniforms,
} from "three";
import type { SceneWeather } from "../sim/data/landscape-words.js";
import { SCENE } from "../sim/data/scene.js";
import { USUAL_VIEW, type ViewRect } from "./scene-closer-view.js";
import { HORIZON_LINE } from "./scene-depth.js";
import type { SceneLook } from "./scene-look.js";
import type { SceneShown } from "./scene-timeline.js";
import { lightFromGround, replacedIn } from "./stage-light.js";

/** A box in the frame, in the scene's pixels. */
type Box = { x: number; y: number; width: number; height: number };

/** The two ends between which the number of a grain picks its speed, in pixels of the scene a second. */
type Speeds = { far: number; near: number };

type Grains = {
  count: number;
  /** The share of them that are near. */
  near: number;
  /** The highest line they reach. */
  top: number;
  /** The sizes of a far grain and of a near one, which is also the faster. */
  size: { far: [number, number]; near: [number, number] };
  down: Speeds;
  across: Speeds;
  /** How far each swings about its way, in pixels. */
  swing: { across: number; down: number };
  /** How much faster than usual a gust blows at its height, as a share. */
  gust: number;
};

const GRAINS: Partial<Record<SceneWeather, Grains>> = {
  lightSnow: {
    count: 90,
    near: 0.4,
    top: 0,
    size: { far: [1, 1], near: [2, 2] },
    down: { far: 8, near: 17 },
    across: { far: -1, near: -3 },
    swing: { across: 3, down: 0 },
    gust: 0,
  },
  heavySnow: {
    count: 360,
    near: 0.5,
    top: 0,
    size: { far: [1, 1], near: [2, 2] },
    down: { far: 16, near: 34 },
    across: { far: -3, near: -8 },
    swing: { across: 2, down: 0 },
    gust: 0,
  },
  blizzard: {
    count: 240,
    near: 0.3,
    top: 0,
    size: { far: [2, 1], near: [3, 1] },
    down: { far: 45, near: 80 },
    across: { far: -120, near: -220 },
    swing: { across: 0, down: 0 },
    gust: 0.35,
  },
  dust: {
    count: 170,
    near: 0.3,
    top: 88,
    size: { far: [1, 1], near: [3, 1] },
    down: { far: 0, near: 0 },
    across: { far: -45, near: -100 },
    swing: { across: 0, down: 2 },
    gust: 0.35,
  },
};

/** How long a grain swings there and back, and how long it is from one gust to the next, in milliseconds. */
const SWING_TIME = 4000;
const GUST_TIME = 11000;

const TURN = Math.PI * 2;

/** The part of `value` left over whole lengths of `length`, never negative. */
function around(value: number, length: number): number {
  return ((value % length) + length) % length;
}

/**
 * A share from 0 up to 1 that belongs to a number: the same at every call, and spread as if by chance.
 * `trait` tells the traits of one grain or of one star apart.
 */
export function shareOf(number: number, trait: number): number {
  let mixed = Math.imul(number + 1, 0x9e3779b1) ^ Math.imul(trait, 0x85ebca6b);
  mixed = Math.imul(mixed ^ (mixed >>> 15), 0x2c1b3c6d);
  mixed = Math.imul(mixed ^ (mixed >>> 12), 0x297a2d39);
  return ((mixed ^ (mixed >>> 15)) >>> 0) / 2 ** 32;
}

/** How many seconds of steady wind carry as far as the wind with its gusts has by the time. */
function windTime(time: number, gust: number): number {
  const swell = (gust * GUST_TIME * Math.sin((TURN * time) / GUST_TIME)) / TURN;
  return (time + swell) / 1000;
}

/**
 * The grains of a weather at a time in milliseconds. Each comes back at the edge across from the one it
 * leaves by, so there are as many in the frame at every time.
 */
export function grainsAt(weather: SceneWeather, time: number): Box[] {
  const grains = GRAINS[weather];
  if (grains === undefined) return [];
  const { count, near, top, size, down, across, swing, gust } = grains;
  const wind = windTime(time, gust);

  return Array.from({ length: count }, (_, number) => {
    const nearness = shareOf(number, 1);
    const [width, height] = nearness > 1 - near ? size.near : size.far;
    const speedOf = (speeds: Speeds) =>
      speeds.far + (speeds.near - speeds.far) * nearness;
    const swung = Math.sin(TURN * (time / SWING_TIME + shareOf(number, 2)));
    const wide = SCENE.width + width;
    const high = SCENE.height - top + height;
    const x =
      shareOf(number, 3) * wide + speedOf(across) * wind + swing.across * swung;
    const y = shareOf(number, 4) * high + speedOf(down) * wind;
    return {
      x: around(x, wide) - width,
      y: top - height + around(y, high) + swing.down * swung,
      width,
      height,
    };
  });
}

/** The bands: where each lies at time 0, its size, and its speed in mist, in pixels a second. */
const BANDS = [
  { x: -70, y: 72, width: 230, height: 26, speed: 3 },
  { x: 150, y: 76, width: 260, height: 28, speed: 4 },
  { x: 40, y: 86, width: 220, height: 24, speed: 5.5 },
  { x: 230, y: 90, width: 190, height: 24, speed: 6.5 },
  { x: -120, y: 96, width: 240, height: 26, speed: 8 },
];

/** How many times the speed of mist the bands of a weather have, below 0 to the left, and its gusts. */
const BAND_WINDS: Partial<
  Record<SceneWeather, { pace: number; gust: number }>
> = {
  fog: { pace: 1, gust: 0 },
  blizzard: { pace: -8, gust: 0.35 },
  dust: { pace: -4, gust: 0.35 },
};

/** The bands of a weather at a time in milliseconds; each leaves the frame whole before it comes back. */
export function bandsAt(weather: SceneWeather, time: number): Box[] {
  const wind = BAND_WINDS[weather];
  if (wind === undefined) return [];
  const passed = wind.pace * windTime(time, wind.gust);
  return BANDS.map(({ x, y, width, height, speed }) => ({
    x: around(x + width + speed * passed, SCENE.width + width) - width,
    y,
    width,
    height,
  }));
}

/** The line from which down the heat bends nothing: the props and the characters stand below it. */
const HEAT_END = 122;

/** How much of the trembling at the horizon is left at the upper edge of the frame. */
const HEAT_AT_TOP = 0.3;

/** The two waves the heat runs in: the lines and the milliseconds from crest to crest, and the pixels of each. */
const HEAT_WAVES = [
  { lines: 17, time: 1900, reach: 0.65 },
  { lines: 7.5, time: -1300, reach: 0.35 },
];

/** How far to the right the heat moves the landscape on a line of the scene, at most a pixel each way. */
export function heatShift(line: number, time: number): number {
  if (line >= HEAT_END) return 0;
  const strength =
    line > HORIZON_LINE
      ? (HEAT_END - line) / (HEAT_END - HORIZON_LINE)
      : 1 - ((1 - HEAT_AT_TOP) * (HORIZON_LINE - line)) / HORIZON_LINE;
  const waves = HEAT_WAVES.map(
    (wave) =>
      wave.reach * Math.sin(TURN * (line / wave.lines + time / wave.time)),
  );
  return strength * waves.reduce((sum, wave) => sum + wave, 0);
}

/** The shader is told the shift on every so many lines, and goes evenly between them. */
const HEAT_STEP = 2;
const HEAT_STEPS = HEAT_END / HEAT_STEP;

const heatShifts = (time: number) =>
  Array.from({ length: HEAT_STEPS + 1 }, (_, step) =>
    heatShift(step * HEAT_STEP, time),
  );

export type BendByHeat = (
  shader: Pick<WebGLProgramParametersWithUniforms, "vertexShader" | "uniforms">,
) => void;

/**
 * Makes a shader move each corner it draws with the line of the scene the corner shows on, so all that is
 * seen on one line trembles as one. What ends at a side of the scene keeps its corners there, or the
 * trembling would open a gap to the sky. `seen` is the rectangle of the scene on the canvas: its left and
 * top edges and its size.
 */
function heatBend(
  shifts: { value: number[] },
  seen: { value: Vector4 },
): BendByHeat {
  return (shader) => {
    shader.uniforms.heatShifts = shifts;
    shader.uniforms.heatSeen = seen;
    const declared = replacedIn(
      shader.vertexShader,
      "void main() {",
      `uniform float heatShifts[ ${HEAT_STEPS + 1} ];\nuniform vec4 heatSeen;\nvoid main() {`,
    );
    shader.vertexShader = replacedIn(
      declared,
      "#include <project_vertex>",
      `#include <project_vertex>
      vec2 heatPlace = gl_Position.xy / gl_Position.w;
      float heatLine = heatSeen.y + ( 1.0 - heatPlace.y ) * 0.5 * heatSeen.w;
      float heatColumn = heatSeen.x + ( heatPlace.x + 1.0 ) * 0.5 * heatSeen.z;
      float heatStep = clamp( heatLine / ${HEAT_STEP.toFixed(1)}, 0.0, ${HEAT_STEPS.toFixed(1)} );
      int heatOver = int( heatStep );
      float heatMoved = mix( heatShifts[ heatOver ],
        heatShifts[ min( heatOver + 1, ${HEAT_STEPS} ) ], fract( heatStep ) );
      heatMoved *= step( abs( heatColumn / ${(SCENE.width / 2).toFixed(1)} - 1.0 ), 0.998 );
      gl_Position.x += heatMoved * gl_Position.w / ( 0.5 * heatSeen.z );`,
    );
  };
}

/** Lit as the ground under it, so that it stands in the light of the hour, and never bright enough to glow. */
function litMaterial(
  { colour, opacity }: { colour: number; opacity: number },
  map: Texture | null = null,
): MeshLambertMaterial {
  const material = new MeshLambertMaterial({
    color: colour,
    opacity,
    map,
    transparent: true,
    // It lies nearer than the fog begins.
    fog: false,
    depthTest: false,
    depthWrite: false,
  });
  material.onBeforeCompile = lightFromGround;
  return material;
}

/** A soft patch: whole in the middle and nothing at its edges. */
function softTexture(): DataTexture {
  const [width, height] = [64, 32];
  const pixels = new Uint8Array(width * height * 4).fill(255);
  const fall = (at: number, length: number) =>
    (1 - ((2 * at + 1) / length - 1) ** 2) ** 2;
  for (let row = 0; row < height; row++)
    for (let column = 0; column < width; column++)
      pixels[(row * width + column) * 4 + 3] = Math.round(
        255 * fall(column, width) * fall(row, height),
      );
  const texture = new DataTexture(pixels, width, height);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/** Boxes of the frame as one mesh in the plane of the characters, where a pixel of the scene is one unit. */
export function boxesMesh(material: Material, count: number) {
  const places = new BufferAttribute(new Float32Array(count * 12), 3);
  const normals = new Float32Array(count * 12).map((_, at) =>
    at % 3 === 1 ? 1 : 0,
  );
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", places);
  geometry.setAttribute("normal", new BufferAttribute(normals, 3));
  geometry.setIndex(
    Array.from({ length: count }, (_, box) =>
      [0, 1, 2, 0, 2, 3].map((corner) => box * 4 + corner),
    ).flat(),
  );
  const mesh = new Mesh(geometry, material);
  // Its corners move at every instant, so what the library reckoned of its size once does not hold.
  mesh.frustumCulled = false;

  /** Sets the boxes, their edges on whole pixels of the canvas, of which one of the scene takes `pixel`. */
  function set(boxes: readonly Box[], pixel: number): void {
    const whole = (at: number) => Math.round(at * pixel) / pixel;
    boxes.forEach(({ x, y, width, height }, box) => {
      const left = whole(x) - SCENE.width / 2;
      const right = whole(x + width) - SCENE.width / 2;
      const top = SCENE.groundLine - whole(y);
      const bottom = SCENE.groundLine - whole(y + height);
      const corners = [left, bottom, 0, right, bottom, 0];
      places.set([...corners, right, top, 0, left, top, 0], box * 12);
    });
    places.needsUpdate = true;
  }

  return { mesh, set };
}

export type StageWeather = {
  /** Makes a shader of the landscape tremble; null where the weather is no heat. */
  bend: BendByHeat | null;
  /**
   * Sets the weather for one instant; `pixel` is how many pixels of the canvas one pixel of the frame
   * takes, and `view` the rectangle of the scene the frame shows, the whole of it without one.
   */
  show: (
    shown: Pick<SceneShown, "weatherTime">,
    pixel: number,
    view?: ViewRect,
  ) => void;
  /** Gives back all that is held of the graphics card. */
  release: () => void;
};

/** Where the bands and the grains come among the landscape, at 0, and the things that stand in it, at 1. */
const BAND_ORDER = 0.5;
const GRAIN_ORDER = 2;

/** Puts the weather of the look into the scene; clear and overcast add nothing. */
export function addWeather(
  scene: Scene,
  { moving }: Pick<SceneLook, "moving">,
): StageWeather {
  const steps: ((time: number, pixel: number, view: ViewRect) => void)[] = [];
  const held: { dispose: () => void }[] = [];
  const add = (mesh: Mesh, order: number) => {
    scene.add(Object.assign(new Group().add(mesh), { renderOrder: order }));
  };

  if (moving !== null && moving.band !== null) {
    const { weather, band } = moving;
    const soft = softTexture();
    const material = litMaterial(band, soft);
    const card = new PlaneGeometry(1, 1);
    const meshes = bandsAt(weather, 0).map(() => new Mesh(card, material));
    for (const mesh of meshes) add(mesh, BAND_ORDER);
    held.push(soft, material, card);
    steps.push((time) => {
      bandsAt(weather, time).forEach(({ x, y, width, height }, at) => {
        const mesh = meshes[at];
        mesh?.position.set(
          x + (width - SCENE.width) / 2,
          SCENE.groundLine - y - height / 2,
          0,
        );
        mesh?.scale.set(width, height, 1);
      });
    });
  }

  if (moving !== null && moving.grain !== null) {
    const { weather, grain } = moving;
    const material = litMaterial(grain);
    const { mesh, set } = boxesMesh(material, grainsAt(weather, 0).length);
    add(mesh, GRAIN_ORDER);
    held.push(material, mesh.geometry);
    steps.push((time, pixel) => set(grainsAt(weather, time), pixel));
  }

  let bend: BendByHeat | null = null;
  if (moving?.weather === "heat") {
    const shifts = { value: heatShifts(0) };
    const { x, y, width, height } = USUAL_VIEW;
    const seen = { value: new Vector4(x, y, width, height) };
    bend = heatBend(shifts, seen);
    steps.push((time, _pixel, view) => {
      shifts.value = heatShifts(time);
      seen.value.set(view.x, view.y, view.width, view.height);
    });
  }

  return {
    bend,
    show({ weatherTime }, pixel, view = USUAL_VIEW) {
      for (const step of steps) step(weatherTime, pixel, view);
    },
    release() {
      for (const one of held) one.dispose();
    },
  };
}
