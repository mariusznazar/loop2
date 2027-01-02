async (page) => {
  const s = await page.context().newCDPSession(page);
  await s.send("Performance.enable");
  await s.send("Emulation.setCPUThrottlingRate", { rate: RATE });
  const read = async () => Object.fromEntries((await s.send("Performance.getMetrics")).metrics.map((x) => [x.name, x.value]));
  await page.waitForTimeout(2000);
  await page.evaluate(() => Object.assign(window.__m, { paints: 0, longest: 0, wakes: 0 }));
  const a = await read();
  await page.waitForTimeout(62000);
  const b = await read();
  const m = await page.evaluate(() => ({ ...window.__m, vis: document.visibilityState, rm: matchMedia("(prefers-reduced-motion: reduce)").matches, hash: location.hash }));
  await s.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  const span = b.Timestamp - a.Timestamp;
  return { seconds: span.toFixed(1), task: (100 * (b.TaskDuration - a.TaskDuration) / span).toFixed(2), script: (100 * (b.ScriptDuration - a.ScriptDuration) / span).toFixed(2), paintsPerSecond: (m.paints / span).toFixed(2), longestMs: m.longest.toFixed(1), ...m };
}
