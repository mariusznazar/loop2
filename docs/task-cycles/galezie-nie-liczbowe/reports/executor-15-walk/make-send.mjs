// Writes the Playwright run-code file that sends the composed document with the page's own session.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const root = process.cwd();
const saved = JSON.parse(readFileSync(join(root, ".runs", "executor-15", "state.json"), "utf8"));
mkdirSync(join(root, ".runs", "executor-15"), { recursive: true });
const body = [
  "async (page) => {",
  "  return page.evaluate(async (saved) => {",
  '    const current = await (await fetch("/api/saved-game")).json();',
  '    const reply = await fetch("/api/saved-game", {',
  '      method: "PUT",',
  '      headers: { "Content-Type": "application/json" },',
  "      body: JSON.stringify({",
  "        version: saved.version,",
  "        basedOn: current.save?.revision ?? 0,",
  "        game: saved.game,",
  "      }),",
  "    });",
  "    return `${reply.status} ${await reply.text()}`;",
  "  }, " + JSON.stringify(saved) + ");",
  "}",
  "",
].join("\n");
writeFileSync(join(root, ".runs", "executor-15", "send-state.js"), body, "utf8");
process.stdout.write("written\n");
