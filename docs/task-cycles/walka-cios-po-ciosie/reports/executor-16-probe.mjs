// Run from the worktree root after `npm run build`:
//   node docs/task-cycles/walka-cios-po-ciosie/reports/executor-16-probe.mjs
// Lists the mage places at which the fox's muzzle (10 front columns) meets the mushroom, the places
// at which its whole figure does, and the columns of a lying figure left of the scene at -17.
const root = new URL("../../../../", import.meta.url);
const load = (path) => import(new URL(path, root));
const { SCENE_CREATURES, SCENE_MAGES, SCENE_PROPS, SCENE_FIGHT } = await load("dist/browser/sim/data/scene.js");
const { creaturePlace } = await load("dist/browser/view/scene-fight.js");
const { filledAt } = await load("tests/view/layout-rules.mjs");
const m = SCENE_PROPS.mushroom;
const mush = new Set(filledAt(m.picture, 0, m.place.x, m.place.y - m.picture.height).map(String));
const ranges = (list) => {
  const out = [];
  for (const v of list) out.at(-1)?.[1] === v - 1 ? (out.at(-1)[1] = v) : out.push([v, v]);
  return JSON.stringify(out);
};
for (const kind of ["idle", "bite"]) {
  const s = SCENE_CREATURES.fox[kind];
  const muzzle = [], whole = [];
  for (let x = -17; x <= 275; x++)
    for (let cell = 0; cell < s.frames; cell++) {
      const { side, x: left } = creaturePlace(x, 64, 64, 336);
      const px = filledAt(s, cell, left, 136 + SCENE_FIGHT.sink.fox - s.height, (a, b) => [side === "left" ? s.width - 1 - a : a, b]);
      const nose = side === "right" ? Math.min(...px.map(([a]) => a)) : Math.max(...px.map(([a]) => a));
      if (px.some((p) => Math.abs(p[0] - nose) < 10 && mush.has(String(p))) && muzzle.at(-1) !== x) muzzle.push(x);
      if (px.some((p) => mush.has(String(p))) && whole.at(-1) !== x) whole.push(x);
    }
  console.log(kind, "muzzle", ranges(muzzle), "whole", ranges(whole));
}
for (const [id, { death }] of Object.entries(SCENE_MAGES)) {
  const px = filledAt(death, death.frames - 1, -17, 136 - death.height);
  console.log(id, "lying at -17, leftmost column", Math.min(...px.map(([a]) => a)), "pixels out", px.filter(([a]) => a < 0).length);
}
