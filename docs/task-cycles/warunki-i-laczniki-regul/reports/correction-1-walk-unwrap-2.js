async (page) => {
  const read = () => page.evaluate(() => {
    const panel = document.querySelector('.rule-panel');
    const field = [...panel.querySelectorAll('.rule-panel-field')].find((f) => f.querySelector('.rule-panel-label')?.textContent === 'Warunek');
    return {
      brackets: field.querySelectorAll('.condition-bracket').length,
      rows: [...field.querySelectorAll('.condition-body > .button')].map((b) => b.textContent + (b.getAttribute('aria-pressed') === 'true' ? ' [open]' : '')),
      unbracket: [...field.querySelectorAll('button')].filter((b) => b.textContent === 'Usuń nawias').length,
      focus: document.activeElement?.textContent ?? null,
      ruleRow: [...document.querySelectorAll('.rule-list-row')].map((r) => r.querySelector('.rule-sentence')?.textContent),
    };
  });
  await page.locator('.rule-panel .condition-bracket > .condition-list-controls button', { hasText: 'Usuń nawias' }).click();
  await page.waitForTimeout(800);
  return { step: 'after Usuń nawias', ...(await read()) };
}
