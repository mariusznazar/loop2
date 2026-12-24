import { openStage } from "@v/view/stage.js";
import { readSceneLook } from "@v/view/scene-look.js";
import { SCENE_FOREST, SCENE_SNOW } from "@v/sim/data/scene-landscape.js";
import { SCENE_PROPS, SCENE_FIRE } from "@v/sim/data/scene.js";
declare const OLD: boolean;
const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
function made(w: number, h: number, a: string, b: string) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d")!;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { g.fillStyle = (x >> 2) + (y >> 2) & 1 ? a : b; if (!x || !y || x === w - 1 || y === h - 1) g.fillStyle = "#ff00ff"; if (x < 6 && y < 6) g.fillStyle = "#00ff00"; g.fillRect(x, y, 1, 1); }
  return load(c.toDataURL());
}
(window as any).draw = async (which: string, width: number) => {
  const pictures = new Map<string, HTMLImageElement>();
  const pic = async (file: string, w: number, h: number, a: string, b: string) => { pictures.set("/sprites/" + file, await made(w, h, a, b)); return { file, width: w, height: h, frames: 1 }; };
  const real = [SCENE_SNOW, ...SCENE_FOREST.map((t: any) => t.picture), SCENE_FIRE.picture, ...Object.values(SCENE_PROPS).map((p: any) => p.picture)];
  for (const p of real as any[]) if (!pictures.has("/sprites/" + p.file)) pictures.set("/sprites/" + p.file, await load("/sprites/" + p.file));
  const bare = { kind: "forest", strips: [], marks: [], things: [], walls: [], groundEnd: null } as any;
  const every = async () => ({ ...bare, groundEnd: 88,
    strips: [{ picture: await pic("slope.png", 120, 14, "#557755", "#335533"), x: 210, y: 90, mirrored: true }, { picture: await pic("peaks.png", 100, 40, "#8888cc", "#6666aa"), x: 130, y: 80, mirrored: false }],
    marks: [{ picture: await pic("stream.png", 60, 40, "#3377ff", "#1155cc"), x: 230, near: 140, far: 94, mirrored: false }, { picture: await pic("tracks.png", 24, 12, "#996633", "#663300"), x: 90, near: 112, far: 96, mirrored: true }],
    things: [{ picture: await pic("rock.png", 28, 40, "#999999", "#777777"), x: 200, y: 112, mirrored: true }],
    walls: [{ picture: await pic("lw.png", 40, 100, "#886644", "#664422"), side: "left", y: 118, mirrored: false }, { picture: await pic("rw.png", 30, 110, "#886644", "#664422"), side: "right", y: 110, mirrored: true }] });
  const layout = which === "forest" ? { ...bare, things: SCENE_FOREST } : which === "bare" ? bare : await every();
  const landscape: any = OLD ? { trees: SCENE_FOREST, snow: SCENE_SNOW } : { kind: { ground: SCENE_SNOW }, layout };
  const canvas = document.createElement("canvas"); canvas.style.width = width + "px"; document.body.replaceChildren(canvas);
  const context = canvas.getContext("webgl2", { alpha: false, antialias: false })!;
  const stage = openStage({ canvas, context, pictures, landscape, look: readSceneLook(getComputedStyle(document.documentElement)), onLost() {}, onRegained() {}, onFailed(e: unknown) { console.error(e); } } as any)!;
  const things = [...Object.values(SCENE_PROPS), SCENE_FIRE].map((p: any) => ({ picture: { href: "/sprites/" + p.picture.file, width: p.picture.width, height: p.picture.height, frames: p.picture.frames }, frame: 0, x: p.place.x, y: p.place.y, mirrored: false, grey: false, mark: p === SCENE_FIRE ? "full-flame" : undefined }));
  stage.draw({ things, strengths: { tint: 0.5, cold: 0, frost: 0 }, glow: null, specks: [], elements: { badge: null, flight: null, plaques: [] }, moves: false, momentEnds: null } as any, { width, height: width * 152 / 336, density: 1 });
  const url = canvas.toDataURL();
  const px = new Uint8Array(canvas.width * canvas.height * 4); const c2 = document.createElement("canvas"); c2.width = canvas.width; c2.height = canvas.height; const g = c2.getContext("2d")!; g.drawImage(await load(url), 0, 0);
  px.set(g.getImageData(0, 0, c2.width, c2.height).data);
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", px))).slice(0, 8).map((b) => b.toString(16)).join("");
  document.body.replaceChildren(await load(url)); stage.release();
  return JSON.stringify({ hash, glError: context.getError(), url });
};
