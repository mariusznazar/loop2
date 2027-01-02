// Requests of ONE account, registered here over HTTP with its address never confirmed, to the whole
// built server, each left unfinished: the memory it holds after the fix of finding 2.
// "packed": about 700 bytes sent, 520 000 unpacked. "plain 64 KiB": the most one request could
// make the server hold before the change, when the save route took 64 KiB of plain JSON.
// Run from the root of a built worktree: node <this file>
import net from "node:net";
import { fork } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { createGzip } from "node:zlib";

const O = "https://game.example.test";
if (process.argv[2] === "server") {
  const load = (name) => import(pathToFileURL(join(process.cwd(), "dist/server", name)).href);
  const { createApp } = await load("app.js");
  const { openAccountRuntime } = await load("configuration.js");
  const dir = process.argv[3];
  await writeFile(join(dir, "keys.json"), JSON.stringify([randomBytes(32).toString("base64url")]));
  await writeFile(join(dir, "smtp"), "synthetic");
  const runtime = await openAccountRuntime({
    LOOP2_DATABASE_PATH: join(dir, "a.sqlite"),
    LOOP2_SESSION_SECRET_FILE: join(dir, "keys.json"),
    LOOP2_PUBLIC_ORIGIN: O,
    LOOP2_PROXY_MODE: "cloudflare-tunnel",
    LOOP2_MAIL_FROM: "sender@mail.example.test",
    LOOP2_SMTP_HOST: "smtp.example.test",
    LOOP2_SMTP_PORT: "587",
    LOOP2_SMTP_USER: "sender@mail.example.test",
    LOOP2_SMTP_PASSWORD_FILE: join(dir, "smtp"),
  });
  const s = createServer(createApp(runtime));
  s.listen(0, "127.0.0.1", () => process.send({ port: s.address().port }));
  process.on("message", (m) => {
    if (m === "stop") { s.closeAllConnections(); s.close(); runtime.close(); process.disconnect(); }
    else process.send({ rss: Math.round(process.memoryUsage().rss / 1e6) });
  });
} else {
  const gz = createGzip(), parts = [];
  gz.on("data", (d) => parts.push(d));
  gz.write(Buffer.alloc(520_000, 32));
  await new Promise((r) => gz.flush(r));
  for (const [name, encoding, part] of [
    ["packed", "Content-Encoding: gzip\r\n", Buffer.concat(parts)],
    ["plain 64 KiB", "", Buffer.alloc(65_000, 32)],
  ]) {
    const dir = await mkdtemp(join(tmpdir(), "loop2-hold-"));
    const child = fork(process.argv[1], ["server", dir]);
    const message = () => new Promise((r) => child.once("message", r));
    const rss = async () => { const m = message(); child.send("rss"); return (await m).rss; };
    const { port } = await message();
    const password = "correct horse battery staple 42";
    const registered = await fetch(`http://127.0.0.1:${port}/api/accounts`, {
      method: "POST",
      headers: { Origin: O, "X-Forwarded-Proto": "https", "CF-Connecting-IP": "203.0.113.7", "Content-Type": "application/json" },
      body: JSON.stringify({ email: "nobody@example.test", password, passwordConfirmation: password }),
    });
    const cookie = (registered.headers.get("set-cookie") ?? "").split(";")[0];
    console.log("registration:", registered.status, cookie ? "with a session" : "no session", cookie ? "" : await registered.text());
    const head = `PUT /api/saved-game HTTP/1.1\r\nHost: x\r\nCookie: ${cookie}\r\nOrigin: ${O}\r\nX-Forwarded-Proto: https\r\nCF-Connecting-IP: 203.0.113.7\r\nContent-Type: application/json\r\n${encoding}Content-Length: 65536\r\n\r\n`;
    console.log(name, "- sent per request:", head.length + part.length, "bytes; rss at start:", await rss(), "MB");
    const sockets = []; let answered = 0;
    for (const n of [200, 500, 1000]) {
      while (sockets.length < n) {
        const s = net.connect(port, "127.0.0.1");
        s.on("error", () => {}).on("data", () => (answered += 1));
        await new Promise((r) => s.once("connect", r));
        s.write(head); s.write(part); sockets.push(s);
      }
      await new Promise((r) => setTimeout(r, 3000));
      console.log(" ", n, "held, answered", answered, "- rss", await rss(), "MB");
    }
    for (const s of sockets) s.destroy();
    const gone = new Promise((r) => child.once("exit", r));
    child.send("stop");
    await gone;
    await rm(dir, { recursive: true, force: true });
  }
}
