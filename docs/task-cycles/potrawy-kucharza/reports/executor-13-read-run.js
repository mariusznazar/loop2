async (page) => {
  return page.evaluate(async () => {
    const j = await (await fetch("/api/saved-game")).json();
    const g = j.save.game;
    const shown = [...document.querySelectorAll("button")]
      .map((b) => b.textContent)
      .filter((t) => /bez |Sytość|Temperatura/.test(t));
    const minute = (document.body.innerText.match(/Minuta \d+[^\n]*/) || [""])[0];
    return JSON.stringify({
      rev: j.save.revision,
      screenMinute: minute,
      savedMinute: g.run && g.run.minute,
      dish: g.run && g.run.dish,
      satiety: g.run && g.run.body.satiety,
      temp: g.run && g.run.body.temperature,
      backpack: g.run && [g.run.character.backpack.berrySoup, g.run.character.backpack.mossBrew],
      shown,
    });
  });
}
