// Run as the function of a Playwright "run code" call (Chromium, viewport 360 x 700).
async (page) => {
  const root = "src/browser/";
  await page.setViewportSize({ width: 360, height: 700 });
  const measure = async (cls) => {
    const name = "a".repeat(60) + " (z wyprawy)";
    await page.setContent(`<!doctype html><meta charset="utf-8"><body><main class="app-main"><div><p class="${cls}">Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany z wyprawy zapisano jako program „${name}”.</p></div></main></body>`);
    await page.addStyleTag({ path: root + "tokens.css" });
    await page.addStyleTag({ path: root + "styles.css" });
    return page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  };
  return { asBuilt: await measure("confirmation-notice positive"), breaking: await measure("page-notice") };
}
