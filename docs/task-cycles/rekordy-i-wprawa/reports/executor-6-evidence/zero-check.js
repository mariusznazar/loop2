async (page) => {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setDeviceMetricsOverride", { width: 360, height: 740, deviceScaleFactor: 1, mobile: true });
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
  await page.reload();
  await page.waitForTimeout(1500);
  await page.evaluate(() => { location.hash = "#/mapy"; });
  await page.waitForTimeout(1000);
  await page.evaluate(() => {
    const skip = [...document.querySelectorAll(".tutorial-step button")].find((b) => b.textContent === "Pomiń");
    skip?.click();
  });
  await page.waitForTimeout(300);
  const read = () => page.evaluate(() => document.querySelector(".journey-strip")?.innerText.split("\n").slice(2, 3).join(" | ") ?? "none");
  const result = { start: await read() };
  await page.evaluate(() => document.querySelectorAll(".maps-who button")[1].click());
  await page.waitForTimeout(400);
  result.afterAla = await read();
  await page.evaluate(() => document.querySelectorAll(".maps-who button")[2].click());
  await page.waitForTimeout(400);
  result.afterOla = await read();
  result.vw = await page.evaluate(() => innerWidth);
  return result;
}
