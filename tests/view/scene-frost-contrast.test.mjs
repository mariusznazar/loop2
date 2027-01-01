import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { coolingIn } from "../../dist/browser/sim/body.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";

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

// The condition of D-271 for the frost: it stands out from the ground it lies on by 3:1. The colours are
// fixed literals, measured on 2026-12-24, those of the eight order maps on 2026-12-25, those of the two
// maps of Zbocze — żleb on 2026-12-27 and those of the three maps with a furnace, Zbocze — stary piec,
// długi stok and kuźnia pod granią, with the furnace cold and burning, on 2026-12-28, and those of
// Las — rozstaje, of Las — młodnik and of Zbocze — hala on 2026-12-30, in screenshots of
// the built game at density 1, the clock held, at both sizes of the scene,
// with the drawing of the frost taken out of the page so that the ground under it is seen. For each map
// that can have frost and each state stands the
// one colour, of every pixel within the outer 16 pixels of the scene, at which the better of the outline and
// the fill is lowest: of the ground, the sky and whatever stands there, trunks, walls and props, with the
// shadow, the fog, the falling snow or the dust, without a campfire and with one in full flame. At 37 °C the
// body does not cool, so Martwa strefa has no frost.
// Zbocze — hala was measured in another way: with the clock running, over 8 screenshots of each state with
// and without a campfire, at both sizes, the body set to 38 °C, at which the game draws no frost, and the
// badge over the character hidden.
// The five maps after Las — wataha III, from forestHunt to wastelandHush below, were measured on 2026-12-31
// in that way too, over 4 screenshots of each state with and without a campfire, at both sizes, and so was
// Las — wykrot on 2027-01-01. Zbocze — chata and Pustkowie — rozbity wóz were measured in that way on the same day,
// on the tile of those fed, so with the hut or the wagon in the scene, and on another tile.
// What this test guards: the frost's tokens against those colours, measured once. It does not follow the
// light: a change of the light, of the weather, of the warmth, of the gold, of the cold layer or of the ground
// of a map passes unseen, and its author measures the colours again.
const STATES = [
  "streak 0",
  "the full streak",
  "completion",
  "after a death of cold",
];
const WORST_GROUND = {
  forestEdge: ["#8490a3", "#ab877e", "#b68733", "#7d8fba"],
  forest: ["#9a8b99", "#ad8684", "#b8873c", "#7c8ccc"],
  forestDeep: ["#978c95", "#b3856f", "#b68734", "#7c8dc8"],
  forestPack: ["#b0829a", "#bf7e7d", "#ba8540", "#8a89c9"],
  forestDeep2: ["#938e8e", "#9f8b84", "#b3883b", "#708fcd"],
  forestDeep3: ["#b28389", "#c37d73", "#bc843a", "#878bc2"],
  forestDeep4: ["#ad8493", "#b98087", "#bc843c", "#8889cd"],
  forestClearcut: ["#8a8f9e", "#a18a88", "#b3883c", "#748ece"],
  forestClearcut2: ["#918e94", "#b08671", "#b5873a", "#788ec8"],
  forestCrossroads: ["#968e87", "#af8671", "#b68736", "#7b8ec3"],
  slopeHut: ["#9d8d75", "#aa896b", "#b18938", "#6b91c7"],
  wastelandWreck: ["#d2765e", "#d37657", "#c3812e", "#858bc6"],
  forestHunt: ["#928baa", "#a98786", "#b58740", "#788cd4"],
  forestThreeBears: ["#b18298", "#c07e7b", "#bb843d", "#8989cb"],
  forestHides: ["#9e899a", "#ae8586", "#b7863e", "#7e8ccb"],
  slopeBlizzard: ["#ab83a2", "#bf7e7e", "#bc843d", "#8789ce"],
  wastelandHush: ["#9d8d73", "#ba835f", "#b88630", "#8f8bb0"],
  wasteland: ["#8e8e9c", "#a48986", "#c1822d", "#7e8dc6"],
  wastelandDen: ["#a9887c", "#c97c56", "#c1822c", "#858cbf"],
  wastelandDen2: ["#c08152", "#ba835f", "#b88630", "#7e8fb9"],
  wasteland2: ["#c27e6c", "#ce7864", "#c1822f", "#9787bb"],
  wasteland3: ["#c67c6a", "#d37657", "#c08234", "#9788b4"],
  slope: ["#8c8e9f", "#a38988", "#b4873d", "#738ecf"],
  slopeRidge: ["#8a8dad", "#ad858b", "#b78640", "#788cd4"],
  slopeRidge2: ["#888fa2", "#a08a8b", "#b3883e", "#748ece"],
  slopeRidge3: ["#91907f", "#aa896a", "#b58833", "#788fbf"],
  slope2: ["#8e8d93", "#ba846a", "#b38639", "#778ec9"],
  slope3: ["#9a8d8e", "#ac887c", "#b88739", "#7f90c7"],
  forestGlade: ["#87919d", "#a18c87", "#b4893d", "#718dcb"],
  forestGlade2: ["#9a8b95", "#b28575", "#be833a", "#7f8cca"],
  forestSaplings: ["#ac8497", "#bf7e7d", "#bc843c", "#868aca"],
  slopeScree: ["#b38196", "#c27d78", "#be833b", "#8d89c4"],
  slopeScree2: ["#ab83a2", "#bf7e7e", "#bc843d", "#8789ce"],
  slopePass: ["#888fa3", "#a38989", "#b3883e", "#738ecf"],
  slopePass2: ["#8590a1", "#a08a8b", "#b3883d", "#6e8fd0"],
  slopeGully: ["#898ea9", "#a18990", "#b38840", "#7a8ec8"],
  slopeGully2: ["#ac8497", "#be7f79", "#be833b", "#878ac8"],
  slopeAlp: ["#998f6c", "#a98970", "#b18937", "#848eb3"],
  slopeFurnace: ["#8a8ea0", "#a28888", "#b3873d", "#758ecf"],
  slopeLong: ["#8f8da0", "#a68889", "#b5873d", "#6f8fcb"],
  slopeForge: ["#ab83a2", "#bf7e7e", "#bc843c", "#868aca"],
  forestWolfTrail: ["#9b8a9b", "#ae8585", "#b58740", "#768cd7"],
  forestWolfTrail2: ["#8a8f9e", "#9b8c88", "#b3883c", "#748ece"],
  forestLair: ["#928d9a", "#af8582", "#b5873c", "#7e8cca"],
  forestRavine: ["#af876b", "#b6846b", "#b88636", "#7a8dcb"],
  forestRavine2: ["#b78464", "#b18578", "#b88637", "#7d8dc7"],
  forestRavine3: ["#af829c", "#bf7e7e", "#bc843d", "#8889cd"],
  forestPack2: ["#a5888c", "#b78371", "#ba8538", "#7f8dc3"],
  forestPack3: ["#76968a", "#ac886e", "#b18937", "#7c8ec2"],
  forestUprooted: ["#86909f", "#9e8b88", "#ba8538", "#7a8dcb"],
};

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

test("the outline or the fill of the frost stands out from the measured ground of every map, 3:1 at least", () => {
  // decision: D-271 "The colour of an effect stands out from the ground it stands on, the outline or the fill of the frost by at least 3:1 against the ground it lies on."
  for (const [map, colours] of Object.entries(WORST_GROUND))
    for (const [index, state] of STATES.entries()) {
      const contrastThere = better(luminance(colours[index]));
      assert.ok(
        contrastThere >= 3,
        `${map}, ${state}, ${colours[index]}: ${contrastThere}`,
      );
    }
});

test("every map on which a body cools has its measured ground", () => {
  const cooling = Object.keys(MAPS).filter((map) => coolingIn(MAPS[map]) > 0);
  assert.deepEqual(Object.keys(WORST_GROUND).sort(), cooling.sort());
});

// A hand check of the helper on two colours whose ratio was measured outside it: 3.21 on the snow
// without a tint.
test("the contrast helper reads a measured 3.21:1 of the outline on the snow without a tint", () => {
  assert.ok(Math.abs(contrast("#3c7289", "#bccae5") - 3.21) < 0.01);
  assert.equal(contrast("#000000", "#ffffff"), 21);
});
