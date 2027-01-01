import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  joinedLight,
  readSceneLook,
  SceneLookError,
} from "../../dist/browser/view/scene-look.js";

const TOKEN_FILE = new URL("../../src/browser/tokens.css", import.meta.url);

/** The custom properties of the real token file, by name. */
function realTokens() {
  const text = readFileSync(TOKEN_FILE, "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
  );
  return new Map(
    [...text.matchAll(/(--[\w-]+):\s*([^;]*);/g)].map(([, name, value]) => [
      name,
      value,
    ]),
  );
}

/** What the styles of a page answer: the value of a property, or "" for one they lack. */
const stylesOf = (tokens) => ({
  getPropertyValue: (name) => tokens.get(name) ?? "",
});

// One made-up value for each token, all different, so that a value read from the wrong token shows.
const MADE_UP = new Map([
  ["--scene-sky", "#010101"],
  ["--scene-daylight-above", "#020202"],
  ["--scene-daylight-above-strength", "1.5"],
  ["--scene-daylight-side", "#030303"],
  ["--scene-daylight-side-strength", "2.5"],
  ["--scene-firelight", "#040404"],
  ["--scene-firelight-strength", "8"],
  ["--scene-firelight-small-share", "0.55"],
  ["--scene-fog-strength", "0.02"],
  ["--scene-shadow-strength", "0.9"],
  ["--scene-glow-strength", "0.26"],
  ["--scene-blur-strength", "2.2"],
  ["--scene-warmth", "#050505"],
  ["--scene-warmth-opacity", "0.4"],
  ["--scene-gold", "#060606"],
  ["--scene-gold-opacity", "0.6"],
  ["--scene-chill", "#070707"],
  ["--scene-chill-opacity", "0.7"],
  ["--scene-frost-fill", "#080808"],
  ["--scene-frost-outline", "#090909"],
  ["--scene-frost-crystal", "#0a0a0a"],
  ["--scene-speck-light", "#0b0b0b"],
  ["--scene-speck-dark", "#0c0c0c"],
  ["--scene-otulina-glow", "#ABCDEF"],
  ["--scene-otulina-glow-core-opacity", ".8"],
  ["--scene-otulina-glow-rim-opacity", " 0.3 "],
]);

test("with no hour given, each colour and strength of the look comes from its own token, in the light of a clear noon", () => {
  // decision: D-553 "The colours and the strengths of the scene's light and of its weather stand in the file of design tokens of the browser view, and the scene reads them from there."
  assert.deepEqual(readSceneLook(stylesOf(MADE_UP)), {
    sky: 0x010101,
    daylightAbove: { colour: 0x020202, strength: 1.5 },
    daylightSide: { colour: 0x030303, strength: 2.5 },
    firelight: { colour: 0x040404, strength: 8, smallShare: 0.55 },
    fogStrength: 0.02,
    haze: 0,
    moving: null,
    stars: null,
    shadowStrength: 0.9,
    glowStrength: 0.26,
    blurStrength: 2.2,
    warmth: { colour: 0x050505, opacity: 0.4 },
    gold: { colour: 0x060606, opacity: 0.6 },
    chill: { colour: 0x070707, opacity: 0.7 },
    frost: { fill: 0x080808, outline: 0x090909, crystal: 0x0a0a0a },
    specks: { light: 0x0b0b0b, dark: 0x0c0c0c },
    otulinaGlow: { colour: 0xabcdef, coreOpacity: 0.8, rimOpacity: 0.3 },
  });
});

test("the token file holds every value of the look of every map in a form the scene reads", () => {
  const styles = stylesOf(realTokens());
  for (const map of Object.values(MAPS))
    assert.doesNotThrow(() => readSceneLook(styles, map), map.name);
});

// Catches stars on one map by its name, stars left in a night of dust or of a blizzard, and a map with none
// under a clear night.
test("the look has stars, in the colour of their token, on every map with a clear night and on no other map", () => {
  // decision: D-1300 "The sky of the scene shows stars on every map whose time of day is night and whose weather is clear, and on no other map, and its colour stays the one of a night without stars."
  const tokens = realTokens()
    .set("--scene-night-star", "#00000d")
    .set("--scene-night-sky", "#00000e");
  const isClearNight = ({ time, weather }) =>
    time === "night" && weather === "clear";
  assert.ok(Object.values(MAPS).some(isClearNight));
  for (const map of Object.values(MAPS)) {
    const { stars, sky } = readSceneLook(stylesOf(tokens), map);
    assert.equal(stars, isClearNight(map) ? 0x00000d : null, map.name);
    if (isClearNight(map)) assert.equal(sky, 0x00000e, map.name);
  }
});

