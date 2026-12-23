import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
export async function serveDrawings(directory) {
  const root = resolve(directory);
  const server = createServer(async (request, response) => {
    try {
      if (!request.url.startsWith("/rysunki/")) throw new Error("out");
      const file = join(root, decodeURIComponent(request.url.slice("/rysunki/".length)));
      if (!file.startsWith(root)) throw new Error("out");
      response.end(await readFile(file));
    } catch {
      response.writeHead(404).end();
    }
  });
  return new Promise((ready) => server.listen(0, "127.0.0.1", () => ready(server)));
}
