async (page) => page.evaluate(() => {
  const field = document.querySelector(".rule-panel");
  if (!field) return "no window";
  const depth = (el) => { let d = 0; for (let e = el; e; e = e.parentElement?.closest(".condition-list")) d += 1; return d; };
  return [...field.querySelectorAll(".condition-list")].map((list) => {
    const r = list.getBoundingClientRect();
    const sw = [...list.children].find((c) => c.matches(".condition-switch"));
    const row = list.querySelector(":scope > .condition-item > .condition-body > .button");
    const label = [...list.children].find((c) => c.matches(".condition-depth"));
    return `level ${depth(list)} list ${Math.round(r.left)}..${Math.round(r.right)} (${Math.round(r.width)})` +
      (sw ? ` switch ${Math.round(sw.scrollWidth)}/${Math.round(sw.clientWidth)}` : "") +
      (row ? ` row ${Math.round(row.getBoundingClientRect().left)}..${Math.round(row.getBoundingClientRect().right)} h${Math.round(row.getBoundingClientRect().height)}` : "") +
      (label ? ` label "${label.textContent}"` : "");
  });
})
