async (page) =>
  page.evaluate(() => {
    const panel = document.querySelector(".run-screen .program-panel");
    const hints = [...panel.querySelectorAll(".hint")];
    const last = hints.at(-1);
    const copy = last.cloneNode(true);
    copy.querySelector(".hint-text").textContent =
      "Przy każdym odkryciu gra staje, żebyś mógł dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje zakładka „Teren”.";
    hints[0].parentElement.insertBefore(copy, hints[0]);
    const all = [...panel.querySelectorAll(".hint")];
    const top = all[0].getBoundingClientRect().top;
    const bottom = all.at(-1).getBoundingClientRect().bottom;
    const heights = all.map((h) => Math.round(h.getBoundingClientRect().height));
    const panelTop = panel.getBoundingClientRect().top;
    const header = panel.querySelector(".rule-list-header").getBoundingClientRect();
    const section = panel.closest(".run-program").getBoundingClientRect();
    copy.remove();
    return {
      heights,
      stack: Math.round(bottom - top),
      head: Math.round(top - panelTop),
      sectionTopToPanelTop: Math.round(panelTop - section.top),
      roomAboveGroupHeaderFromPanelTop: Math.round(header.top - panelTop),
      groupHeaderHeight: Math.round(header.height),
    };
  })
