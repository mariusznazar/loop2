#!/bin/bash
# load.sh <doc.json>: sends the document as the page's save and opens the map run, paused.
set -euo pipefail
cd the task's worktree
{ printf 'async (page) => {\n  const saved = '; tr -d '\n' < "$1"; cat <<'EOS'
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
} > .playwright-cli/fixwhole-send.js
playwright-cli -s=fixwhole --raw run-code --filename .playwright-cli/fixwhole-send.js
playwright-cli -s=fixwhole reload > /dev/null 2>&1
sleep 1
playwright-cli -s=fixwhole goto "https://127.0.0.1:58592/#/postac/1/przejscie" > /dev/null 2>&1
sleep 1
