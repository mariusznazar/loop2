async (page) => page.evaluate(() => {
  const r = (el) => { const b = el.getBoundingClientRect(); return [Math.round(b.top * 10) / 10, Math.round(b.bottom * 10) / 10]; };
  return [...document.querySelectorAll(".hint-figure")].map((f) => ({
    caption: f.querySelector("figcaption").textContent,
    sampleBox: r(f.querySelector(".hint-sample")),
    stack: r(f.querySelector(".hint-place")),
    stackChildren: r(f.querySelector(".hint-place").lastElementChild),
    text: r(f.querySelector(".hint-sample-under")),
    captionBox: r(f.querySelector("figcaption")),
  }));
})
