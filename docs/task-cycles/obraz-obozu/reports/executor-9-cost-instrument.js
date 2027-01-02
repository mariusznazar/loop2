async (page) => {
  await page.addInitScript(() => {
    const m = (window.__m = { paints: 0, longest: 0, wakes: 0 });
    let painted = false;
    const clear = CanvasRenderingContext2D.prototype.clearRect;
    CanvasRenderingContext2D.prototype.clearRect = function (...a) {
      if (this.canvas.width === 336 && this.canvas.height === 160) { m.paints += 1; painted = true; }
      return clear.apply(this, a);
    };
    const later = window.setTimeout;
    window.setTimeout = (run, ms, ...rest) => later.call(window, typeof run !== "function" ? run : (...args) => {
      painted = false;
      const t = performance.now();
      run(...args);
      if (painted) { m.wakes += 1; m.longest = Math.max(m.longest, performance.now() - t); }
    }, ms, ...rest);
  });
  await page.reload();
  await page.locator(".camp-view").waitFor();
  await page.waitForTimeout(3000);
  return await page.evaluate(() => window.__m);
}
