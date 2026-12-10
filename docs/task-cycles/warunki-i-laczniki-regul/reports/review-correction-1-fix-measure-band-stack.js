async (page) =>
  page.evaluate(() => {
    const r = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return { top: Math.round(b.top), bottom: Math.round(b.bottom), left: Math.round(b.left), right: Math.round(b.right), height: Math.round(b.height) };
    };
    const section = document.querySelector(".run-program");
    const panel = section?.querySelector(".program-panel");
    const hints = [...(section?.querySelectorAll(".hint") ?? [])];
    const stackTop = Math.min(...hints.map((h) => h.getBoundingClientRect().top));
    const stackBottom = Math.max(...hints.map((h) => h.getBoundingClientRect().bottom));
    const heading = [...(section?.querySelectorAll("*") ?? [])].find(
      (el) => el.childElementCount === 0 && el.textContent.trim().startsWith("sprawdzane od góry"),
    );
    const groupHeader = section?.querySelector(".rule-list-header");
    const list = section?.querySelector(".rule-list");
    const listStart = Math.round((heading ?? list).getBoundingClientRect().top);
    const stack = Math.round(stackBottom - stackTop);
    const sectionBox = r(section);
    return {
      viewport: `${innerWidth} x ${innerHeight}`,
      menuBar: r(document.querySelector("nav, .menu-bar, header")),
      runHeader: r(document.querySelector(".run-header")),
      worldArea: r(document.querySelector(".world-area")),
      section: sectionBox,
      band: r(section?.querySelector(".discovery-band")),
      panel: r(panel),
      hints: hints.map((h) => ({ ...r(h), text: h.textContent.slice(0, 25) })),
      stack,
      listStartSprawdzane: listStart,
      groupHeader: r(groupHeader),
      roomFromSectionTopToListStart: listStart - sectionBox.top,
      roomFromSectionTopToGroupHeader: Math.round(groupHeader.getBoundingClientRect().top) - sectionBox.top,
      wayB_stackTopIfLowerEdgeAtListStart: listStart - stack,
      wayB_fitsInSection: listStart - stack >= sectionBox.top,
    };
  })
