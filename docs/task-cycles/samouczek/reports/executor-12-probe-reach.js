async (page) => page.evaluate(() => {
  const area = [...document.querySelectorAll('.run-program, .screen.programs-screen')].find((e) => e.checkVisibility());
  const frames = [...area.querySelectorAll('.hint')].map((h) => h.getBoundingClientRect());
  const win = area.querySelector('.rule-panel')?.getBoundingClientRect();
  return [...area.querySelectorAll('button, input, select, a[href], [tabindex]')]
    .filter((e) => !e.closest('.hint-place') && !e.closest('.rule-panel'))
    .map((e) => ({ e, b: e.getBoundingClientRect() }))
    .filter(({ b }) => frames.some((f) => b.top < f.bottom && b.bottom > f.top && b.right > f.left && b.left < f.right))
    .map(({ e }) => `${e.className.split(' ')[0]} ${(e.getAttribute('aria-label') ?? e.textContent).replace(/\s+/g, ' ').slice(0, 25)} ${e.closest('[inert]') ? 'inert' : 'REACHABLE'}`);
})
