import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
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
  ["--scene-tint-cool", "#050505"],
  ["--scene-tint-cool-opacity", "0.4"],
  ["--scene-tint-warm", "#060606"],
  ["--scene-tint-warm-opacity", "0.6"],
  ["--scene-chill", "#070707"],
  ["--scene-chill-opacity", "0.7"],
  ["--scene-frost-fill", "#080808"],
  ["--scene-frost-outline", "#090909"],
  ["--scene-frost-crystal", "#0a0a0a"],
  ["--scene-speck-bright", "#0b0b0b"],
  ["--scene-speck-faint", "#0c0c0c"],
  ["--scene-otulina-glow", "#ABCDEF"],
  ["--scene-otulina-glow-core-opacity", ".8"],
  ["--scene-otulina-glow-rim-opacity", " 0.3 "],
]);

test("each colour and strength of the look comes from its own token", () => {
  // decision: D-553 "The colours and the strengths of the scene's light stand in the file of design tokens of the browser view, and the scene reads them from there."
  assert.deepEqual(readSceneLook(stylesOf(MADE_UP)), {
    sky: 0x010101,
    daylightAbove: { colour: 0x020202, strength: 1.5 },
    daylightSide: { colour: 0x030303, strength: 2.5 },
    firelight: { colour: 0x040404, strength: 8, smallShare: 0.55 },
    fogStrength: 0.02,
    shadowStrength: 0.9,
    glowStrength: 0.26,
    blurStrength: 2.2,
    tint: {
      cool: { colour: 0x050505, opacity: 0.4 },
      warm: { colour: 0x060606, opacity: 0.6 },
    },
    chill: { colour: 0x070707, opacity: 0.7 },
    frost: { fill: 0x080808, outline: 0x090909, crystal: 0x0a0a0a },
    specks: { bright: 0x0b0b0b, faint: 0x0c0c0c },
    otulinaGlow: { colour: 0xabcdef, coreOpacity: 0.8, rimOpacity: 0.3 },
  });
});

test("the token file holds every value of the look in a form the scene reads", () => {
  assert.doesNotThrow(() => readSceneLook(stylesOf(realTokens())));
});

test("a token taken from the token file fails the reading with an error that names it", () => {
  // decision: D-553 "The colours and the strengths of the scene's light stand in the file of design tokens of the browser view, and the scene reads them from there."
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
