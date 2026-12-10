async (page) => {
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  return page.evaluate(() => {
    const row = document.querySelector('[data-rule="1"]');
    const lines = [...row.querySelectorAll(".rule-line")].map((line) => ({
      columns: line.querySelectorAll(":scope > .rule-line-cell").length,
      text: Math.round(line.querySelector(".rule-line-text, .rule-action")?.getBoundingClientRect().width ?? 0),
    }));
    const host = row.querySelector(".rule-line-text");
    const labels = ["Zawsze", "Tu leży mniej niż", "Temperatura poniżej", "Sytość poniżej", "Energia natury poniżej", "Zapas poniżej", "Mam co najmniej", "Zostało mniej niż — ognisko", "Zdrowie poniżej", "Przeciwnik ma poniżej", "Z dala od — ognisko", "Puste"];
    const widths = labels.map((label) => {
      const span = document.createElement("span");
      span.style.whiteSpace = "nowrap";
      span.textContent = label;
      host.append(span);
      const w = span.getBoundingClientRect().width;
      span.remove();
      return [label, Math.round(w)];
    });
    return { page: innerWidth, lines, widths };
  });
}
