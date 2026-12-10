async (page) =>
  page.evaluate(() => {
    const win = document.querySelector(".rule-panel");
    if (win === null) return "no window";
    const rows = [...win.querySelectorAll(".condition-body > .button")].map(
      (row) => `${row.getAttribute("aria-pressed") === "true" ? "[open] " : ""}${row.textContent}`,
    );
    const switches = [...win.querySelectorAll(".condition-switch")].map((s) =>
      [...s.querySelectorAll("button")].map((b) => `${b.textContent}${b.getAttribute("aria-pressed") === "true" ? "*" : ""}`).join("|"),
    );
    const words = [...win.querySelectorAll(".condition-connective")].map((w) => w.textContent);
    const open = win.querySelector(".condition-open");
    const active = document.activeElement;
    const labels = [...win.querySelectorAll(".rule-panel-label")].map((l) => l.textContent);
    const openPick = win.querySelector(".rule-panel-pick")?.getAttribute("aria-label") ?? null;
    return {
      heading: win.querySelector(".rule-panel-heading").textContent,
      rows, switches, words, labels, openPick,
      openUnder: open?.previousElementSibling?.textContent ?? null,
      focus: `${active.tagName} ${(active.textContent || active.getAttribute("aria-label") || "").slice(0, 40)}`,
    };
  })
