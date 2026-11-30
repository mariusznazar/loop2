async (page) => {
  const mode = "__MODE__";
  const size = "__SIZE__";
  const resume = page.getByRole("button", { name: "Wznów" });
  if (await resume.count()) await resume.click();
  await page.waitForTimeout(900);
  const scene = page.locator(".scene");
  const info = await page.evaluate(() => {
    const r = document.querySelector(".scene").getBoundingClientRect();
    const m = document.querySelector(".scene-mage");
    const cs = getComputedStyle(m, "::before");
    return { w: innerWidth, h: innerHeight, scene: [r.left, r.top, r.width, r.height], mage: m.style.cssText, standing: document.querySelector(".scene").dataset.standing, otulina: document.querySelectorAll(".scene-otulina").length, glow: [cs.width, cs.height, cs.content], clock: document.querySelector(".run-header-clock")?.textContent, creature: document.querySelectorAll(".scene-creature").length };
  });
  await scene.screenshot({ path: `.runs/executor-17/shots/${mode}-${size}-glow.png` });
  await page.addStyleTag({ content: ".scene-mage::before { display: none !important; }" });
  await scene.screenshot({ path: `.runs/executor-17/shots/${mode}-${size}-bare.png` });
  await page.evaluate(() => { const s = [...document.querySelectorAll("style")].pop(); s.remove(); });
  return JSON.stringify(info);
}
