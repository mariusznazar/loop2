async (page) => page.evaluate(() => {
  const CONTROLS = "button, input, select, textarea, a[href], [tabindex]";
  const name = (el) => `${el.tagName.toLowerCase()}.${String(el.className).split(/\s+/)[0]} "${(el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 45)}"`;
  const screens = [...document.querySelectorAll(".screen")].filter((s) => s.checkVisibility());
  return screens.map((screen) => {
    const frames = [...screen.querySelectorAll(".hint-place > .hint")].filter((f) => f.checkVisibility());
    const boxes = frames.map((f) => f.getBoundingClientRect());
    const over = (el) => {
      const r = el.getBoundingClientRect();
      return boxes.map((b, i) => ({ i, v: Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top), beside: r.right < b.left || r.left > b.right }))
        .filter((o) => o.v > 0 && !o.beside && r.height > 0);
    };
    const stackAfter = (el) => frames.length > 0 && frames.some((f) => (f.parentElement.compareDocumentPosition(el) & 2) !== 0);
    const row = (el) => {
      const r = el.getBoundingClientRect();
      return `${name(el)} [${r.top.toFixed(1)}..${r.bottom.toFixed(1)}] overlap=${over(el).map((o) => `${o.i}:${o.v.toFixed(1)}`).join(",") || "none"}${stackAfter(el) ? " before-a-stack" : ""}`;
    };
    const controls = [...screen.querySelectorAll(CONTROLS)].filter((el) => !el.closest(".hint-place") && el.checkVisibility());
    return {
      screen: screen.className,
      frames: frames.map((f, i) => `${i} [${boxes[i].top.toFixed(1)}..${boxes[i].bottom.toFixed(1)} x ${boxes[i].left.toFixed(0)}..${boxes[i].right.toFixed(0)}] ${f.textContent.slice(0, 40)}`),
      inert: [...screen.querySelectorAll("[inert]")].map(row),
      underButInReach: controls.filter((el) => over(el).length > 0 && !el.closest("[inert]")).map(row),
      closeInReach: frames.map((f) => !f.querySelector("button").closest("[inert]")),
      focus: document.activeElement === document.body ? "BODY" : name(document.activeElement),
    };
  });
})
