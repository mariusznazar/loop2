async (page) => {
  await page.getByRole("link", { name: "Siedziba", exact: true }).tap();
  await page.getByRole("button", { name: "Podejrzyj wyprawę" }).or(page.getByRole("link", { name: "Podejrzyj wyprawę" })).first().tap({ timeout: 5000 });
  await page.waitForTimeout(600);
  return await page.evaluate(() => {
    const row = document.querySelector(".now-row");
    const text = row.querySelector(".now-text");
    return ["Zaklnij płomykiem — Tłuk", "Wytwórz — Czapka z włókna", "Zaklnij ciepłem — Nogawice z włókna", "Eksploruj"].map((label) => {
      text.textContent = label;
      return [label, row.clientHeight, text.scrollHeight, text.clientWidth, row.querySelector(".now-right")?.textContent];
    });
  });
}
