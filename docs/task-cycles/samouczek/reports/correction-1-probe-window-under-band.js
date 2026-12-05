async (page) => {
  const link = page.getByRole("link", { name: /Wróć do przejścia/ });
  if (await link.count()) await link.click();
  await page.waitForTimeout(800);
  const add = page.getByRole("button", { name: /Dodaj regułę z tym/ }).first();
  await add.scrollIntoViewIfNeeded();
  await add.tap({ timeout: 4000 });
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".rule-panel").scrollIntoView({ block: "center" }));
  await page.waitForTimeout(400);
  return page.evaluate(() => {
    const r = (e) => { const b = e.getBoundingClientRect(); return `${Math.round(b.top*10)/10}..${Math.round(b.bottom*10)/10}`; };
    return { window: r(document.querySelector(".rule-panel")), windowInert: document.querySelectorAll(".rule-panel [inert]").length, frames: [...document.querySelectorAll(".hint")].map((h) => { const b = h.querySelector("button"); return `${h.querySelector("p").textContent.slice(0, 14)} frame ${r(h)} close ${r(b)} ${b.hasAttribute("inert") ? "inert" : "in reach"}`; }) };
  });
}
