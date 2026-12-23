import { createDrawingUnit, drawingSurroundings } from "../../src/browser/drawings/drawing-unit.js";
import { drawingsList, GAME_DRAWINGS } from "../../src/browser/drawings/drawings-list.js";
import { openStage } from "../../src/browser/view/stage.js";
const made: any[] = [], news: any[] = [], canvases: any[] = [];
let opens = 0, draws = 0;
(async () => {
  const groups = drawingsList(GAME_DRAWINGS, []);
  const pictures = new Map<string, HTMLImageElement>();
  for (const g of groups) for (const r of g.rows) for (const c of r.cells) if ("loads" in c)
    for (const l of c.loads) if (!pictures.has(l.href)) { const i = new Image(); i.src = l.address; await i.decode(); pictures.set(l.href, i); }
  const trees = Object.values(GAME_DRAWINGS.landscapes)[0];
  const unit = createDrawingUnit({ ...drawingSurroundings(window), pictures, tell: (n) => news.push(n),
    createCanvas() { const c = document.createElement("canvas"); made.push(c); return c; },
    openStage(p) { opens++; const s = openStage(p); if (!s) return s; return { draw(a, b) { draws++; s.draw(a, b); }, release: s.release }; } },
    { landscape: trees, tint: 0 });
  for (const g of groups) for (const row of g.rows) for (const cell of row.cells) for (const scale of [1, 2] as const) if ("drawing" in cell) {
    const c = document.createElement("canvas"); c.style.width = g.crop.width * scale + "px"; c.style.height = g.crop.height * scale + "px"; c.title = g.identifier + "/" + row.key + "/" + scale;
    document.body.append(c); canvases.push(c); unit.add(c, { row, cell, crop: g.crop, scale });
  }
  const colours = (c: any) => new Set(new Uint32Array(c.getContext("2d").getImageData(0, 0, c.width, c.height).data.buffer)).size;
  const ctx = (c: any) => c.getContext("webgl2");
  (window as any).probe = { unit, trees, made, news, canvases, ctx, colours, ext: new Map(),
    report: () => ({ made: made.length, standing: made.filter((c) => !ctx(c).isContextLost()).length, opens, draws, news: news.map((n) => n.kind + (n.error ?? "")), shown: canvases.filter((c) => c.getBoundingClientRect().top < innerHeight && c.getBoundingClientRect().bottom > 0).map((c) => [c.title, c.width, c.height, colours(c)].join(" ")) , touched: canvases.filter((c) => c.width !== 300).length }),
  };
})().catch((e) => news.push({ kind: "probe", error: String(e) }));
