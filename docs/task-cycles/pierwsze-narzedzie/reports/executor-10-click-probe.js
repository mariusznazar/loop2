// The place of the cell „Wytwórz” and of the page before the button of the mouse goes down on it, and while it is down.
async (page) => {
  await page.reload();
  await page.waitForTimeout(2000);
  const base = page.url().split("#")[0];
  await page.goto(base + "#/programy");
  await page.waitForTimeout(800);
  await page.getByRole("button", { name: "+ reguła" }).first().click();
  await page.waitForTimeout(500);
  await page.getByRole("dialog").getByRole("button", { name: /^Czynność:/ }).click();
  await page.waitForTimeout(400);
  const cell = page.getByRole("dialog").getByRole("button", { name: "Wytwórz", exact: true });
  await cell.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const read = () => page.evaluate(() => {
    const c = [...document.querySelectorAll("[role=dialog] .pick-cell")].find((e) => e.innerText.trim() === "Wytwórz");
    const r = c.getBoundingClientRect();
    return { cellTop: Math.round(r.top), scrollY: Math.round(scrollY), pageHeight: document.documentElement.scrollHeight, view: innerHeight, windowText: document.querySelector("[role=dialog]").innerText.includes("Cel czynności") };
  });
  const box = await cell.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const before = await read();
  await page.mouse.down();
  await page.waitForTimeout(300);
  const down = await read();
  await page.mouse.up();
  await page.waitForTimeout(300);
  const up = await read();
  await page.getByRole("button", { name: "Zamknij okno" }).click();
  return { before, down, up };
}
