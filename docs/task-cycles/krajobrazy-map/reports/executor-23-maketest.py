"""Writes the measured grounds into tests/view/scene-frost-contrast.test.mjs from light.json (pc) and light-phone.json."""
import json
B = ".runs/executor-23/"; pc, ph = (json.load(open(B + n)) for n in ("light.json", "light-phone.json"))
p = "tests/view/scene-frost-contrast.test.mjs"; s = open(p, encoding="utf8", newline="").read()
rows = ""
for m in pc:
    if "death" not in pc[m]: continue
    w = {k: min((pc[m][k], ph[m][k]), key=lambda e: e["better"])["colour"] for k in ("zero", "full", "solved", "death")}
    rows += f'  {m}: [{", ".join(chr(34) + w[k] + chr(34) for k in w)}],\n'
a = s.index("// The condition of D-271 for the frost"); b = s.index("// The frost is never its outline alone")
s = s[:a] + '''// The condition of D-271 for the frost: it stands out from the ground it lies on by 3:1. The colours are
// fixed literals, measured on 2026-12-24 in screenshots of the built game at density 1, the clock held, at
// both sizes of the scene, with the drawing of the frost taken out of the page so that the ground under it
// is seen. For each map that can have frost and each state stands the one colour, of every pixel within the
// outer 16 pixels of the scene, at which the better of the outline and the fill is lowest: of the ground, the
// sky, the trunks and the walls there, with the shadow, the fog, the falling snow or the dust, without a
// campfire and with one in full flame. At 37 °C the body does not cool, so Martwa strefa has no frost.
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
''' + rows + '''};

''' + s[b:]
a = s.index('test("the outline or the fill of the frost stands out from the measured snow'); b = s.index("// A hand check of the helper")
s = s[:a] + '''test("the outline or the fill of the frost stands out from the measured ground of every map, 3:1 at least", () => {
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
  const cooling = Object.keys(MAPS).filter(
    (map) => MAPS[map].ambientTemperature < 37,
  );
  assert.deepEqual(Object.keys(WORST_GROUND).sort(), cooling.sort());
});

''' + s[b:]
s = s.replace('import { test } from "node:test";\n', 'import { test } from "node:test";\nimport { MAPS } from "../../dist/browser/sim/data/maps.js";\n', 1)
open(p, "w", encoding="utf8", newline="").write(s)
