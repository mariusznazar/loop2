async (page) => {
  const OLD = "http://127.0.0.1:47801";
  const NEW = "http://127.0.0.1:47802";
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text() + " " + m.location().url); });
  const scenarios = await (await page.request.get(NEW + "/scenarios.json")).json();
  const sizes = [["672x304", { width: 1280, height: 720 }], ["336x152", { width: 360, height: 740 }]];

  async function draw(base, scenario, shift = 0) {
    await page.goto(base + "/");
    await page.evaluate((s) => window.harness(s), { reducedMotion: scenario.reducedMotion });
    const out = [];
    for (const op of scenario.ops) {
      if ("shoot" in op) {
        const info = await page.evaluate((t) => window.shoot(t), op.shoot + shift);
        const png = await page.locator(".scene").screenshot({ animations: "disabled" });
        out.push({ t: op.shoot, png, info });
      } else await page.evaluate((o) => window.read(o.t, o.state, o.events), op);
    }
    return out;
  }
  // The pixels of two screenshots that differ in any channel; -1 where their sizes differ.
  const differing = (a, b) =>
    page.evaluate(async ([x, y]) => {
      const data = async (s) => {
        const image = new Image();
        image.src = "data:image/png;base64," + s;
        await image.decode();
        const c = document.createElement("canvas");
        c.width = image.width;
        c.height = image.height;
        const g = c.getContext("2d");
        g.drawImage(image, 0, 0);
        return { w: c.width, h: c.height, d: g.getImageData(0, 0, c.width, c.height).data };
      };
      const p = await data(x), q = await data(y);
      if (p.w !== q.w || p.h !== q.h) return -1;
      let n = 0;
      for (let i = 0; i < p.d.length; i += 4)
        if (p.d[i] !== q.d[i] || p.d[i + 1] !== q.d[i + 1] || p.d[i + 2] !== q.d[i + 2] || p.d[i + 3] !== q.d[i + 3]) n++;
      return n;
    }, [a.toString("base64"), b.toString("base64")]);

  const distinct = new Set();
  const rows = [];
  const renderers = new Set();
  for (const [size, viewport] of sizes) {
    await page.setViewportSize(viewport);
    for (const [index, scenario] of scenarios.entries()) {
      const old = await draw(OLD, scenario);
      const neu = await draw(NEW, scenario);
      const olds = [old], news = [neu];
      for (let i = 0; i < old.length; i++) {
        const first = await differing(old[i].png, neu[i].png);
        let n = first, ownOld = false, ownNew = false;
        for (let again = 0; again < 5 && n !== 0; again++) {
          olds[again + 1] ??= await draw(OLD, scenario);
          news[again + 1] ??= await draw(NEW, scenario);
          const seenOld = olds.map((run) => run[i].png), seenNew = news.map((run) => run[i].png);
          ownOld = seenOld.some((s) => !s.equals(seenOld[0]));
          ownNew = seenNew.some((s) => !s.equals(seenNew[0]));
          if (seenOld.some((a) => seenNew.some((b) => a.equals(b)))) n = 0;
        }
        const step = first === 0 ? 0 : first;
        const a = old[i].info, b = neu[i].info;
        renderers.add(a.renderer).add(b.renderer);
        const name = `shots/${size}/${index}-${neu[i].t}`;
        await page.request.put(`${NEW}/${name}-new.png`, { data: neu[i].png });
        if (n !== 0) await page.request.put(`${NEW}/${name}-old.png`, { data: old[i].png });
        const bad = [a, b].some((x) => x.condition !== "drawn" || x.still || x.size !== size);
        const sameDom = a.badge === b.badge && a.plaques === b.plaques;
        distinct.add(neu[i].png.toString("base64"));
        rows.push({ size, character: scenario.character, group: scenario.group, id: scenario.id, index, t: neu[i].t, n, first: step, ownOld, ownNew, bad, sameDom, badge: b.badge, plaques: b.plaques });
      }
    }
  }
  // Controls: the comparison must see a difference made on purpose, and none between two draws of one build.
  await page.setViewportSize(sizes[0][1]);
  const controls = {};
  const stand = scenarios.find((s) => s.id === "stand in the clearing" && s.character === "mage");
  const base = await draw(OLD, stand);
  const again = await draw(OLD, stand);
  controls.sameBuildTwice = await differing(base[0].png, again[0].png);
  const later = await draw(NEW, stand, 160);
  controls.nextFrameOfStanding = await differing(base[0].png, later[0].png);
  const last = (await draw(NEW, stand)).at(-1).png;
  await page.evaluate(() => {
    const dot = document.createElement("div");
    dot.style.cssText = "position:absolute;left:10px;top:10px;width:1px;height:1px;background:red;z-index:9";
    document.querySelector(".scene").append(dot);
  });
  controls.onePixelAdded = await differing(last, await page.locator(".scene").screenshot({ animations: "disabled" }));
  const report = { controls, renderers: [...renderers], errors: errors.slice(0, 10), distinctPictures: distinct.size, rows };
  await page.request.put(NEW + "/shots/result.json", { data: JSON.stringify(report) });
  return { controls, renderers: report.renderers, errors: report.errors, total: rows.length, differing: rows.filter((r) => r.n !== 0).length, differedAtFirstDraw: rows.filter((r) => r.first !== 0).length, maxFirst: Math.max(...rows.map((r) => r.first)), bad: rows.filter((r) => r.bad).length, domDiffer: rows.filter((r) => !r.sameDom).length, distinctPictures: distinct.size };
}
