import { pathToFileURL } from "node:url";
const root = pathToFileURL(process.argv[2] + "/dist/browser/sim/").href;
const pc = await import(root + "program-check.js");
const items = new Set();
const out = (label, f) => {
  try {
    console.log(label, "->", JSON.stringify(f()));
  } catch (e) {
    console.log(label, "REFUSED", e.constructor.name, String(e.message).slice(0, 90).replace(/[^\x20-\x7e]/g, "?"));
  }
};
for (const kind of ["walkToFurnace", "lightFurnace", "rekindleFurnace"])
  out(kind + " extra fields", () => pc.checkAction(JSON.parse(`{"kind":"${kind}","item":"stick","__proto__":{"x":1}}`), items));
for (const kind of ["feedFurnace", "reforge"])
  for (const item of ["stick", "sword", "spear", "constructor", "__proto__", "toString", null, 1, ["sword"]])
    out(`${kind} ${JSON.stringify(item)}`, () => pc.checkAction({ kind, item }, items));
out("array kind", () => pc.checkAction({ kind: ["lightFurnace"] }, items));
const join = (c) => pc.checkJoinedCondition(c, null);
for (const value of [0, 120, -1, 121, 1.5, "1", null, NaN, Infinity, undefined])
  out(`furnaceLeftBelow ${String(value)} ${typeof value}`, () => join({ kind: "furnaceLeftBelow", value }));
for (const opposite of [true, false, 1, "true"])
  out(`awayFromFurnace opposite ${JSON.stringify(opposite)}`, () => join({ kind: "awayFromFurnace", opposite, extra: 1 }));
out("furnaceLeftBelow opposite", () => join({ kind: "furnaceLeftBelow", value: 3, opposite: true }));
