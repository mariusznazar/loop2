() => {
  const cells = [...document.querySelectorAll(".body-row button, .body-row > *")].slice(0, 12);
  const out = {};
  for (const b of document.querySelectorAll("button")) {
    const l = b.getAttribute("aria-label") || b.innerText;
    if (/^(Temperatura|Sytość|Zdrowie|Energia natury)/.test(l)) {
      const cs = getComputedStyle(b);
      out[l.split(" ")[0]] = { label: l.replace(/\s+/g, " "), text: b.innerText.replace(/\s*\n+\s*/g, " | "), border: cs.borderTopColor, cls: b.className, w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) };
    }
  }
  return out;
}
