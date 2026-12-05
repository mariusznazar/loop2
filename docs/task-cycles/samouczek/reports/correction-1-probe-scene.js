async (page) => {
  const link = page.getByRole("link", { name: /Wróć do przejścia/ });
  if (await link.count()) await link.click();
  await page.waitForTimeout(1200);
  return page.evaluate(() => {
    const r1 = (n) => Math.round(n * 10) / 10;
    const box = (e) => { const r = e.getBoundingClientRect(); return `${r1(r.left)}..${r1(r.right)} (w ${r1(r.width)})`; };
    const world = document.querySelector(".world-area");
    const style = getComputedStyle(world);
    const inner = world.getBoundingClientRect().right - parseFloat(style.borderRightWidth);
    const wider = [...world.querySelectorAll("*")].filter((e) => e.getBoundingClientRect().right > inner + 0.5 && e.getBoundingClientRect().width > 0).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(" ")[0]} ${box(e)}`);
    const scene = document.querySelector(".scene");
    return {
      page: innerWidth,
      scrollsToTheSide: document.documentElement.scrollWidth > innerWidth,
      world: `${box(world)} client ${world.clientWidth} scroll ${world.scrollWidth} overflowX ${style.overflowX} padding ${style.padding}`,
      scene: scene ? `${box(scene)} client ${scene.clientWidth} scroll ${scene.scrollWidth} overflowX ${getComputedStyle(scene).overflowX}` : null,
      hints: document.querySelectorAll(".hint").length,
      wider: wider.slice(0, 20),
    };
  });
}
