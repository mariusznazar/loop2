/**
 * What the grains of the weather and the stars of the sky share on the stage: boxes in the pixels of the
 * scene drawn as one mesh, and the shares by which each takes its place as if by chance, the same every time.
 */
import { BufferAttribute, BufferGeometry, Mesh } from "three";
import type { Material } from "three";
import { SCENE } from "../sim/data/scene.js";

/** A box in the frame, in the scene's pixels. */
export type Box = { x: number; y: number; width: number; height: number };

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
  // Its corners may be set anew at every instant, so what the library reckoned of its size once does not hold.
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
