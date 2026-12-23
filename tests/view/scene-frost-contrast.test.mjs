import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const TOKENS = readFileSync(
  new URL("../../src/browser/tokens.css", import.meta.url),
  "utf8",
);

/** The value of a design token, as `tokens.css` declares it. */
function token(name) {
  const match = new RegExp(`${name}: (#[0-9a-fA-F]{6});`).exec(TOKENS);
  assert.ok(match, `${name} stands in tokens.css as a six-digit colour`);
  return match[1];
}

/** The relative luminance of a colour, from 0 to 1, as WCAG 2.2 defines it. */
function luminance(hex) {
  const channel = (at) => {
    const value = Number.parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

/** The contrast ratio of two luminances, as WCAG 2.2 defines it (1.4.11 asks 3:1 of a graphic). */
function ratio(a, b) {
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/** The contrast ratio of two colours. */
const contrast = (a, b) => ratio(luminance(a), luminance(b));

// The condition of D-271 for the frost: it stands out from the ground it lies on, the snow and at the top
// of the frame the sky, by 3:1. The colours are fixed literals: the darkest and the lightest snow and sky
// of each state, measured on 2026-12-23 in screenshots of the built game at density 1, the clock held, at
// both sizes of the scene. Measured at 37 °C, where no frost stands, is every pixel of snow and of sky
// within the outer 16 pixels of the scene; after a death of cold, where the frost always stands, the
// snow and sky in sight within 24 pixels of the frame's edges. Trees are left out, with a margin of one
// pixel of the screenshot around them, as are the props and the figures, which are neither. A death of
// cold ends the streak, so the cold layer meets the cool tint alone.
// What this test guards: the frost's tokens against those colours, measured once. It does not follow the
// light: a change to a token of the light, the tint or the finish passes unseen, and its author measures
// the colours again.
const colours = (snow, sky) => ({ snow, sky });

/** While the body cools, the frost on the edge of the frame. */
const AT_THE_EDGE = {
  "streak 0": colours(["#869eab", "#bfcecf"], ["#8f938e", "#afb2b0"]),
  "streak 0, full flame": colours(
    ["#869eab", "#e6e3dc"],
    ["#8f938e", "#afb2b0"],
  ),
  "half of the required streak": colours(
    ["#8f9e99", "#c7cdbd"],
    ["#97937d", "#b7b29f"],
  ),
  "half of the required streak, full flame": colours(
    ["#8f9e99", "#ede2ca"],
    ["#97937d", "#b7b29f"],
  ),
  "required streak": colours(["#a29a81", "#d9caa6"], ["#a78f66", "#c7ae87"]),
  "required streak, full flame": colours(
    ["#a29a81", "#f9dfc3"],
    ["#a78f66", "#c7ae87"],
  ),
  completion: colours(["#ae9777", "#e2c7a2"], ["#b28b5c", "#d2aa7e"]),
  "completion, full flame": colours(
    ["#ae9777", "#fadecb"],
    ["#b28b5c", "#d2aa7e"],
  ),
};

/** After a death of cold, the frost at its thickest. */
const AFTER_A_DEATH_OF_COLD = {
  "death of cold": colours(["#7b9cd5", "#b9cce7"], ["#8199ca", "#a1b2d8"]),
  "death of cold, full flame": colours(
    ["#7b9cd5", "#e7eaef"],
    ["#8199ca", "#a1b2d8"],
  ),
};

/** Each measured colour of the states, with a name for the message of a failure. */
const measured = (states) =>
  Object.entries(states).flatMap(([state, grounds]) =>
    Object.entries(grounds).flatMap(([ground, ends]) =>
      ends.map((colour) => [`${state}, ${ground} ${colour}`, colour]),
    ),
  );

// The frost is never its outline alone or its fill alone (D-372), so one of the two is enough on any
// ground. Each test below asks for the better of the two.
const better = (ground) =>
  Math.max(
    ...["--scene-frost-outline", "--scene-frost-fill"].map((name) =>
      ratio(luminance(token(name)), ground),
    ),
  );

test("the outline or the fill of the frost stands out from a ground of any luminance, 3:1 at least", () => {
  // decision: D-271 "The colour of an effect stands out from the ground it stands on, the outline or the fill of the frost by at least 3:1 against the ground it lies on."
  for (let step = 0; step <= 1000; step++)
    assert.ok(better(step / 1000) >= 3, `luminance ${step / 1000}`);
});

test("the outline or the fill of the frost stands out from the measured snow and sky, 3:1 at least", () => {
  // decision: D-271 "The colour of an effect stands out from the ground it stands on, the outline or the fill of the frost by at least 3:1 against the ground it lies on."
  const states = { ...AT_THE_EDGE, ...AFTER_A_DEATH_OF_COLD };
  for (const [name, colour] of measured(states))
    assert.ok(
      better(luminance(colour)) >= 3,
      `${name}: ${better(luminance(colour))}`,
    );
});

// A hand check of the helper on two colours whose ratio was measured outside it: 3.21 on the snow
// without a tint.
test("the contrast helper reads a measured 3.21:1 of the outline on the snow without a tint", () => {
  assert.ok(Math.abs(contrast("#3c7289", "#bccae5") - 3.21) < 0.01);
  assert.equal(contrast("#000000", "#ffffff"), 21);
});
