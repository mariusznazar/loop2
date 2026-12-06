#!/bin/sh
# usage: send.sh <map>   builds .runs/shots/send-<map>.js from state-<map>.json and runs it
m=$1
{ printf 'async (page) => {\n  const saved = '; tr -d '\n' < .runs/shots/state-$m.json; cat <<'EOT'
;
  return page.evaluate(async (saved) => {
    const current = await (await fetch("/api/saved-game")).json();
    const reply = await fetch("/api/saved-game", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        version: saved.version,
        basedOn: current.save?.revision ?? 0,
        game: saved.game,
      }),
    });
    return `${reply.status} ${await reply.text()}`;
  }, saved);
}
EOT
} > .runs/shots/send-$m.js
playwright-cli --raw run-code --filename .runs/shots/send-$m.js
