async (page) => page.evaluate(() => {
  const out = {};
  for (const list of document.querySelectorAll(".rule-panel .condition-list")) {
    const top = list.querySelector(":scope > .condition-top-line");
    const lr = list.getBoundingClientRect();
    const cs = getComputedStyle(list);
    out[list.dataset.path || "top"] = {
      box: [Math.round(lr.left), Math.round(lr.right)], pad: [cs.paddingLeft, cs.paddingRight, cs.marginLeft, cs.marginRight],
      top: top ? [...top.children].map((c) => { const r = c.getBoundingClientRect(); return `${c.className || c.tagName} ${Math.round(r.left)}..${Math.round(r.right)} w${Math.round(r.width)}`; }) : null,
      items: [...list.querySelectorAll(":scope > .condition-item")].map((c) => { const r = c.getBoundingClientRect(); return `${c.className} ${Math.round(r.left)}..${Math.round(r.right)} sw${c.scrollWidth} cw${c.clientWidth}`; }),
    };
  }
  return out;
})
