// Writes the browser script that sends a saved document through the ordinary save request: the
// revision held is read first, as the page does. Arguments: the document's JSON file, the script's path.
import { readFileSync, writeFileSync } from "node:fs";

const saved = readFileSync(process.argv[2], "utf8").trim();
const body = `async (page) => {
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
writeFileSync(process.argv[3], body, "utf8");
