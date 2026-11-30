async (page) => {
  const name = "__NAME__";
  const facing = "__FACING__";
  const dead = "__DEAD__" === "yes";
  const resume = page.getByRole("button", { name: "Wznów", exact: true });
  if ("__RESUME__" === "yes" && (await resume.count())) await resume.click();
  await page.waitForTimeout(900);
  if (facing !== "keep") await page.evaluate((f) => document.querySelector(".scene-mage").setAttribute("data-facing", f), facing);
  if (dead) await page.evaluate(() => document.querySelector(".scene").setAttribute("data-standing", "dead"));
  await page.waitForTimeout(300);
  const scene = page.locator(".scene");
  const info = await page.evaluate(() => {
    const r = document.querySelector(".scene").getBoundingClientRect();
    const m = document.querySelector(".scene-mage");
    const cs = getComputedStyle(m, "::before");
    return { ratio: devicePixelRatio, w: innerWidth, scene: [r.left, r.top, r.width, r.height], mage: m.style.cssText, facing: m.dataset.facing, standing: document.querySelector(".scene").dataset.standing, otulina: document.querySelectorAll(".scene-otulina").length, glow: [cs.left, cs.top, cs.width, cs.height, cs.content, cs.animationName], maskLayers: cs.maskImage.split("linear-gradient").length - 1, composite: cs.maskComposite };
  });
  await scene.screenshot({ path: `.runs/fix-whole/shots/${name}-glow.png` });
  await page.addStyleTag({ content: ".scene-mage::before { display: none !important; }" });
  await scene.screenshot({ path: `.runs/fix-whole/shots/${name}-bare.png` });
  await page.evaluate(() => { [...document.querySelectorAll("style")].pop().remove(); });
  return JSON.stringify(info);
}
