// Writes the run-code file that sends a composed saved document from the signed-in page (working copy).
// usage: node make-send.mjs <document.json> <out.js>
import { readFileSync, writeFileSync } from "node:fs";

const [, , input, output] = process.argv;
const saved = readFileSync(input, "utf8").trim();
const code = `async (page) => {
  const saved = ${saved};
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
    return \`\${reply.status} \${await reply.text()}\`;
  }, saved);
}
`;
writeFileSync(output, code);
