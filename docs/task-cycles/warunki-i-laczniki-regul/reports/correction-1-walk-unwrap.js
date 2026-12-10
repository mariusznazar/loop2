async (page) => {
  await page.getByRole('link', { name: 'Programy', exact: true }).click();
  await page.waitForTimeout(800);
  await page.locator('.rule-list-row', { hasText: 'Eksploruj' }).first().locator('.rule-sentence').click();
  await page.waitForTimeout(300);
  const read = () => page.evaluate(() => {
    const panel = document.querySelector('.rule-panel');
    const field = [...panel.querySelectorAll('.rule-panel-field')].find((f) => f.querySelector('.rule-panel-label')?.textContent === 'Warunek');
    return {
      brackets: field.querySelectorAll('.condition-bracket').length,
      rows: [...field.querySelectorAll('.condition-body > .button')].map((b) => b.textContent + (b.getAttribute('aria-pressed') === 'true' ? ' [open]' : '')),
      unbracket: [...field.querySelectorAll('button')].filter((b) => b.textContent === 'Usuń nawias').map((b) => ({ disabled: b.disabled, cls: b.className })),
      focus: document.activeElement?.textContent ?? null,
    };
  });
  const steps = [];
  steps.push({ step: 'opened', ...(await read()) });
  await page.locator('.rule-panel .condition-row-controls button[aria-label="Warunek w nawias"]').click();
  await page.waitForTimeout(1500);
  steps.push({ step: 'after W nawias', ...(await read()) });
  return steps;
}
