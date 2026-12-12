async (page) => page.evaluate(() => {
  const r = (e) => e.getBoundingClientRect();
  const out = { width: innerWidth, regions: [] };
  for (const region of document.querySelectorAll(".region")) {
    const track = region.querySelector(".region-track");
    const pic = region.querySelector(".region-picture");
    const t = r(track);
    const circles = [...region.querySelectorAll(".region-circle")].slice(0, 3).map((c) => {
      const d = c.querySelector(".region-disc");
      const dr = r(d);
      const lab = c.querySelector(".region-label, .region-condition");
      return {
        cls: c.className, disc: [dr.width, dr.height],
        centre: [Math.round((dr.left + dr.width / 2 - t.left) * 10) / 10, Math.round((dr.top + dr.height / 2 - t.top) * 10) / 10],
        node: [r(c).width, r(c).height],
        label: lab ? [getComputedStyle(lab).fontSize, getComputedStyle(lab).color, getComputedStyle(lab).textShadow] : null,
        border: getComputedStyle(d).borderTopWidth + " " + getComputedStyle(d).borderTopColor,
        opacity: getComputedStyle(c).opacity,
      };
    });
    out.regions.push({
      name: region.querySelector(".region-name").textContent,
      cls: region.className,
      track: [t.width, t.height],
      scrollW: region.querySelector(".region-scroll").scrollWidth, clientW: region.querySelector(".region-scroll").clientWidth,
      filter: getComputedStyle(pic).filter, bgSize: getComputedStyle(pic).backgroundSize, bgPos: getComputedStyle(pic).backgroundPosition, bgRepeat: getComputedStyle(pic).backgroundRepeat,
      picRect: [r(pic).width, r(pic).height],
      bar: [r(region.querySelector(".region-bar")).width, r(region.querySelector(".region-bar")).height, region.querySelector(".region-bar-fill").style.width],
      circles,
    });
  }
  const root = document.documentElement;
  out.pageScrollsToTheSide = root.scrollWidth > root.clientWidth;
  return out;
})
