async (page) => page.evaluate(() => {
  const w = document.querySelector(".rule-panel");
  if (!w) return { window: null };
  const depth = (el) => { let d = 0; for (let e = el; e; e = e.parentElement?.closest(".condition-list")) d += 1; return d; };
  const field = w.querySelector(".rule-panel-field .condition-list")?.parentElement;
  const rows = [...field.querySelectorAll(".condition-body > .button")];
  const active = document.activeElement;
  return {
    heading: w.querySelector(".rule-panel-heading")?.textContent,
    lists: [...field.querySelectorAll(".condition-list")].map((l) => `level ${depth(l)} parts ${l.querySelectorAll(":scope > .condition-item").length}${l.querySelector(":scope > .condition-switch .selected") ? " switch " + l.querySelector(":scope > .condition-switch .selected").textContent : ""}${l.querySelector(":scope > .condition-depth") ? " label " + l.querySelector(":scope > .condition-depth").textContent : ""}`),
    rows: rows.map((r) => `${depth(r)}:${r.textContent}${r.getAttribute("aria-pressed") === "true" ? " [open]" : ""}`),
    focus: `${active.className} "${active.textContent.slice(0, 40)}" in open part: ${!!active.closest(".condition-open")}`,
  };
})