// Strengths and shares made up so that a join is reckoned by hand: the sky a grey, the light from above and
// from the side white, and every weather drawing the sky toward a yellow, which takes from its blue alone.
const MADE_UP_TIMES = {
  dawn: ["--scene-dawn", "#282828", 1, 10, 0.2, 0.31],
  morning: ["--scene-morning", "#505050", 2, 20, 0.4, 0.32],
  noon: ["--scene", "#c8c8c8", 3, 30, 1, 0.33],
  afternoon: ["--scene-afternoon", "#a0a0a0", 4, 40, 0.8, 0.34],
  sunset: ["--scene-sunset", "#787878", 5, 50, 0.6, 0.35],
  dusk: ["--scene-dusk", "#646464", 6, 60, 0.5, 0.36],
  night: ["--scene-night", "#141414", 7, 70, 0.3, 0.37],
};
// Dimming, spreading, how far the sky is drawn, fog, haze, weakening of the shadows.
const MADE_UP_WEATHERS = {
  "--scene-overcast": [0.5, 0.4, 0.5, 1, 0.1, 0.5],
  "--scene-mist": [0.2, 0.75, 0.25, 2, 0.6, 0.8],
  "--scene-light-snow": [0.1, 0.5, 0.1, 3, 0.2, 0.25],
  "--scene-heavy-snow": [0.4, 0.5, 0.75, 4, 0.5, 0.6],
  "--scene-blizzard": [0.8, 0.5, 1, 5, 0.7, 1],
  "--scene-dust": [0.3, 0, 0.35, 6, 0.4, 0.1],
  "--scene-heat": [0, 0.1, 0.2, 7, 0.3, 0],
};

const TIME_NAMES = [
  "sky",
  "daylight-above",
  "daylight-above-strength",
  "daylight-side",
  "daylight-side-strength",
  "shadow-strength",
  "warmth-opacity",
];
const WEATHER_NAMES = [
  "dimming",
  "spreading",
  "sky",
  "sky-share",
  "fog-strength",
  "haze",
  "shadow-weakening",
];

/** The styles of a page whose times and weathers have the made-up values, and its clear air the fog 0.5. */
function madeUpHours() {
  const tokens = new Map([...realTokens(), ["--scene-fog-strength", "0.5"]]);
  const write = (start, names, values) =>
    names.forEach((name, at) =>
      tokens.set(`${start}-${name}`, String(values[at])),
    );
  for (const values of Object.values(MADE_UP_TIMES)) {
    const [start, sky, above, side, ...rest] = values;
    write(start, TIME_NAMES, [sky, "#ffffff", above, "#ffffff", side, ...rest]);
  }
  for (const [start, values] of Object.entries(MADE_UP_WEATHERS)) {
    const [dimming, spreading, ...rest] = values;
    write(start, WEATHER_NAMES, [dimming, spreading, "#ffff00", ...rest]);
  }
  return stylesOf(tokens);
}

// The sky, the strengths of the light from above and from the side and of the shadows, the fog, the haze.
const JOINED = [
  ["dawn", "clear", 0x282828, 1, 10, 0.2, 0.5, 0],
  ["dawn", "fog", 0x28281e, 7, 2, 0.04, 2, 0.6],
  ["dawn", "lightSnow", 0x282824, 5.5, 4.5, 0.15, 3, 0.2],
  ["dawn", "dust", 0x28281a, 1, 7, 0.18, 6, 0.4],
  ["morning", "clear", 0x505050, 2, 20, 0.4, 0.5, 0],
  ["morning", "overcast", 0x505028, 6, 6, 0.2, 1, 0.1],
  ["morning", "fog", 0x50503c, 14, 4, 0.08, 2, 0.6],
  ["morning", "lightSnow", 0x505048, 11, 9, 0.3, 3, 0.2],
  ["morning", "heavySnow", 0x505014, 8, 6, 0.16, 4, 0.5],
  ["morning", "blizzard", 0x505000, 4, 2, 0, 5, 0.7],
  ["noon", "clear", 0xc8c8c8, 3, 30, 1, 0.5, 0],
  ["noon", "overcast", 0xc8c864, 9, 9, 0.5, 1, 0.1],
  ["noon", "fog", 0xc8c896, 21, 6, 0.2, 2, 0.6],
  ["noon", "lightSnow", 0xc8c8b4, 16.5, 13.5, 0.75, 3, 0.2],
  ["noon", "heavySnow", 0xc8c832, 12, 9, 0.4, 4, 0.5],
  ["noon", "blizzard", 0xc8c800, 6, 3, 0, 5, 0.7],
  ["noon", "heat", 0xc8c8a0, 6, 27, 1, 7, 0.3],
  ["afternoon", "clear", 0xa0a0a0, 4, 40, 0.8, 0.5, 0],
  ["afternoon", "overcast", 0xa0a050, 12, 12, 0.4, 1, 0.1],
  ["afternoon", "lightSnow", 0xa0a090, 22, 18, 0.6, 3, 0.2],
  ["afternoon", "dust", 0xa0a068, 4, 28, 0.72, 6, 0.4],
  ["sunset", "clear", 0x787878, 5, 50, 0.6, 0.5, 0],
  ["sunset", "overcast", 0x78783c, 15, 15, 0.3, 1, 0.1],
  ["sunset", "fog", 0x78785a, 35, 10, 0.12, 2, 0.6],
  ["sunset", "lightSnow", 0x78786c, 27.5, 22.5, 0.45, 3, 0.2],
  ["sunset", "heat", 0x787860, 10, 45, 0.6, 7, 0.3],
  ["dusk", "clear", 0x646464, 6, 60, 0.5, 0.5, 0],
  ["dusk", "overcast", 0x646432, 18, 18, 0.25, 1, 0.1],
  ["dusk", "fog", 0x64644b, 42, 12, 0.1, 2, 0.6],
  ["dusk", "lightSnow", 0x64645a, 33, 27, 0.375, 3, 0.2],
  ["dusk", "heavySnow", 0x646419, 24, 18, 0.2, 4, 0.5],
  ["dusk", "blizzard", 0x646400, 12, 6, 0, 5, 0.7],
  ["dusk", "dust", 0x646441, 6, 42, 0.45, 6, 0.4],
  ["night", "clear", 0x141414, 7, 70, 0.3, 0.5, 0],
  ["night", "lightSnow", 0x141412, 38.5, 31.5, 0.225, 3, 0.2],
  ["night", "blizzard", 0x141400, 14, 7, 0, 5, 0.7],
  ["night", "dust", 0x14140d, 7, 49, 0.27, 6, 0.4],
];

