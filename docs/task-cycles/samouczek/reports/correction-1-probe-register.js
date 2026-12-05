async (page) => {
  const reply = await page.evaluate(async () => {
    const email = `agent${Date.now()}@example.test`;
    const password = "made-up-password-123";
    const r = await fetch("/api/accounts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password, passwordConfirmation: password }) });
    return r.status;
  });
  await page.reload();
  await page.waitForTimeout(800);
  return reply;
}
