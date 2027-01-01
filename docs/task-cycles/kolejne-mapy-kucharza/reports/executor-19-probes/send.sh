# usage: send.sh <state name>  (puts the document and reloads)
{ printf 'async (page) => {\n  const saved = '; tr -d '\n' < .runs/executor-19/$1.json; cat <<'X'
;
  const r = await page.evaluate(async (saved) => {
    const current = await (await fetch("/api/saved-game")).json();
    const reply = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ version: saved.version, basedOn: current.save?.revision ?? 0, game: saved.game }) });
    return `${reply.status} ${await reply.text()}`;
  }, saved);
  await page.evaluate(() => console.log("--- reload ---"));
  await page.reload();
  await page.locator(".game-view").waitFor();
  return r;
}
X
} > .playwright-cli/send-state.js
playwright-cli --raw run-code --filename .playwright-cli/send-state.js
