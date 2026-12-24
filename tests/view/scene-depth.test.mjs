import assert from "node:assert/strict";
import { test } from "node:test";
import {
  depthOfLine,
  groundPoint,
  HORIZON_LINE,
  markRow,
  stripBox,
  thingBox,
  thingSize,
  wallBox,
} from "../../dist/browser/view/scene-depth.js";

const picture = (width, height) => ({
  file: "made-up.png",
  width,
  height,
  frames: 1,
});

test("the camera: the scale of the ground falls evenly from 1 at line 136 to 0 at the horizon on line 80", () => {
  assert.equal(HORIZON_LINE, 80);
  assert.equal(depthOfLine(136), 240);
  assert.equal(depthOfLine(108), 480);
  assert.equal(depthOfLine(94), 960);
});

// Catches a landscape of one scale where the setting asks for perspective, and a wrong factor.
test("a standing thing has twice its picture in the plane of the characters, less the farther it stands, and at equal scale its picture", () => {
  // decision: D-349 "The scene draws its landscape in perspective, what stands farther away in it smaller"
  const picture = { file: "x.png", width: 28, height: 56, frames: 1 };
  assert.deepEqual(thingSize(picture, 136, "perspective"), {
    width: 56,
    height: 112,
  });
  assert.deepEqual(thingSize(picture, 108, "perspective"), {
    width: 28,
    height: 56,
  });
  assert.deepEqual(thingSize(picture, 94, "perspective"), {
    width: 14,
    height: 28,
  });
  assert.deepEqual(thingSize(picture, 94, "equal"), { width: 28, height: 56 });
  assert.deepEqual(thingSize(picture, 94), { width: 14, height: 28 });
});

// Catches a ground whose pixels do not shrink away from the viewer, or grow about another column.
test("the ground's pattern is the frame itself on the ground line, spreads about the middle column farther away, and is even at equal scale", () => {
  assert.deepEqual(groundPoint(268, 136, "perspective"), { x: 268, y: 136 });
  assert.deepEqual(groundPoint(268, 108, "perspective"), { x: 368, y: -104 });
  assert.deepEqual(groundPoint(68, 108, "perspective"), { x: -32, y: -104 });
  assert.deepEqual(groundPoint(268, 108, "equal"), { x: 268, y: 108 });
});

test("a standing thing has its foot in the middle of its lower edge, at the size its line gives it, and at equal scale at the size of its picture", () => {
  const thing = { picture: picture(28, 56), x: 100, y: 94, mirrored: false };
  const near = { left: 93, top: 66, width: 14, height: 28 };
  assert.deepEqual(thingBox(thing, "perspective"), near);
  assert.deepEqual(thingBox(thing), near);
  assert.deepEqual(thingBox(thing, "equal"), {
    left: 86,
    top: 38,
    width: 28,
    height: 56,
  });
});

// Catches a strip sized as a tree, which has no size at all on the horizon.
test("a far strip whose lower edge is the horizon has the size of its picture, its middle where the data put it", () => {
  const strip = { picture: picture(60, 20), x: 150, y: 80, mirrored: false };
  assert.deepEqual(stripBox(strip), {
    left: 120,
    top: 60,
    width: 60,
    height: 20,
  });
});

test("a side wall has the size of its picture and stands with its outer edge on its side of the frame", () => {
  const wall = { picture: picture(40, 100), y: 120, mirrored: false };
  const size = { top: 20, width: 40, height: 100 };
  assert.deepEqual(wallBox({ ...wall, side: "left" }), { left: 0, ...size });
  assert.deepEqual(wallBox({ ...wall, side: "right" }), { left: 296, ...size });
});

// The scales of the lines 136, 108 and 94 are 1, 1/2 and 1/4, their distances 240, 480 and 960.
test("a mark on the ground narrows, runs to the middle column and packs its rows with the distance", () => {
  const mark = {
    picture: picture(40, 30),
    x: 268,
    near: 136,
    far: 94,
    mirrored: false,
  };
  assert.deepEqual(markRow(mark, 136, "perspective"), {
    middle: 268,
    width: 40,
    down: 1,
  });
  assert.deepEqual(markRow(mark, 108, "perspective"), {
    middle: 218,
    width: 20,
    down: 2 / 3,
  });
  assert.deepEqual(markRow(mark, 94, "perspective"), {
    middle: 193,
    width: 10,
    down: 0,
  });
  assert.deepEqual(markRow(mark, 94), { middle: 193, width: 10, down: 0 });
});

test("the middle of a mark is the one the data give on its near line, also where that is not the ground line", () => {
  const mark = {
    picture: picture(40, 30),
    x: 218,
    near: 108,
    far: 94,
    mirrored: false,
  };
  assert.deepEqual(markRow(mark, 108, "perspective"), {
    middle: 218,
    width: 20,
    down: 1,
  });
  assert.equal(markRow(mark, 94, "perspective").middle, 193);
});

test("at equal scale a mark keeps the width of its picture and its middle, stretched evenly between the same two lines", () => {
  const mark = {
    picture: picture(40, 30),
    x: 268,
    near: 136,
    far: 94,
    mirrored: false,
  };
  const row = { middle: 268, width: 40 };
  assert.deepEqual(markRow(mark, 94, "equal"), { ...row, down: 0 });
  assert.deepEqual(markRow(mark, 115, "equal"), { ...row, down: 0.5 });
  assert.deepEqual(markRow(mark, 136, "equal"), { ...row, down: 1 });
});
