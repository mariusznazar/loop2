// Crafted requests against serveDrawings over the built dist/drawings (run from the worktree root).
import { connect } from "node:net";
import { serveDrawings } from "../../scripts/drawings.mjs";
const server = await serveDrawings("dist/drawings");
const { port } = server.address();
function raw(line, host = `127.0.0.1:${port}`) {
  return new Promise((resolve) => {
    let data = "";
    const socket = connect({ host: "127.0.0.1", port }, () =>
      socket.write(`${line} HTTP/1.1\r\nHost: ${host}\r\nConnection: close\r\n\r\n`),
    );
    socket.setTimeout(5000, () => { socket.destroy(); resolve("TIMEOUT"); });
    socket.setEncoding("latin1");
    socket.on("data", (chunk) => (data += chunk));
    socket.on("end", () => {
      const head = data.split("\r\n")[0];
      const location = /\r\nlocation: (.*)\r\n/i.exec(data)?.[1] ?? "";
      const leak = /"devDependencies"|# Coding guidelines|\[extensions\]/.test(data);
      resolve(`${head} len=${data.length} ${location}${leak ? " LEAK" : ""}`);
    });
    socket.on("error", (error) => resolve(error.code));
  });
}
const paths = [
  "/rysunki", "/rysunki/", "/rysunki/index.html", "/RYSUNKI/index.html", "/rysunki/sprites", "/rysunki/sprites/",
  "//rysunki", "/rysunki//evil.example", "/",
  "/rysunki/..\\..\\package.json", "/rysunki\\..\\package.json", "/rysunki/%2e%2e%5c%2e%2e%5cpackage.json",
  "/rysunki/..%2f..%2fpackage.json", "/rysunki/%252e%252e/%252e%252e/package.json", "/rysunki/..%c0%af..%c0%afpackage.json",
  "/rysunki/%00", "/rysunki/index.html%00.png", "/rysunki/%zz", "/rysunki/CON", "/rysunki/NUL", "/rysunki/COM1",
  "/rysunki/index.html::$DATA", "/rysunki/C:/Windows/win.ini", "/rysunki/%5c%5c127.0.0.1%5cc$%5cWindows%5cwin.ini",
  "/rysunki/.%2e/.%2e/package.json", "http://evil.example/rysunki/../../package.json",
];
for (const path of paths) console.log("%s %s", JSON.stringify(path), await raw(`GET ${path}`));
for (const method of ["HEAD", "POST", "PUT", "DELETE"])
  console.log(method, await raw(`${method} /rysunki/index.html`));
console.log("foreign Host", await raw("GET /rysunki/index.html", "evil.example"));
server.closeAllConnections();
server.close();
