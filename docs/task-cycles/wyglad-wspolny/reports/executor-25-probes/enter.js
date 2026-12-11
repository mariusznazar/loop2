async (page) => {
  await page.getByRole("button", { name: "Załóż konto", exact: true }).first().tap();
  await page.getByRole("textbox", { name: "Adres e-mail" }).fill("agent25@example.test");
  await page.getByRole("textbox", { name: "Hasło", exact: true }).fill("abcdefghijkl1234");
  await page.getByRole("textbox", { name: "Powtórz hasło" }).fill("abcdefghijkl1234");
  await page.getByRole("button", { name: "Załóż konto", exact: true }).last().tap();
  await page.getByRole("textbox", { name: "Imię nowej postaci" }).waitFor();
  await page.getByRole("textbox", { name: "Imię nowej postaci" }).fill("Ala");
  await page.getByRole("button", { name: "Załóż", exact: true }).tap();
  await page.getByRole("link", { name: "Mapy", exact: true }).tap();
  await page.getByText("Skraj lasu").first().tap();
  await page.getByRole("button", { name: /^Wejdź: Ala/ }).tap();
  await page.waitForTimeout(1500);
  return page.url();
}
