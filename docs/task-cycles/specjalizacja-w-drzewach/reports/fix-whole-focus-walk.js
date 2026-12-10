async (page) => {
  await page.goto(new URL("#/postac/1", page.url()).href);
  await page.getByRole("button", { name: "Eksploracja" }).press("Enter");
  const state = () =>
    page.evaluate(() => {
      const el = document.activeElement;
      return el === document.body ? "BODY" : el.getAttribute("aria-label") ?? el.tagName;
    });
  const disabled = (name) => page.getByRole("button", { name, exact: true }).isDisabled();
  const log = [];
  const step = async (button, key) => {
    const target = page.getByRole("button", { name: button, exact: true });
    await target.focus();
    await page.keyboard.press(key);
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => setTimeout(done, 200))));
    log.push(`${key} on "${button}": disabled now ${await disabled(button)}, focus on "${await state()}"`);
  };
  await step("Kup: Wprawny krok", "Enter");
  await step("Cofnij: Wprawny krok", "Space");
  await step("Kup: Zwiad", "Enter");
  await step("Kup: Wprawny krok", "Enter");
  await step("Cofnij: Wprawny krok", "Enter");
  await step("Cofnij: Zwiad", "Enter");
  await page.keyboard.press("Tab");
  log.push(`Tab after that: focus on "${await state()}"`);
  return log.join("\n");
}
