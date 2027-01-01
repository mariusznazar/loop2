async (page) => {
  const address = await page.evaluate(() => location.origin + "/#/postac/1/podroz");
  await page.goto("about:blank");
  await page.clock.install();
  await page.goto(address);
  const resume = page.getByRole("button", { name: "Wznów" });
  await resume.waitFor();
  await page.locator(".journey-screen .scene canvas").waitFor();
  await page.waitForTimeout(1500);
  const text = () => page.evaluate(() => (document.body.innerText.match(/Minuta[^\n]*|[^\n]*od obozu[^\n]*/g) ?? []).join(" | "));
  const loaded = await text();
  await page.clock.pauseAt(new Date(Date.now() + 60000));
  const held = await text();
  await resume.click();
  const seen = [];
  for (let i = 1; i <= 60; i++) {
    await page.clock.runFor(50);
    await page.locator(".journey-screen .scene").screenshot({ path: `.playwright-cli/border-${String(i).padStart(2, "0")}.png` });
    seen.push(`${i * 50}: ${await text()}`);
  }
  await page.clock.resume();
  return { url: page.url(), loaded, held, seen };
}
