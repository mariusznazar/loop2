async (page) => {
  await page.getByRole("button", { name: "Załóż konto" }).first().click();
  await page.getByLabel("Adres e-mail").fill("walk33@example.test");
  await page.getByLabel("Hasło", { exact: true }).fill("dlugiehaslo-agenta-33");
  await page.getByLabel("Powtórz hasło").fill("dlugiehaslo-agenta-33");
  await page.getByRole("button", { name: "Załóż konto" }).last().click();
  await page.waitForTimeout(2500);
  return (await page.evaluate(() => document.body.innerText)).slice(0, 300);
}
