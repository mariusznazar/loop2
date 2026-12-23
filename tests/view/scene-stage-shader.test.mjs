// The one change of a shader of three.js that can be read without drawing: the text the scene changes it
// at must stand in the installed library, and its absence must be loud.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ShaderLib } from "three";
import { lightFromGround } from "../../dist/browser/view/stage-light.js";

// Catches an update of the library that renames the text, after which the pictures would be lit by their
// own face with no word of it.
test("the shader of the installed library takes the light of the ground, and one without the text it is changed at is an error", () => {
  const shader = { vertexShader: ShaderLib.lambert.vertexShader };
  lightFromGround(shader);
  assert.match(shader.vertexShader, /litPlace/);
  assert.throws(() => lightFromGround({ vertexShader: "void main() {}" }), {
    name: "StageShaderTextError",
  });
});