test("every pair of a time and a weather that a map uses joins into one light", () => {
  const joined = JOINED.map(([time, weather]) => `${time} ${weather}`);
  for (const { name, time, weather } of Object.values(MAPS))
    assert.ok(joined.includes(`${time} ${weather}`), `no case holds ${name}`);
  const styles = madeUpHours();
  for (const [time, weather, sky, ...expected] of JOINED) {
    const of = `${time} ${weather}`;
    const look = readSceneLook(styles, { time, weather });
    assert.equal(look.sky, sky, of);
    assert.equal(look.daylightAbove.colour, 0xffffff, of);
    assert.equal(look.daylightSide.colour, 0xffffff, of);
    const strengths = [
      look.daylightAbove.strength,
      look.daylightSide.strength,
      look.shadowStrength,
      look.fogStrength,
      look.haze,
    ];
    strengths.forEach((strength, at) =>
      assert.ok(
        Math.abs(strength - expected[at]) < 1e-9,
        `${of}: ${strengths}`,
      ),
    );
  }
});

const TIME = {
  sky: 0x804020,
  daylightAbove: { colour: 0x0000ff, strength: 1 },
  daylightSide: { colour: 0xff0000, strength: 2 },
  shadowStrength: 0.9,
  warmth: { colour: 0xffffff, opacity: 0.5 },
};
const NO_CHANGE = {
  dimming: 0,
  spreading: 0,
  sky: { colour: 0, share: 0 },
  fogStrength: 0.03,
  haze: 0,
  shadowWeakening: 0,
};

test("each time of day gives the warmth a strength of its own, which no weather changes", () => {
  const styles = madeUpHours();
  const strength = (time, weather) =>
    readSceneLook(styles, { time, weather }).warmth.opacity;
  assert.deepEqual(
    ["dawn", "morning", "noon", "afternoon", "sunset", "dusk", "night"].map(
      (time) => strength(time, "clear"),
    ),
    [0.31, 0.32, 0.33, 0.34, 0.35, 0.36, 0.37],
  );
  assert.equal(strength("night", "blizzard"), 0.37);
  assert.equal(strength("sunset", "overcast"), 0.35);
});

test("light spread from the side brings its colour into the light from above", () => {
  const { daylightAbove, daylightSide } = joinedLight(TIME, {
    ...NO_CHANGE,
    spreading: 0.5,
  });
  // Half of the red light, as strong as the blue one: half of the full light is the channel 188 of sRGB.
  assert.deepEqual(daylightAbove, { colour: 0xbc00bc, strength: 2 });
  assert.deepEqual(daylightSide, { colour: 0xff0000, strength: 1 });
});

test("the colour of a weather is drawn into the sky as dark as the sky is", () => {
  const under = (share) =>
    joinedLight(TIME, { ...NO_CHANGE, sky: { colour: 0xffffff, share } }).sky;
  assert.equal(under(1), 0x808080);
  assert.equal(under(0.5), 0x806050);
});

const layers = (grain, band) => ({
  grain: grain && { colour: grain, opacity: 0.5 },
  band: band && { colour: band, opacity: 0.25 },
});

