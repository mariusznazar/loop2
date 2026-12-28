// Breaks D-1012 "the campfire and the furnace appear and go at once": one that comes in a later
// reading fades in over 300 ms. Usage: node mutate-fire.mjs <dist/browser/view of a built copy>
import { readFileSync, writeFileSync } from "node:fs";
const edit = (f, pairs) => {
  let s = readFileSync(f, "utf8");
  for (const [a, b] of pairs) {
    if (!s.includes(a)) throw new Error("missing " + a);
    s = s.replace(a, b);
  }
  writeFileSync(f, s);
};
const [dir] = process.argv.slice(2);
edit(dir + "/scene-memory.js", [
  ["const props = readingProps(memory, reading, placed);", `const props = readingProps(memory, reading, placed);
    const was = memory.shown === null || placed ? null : sceneDrawing(memory.lastState);
    const came = (k) => was !== null && was[k] === null && drawing?.[k] ? times.scene : (drawing?.[k] ? memory[k + "Came"] : undefined);
    const fireCame = came("fire"), furnaceCame = came("furnace");`],
  ["props === memory.props &&", "props === memory.props && fireCame === memory.fireCame && furnaceCame === memory.furnaceCame &&"],
  ["figureEffects,\n            props,", "figureEffects,\n            props, fireCame, furnaceCame,"],
]);
edit(dir + "/scene-timeline.js", [
  ["...furnaceThings(drawing),", "...faded(furnaceThings(drawing), memory.furnaceCame, instant),"],
  ["...fireThings(drawing, instant),", "...faded(fireThings(drawing, instant), memory.fireCame, instant),"],
  ["export function sceneAt(", `const faded = (things, start, instant) => {
    const share = start === undefined || instant.reducedMotion ? null : effectShare(start, instant);
    return share === null ? things : things.map((t) => ({ ...t, opacity: share }));
};
export function sceneAt(`],
]);
