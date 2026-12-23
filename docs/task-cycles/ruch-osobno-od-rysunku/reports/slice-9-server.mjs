// Serves the two harness sites (old on 47801, new on 47802), takes screenshots back, ends on /stop.
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json" };
const servers = [["old", 47801], ["new", 47802]].map(([name, port]) =>
  createServer(async (request, response) => {
    const path = posix.normalize(decodeURIComponent(new URL(request.url, "http://x").pathname));
    if (path === "/stop") {
      response.end();
      for (const s of servers) { s.close(); s.closeAllConnections(); }
      return;
    }
    const own = path.startsWith("/shots/") || path === "/scenarios.json";
    const file = join(own ? here : join(here, "site", name), path === "/" ? "index.html" : path);
    if (request.method === "PUT") {
      const chunks = [];
      for await (const chunk of request) chunks.push(chunk);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, Buffer.concat(chunks));
      return response.end();
    }
    try {
      const body = await readFile(file);
      response.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store" });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  }).listen(port, "127.0.0.1"),
);
