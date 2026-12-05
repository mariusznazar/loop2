async (page) => {
  await page.goto(new URL("/#/mapy/forestEdge", page.url()).href);
  await page.waitForTimeout(1200);
  return page.evaluate(() => {
    const box = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.top * 10) / 10, Math.round(r.bottom * 10) / 10, Math.round(r.left), Math.round(r.right), e.hasAttribute("inert") ? "inert" : ""].join(" "); };
    return {
      w: innerWidth,
      heading: box(".maps-who-heading"),
      name: box(".maps-who-name"),
      resurrection: box(".maps-who-resurrection"),
      loop: box(".maps-who-loop"),
      stop: box(".maps-who-loop button"),
      frame: box(".maps-who-program .hint"),
      close: box(".maps-who-program .hint button"),
      program: box(".maps-who-program"),
      select: box(".maps-who-program select"),
      enter: box(".maps-who-enter button"),
      scrollsToTheSide: document.documentElement.scrollWidth > innerWidth,
    };
  });
}