test("each weather gives what moves in it, each layer from its own tokens", () => {
  // decision: D-553 "The colours and the strengths of the scene's light and of its weather stand in the file of design tokens of the browser view, and the scene reads them from there."
  const tokens = realTokens();
  for (const [name, colour, opacity] of [
    ["mist-band", "#000001", 0.25],
    ["light-snow-grain", "#000002", 0.5],
    ["heavy-snow-grain", "#000003", 0.5],
    ["blizzard-grain", "#000004", 0.5],
    ["blizzard-band", "#000005", 0.25],
    ["dust-grain", "#000006", 0.5],
    ["dust-band", "#000007", 0.25],
  ]) {
    tokens.set(`--scene-${name}`, colour);
    tokens.set(`--scene-${name}-opacity`, String(opacity));
  }
  const moving = (weather) =>
    readSceneLook(stylesOf(tokens), { time: "noon", weather }).moving;
  assert.equal(moving("clear"), null);
  assert.equal(moving("overcast"), null);
  for (const [weather, expected] of [
    ["fog", layers(null, 1)],
    ["lightSnow", layers(2, null)],
    ["heavySnow", layers(3, null)],
    ["blizzard", layers(4, 5)],
    ["dust", layers(6, 7)],
    ["heat", layers(null, null)],
  ])
    assert.deepEqual(moving(weather), { weather, ...expected });
});

test("a token taken from the token file fails the reading with an error that names it", () => {
  // decision: D-553 "The colours and the strengths of the scene's light and of its weather stand in the file of design tokens of the browser view, and the scene reads them from there."
  for (const name of MADE_UP.keys()) {
    const tokens = realTokens();
    assert.ok(tokens.delete(name), `tokens.css holds no ${name}`);
    assert.throws(
      () => readSceneLook(stylesOf(tokens)),
      (error) => error instanceof SceneLookError && error.token === name,
      name,
    );
  }
});

/** Each time under a clear sky and each weather at noon, with the tokens it takes. */
const HOURS = [
  ...Object.entries(MADE_UP_TIMES).map(([time, [start]]) => [
    { time, weather: "clear" },
    [...TIME_NAMES, ...(time === "night" ? ["star"] : [])].map(
      (name) => `${start}-${name}`,
    ),
  ]),
  ...[
    ["overcast", "--scene-overcast", []],
    ["fog", "--scene-mist", ["band"]],
    ["lightSnow", "--scene-light-snow", ["grain"]],
    ["heavySnow", "--scene-heavy-snow", ["grain"]],
    ["blizzard", "--scene-blizzard", ["grain", "band"]],
    ["dust", "--scene-dust", ["grain", "band"]],
    ["heat", "--scene-heat", []],
  ].map(([weather, start, moving]) => [
    { time: "noon", weather },
    [
      ...WEATHER_NAMES,
      ...moving.flatMap((layer) => [layer, `${layer}-opacity`]),
    ].map((name) => `${start}-${name}`),
  ]),
];

test("a token of a time or of a weather taken from the token file fails its hour with an error that names it", () => {
  // decision: D-553 "The colours and the strengths of the scene's light and of its weather stand in the file of design tokens of the browser view, and the scene reads them from there."
  for (const [hour, names] of HOURS)
    for (const name of names) {
      const tokens = realTokens();
      assert.ok(tokens.delete(name), `tokens.css holds no ${name}`);
      assert.throws(
        () => readSceneLook(stylesOf(tokens), hour),
        (error) => error instanceof SceneLookError && error.token === name,
        name,
      );
    }
});

test("a share of the light over the whole fails with an error that names its token", () => {
  for (const name of [
    "shadow-strength",
    "warmth-opacity",
    "gold-opacity",
    "mist-dimming",
    "mist-haze",
  ]) {
    const tokens = realTokens().set(`--scene-${name}`, "1.01");
    assert.throws(
      () => readSceneLook(stylesOf(tokens), { time: "noon", weather: "fog" }),
      (error) =>
        error instanceof SceneLookError && error.token === `--scene-${name}`,
      name,
    );
  }
});

test("a value the scene cannot read fails with an error that names its token", () => {
  const cases = [
    ["--scene-sky", "rgb(1 2 3)"],
    ["--scene-sky", "#abc"],
    ["--scene-sky", "#0101011"],
    ["--scene-fog-strength", "-0.02"],
    ["--scene-fog-strength", "2px"],
    ["--scene-fog-strength", "0x2"],
    ["--scene-fog-strength", " "],
    ["--scene-fog-strength", "9".repeat(400)],
  ];
  for (const [name, value] of cases) {
    assert.throws(
      () => readSceneLook(stylesOf(new Map([...realTokens(), [name, value]]))),
      (error) =>
        error instanceof SceneLookError &&
        error.token === name &&
        error.message.includes(name),
      `${name}: ${value.slice(0, 20)}`,
    );
  }
});
