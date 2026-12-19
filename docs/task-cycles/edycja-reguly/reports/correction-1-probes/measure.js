async (page) => {
  return page.evaluate(() => {
    const root = document.documentElement;
    const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && el.checkVisibility({ visibilityProperty: true }); };
    const name = (el) => `${el.tagName.toLowerCase()}.${String(el.className).trim().split(/\s+/).join(".")} "${(el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 30)}"`;
    const all = [...document.body.querySelectorAll("*")].filter(visible);
    const outside = all.filter((el) => el.getBoundingClientRect().right > root.clientWidth + 0.5).map((el) => `${name(el)} ${Math.round(el.getBoundingClientRect().left)}..${Math.round(el.getBoundingClientRect().right)}`);
    const crossing = all.filter((el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth).map((el) => `${name(el)} ${el.scrollWidth} > ${el.clientWidth}`);
    const lists = [...document.querySelectorAll(".rule-panel .condition-list")].map((el) => { const r = el.getBoundingClientRect(); return `${el.dataset.path || "top"} ${Math.round(r.left)}..${Math.round(r.right)} sw${el.scrollWidth}/cw${el.clientWidth}`; });
    return { page: `${innerWidth}x${innerHeight}`, scrollWidth: root.scrollWidth, clientWidth: root.clientWidth, outside: outside.slice(0, 15), crossing: crossing.slice(0, 15), lists };
  });
}
