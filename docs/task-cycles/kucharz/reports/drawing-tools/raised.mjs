import { writeFileSync } from "node:fs";
const { MOVEMENTS } = await import(new URL("../wt/src/browser/sim/data/movements.ts", import.meta.url).href);
const r = []; for (const [n, m] of Object.entries(MOVEMENTS)) if (m.kind === "described") m.images.forEach((im, i) => { if (im.parts.head.drawing === "raised") r.push([n, i]); });
writeFileSync("look/raised.json", JSON.stringify(r)); console.log(r.join(" "));
