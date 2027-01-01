async (page) => {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setDeviceMetricsOverride", { width: 360, height: 740, deviceScaleFactor: 1, mobile: true });
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
  await page.reload();
  await page.waitForTimeout(1500);
  const before = await page.evaluate(() => innerWidth);
  const box = await page.evaluate(() => { const r = document.querySelector(".journey-strip").getBoundingClientRect(); return { x: r.left, y: r.top, width: r.width, height: r.height }; });
  const top = Math.max(0, box.y - 10);
  const shot = await session.send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: top, width: 360, height: 740 - top, scale: 1 } });
  const after = await page.evaluate(() => innerWidth);
  return { before, after, box, data: shot.data };
}
