import assert from "node:assert/strict";
import { test } from "node:test";
import { Scene, ShaderLib } from "three";
import { spriteOf } from "../../dist/browser/view/scene-sprite.js";
import { createFinish } from "../../dist/browser/view/stage-finish.js";
import { addLandscape } from "../../dist/browser/view/stage-landscape.js";
import { addThings } from "../../dist/browser/view/stage-things.js";
import {
  addWeather,
  bandsAt,
  grainsAt,
  heatShift,
} from "../../dist/browser/view/stage-weather.js";

// The frame of the scene is 336 × 152 pixels.
const inFrame = ({ x, y, width, height }) =>
  x + width > 0 && x < 336 && y + height > 0 && y < 152;

const GRAINED = ["lightSnow", "heavySnow", "blizzard", "dust"];

// Catches a placement that depends on the calls before it, such as a store of grains moved at each frame.
for (const weather of GRAINED)
  test(`one time gives one placement of the grains of ${weather}, whatever was asked before`, () => {
    const first = grainsAt(weather, 7300);
    assert.ok(first.length > 0);
    for (const time of [0, 16, 90000]) grainsAt(weather, time);
    assert.deepEqual(grainsAt(weather, 7300), first);
    assert.notDeepEqual(grainsAt(weather, 7400), first);
  });

// Catches grains that all start at the edge they come in by, so that the frame fills only with time.
for (const weather of GRAINED)
  test(`${weather} is already full at time 0`, () => {
    const seenIn = (time, left) =>
      grainsAt(weather, time).filter(
        (grain) => inFrame(grain) && grain.x >= left && grain.x < left + 84,
      ).length;
    for (const left of [0, 84, 168, 252]) {
      const later = [20000, 40000, 60000, 80000].map((time) =>
        seenIn(time, left),
      );
      const usual = later.reduce((sum, count) => sum + count, 0) / 4;
      assert.ok(usual >= 5, `${usual} grains from column ${left} on`);
      assert.ok(
        seenIn(0, left) >= usual / 2,
        `${seenIn(0, left)} at time 0 and ${usual} later from column ${left} on`,
      );
    }
  });

/** How far the grains of a weather go across and down in a tenth of a second, those that come back left out. */
function movesOf(weather, time) {
  const later = grainsAt(weather, time + 100);
  return grainsAt(weather, time)
    .map(({ x, y }, index) => ({
      across: later[index].x - x,
      down: later[index].y - y,
    }))
    .filter(({ across, down }) => Math.hypot(across, down) < 75);
}

const meanOf = (values) =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

const meanMove = (weather, way) =>
  meanOf(movesOf(weather, 5000).map((move) => move[way]));

// Catches the weathers taken one for another, and dust as high as a snowfall.
test("light snow is sparse and slow, thick snow dense, a blizzard fast and slanted, and dust low and almost level", () => {
  const inSight = (weather) => grainsAt(weather, 5000).filter(inFrame).length;
  assert.ok(inSight("heavySnow") >= 2 * inSight("lightSnow"));
  assert.ok(meanMove("lightSnow", "down") > 0);
  assert.ok(meanMove("heavySnow", "down") > meanMove("lightSnow", "down"));
  const [across, down] = ["across", "down"].map((way) =>
    meanMove("blizzard", way),
  );
  assert.ok(down > meanMove("heavySnow", "down"));
  assert.ok(Math.abs(across) > down, "more across than down");

  assert.ok(Math.abs(meanMove("dust", "across")) > 2);
  assert.ok(Math.abs(meanMove("dust", "down")) < 0.5);
  // The horizon is line 80.
  for (const { y } of grainsAt("dust", 5000)) assert.ok(y > 80, `line ${y}`);
});

// Catches a gust that comes at once: at 60 frames a second the wind may not change much from one to the next.
for (const weather of ["blizzard", "dust"])
  test(`the wind of ${weather} rises and falls slowly`, () => {
    const pace = (time) =>
      Math.abs(meanOf(movesOf(weather, time).map(({ across }) => across)));
    const paces = Array.from({ length: 120 }, (_, step) => pace(step * 100));
    const [least, most] = [Math.min(...paces), Math.max(...paces)];
    assert.ok(most > 1.2 * least, "there are gusts");
    paces.slice(1).forEach((now, before) => {
      const change = Math.abs(now - paces[before]);
      assert.ok(change < 0.1 * most, `${change} of ${most} at step ${before}`);
    });
  });

