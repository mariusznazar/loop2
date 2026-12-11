async (page) => {
  const out = {};
  const lines = () => page.evaluate(() => [...document.querySelectorAll(".character-gear-pick .pick-cell")].map((c) => {
    const name = c.querySelector(".pick-cell-name");
    const lh = parseFloat(getComputedStyle(name).lineHeight);
    return `${Math.round(name.getBoundingClientRect().height / lh)}l w${Math.round(name.getBoundingClientRect().width)} h${Math.round(c.getBoundingClientRect().height)}`;
  }).join(", "));
  const tiles = page.locator(".character-screen-gear .button.tile");
  const touch = await page.evaluate(() => navigator.maxTouchPoints > 0);
  for (const [key, index] of [["mainHand", 3], ["torso", 1], ["head", 0], ["secondHand", 4], ["pocket1", 6]]) {
    const t = tiles.nth(index);
    if (touch) await t.tap(); else await t.click();
    const now = await lines();
    await page.evaluate(() => document.querySelector(".character-gear-pick-cells").classList.remove("gear-pick-place"));
    const before = await lines();
    await page.evaluate(() => document.querySelector(".character-gear-pick-cells").classList.add("gear-pick-place"));
    out[key] = { now, before7x10: before };
  }
  return out;
}
