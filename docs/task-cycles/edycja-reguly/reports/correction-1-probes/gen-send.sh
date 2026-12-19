#!/usr/bin/env bash
# Writes .runs/correction-1/send-state-$1.js, which PUTs .runs/correction-1/state-$1.json as the saved game.
set -e
{ printf 'async (page) => {\n  const saved = '; tr -d '\n' < ".runs/correction-1/state-$1.json"; cat <<'EOS'
;
  return page.evaluate(async (saved) => {
    const current = await (await fetch("/api/saved-game")).json();
    const reply = await fetch("/api/saved-game", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ version: saved.version, basedOn: current.save?.revision ?? 0, game: saved.game }),
    });
    return `${reply.status} ${await reply.text()}`;
  }, saved);
}
EOS
} > ".runs/correction-1/send-state-$1.js"
