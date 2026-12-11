async (page) => {
  for (let k = 0; k < 8; k++) {
    const w = await page.evaluate(() => { const e = document.querySelector(".end-window"); return e !== null && !e.closest("[hidden]"); });
    if (w) break;
    const resume = page.locator(".run-header").getByRole("button", { name: "Wznów", exact: true });
    if (await resume.count()) { await resume.first().click().catch(() => {}); }
    await page.getByRole("button", { name: "16×", exact: true }).click().catch(() => {});
    await page.waitForTimeout(8000);
  }
  return page.evaluate(() => {
    const e = document.querySelector(".end-window");
    return { window: e !== null && !e.closest("[hidden]"), min: document.querySelector(".run-screen")?.innerText.match(/Minuta[^\n]*/)?.[0], closes: [...document.querySelectorAll("button.close")].filter(b => b.getBoundingClientRect().width > 0).map(b => { const r = b.getBoundingClientRect(); return { label: b.getAttribute("aria-label"), w: r.width, h: r.height, inWindow: b.closest(".end-window") !== null }; }) };
  });
}