// Catches a band that vanishes or comes up in sight, which would be seen as a jump.
for (const weather of ["fog", "blizzard", "dust"])
  test(`a band of ${weather} comes and goes only beyond the sides of the frame, and some are in sight at time 0`, () => {
    // Under two pixels in a frame of the page is no jump, so a band may show no more than that at a side.
    const outside = ({ x, width }) => x + width < 2 || x > 334;
    assert.ok(bandsAt(weather, 0).filter(inFrame).length >= 3);
    for (let time = 0; time < 120000; time += 16) {
      const next = bandsAt(weather, time + 16);
      bandsAt(weather, time).forEach((band, index) => {
        const moved = Math.abs(next[index].x - band.x);
        assert.ok(
          moved < 2 || (outside(band) && outside(next[index])),
          `band ${index} moved ${moved} at ${time}`,
        );
      });
    }
  });

test("the heat moves the landscape by at most a pixel, the most at the horizon and nothing from line 122 down", () => {
  const most = (line) =>
    Math.max(
      ...Array.from({ length: 400 }, (_, step) =>
        Math.abs(heatShift(line, step * 97)),
      ),
    );
  const reach = Array.from({ length: 152 }, (_, line) => most(line));
  for (const [line, moved] of reach.entries()) {
    assert.ok(moved <= 1, `line ${line}: ${moved}`);
    assert.ok(moved <= reach[80] + 0.02, `line ${line} past the horizon`);
    if (line >= 122) assert.equal(moved, 0, `line ${line}`);
    else assert.ok(moved > 0, `line ${line}`);
  }
  assert.ok(reach[80] > 0.9);
});

const LAYER = { colour: 0x808080, opacity: 0.5 };

/** The scene with a weather on it, and what of it the canvas is given, in the order it is drawn. */
function weatherOn(moving) {
  const scene = new Scene();
  const weather = addWeather(scene, { moving });
  const meshes = () => {
    const found = [];
    for (const group of scene.children)
      group.traverse((object) => {
        if (object.isMesh) found.push({ object, order: group.renderOrder });
      });
    return found.sort((a, b) => a.order - b.order);
  };
  return { scene, weather, meshes };
}

test("a weather in which nothing moves puts nothing into the scene and bends nothing", () => {
  const { weather, meshes } = weatherOn(null);
  weather.show({ weatherTime: 1000 }, 2);
  assert.equal(weather.bend, null);
  assert.deepEqual(meshes(), []);
});

// Catches bands that veil a character, and grains hidden behind it.
test("the bands lie under the things that stand in the scene and the grains over them", () => {
  const { scene, meshes } = weatherOn({
    weather: "blizzard",
    grain: LAYER,
    band: LAYER,
  });
  addThings(scene, { pictures: new Map(), look: {} });
  const things = scene.children.at(-1).renderOrder;
  const orders = meshes().map(({ order }) => order);
  assert.ok(orders.length > 1);
  assert.ok(orders.at(-1) > things, "the grains");
  for (const order of orders.slice(0, -1))
    // The landscape is drawn at the order 0.
    assert.ok(order > 0 && order < things, "a band");
});

test("the stage shows the grains of the time it is given, on whole pixels of the canvas, and the same again for the same time", () => {
  const { weather, meshes } = weatherOn({
    weather: "lightSnow",
    grain: LAYER,
    band: null,
  });
  const [{ object }] = meshes();
  const placed = (time) => {
    weather.show({ weatherTime: time }, 2);
    return [...object.geometry.getAttribute("position").array];
  };
  const first = placed(0);
  assert.notDeepEqual(placed(3000), first);
  assert.deepEqual(placed(0), first);
  assert.ok(first.every((at) => Number.isInteger(at * 2)));
});

test("in the heat the shader of the landscape is given the shift of each line at the time shown", () => {
  const { weather } = weatherOn({ weather: "heat", grain: null, band: null });
  const { vertexShader } = ShaderLib.lambert;
  const shader = { vertexShader, uniforms: {} };
  weather.bend(shader);
  assert.notEqual(shader.vertexShader, vertexShader);
  const shifts = shader.uniforms.heatShifts;
  weather.show({ weatherTime: 700 }, 2);
  // One value for every second line, from the upper edge to line 122.
  assert.equal(shifts.value.length, 62);
  assert.equal(shifts.value[40], heatShift(80, 700));
  assert.equal(shifts.value[61], 0);
});

const CLOSE = { x: 73.5, y: 33.25, width: 262.5, height: 118.75 };

