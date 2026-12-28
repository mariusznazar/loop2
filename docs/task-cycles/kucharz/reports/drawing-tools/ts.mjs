import { register } from "node:module";
register("data:text/javascript," + encodeURIComponent(`
import { existsSync } from "node:fs"; import { fileURLToPath } from "node:url";
export async function resolve(s, c, n) { if (s.startsWith(".") && s.endsWith(".js") && c.parentURL) {
  const u = new URL(s.replace("/dist/browser/", "/src/browser/").replace(/\\.js$/, ".ts"), c.parentURL); if (existsSync(fileURLToPath(u))) return { url: u.href, shortCircuit: true }; } return n(s, c); }`));
