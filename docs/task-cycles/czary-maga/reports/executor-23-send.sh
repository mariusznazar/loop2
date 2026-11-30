#!/bin/bash
# usage: send.sh <doc.json>  -> writes .playwright-cli/send-state.js and runs it
doc="$1"
{ printf 'async (page) => {\n  const saved = '; tr -d '\n' < "$doc"; cat <<'EOF'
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
EOF
} > .playwright-cli/send-state.js
playwright-cli --raw run-code --filename .playwright-cli/send-state.js