test("the heat is told the part of the scene that is seen, and the whole frame with none", () => {
  const { weather } = weatherOn({ weather: "heat", grain: null, band: null });
  const shader = {
    vertexShader: ShaderLib.lambert.vertexShader,
    uniforms: {},
  };
  weather.bend(shader);
  const seen = () => shader.uniforms.heatSeen?.value.toArray();
  weather.show({ weatherTime: 700 }, 2, CLOSE);
  assert.deepEqual(seen(), [73.5, 33.25, 262.5, 118.75]);
  weather.show({ weatherTime: 700 }, 2);
  assert.deepEqual(seen(), [0, 0, 336, 152]);
});

// Catches a blur that stays at the top of the canvas and so reaches the heads of the figures.
test("the blur of the top is told the lines of the scene that the canvas holds", () => {
  let lines;
  const renderer = {
    setRenderTarget() {},
    render(drawnNow) {
      const told = drawnNow.material?.uniforms?.seenLines;
      if (told !== undefined) lines = told.value.toArray();
    },
  };
  const layer = { colour: 0, opacity: 0 };
  const finish = createFinish(renderer, {
    sky: 0,
    stars: null,
    glowStrength: 1,
    blurStrength: 1,
    warmth: layer,
    gold: layer,
    chill: layer,
  });
  const strengths = { warmth: 0, gold: 0, cold: 0 };
  finish.draw(new Scene(), null, strengths, CLOSE);
  // The line at the upper edge of the canvas, and how many lines the canvas holds.
  assert.deepEqual(lines, [33.25, 118.75]);
  finish.draw(new Scene(), null, strengths);
  assert.deepEqual(lines, [0, 152]);
  finish.release();
});

// Catches a second landscape that wipes the first off the canvas, and a cover that stays on for the next frame.
test("a picture with an opacity is laid over the one on the canvas, and a whole one clears it", () => {
  const onCanvas = [];
  let target = null;
  const renderer = {
    autoClear: true,
    setRenderTarget: (next) => (target = next),
    render({ material }) {
      if (target !== null) return;
      const { transparent, uniforms } = material;
      const { value } = uniforms.cover;
      onCanvas.push([value, transparent, renderer.autoClear]);
    },
  };
  const layer = { colour: 0, opacity: 0 };
  const finish = createFinish(renderer, {
    sky: 0,
    stars: null,
    glowStrength: 1,
    blurStrength: 1,
    warmth: layer,
    gold: layer,
    chill: layer,
  });
  const strengths = { warmth: 0, gold: 0, cold: 0 };
  finish.draw(new Scene(), null, strengths, CLOSE, 0.25);
  finish.draw(new Scene(), null, strengths, CLOSE);
  assert.deepEqual(onCanvas, [
    [0.25, true, false],
    [1, false, true],
  ]);
  assert.equal(renderer.autoClear, true);
  finish.release();
});

const PICTURE = { file: "made.png", width: 20, height: 40, frames: 1 };

/** The shaders of a far strip, the ground, a mark and a tree as the landscape changes them. */
function landscapeShaders(haze, bend) {
  const scene = new Scene();
  const place = { picture: PICTURE, x: 100, mirrored: false };
  addLandscape(scene, {
    pictures: new Map([[spriteOf(PICTURE).href, { width: 20, height: 40 }]]),
    look: { sky: 0xffffff, haze },
    landscape: {
      kind: { ground: PICTURE },
      layout: {
        strips: [{ ...place, y: 80 }],
        marks: [{ ...place, near: 130, far: 100 }],
        things: [{ ...place, y: 110 }],
        walls: [],
        groundEnd: null,
      },
    },
    bend,
  });
  const meshes = [];
  scene.traverse((object) => {
    if (object.isMesh) meshes.push(object);
  });
  return meshes
    .sort((a, b) => a.renderOrder - b.renderOrder)
    .map(({ material }) => {
      const { vertexShader, fragmentShader } = ShaderLib.lambert;
      const shader = { vertexShader, fragmentShader, uniforms: {} };
      material.onBeforeCompile(shader);
      return shader;
    });
}

test("the heat bends every part of the landscape, from the far strip to the trees", () => {
  const bent = [];
  const shaders = landscapeShaders(0, (shader) => bent.push(shader));
  assert.equal(shaders.length, 4);
  assert.deepEqual(bent, shaders);
});

// Catches a strip that hangs with a sharp foot over the ground the fog has hidden, and a haze of the foot
// laid over what stands nearer.
test("in mist the foot of a far strip is lost in the sky, and what stands on the ground has no such haze in any weather", () => {
  const [misty, , , standing] = landscapeShaders(0.5, null);
  assert.equal(misty.uniforms.footHaze.value, 1);
  assert.equal(misty.uniforms.footSky.value.getHex(), 0xffffff);
  for (const { uniforms } of [standing, landscapeShaders(0, null)[3]])
    assert.deepEqual(uniforms, {});
});
