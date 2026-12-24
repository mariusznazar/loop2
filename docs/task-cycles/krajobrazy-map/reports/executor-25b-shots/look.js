async (page) => {
  const url = "http://127.0.0.1:63869/rysunki/";
  const dir = ".runs/executor-25b/shots";
  // The stage draws on a canvas outside the document, so its contexts are noted as they are made.
  await page.addInitScript(() => {
    const made = HTMLCanvasElement.prototype.getContext;
    window.stageContexts = [];
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
      const context = made.call(this, kind, ...rest);
      if (kind === "webgl2" && context) window.stageContexts.push(context);
      return context;
    };
  });
  const errors = [];
  page.on("console", (line) => {
    if (line.type() === "error") errors.push(line.text());
  });
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.clock.install();
  await page.goto(url);
  await page.locator(".drawing-size[data-scale]").first().waitFor();
  await page.clock.pauseAt(new Date(Date.now() + 60000));
  const step = async (ms) => {
    await page.clock.runFor(ms);
    await page.waitForTimeout(600);
  };
  const mage = page.locator(".drawing-group", { hasText: "Mag żywiołów" }).first();
  const wolf = page.locator('.drawing-group[data-kind="creatures"]', { hasText: "wilk" }).first();
  const pixels = (group) =>
    group.locator("canvas").first().evaluate((canvas) => canvas.toDataURL());

  const backgrounds = page.locator('.drawing-group[data-kind="landscapes"]');
  const kinds = [];
  for (let at = 0; at < (await backgrounds.count()); at += 1) {
    const group = backgrounds.nth(at);
    await group.scrollIntoViewIfNeeded();
    await step(100);
    kinds.push({
      kind: await group.locator("h3").innerText(),
      cells: await group.locator("figcaption").allInnerTexts(),
    });
    // All cells of the row, also those it scrolls to.
    await group.locator(".drawing-row-cells").evaluate((row) => {
      row.style.flexWrap = "wrap";
      row.style.overflow = "visible";
    });
    await step(100);
    await group.screenshot({ path: `${dir}/kind-${at}.png` });
  }

  const maps = {};
  for (const key of ["forestPack3", "slopeRidge3", "wastelandDen2", "slopeRidge2", "forestClearcut2", "deadZone"]) {
    await page.locator("select.select-list").selectOption(key);
    await mage.scrollIntoViewIfNeeded();
    await step(500);
    await mage.screenshot({ path: `${dir}/mage-${key}.png` });
    const first = await pixels(mage);
    await step(400);
    const second = await pixels(mage);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await step(100);
    const still = await pixels(mage);
    await step(700);
    const later = await pixels(mage);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    maps[key] = { moves: first !== second, stillUnderReducedMotion: still === later };
  }

  await page.setViewportSize({ width: 390, height: 800 });
  for (const key of ["forestPack3", "slopeRidge3"]) {
    await page.locator("select.select-list").selectOption(key);
    await wolf.scrollIntoViewIfNeeded();
    await step(500);
    await wolf.screenshot({ path: `${dir}/wolf-phone-${key}.png` });
  }
  const renderer = await page.evaluate(() => {
    const gl = window.stageContexts.find((each) => !each.isContextLost());
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    return gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
  });
  const cannot = await page.locator(".drawings-cannot").count();
  await page.clock.resume();
  return { renderer, kinds, maps, cannot, errors };
}
