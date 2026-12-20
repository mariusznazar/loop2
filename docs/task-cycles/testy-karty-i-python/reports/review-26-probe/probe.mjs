// Crafted requests against the account routes of one build tree.
// Usage: node probe.mjs <tree> <out.json>
import { request } from "node:http";
import { createHmac, randomBytes } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const tree = resolve(process.argv[2]);
const out = process.argv[3];
const load = (rel) => import(pathToFileURL(join(tree, rel)).href);
const { createApp } = await load("dist/server/app.js");
const { openAccountRuntime } = await load("dist/server/configuration.js");
const { AccountPolicy } = await load("dist/server/account-policy.js");
const session = (await load("node_modules/express-session/index.js")).default;

const origin = "https://game.example.test:8443";
const proxy = { "X-Forwarded-Proto": "https", "CF-Connecting-IP": "192.0.2.7" };
const lifetime = 30 * 24 * 60 * 60 * 1000;

const dir = join(tree, "..", `tmp-${process.argv[2].split(/[\\/]/).pop()}`);
await rm(dir, { recursive: true, force: true });
await mkdir(dir, { recursive: true });
const keys = [randomBytes(32).toString("base64url")];
await writeFile(join(dir, "keys.json"), JSON.stringify(keys));
await writeFile(join(dir, "smtp"), "synthetic");
const runtime = await openAccountRuntime({
  LOOP2_DATABASE_PATH: join(dir, "a.sqlite"),
  LOOP2_SESSION_SECRET_FILE: join(dir, "keys.json"),
  LOOP2_PUBLIC_ORIGIN: origin,
  LOOP2_PROXY_MODE: "cloudflare-tunnel",
  LOOP2_MAIL_FROM: "s@mail.example.test",
  LOOP2_SMTP_HOST: "smtp.example.test",
  LOOP2_SMTP_PORT: "587",
  LOOP2_SMTP_USER: "s@mail.example.test",
  LOOP2_SMTP_PASSWORD_FILE: join(dir, "smtp"),
});
const plain = runtime.database.createAccount("p@example.test", runtime.dummyHash);
const blocked = runtime.database.createAccount("b@example.test", runtime.dummyHash);
runtime.database.blockAccount("b@example.test");
const mailer = { send: () => Promise.resolve("sent") };
const app = createApp({ ...runtime, mailer }, new AccountPolicy());
const server = app.listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const port = server.address().port;

let n = 0;
function cookieFor(account) {
  const id = `probe-${n++}`;
  const cookie = new session.Cookie({ path: "/", secure: true, httpOnly: true, sameSite: "strict", maxAge: lifetime });
  const expiresAt = Date.now() + 86_400_000;
  cookie.expires = new Date(expiresAt);
  cookie.originalMaxAge = lifetime;
  try {
    runtime.database.saveSession(id, { accountId: account.id, data: JSON.stringify({ accountId: account.id, cookie }), expiresAt });
  } catch (e) {
    return `seed-failed:${e.message}`;
  }
  const sig = createHmac("sha256", keys[0]).update(id).digest("base64").replace(/=+$/, "");
  return `__Host-loop2.sid=${encodeURIComponent(`s:${id}.${sig}`)}`;
}

function send(path, method, headers, body) {
  return new Promise((done) => {
    const r = request({ hostname: "127.0.0.1", port, path, method, headers, agent: false }, (inc) => {
      let data = "";
      inc.setEncoding("utf8");
      inc.on("data", (c) => (data += c));
      inc.on("end", () =>
        done({
          status: inc.statusCode,
          type: inc.headers["content-type"] ?? null,
          cache: inc.headers["cache-control"] ?? null,
          setCookie: inc.headers["set-cookie"] ? inc.headers["set-cookie"].map((c) => c.split("=")[0] + (c.includes("Expires=Thu, 01 Jan 1970") ? ":cleared" : ":set")) : null,
          body: data,
        }),
      );
    });
    r.on("error", (e) => done({ error: e.code }));
    if (body !== undefined) r.write(body);
    r.end();
  });
}

const sessions = {
  none: () => null,
  forged: () => `__Host-loop2.sid=${encodeURIComponent("s:nosuch.badsignature")}`,
  unknownSigned: () => {
    const id = "never-stored";
    const sig = createHmac("sha256", keys[0]).update(id).digest("base64").replace(/=+$/, "");
    return `__Host-loop2.sid=${encodeURIComponent(`s:${id}.${sig}`)}`;
  },
  blocked: () => cookieFor(blocked),
  valid: () => cookieFor(plain),
};

const json = "application/json";
const big = JSON.stringify({ x: "a".repeat(70 * 1024) });
const bodies = {
  empty: { type: json, body: "{}" },
  field: { type: json, body: '{"accountId":"x"}' },
  array: { type: json, body: "[]" },
  nullBody: { type: json, body: "null" },
  zero: { type: json, body: "" },
  malformed: { type: json, body: "{" },
  wrongType: { type: "text/plain", body: "{}" },
  noType: { type: null, body: "{}" },
  charset: { type: "application/json; charset=utf-8", body: "{}" },
  oversize: { type: json, body: big },
  badOrigin: { type: json, body: "{}", origin: "https://evil.example.test" },
  validSave: { type: json, body: JSON.stringify({ version: 1, basedOn: 0, game: { a: 1 } }) },
  badSave: { type: json, body: JSON.stringify({ version: 0, basedOn: 0, game: {} }) },
};

const routes = [
  ["GET", "/api/account", null],
  ["GET", "/api/saved-game", null],
  ["GET", "/api/previous-saved-game", null],
  ["PUT", "/api/saved-game", Object.keys(bodies)],
  ["POST", "/api/saved-game-reset", Object.keys(bodies)],
  ["POST", "/api/email-confirmation-message", Object.keys(bodies)],
  ["POST", "/api/logout", Object.keys(bodies)],
];

const results = [];
for (const [method, path, bodyNames] of routes) {
  for (const [sname, make] of Object.entries(sessions)) {
    for (const bname of bodyNames ?? [null]) {
      const headers = { ...proxy };
      const cookie = make();
      if (cookie) headers.Cookie = cookie;
      let body;
      if (bname) {
        const b = bodies[bname];
        headers.Origin = b.origin ?? origin;
        if (b.type) headers["Content-Type"] = b.type;
        body = b.body;
      }
      const res = await send(path, method, headers, body);
      results.push({ method, path, session: sname, body: bname, ...res });
    }
  }
}
server.closeAllConnections();
server.close();
runtime.close();
await writeFile(out, JSON.stringify(results, null, 1) + "\n");
console.log(`${results.length} requests`);
