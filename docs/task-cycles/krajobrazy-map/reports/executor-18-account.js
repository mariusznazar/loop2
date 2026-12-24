async (page) => {
  await page.getByRole("button", { name: "Załóż konto" }).first().click();
  await page.getByLabel("Adres e-mail").fill("agent" + Date.now() + "@example.test");
  await page.getByLabel("Hasło", { exact: true }).fill("made-up-long-pass-1");
  await page.getByLabel("Powtórz hasło").fill("made-up-long-pass-1");
  await page.getByRole("button", { name: "Załóż konto" }).last().click();
  await page.waitForTimeout(3000);
  return [page.url(), (await page.evaluate(() => document.body.innerText)).slice(0, 300)];
}
