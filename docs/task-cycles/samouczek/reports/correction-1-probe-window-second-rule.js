async (page) => {
  const close = page.getByRole("button", { name: "Zamknij okno" });
  await close.click();
  await page.waitForTimeout(500);
  const add = page.getByRole("button", { name: "+ reguła", exact: true });
  await add.scrollIntoViewIfNeeded();
  await add.click();
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".rule-panel").scrollIntoView({ block: "center" }));
  await page.waitForTimeout(500);
  return page.evaluate(() => {
    const box = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return `${Math.round(r.top*10)/10}..${Math.round(r.bottom*10)/10} x ${Math.round(r.left)}..${Math.round(r.right)}${e.closest("[inert]") ? " inert" : ""}`; };
    return {
      window: box(document.querySelector(".rule-panel")),
      windowClose: box(document.querySelector('.rule-panel [aria-label="Zamknij okno"]')),
      frames: [...document.querySelectorAll(".hint")].map((h) => ({ text: h.querySelector("p").textContent.slice(0, 20), frame: box(h), close: box(h.querySelector("button")), hit: (() => { const b = h.querySelector("button").getBoundingClientRect(); const at = (y) => { const e = document.elementFromPoint((b.left + b.right) / 2, y); return e === null ? "none" : e.closest(".rule-panel") ? "window" : e.closest(".hint") ? (e.closest("button") ? "close" : "hint") : e.tagName + "." + e.className; }; return [at(b.top + 1), at((b.top + b.bottom) / 2), at(b.bottom - 1)].join(","); })() })),
    };
  });
}
