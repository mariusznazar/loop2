async (page) =>
  page.evaluate(() => {
    const area = document.querySelector(".world-area");
    if (area === null) return "no world area";
    const box = area.getBoundingClientRect();
    const style = getComputedStyle(area);
    const right = box.left + area.clientLeft + area.clientWidth - parseFloat(style.paddingRight);
    const wider = [...area.querySelectorAll("*")]
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.width > 0 && r.right > right + 0.5)
      .map(({ el, r }) => `${el.tagName.toLowerCase()}.${String(el.className).trim().split(/\s+/).join(".")} "${(el.textContent || "").trim().slice(0, 30)}" ${Math.round(r.left)}..${Math.round(r.right)} sw ${el.scrollWidth} cw ${el.clientWidth}`);
    return {
      area: `${Math.round(box.left)}..${Math.round(box.right)} client ${area.clientWidth} scroll ${area.scrollWidth} padding ${style.paddingLeft}/${style.paddingRight} overflow ${style.overflowX}`,
      contentRight: Math.round(right),
      wider,
    };
  })
