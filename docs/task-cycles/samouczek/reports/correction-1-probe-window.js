async (page) => {
  const link = page.getByRole("link", { name: /Wróć do przejścia/ });
  if (await link.count()) await link.click();
  await page.waitForTimeout(800);
  const add = page.getByRole("button", { name: "+ reguła", exact: true });
  await add.scrollIntoViewIfNeeded();
  await add.click();
  await page.waitForTimeout(800);
  return page.evaluate(() => {
    const box = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return `${Math.round(r.top*10)/10}..${Math.round(r.bottom*10)/10} x ${Math.round(r.left)}..${Math.round(r.right)}${e.closest("[inert]") ? " inert" : ""}`; };
    return {
      window: box(document.querySelector(".rule-panel")),
      frames: [...document.querySelectorAll(".hint")].map((h) => ({ text: h.querySelector("p").textContent.slice(0, 20), frame: box(h), close: box(h.querySelector("button")), hit: (() => { const b = h.querySelector("button").getBoundingClientRect(); const at = (y) => { const e = document.elementFromPoint((b.left + b.right) / 2, y); return e === null ? "none" : e.closest(".rule-panel") ? "window" : e.closest(".hint") ? (e.closest("button") ? "close" : "hint") : e.tagName + "." + e.className; }; return [at(b.top + 2), at((b.top + b.bottom) / 2), at(b.bottom - 2)].join(","); })() })),
    };
  });
}
