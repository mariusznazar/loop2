// Opaque columns of each frame of the idle and bend sheets, and what each figure hides of each prop.
import { pathToFileURL } from "node:url";
const root = process.argv[2];
const u = (p) => pathToFileURL(root + "/" + p).href;
const { decodePng } = await import(u("tests/view/png-pixels.mjs"));
const { SCENE_MAGES, SCENE_PROPS, SCENE_FIRE, SCENE } = await import(u("dist/browser/sim/data/scene.js"));
const opaque = (img, x, y) => img.pixels[y][x][3] > 0;
for (const [who, sheets] of Object.entries(SCENE_MAGES)) for (const motion of ["idle", "bend"]) {
  const s = sheets[motion]; const img = decodePng(s.file);
  const spans = [];
  for (let f = 0; f < s.frames; f++) { let l = 99, r = -1, t = 99; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (opaque(img, f * 64 + x, y)) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); } spans.push(`${l}-${r}/top${t}`); }
  console.log(who, motion, spans.join(" "));
  const hide = (mageAt, faces, spot, f) => { const p = decodePng(spot.picture.file); let all = 0, hid = 0;
    for (let y = 0; y < p.height; y++) for (let x = 0; x < spot.picture.width; x++) if (opaque(p, x, y)) { all++;
      let mx = spot.place.x + x - mageAt; const my = spot.place.y - spot.picture.height + y - (SCENE.groundLine - 64);
      if (faces === "left") mx = 63 - mx;
      if (mx >= 0 && mx < 64 && my >= 0 && my < 64 && opaque(img, f * 64 + mx, my)) hid++; }
    return Math.round(100 * hid / all); };
  for (const [at, a] of Object.entries(SCENE_PROPS)) { const out = [];
    for (const [thing, b] of Object.entries({ ...SCENE_PROPS, fire: SCENE_FIRE })) { const m = Math.max(...Array.from({ length: s.frames }, (_, f) => hide(a.mageAt, a.mageFaces, b, f))); if (m) out.push(`${thing}:${m}%`); }
    console.log("   at", at, out.join(" ")); }
  const fireOut = []; for (const [thing, b] of Object.entries(SCENE_PROPS)) for (const faces of ["left","right"]) { const m = hide(SCENE_FIRE.mageAt, faces, b, 0); if (m) fireOut.push(`${faces} ${thing}:${m}%`); }
  console.log("   at fire", fireOut.join(" "));
}
