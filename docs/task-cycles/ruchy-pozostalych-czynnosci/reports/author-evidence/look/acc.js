async (page) => {
  await page.getByRole("button", { name: "Załóż konto" }).first().click();
  await page.getByLabel("Adres e-mail").fill("agent@example.test");
  await page.getByLabel("Hasło", { exact: true }).fill("agent-password-1");
  await page.getByLabel("Powtórz hasło").fill("agent-password-1");
  await page.getByRole("button", { name: "Załóż konto" }).last().click();
  await page.getByText("Drużyna").first().waitFor();
  await page.waitForTimeout(500);
  await page.clock.install();
  return page.url();
}
