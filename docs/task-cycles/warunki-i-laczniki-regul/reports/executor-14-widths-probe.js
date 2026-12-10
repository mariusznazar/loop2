async (page) => page.evaluate(() => {
  const rows = [...document.querySelectorAll("[data-rule]")].filter((e) => e.checkVisibility());
  return rows.filter((r) => ["8", "9"].includes(r.dataset.rule)).map((r) => ({
    rule: r.dataset.rule,
    textWidths: [...r.querySelectorAll(".rule-condition .rule-line")].map(
      (l) => `${l.querySelectorAll(".rule-line-cell").length}:${Math.round(l.querySelector(".rule-line-text").getBoundingClientRect().width)}`),
  }));
})
