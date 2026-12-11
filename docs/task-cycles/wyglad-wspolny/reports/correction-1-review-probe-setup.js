async (page) => {
  await page.getByRole("button", { name: "Załóż konto", exact: true }).first().click();
  await page.getByLabel("Adres e-mail").fill("reviewer@example.test");
  await page.getByLabel("Hasło", { exact: true }).fill("reviewerpassword");
  await page.getByLabel("Powtórz hasło").fill("reviewerpassword");
  await page.getByRole("button", { name: "Załóż konto", exact: true }).last().click();
  await page.waitForTimeout(1500);
  await page.getByLabel("Imię nowej postaci").fill("Ala");
  await page.getByRole("button", { name: "Załóż", exact: true }).click();
  await page.waitForTimeout(800);
  return page.url();
}
