// The stars of a clear night as the stage puts them into the scene. How they look after the finish, which
// a graphics card draws, is looked at in a real browser.
import assert from "node:assert/strict";
import { test } from "node:test";
import { Scene, Vector3 } from "three";
import { createStageCamera } from "../../dist/browser/view/stage-camera.js";
import { addStars, starPlaces } from "../../dist/browser/view/stage-stars.js";

/** The one mesh of a scene with stars, and the call that gives back what it holds. */
function starsOf(scene = new Scene()) {
  const release = addStars(scene, { stars: 0xffffff });
  scene.updateMatrixWorld(true);
  const meshes = [];
  scene.traverse((object) => {
    if (object.isMesh) meshes.push(object);
  });
  assert.equal(meshes.length, 1);
  return { mesh: meshes[0], release };
}

/** The box each star fills as the camera sees it, in the pixels of the frame, rounded to a hundredth. */
function boxesOf(mesh) {
  const camera = createStageCamera();
  camera.updateMatrixWorld();
  const { position } = mesh.geometry.attributes;
  const corners = Array.from({ length: position.count }, (_, index) => {
    const seen = new Vector3()
      .fromBufferAttribute(position, index)
      .applyMatrix4(mesh.matrixWorld)
      .project(camera);
    return [((seen.x + 1) * 336) / 2, ((1 - seen.y) * 152) / 2];
  });
  const rounded = (value) => Math.round(value * 100) / 100 + 0;
  return Array.from({ length: corners.length / 4 }, (_, star) => {
    const own = corners.slice(star * 4, star * 4 + 4);
    const [xs, ys] = [0, 1].map((axis) => own.map((corner) => corner[axis]));
    const [left, top] = [Math.min(...xs), Math.min(...ys)].map(rounded);
    const [right, bottom] = [Math.max(...xs), Math.max(...ys)].map(rounded);
    return { left, top, right, bottom };
  });
}

// Catches a star between two pixels, which the smaller scene shows as none or as two, and a star under the
// horizon or outside the frame.
test("each star fills one whole pixel of the scene, between the upper edge of the frame and the horizon", () => {
  const boxes = boxesOf(starsOf().mesh);
  assert.ok(boxes.length > 0);
  for (const { left, top, right, bottom } of boxes) {
    const of = `${left},${top}`;
    assert.ok(Number.isInteger(left) && Number.isInteger(top), of);
    assert.deepEqual([right, bottom], [left + 1, top + 1], of);
    assert.ok(left >= 0 && right <= 336 && top >= 0 && bottom <= 80, of);
  }
});

// Catches two stars that read as one larger light.
test("no star touches another", () => {
  const places = starPlaces();
  places.forEach((one, at) => {
    for (const other of places.slice(at + 1))
      assert.ok(
        Math.max(Math.abs(one.x - other.x), Math.abs(one.y - other.y)) > 1,
        `${one.x},${one.y} and ${other.x},${other.y}`,
      );
  });
});

// Catches stars in one corner of the sky.
test("every quarter of the width of the sky has stars in its upper and in its lower half", () => {
  const places = starPlaces();
  for (const left of [0, 84, 168, 252])
    for (const top of [0, 40])
      assert.ok(
        places.some(
          ({ x, y }) => x >= left && x < left + 84 && y >= top && y < top + 40,
        ),
        `columns from ${left}, lines from ${top}`,
      );
});

// Catches stars placed by chance, which would jump at each entry to the map and at each regained canvas.
test("the stars stand in the same places each time a stage is opened", () => {
  assert.deepEqual(boxesOf(starsOf().mesh), boxesOf(starsOf().mesh));
});

test("a look without stars puts nothing into the scene", () => {
  const scene = new Scene();
  addStars(scene, { stars: null })();
  assert.equal(scene.children.length, 0);
});

// Catches stars drawn over the landscape, whose group and those of the weather and the things have the
// orders 0 and higher.
test("the stars are drawn before everything else of the scene", () => {
  const { mesh } = starsOf();
  assert.ok(mesh.parent.isGroup);
  assert.ok(mesh.parent.renderOrder < 0);
});

test("the stars give back the shape and the material they hold of the graphics card", () => {
  const { mesh, release } = starsOf();
  const held = new Set([mesh.geometry, mesh.material]);
  for (const one of [...held])
    one.addEventListener("dispose", () => held.delete(one));
  release();
  assert.equal(held.size, 0);
});
