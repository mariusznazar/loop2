async (page) => page.evaluate(() => {
  const cs = (el, props) => { const s = getComputedStyle(el); return Object.fromEntries(props.map(p => [p, s[p]])); };
  const rect = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x*10)/10, y: Math.round(r.y*10)/10, w: Math.round(r.width*10)/10, h: Math.round(r.height*10)/10 }; };
  const q = (s) => document.querySelector(s);
  const waiting = q('.region-circle.waiting .region-disc');
  const padlock = q('.region-circle.padlock .region-disc');
  const label = q('.region-circle.waiting .region-label');
  const tab = q('.maps-catalog-tabs button');
  return {
    layout: { w: innerWidth, strips: q('.region-strips').className },
    title: { ...cs(q('.maps-catalog-title'), ['fontSize','fontWeight','color']), rect: rect(q('.maps-catalog-title')) },
    search: { rect: rect(q('.maps-catalog-search')), field: rect(q('.maps-catalog-search input')) },
    tabs: { bar: rect(q('.maps-catalog-tabs')), first: rect(tab), pos: getComputedStyle(q('.maps-catalog-tabs')).position, z: getComputedStyle(q('.maps-catalog-tabs')).zIndex, padInline: getComputedStyle(tab).paddingLeft, counters: [...document.querySelectorAll('.tab-counter')].map(c => [c.textContent, getComputedStyle(c).color]) },
    waitingDisc: { ...cs(waiting, ['boxShadow','fontSize','width','height','borderColor','color']) },
    padlockDisc: { ...cs(padlock, ['boxShadow','width','borderColor']) },
    label: { ...cs(label, ['color','textShadow','fontSize']) },
    strip: rect(q('.region-frame')),
  };
})
