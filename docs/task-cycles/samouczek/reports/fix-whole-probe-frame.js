async (page) => {
  const box = await page.evaluate(() => {
    const hint = document.querySelector(".run-screen .hint");
    const r = hint.getBoundingClientRect();
    const before = getComputedStyle(hint, "::before");
    const inRing = before.content !== "none";
    const inset = inRing ? parseFloat(before.top) : 0;
    const style = inRing ? before : getComputedStyle(hint);
    const places = ["run-header", "run-world", "scene"].map((name) => {
      const el = document.querySelector(`.${name}`);
      if (el === null) return [name, null];
      const b = el.getBoundingClientRect();
      return [name, [b.left, b.top, b.right, b.bottom].map(Math.round)];
    });
    return {
      left: r.left + inset, top: r.top + inset, right: r.right - inset, bottom: r.bottom - inset, inset,
      frame: style.borderTopColor, width: style.borderTopWidth, text: hint.textContent.slice(0, 30), places,
    };
  });
  const shot = (await page.screenshot()).toString("base64");
  const found = await page.evaluate(async ({ shot, box }) => {
    const image = new Image();
    image.src = "data:image/png;base64," + shot;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const pen = canvas.getContext("2d");
    pen.drawImage(image, 0, 0);
    const ratio = image.width / innerWidth;
    const rgb = (x, y) => [...pen.getImageData(Math.floor(x * ratio), Math.floor(y * ratio), 1, 1).data].slice(0, 3);
    const lum = ([r, g, b]) => {
      const f = (v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const contrast = (a, b) => { const [h, l] = [lum(a), lum(b)].sort((x, y) => y - x); return (h + 0.05) / (l + 0.05); };
    const frame = box.frame.match(/\d+/g).slice(0, 3).map(Number);
    const sides = {
      top: [], bottom: [], left: [], right: [],
    };
    for (let x = box.left; x < box.right; x += 1) {
      sides.top.push([x, box.top - 1]);
      sides.bottom.push([x, box.bottom + 0.5]);
    }
    for (let y = box.top; y < box.bottom; y += 1) {
      sides.left.push([box.left - 1, y]);
      sides.right.push([box.right + 0.5, y]);
    }
    const out = {};
    for (const [side, points] of Object.entries(sides)) {
      const inside = points.filter(([x, y]) => x >= 0 && y >= 0 && x < innerWidth && y < innerHeight);
      const values = inside.map(([x, y]) => ({ c: contrast(frame, rgb(x, y)), colour: rgb(x, y).join(",") }));
      if (values.length === 0) { out[side] = "outside the window"; continue; }
      const sorted = [...values].sort((a, b) => a.c - b.c);
      out[side] = {
        pixels: values.length,
        below3: values.filter((v) => v.c < 3).length,
        min: Number(sorted[0].c.toFixed(2)),
        minColour: sorted[0].colour,
        median: Number(sorted[Math.floor(sorted.length / 2)].c.toFixed(2)),
        max: Number(sorted.at(-1).c.toFixed(2)),
      };
    }
    out.frameDrawn = rgb(box.left + 0.5, (box.top + box.bottom) / 2).join(",");
    return out;
  }, { shot, box });
  await page.screenshot({ path: ".playwright-cli/hint2-after.png" });
  return JSON.stringify({ box, found });
}
