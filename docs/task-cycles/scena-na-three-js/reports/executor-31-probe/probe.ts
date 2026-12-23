import { tintWay } from "./finishcopy.ts"; (window as any).tintWay = tintWay;
import { openStage, STAGE_CONTEXT } from "../../src/browser/view/stage.ts";
import { readSceneLook } from "../../src/browser/view/scene-look.ts";
import { spriteOf } from "../../src/browser/view/scene-sprite.ts";
import * as S from "../../src/browser/sim/data/scene.ts";
import { SCENE_TREE_PICTURES, SCENE_SNOW } from "../../src/browser/sim/data/scene-landscape.ts";
const w: any = window;
const files = new Set<any>();
const walk = (v: any) => { if (v && typeof v === "object") { if (typeof v.file === "string") files.add(v); else Object.values(v).forEach(walk); } };
Object.values(S).forEach(walk); Object.values(SCENE_TREE_PICTURES).forEach(walk); walk(SCENE_SNOW);
w.ready = (async () => {
  const pictures = new Map<string, HTMLImageElement>();
  for (const p of files) { const i = new Image(); i.src = "." + spriteOf(p).href; try { await i.decode(); pictures.set(spriteOf(p).href, i); } catch { } }
  const canvas = document.querySelector("canvas")!;
  const context = canvas.getContext("webgl2", { ...STAGE_CONTEXT, preserveDrawingBuffer: true })! as WebGL2RenderingContext;
  const look = readSceneLook(getComputedStyle(document.documentElement));
  const failed: string[] = [];
  const open = (over: any = {}) => openStage({ canvas, context, pictures, look: { ...look, ...over }, onLost() { failed.push("lost"); }, onRegained() {}, onFailed(e) { failed.push(String(e)); } })!;
  const thing = (p: any, x: number, y: number, o: any = {}) => ({ picture: spriteOf(p), frame: 0, x, y, faces: "right", mirrored: false, grey: false, ...o });
  const shown = (things: any[], glow: any = null, tint = 0, cold = 0) => ({ things, glow, strengths: { tint, cold, frost: 0 }, specks: [], icons: [] }) as any;
  const read = () => { const b = new Uint8Array(canvas.width * canvas.height * 4); context.readPixels(0, 0, canvas.width, canvas.height, context.RGBA, context.UNSIGNED_BYTE, b); return b; };
  const px = (b: Uint8Array, x: number, y: number) => { const o = ((canvas.height - 1 - y) * canvas.width + x) * 4; return [b[o], b[o + 1], b[o + 2]]; };
  const source = (p: any, frame: number) => { const c = document.createElement("canvas"); c.width = p.width * p.frames; c.height = p.height; const g = c.getContext("2d")!; g.drawImage(pictures.get(spriteOf(p).href)!, 0, 0); return g.getImageData(frame * p.width, 0, p.width, p.height).data; };
  Object.assign(w, { S, canvas, context, open, thing, shown, read, px, source, failed, look });
})();
