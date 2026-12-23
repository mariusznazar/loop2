
test("PROBE real app: partial reset", async () => {
  await onPage(async () => {
    const page = await startedPage();
    await confirmReset();
    await savePresent(page);
    assert.deepEqual(page.log.slice(2), ["saveGame", "saveGame"]);
    const [next] = page.named("saveGame")[0].args;
    assert.equal(next.basedOn, 4);
    assert.equal(next.afterRefusedLoad, true);
    assert.equal(pageNotices().length, 1);
    assert.equal(pageButton(RESET_TEXT).disabled, false);
    await press(pageButton("Konto"));
    assert.equal(pageButton("Wyloguj").disabled, false);
    await page.answer("saveGame", { kind: "failed" });
    mock.timers.tick(5_000);
    await settle();
    const [retry] = page.named("saveGame").at(-1).args;
    assert.equal(retry.afterRefusedLoad, true, "the retry is marked");
  });
});

test("PROBE real app: error nothing handled during a partial reset", async () => {
  await onPage(async () => {
    const page = await startedPage();
    await confirmReset();
    await inAct(() =>
      globalThis.window.dispatchEvent(
        new globalThis.window.ErrorEvent("error", { error: new TypeError("x"), cancelable: true }),
      ),
    );
    await savePresent(page);
    mock.timers.tick(60_000);
    await settle();
    assert.deepEqual(page.log.slice(2), ["saveGame"], "nothing more is sent");
    assert.deepEqual(programNames(), []);
    assert.match(bodyText(), /Coś w grze się zepsuło/);
  });
});
