async (page) =>
  page.evaluate(() => {
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return `${Math.round(r.top)}..${Math.round(r.bottom)} x ${Math.round(r.left)}..${Math.round(r.right)}`;
    };
    const panel = document.querySelector(".run-screen .program-panel") ?? document.querySelector(".program-panel");
    const place = panel?.querySelector(":scope > .hint-place, .hint-place");
    const header = panel?.querySelector(".rule-list-header");
    const hints = [...(panel?.querySelectorAll(".hint") ?? [])].map((h) => `${box(h)} "${h.textContent.slice(0, 30)}"`);
    const hit = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const t = document.elementFromPoint(r.left + 20, r.top + r.height / 2);
      return t ? (el.contains(t) ? "uncovered" : `covered by ${t.className}`) : "off-screen";
    };
    const closes = [...(panel?.querySelectorAll('.hint button[aria-label="Zamknij podpowiedź"]') ?? [])].map((b) => {
      const r = b.getBoundingClientRect();
      const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return `${box(b)} ${b === t || b.contains(t) ? "in reach" : "hidden by " + (t && t.className)}`;
    });
    return {
      viewport: `${innerWidth} x ${innerHeight}`,
      panel: box(panel),
      firstChild: panel && box(panel.firstElementChild),
      place: box(place),
      runHeader: box(document.querySelector(".run-header, .run-screen > header, .run-head")),
      listTop: box(panel?.querySelector(".rule-list")),
      groupHeader: box(header),
      groupHeaderHit: hit(header?.querySelector(".rule-list-name") ?? header),
      groupHeaderLastLine: hit([...(header?.querySelectorAll(".rule-line") ?? [])].at(-1)),
      hints,
      closes,
    };
  })
