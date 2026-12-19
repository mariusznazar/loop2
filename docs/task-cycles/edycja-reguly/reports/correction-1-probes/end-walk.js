async (page) => {
  const touch = (await page.evaluate(() => navigator.maxTouchPoints)) > 0;
  const press = async (locator) => (touch ? locator.tap() : locator.click());
  const editingState = () => page.evaluate(() => {
    const dialog = [...document.querySelectorAll("[role=dialog]")].find((d) => d.getBoundingClientRect().width > 0);
    const title = dialog ? document.getElementById(dialog.getAttribute("aria-labelledby"))?.textContent ?? dialog.textContent.slice(0, 40) : null;
    const panels = [...document.querySelectorAll(".rule-panel")];
    const panel = panels.find((p) => p.getBoundingClientRect().width > 0);
    const base = { dialog: title, dialogBox: dialog ? (({ left, top, width, height }) => [left, top, width, height].map(Math.round))(dialog.getBoundingClientRect()) : null, editingInDocument: panels.length, editingSeen: !!panel, y: Math.round(scrollY) };
    if (!panel) return base;
    const open = panel.querySelector(".condition-body > .button[aria-expanded=true]");
    const field = panel.querySelector(".condition-open input");
    return { ...base, crumb: panel.querySelector(".rule-panel-top")?.textContent?.slice(0, 50) ?? null, openRow: open ? open.textContent : null, openPath: open ? open.closest(".condition-item").dataset.path : null, hasPick: !!panel.querySelector(".condition-open"), field: field ? field.value : null, focused: document.activeElement?.textContent?.slice(0, 30) ?? null };
  });
  await press(page.locator(".rule-panel:visible .condition-body > .button:visible").nth(3));
  await page.waitForTimeout(600);
  const field = page.locator(".rule-panel:visible .condition-open input").first();
  await field.fill("5");
  await page.waitForTimeout(400);
  const before = await editingState();
  await press(page.getByRole("button", { name: "Wznów", exact: true }).first());
  await page.locator("[role=dialog]").first().waitFor({ state: "visible", timeout: 20000 });
  await page.waitForTimeout(800);
  const covered = await editingState();
  await press(page.locator("[role=dialog] button", { hasText: "✕" }).first());
  await page.waitForTimeout(800);
  const after = await editingState();
  return { touch, before, covered, after };
}
