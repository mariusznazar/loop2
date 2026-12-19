async (page) => page.evaluate(() => {
  const panel = document.querySelector(".rule-panel");
  if (!panel) return "no panel";
  const open = panel.querySelector(".condition-open");
  const cells = (el) => [...(el?.querySelectorAll(".pick-cell") ?? [])].map((c) => c.querySelector(".pick-cell-name").textContent + (c.getAttribute("aria-pressed") === "true" ? " *" : ""));
  const pills = [...panel.querySelectorAll(".rule-panel-groups button")].map((b) => b.textContent + (b.getAttribute("aria-pressed") === "true" ? " *" : ""));
  const cols = [...panel.querySelectorAll(".rule-panel-cells")].map((g) => getComputedStyle(g).gridTemplateColumns);
  const action = panel.querySelector('button[aria-label^="Czynność"]');
  return {
    heading: panel.querySelector(".rule-panel-heading")?.textContent,
    conditionOpen: !!open,
    rows: [...panel.querySelectorAll(".condition-body > .button")].map((b) => b.textContent + (b.getAttribute("aria-pressed") === "true" ? " (open)" : "")),
    pills, cells: cells(panel), cols,
    action: action && [action.getAttribute("aria-label"), action.textContent, action.getAttribute("aria-pressed")],
    steps: [...panel.querySelectorAll(".rule-panel-step")].map((s) => s.textContent),
    focus: document.activeElement && (document.activeElement.className + " " + document.activeElement.textContent.slice(0, 30)),
  };
})
