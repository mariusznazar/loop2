#!/usr/bin/env bash
# usage: mksend.sh <state.json> <out.js>
{
  printf 'async (page) => {\n  const saved = '
  tr -d '\n' <"$1"
  cat <<'JS'
;
  const reply = await page.evaluate(async (saved) => {
    const current = await (await fetch("/api/saved-game")).json();
    const r = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: current.save?.revision ?? 0, game: saved.game }) });
    return `${r.status} ${await r.text()}`;
  }, saved);
  await page.reload();
  await page.waitForTimeout(1000);
  return reply;
}
JS
} >"$2"
