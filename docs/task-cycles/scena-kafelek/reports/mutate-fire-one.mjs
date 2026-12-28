// Breaks D-1012 "the campfire and the furnace appear and go at once" for one thing and one direction.
// Usage: node mutate-fire-one.mjs <dist/browser/view of a built copy> <fire|furnace> <in|out>
import { readFileSync, writeFileSync } from "node:fs";
const edit = (f, pairs) => {
  let s = readFileSync(f, "utf8");
  for (const [a, b] of pairs) {
    if (!s.includes(a)) throw new Error("missing " + a);
    s = s.replace(a, b);
  }
  writeFileSync(f, s);
};
const [dir, thing, way] = process.argv.slice(2);
const call = thing === "fire" ? "fireThings(drawing, instant)" : "furnaceThings(drawing)";
const old = call.replace("drawing", `{ ...drawing, ${thing}: memory.way.was }`);
edit(dir + "/scene-memory.js", [
  ["const props = readingProps(memory, reading, placed);", `const props = readingProps(memory, reading, placed);
    const before = memory.shown === null || placed ? null : sceneDrawing(memory.lastState)?.${thing};
    const now = drawing?.${thing} ?? null;
    const changed = ${way === "in" ? "before === null && now !== null" : "before !== null && before !== undefined && now === null"};
    const way = changed ? { was: before, start: times.scene } : (now !== null) === ${way === "in"} ? memory.way : undefined;`],
  ["props === memory.props &&", "props === memory.props && way === memory.way &&"],
  ["figureEffects,\n            props,", "figureEffects,\n            props, way,"],
]);
edit(dir + "/scene-timeline.js", [
  [`...${call},`, `...faded(${call}, ${way === "in" ? "null" : `memory.way && ${old}`}, memory.way, instant),`],
  ["export function sceneAt(", `const faded = (things, old, way, instant) => {
    const share = way === undefined || instant.reducedMotion ? null : effectShare(way.start, instant);
    if (share === null) return things;
    return (old ?? things).map((t) => ({ ...t, opacity: old === null ? share : 1 - share }));
};
export function sceneAt(`],
]);
