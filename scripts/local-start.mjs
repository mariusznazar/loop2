// The local start of the game: `npm run local` builds it, then this file runs it
// on this computer over HTTPS, with a database made for this start. A browser
// opens the address printed last; `npm run local:stop` or Ctrl+C ends the start.
//
// The account server speaks plain HTTP and takes account requests only as HTTPS
// from its one public address, so this process holds two things: an HTTPS proxy
// on 127.0.0.1 at a port the system picks, and behind it the built server, in the
// same process, in `loopback-proxy` mode (D-110). One process means that a start
// killed from outside leaves no server behind it holding a port or the database.
//
// The certificate and its key are made at each start and live only in memory.
// Each start works in a directory of its own under .runs/local-start/ and removes
// the directories of the starts it does not find running, their databases
// included. That path comes from this file's place alone: no argument and no
// environment value leads the removal anywhere else, and no file in a directory
// is read.
//
// A directory's name says who can prove the start still runs: its process number,
// its HTTPS port and a mark of its certificate. The proxy listens before the
// directory exists, so a start on its way up can prove it from the first moment.
// A number, or a port another program took over and answers on, proves nothing:
// only the running start shows that certificate. A start whose process number is
// in use and whose port takes a connection and stays silent counts as running,
// since silence proves nothing either way.
//
// Failures go through the server's own log-line writer, as JSON lines; the lines
// a person reads to find the game and what `npm run local:stop` did are plain.
// The writer is part of the built game. Where `npm run local:stop` finds none, its
// failure to load is the one failure no line can carry: it is left to Node.js's own
// print of what nothing handled (D-253), once, after the stop has told every start.
//
// Exit codes: 0 stopped, 1 the start failed or a start did not stop, 2 refused.
import { execFileSync } from "node:child_process";
import { X509Certificate, randomBytes } from "node:crypto";
import { subscribe } from "node:diagnostics_channel";
import { once } from "node:events";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { request as httpRequest } from "node:http";
import { createServer as createHttpsServer } from "node:https";
import { connect, createServer as createNetServer } from "node:net";
import { join } from "node:path";
import { connect as connectTls } from "node:tls";
import { fileURLToPath, pathToFileURL } from "node:url";

const USAGE = "usage: npm run local | npm run local:stop";
const HOST = "127.0.0.1";
const READY_TIMEOUT_MS = 30_000;
const STOP_TIMEOUT_MS = 10_000;
const STOP_CHECK_MS = 200;
const PROOF_TIMEOUT_MS = 2_000;
const EXIT_FAILED = 1;
const EXIT_REFUSED = 2;

const root = fileURLToPath(new URL("../", import.meta.url));
const startsDirectory = join(root, ".runs", "local-start");
const startDirectoryName = /^(\d{1,10})-(\d{1,5})-([0-9a-f]{16})$/;
const stopFileName = "stop";

// A failure of this command's own, with no other error behind it.
class StartFailure extends Error {
  constructor(code, sentence) {
    super(sentence);
    this.code = code;
  }
}

// Set while `stop` works: the failure to load the writer then waits, as
// `writerLoadFailure`, instead of ending the command before every start is told.
let keepsWriterLoadFailure = false;
let writerLoadFailure;

async function logLine() {
  try {
    return await import(
      pathToFileURL(join(root, "dist", "server", "log-line.js")).href
    );
  } catch (error) {
    if (!keepsWriterLoadFailure) throw error;
    writerLoadFailure ??= error;
    return undefined;
  }
}

async function recordFailure(failure, place, error) {
  const log = await logLine();
  log?.writeFailure(failure, place, error);
}

async function recordReason(code, sentence, place) {
  const log = await logLine();
  log?.writeFailure(sentence, place, new log.ReasonedFailure(code));
}

// A port of this computer where nothing answers: a message fails at once, the
// account stays unconfirmed and the registration does not wait for its deadline.
const unanswered = { host: HOST, port: "1" };

// What a proxy tells the server about a request. This proxy is the only hop, so
// whatever a browser sent under these names stops here, in any spelling Node.js
// reports as the same lower-case name.
function isProxyHeader(name) {
  return (
    name === "forwarded" ||
    name.startsWith("x-forwarded") ||
    name === "x-real-ip" ||
    name === "cf-connecting-ip"
  );
}

function upstreamHeaders(received) {
  const headers = {};
  for (const [name, value] of Object.entries(received))
    if (!isProxyHeader(name)) headers[name] = value;
  headers["x-forwarded-proto"] = "https";
  return headers;
}

// openssl from PATH, or on Windows the copy that comes with Git for Windows.
function findOpenssl() {
  const candidates = ["openssl"];
  if (process.platform === "win32") {
    try {
      const git = execFileSync("git", ["--exec-path"], { encoding: "utf8" });
      candidates.push(join(git.trim(), "..", "..", "bin", "openssl.exe"));
    } catch {
      // No Git on PATH: only the PATH candidate remains.
    }
  }
  for (const candidate of candidates) {
    try {
      execFileSync(candidate, ["version"], { stdio: "ignore" });
      return candidate;
    } catch {
      // Try the next candidate.
    }
  }
  throw new StartFailure(
    "OPENSSL_NOT_FOUND",
    "openssl was found neither on PATH nor beside Git",
  );
}

// The key and the certificate, one after the other in one text: openssl writes
// both to its standard output, so neither ever stands in a file.
function makeCertificate() {
  return execFileSync(
    findOpenssl(),
    [
      "req",
      "-x509",
      "-nodes",
      "-newkey",
      "ec",
      "-pkeyopt",
      "ec_paramgen_curve:prime256v1",
      "-days",
      "30",
      "-subj",
      `/CN=${HOST}`,
      "-addext",
      `subjectAltName=IP:${HOST}`,
      "-keyout",
      "-",
      "-out",
      "-",
    ],
    { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
  );
}

// One request of a browser, passed to the server. A server that fails before its
// answer starts gets a 502; one that breaks its answer off after the headers
// leaves the browser a connection cut where the answer stopped, since an ended
// answer would look whole. Either is one failure line, except where the browser
// had already left: the proxy then ended the request itself.
function proxyRequest(serverPort, incoming, outgoing) {
  let browserLeft = false;
  let failed = false;
  const fail = (error) => {
    if (browserLeft || failed) return;
    failed = true;
    void recordFailure("local-proxy", "local-start.proxy", error);
    if (outgoing.headersSent) {
      outgoing.destroy();
      return;
    }
    outgoing.writeHead(502);
    outgoing.end();
  };
  const upstream = httpRequest(
    {
      host: HOST,
      port: serverPort,
      method: incoming.method,
      path: incoming.url,
      headers: upstreamHeaders(incoming.headers),
    },
    (response) => {
      response.once("error", fail);
      outgoing.writeHead(response.statusCode ?? 502, response.headers);
      response.pipe(outgoing);
    },
  );
  upstream.once("error", fail);
  outgoing.once("close", () => {
    browserLeft = true;
    upstream.destroy();
  });
  incoming.pipe(upstream);
}

function listenOnFreePort(server) {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, HOST, () => resolve(server.address().port));
  });
}

// A free port of this computer, held until `release` is called, so that nothing
// this start opens in the meantime, its proxy first, can be given the same one.
// A connection to the held port is dropped, since an open one would keep the
// holder from closing.
async function heldPort() {
  const holder = createNetServer((socket) => socket.destroy());
  const port = await listenOnFreePort(holder);
  const release = () => new Promise((resolve) => holder.close(resolve));
  return { port, release };
}

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

// The clients whose connection to the server's port a server of this process took,
// each by its own port. Node.js publishes every connection a server takes, so a
// program of another process that holds the port, which the built server then
// cannot listen on, takes none of them. The proxy is a server of this process
// too, and a connection it takes says nothing of the built one.
const connectionsTaken = new Set();

function watchConnectionsTo(serverPort, proxy) {
  const takenByProxy = new WeakSet();
  proxy.on("connection", (socket) => takenByProxy.add(socket));
  subscribe("net.server.socket", ({ socket }) => {
    if (socket.localPort === serverPort && !takenByProxy.has(socket))
      connectionsTaken.add(socket.remotePort);
  });
}

// Whether a connection to the port is taken by the built server in this process.
// A port that takes a connection proves nothing: the port was free when it was
// picked, and another program may hold it by the time the server listens.
async function ownServerTakesConnection(port) {
  const socket = connect(port, HOST);
  try {
    await once(socket, "connect");
    const deadline = Date.now() + PROOF_TIMEOUT_MS;
    while (!connectionsTaken.has(socket.localPort)) {
      if (process.exitCode !== undefined || Date.now() >= deadline)
        return false;
      await sleep(10);
    }
    return true;
  } catch {
    return false;
  } finally {
    socket.destroy();
  }
}

// The built server sets the exit code when it cannot start, a port taken by
// another program included, and goes on running when it can; it has nothing else
// to wait on here, in its own process.
async function waitForServer(port) {
  const deadline = Date.now() + READY_TIMEOUT_MS;
  while (process.exitCode === undefined && Date.now() < deadline) {
    if (await ownServerTakesConnection(port)) return true;
    await sleep(50);
  }
  return false;
}

function certificateMark(fingerprint) {
  return fingerprint.replaceAll(":", "").toLowerCase().slice(0, 16);
}

function processExists(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === "EPERM";
  }
}

// Whether the port of a directory's name shows that directory's certificate. The
// port comes from a name anyone could plant, so it is only ever a port of this
// computer and only a TLS greeting goes to it. A port that takes the connection
// and stays silent may be a start busy on its way up, so it counts as running.
function showsItsCertificate({ port, mark }) {
  if (port < 1 || port > 65535) return Promise.resolve(false);
  return new Promise((resolve) => {
    const socket = connectTls({ host: HOST, port, rejectUnauthorized: false });
    const answer = (result) => {
      clearTimeout(timer);
      socket.destroy();
      resolve(result);
    };
    const timer = setTimeout(() => answer(true), PROOF_TIMEOUT_MS);
    socket.once("secureConnect", () =>
      answer(
        certificateMark(socket.getPeerCertificate().fingerprint256) === mark,
      ),
    );
    socket.once("error", () => answer(false));
    socket.once("close", () => answer(false));
  });
}

async function isRunning(start) {
  return processExists(start.pid) && (await showsItsCertificate(start));
}

async function runningStarts(starts) {
  const running = [];
  for (const start of starts) if (await isRunning(start)) running.push(start);
  return running;
}

// The directories this command made, each with what its name says, in the order
// of their names, whatever order the system lists them in. A directory of any
// other name is not this command's and stays untouched.
function startDirectories() {
  if (!existsSync(startsDirectory)) return [];
  const found = [];
  const entries = readdirSync(startsDirectory, { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const name = startDirectoryName.exec(entry.name);
    if (entry.isDirectory() && name)
      found.push({
        name: entry.name,
        path: join(startsDirectory, entry.name),
        pid: Number(name[1]),
        port: Number(name[2]),
        mark: name[3],
      });
  }
  return found;
}

async function removeEndedStarts() {
  for (const start of startDirectories()) {
    if (await isRunning(start)) continue;
    try {
      rmSync(start.path, { recursive: true, force: true, maxRetries: 3 });
    } catch (error) {
      await recordFailure(
        `could not remove the earlier start ${start.name}`,
        "local-start.removeEndedStarts",
        error,
      );
    }
  }
}

function serverSettings(directory, origin, serverPort) {
  const sessionKeys = join(directory, "session-keys");
  const mailPassword = join(directory, "mail-password");
  writeFileSync(
    sessionKeys,
    JSON.stringify([randomBytes(32).toString("base64url")]),
    { mode: 0o600 },
  );
  writeFileSync(mailPassword, randomBytes(16).toString("hex"), { mode: 0o600 });
  return {
    LOOP2_LISTEN_HOST: HOST,
    LOOP2_LISTEN_PORT: String(serverPort),
    LOOP2_DATABASE_PATH: join(directory, "accounts.sqlite"),
    LOOP2_SESSION_SECRET_FILE: sessionKeys,
    LOOP2_PUBLIC_ORIGIN: origin,
    LOOP2_PROXY_MODE: "loopback-proxy",
    LOOP2_MAIL_FROM: "local-start@example.test",
    LOOP2_SMTP_HOST: unanswered.host,
    LOOP2_SMTP_PORT: unanswered.port,
    LOOP2_SMTP_USER: "local-start@example.test",
    LOOP2_SMTP_PASSWORD_FILE: mailPassword,
  };
}

async function start() {
  const pair = makeCertificate();
  const { port: serverPort, release } = await heldPort();
  const proxy = createHttpsServer({ key: pair, cert: pair }, (request, reply) =>
    proxyRequest(serverPort, request, reply),
  );
  const proxyPort = await listenOnFreePort(proxy);
  const origin = `https://${HOST}:${proxyPort}`;

  await removeEndedStarts();
  const mark = certificateMark(new X509Certificate(pair).fingerprint256);
  const directory = join(
    startsDirectory,
    `${process.pid}-${proxyPort}-${mark}`,
  );
  mkdirSync(directory, { recursive: true, mode: 0o700 });

  // Registered before the server's own handlers, so the process ends at once.
  for (const signal of ["SIGINT", "SIGTERM"])
    process.once(signal, () => process.exit(0));

  Object.assign(process.env, serverSettings(directory, origin, serverPort));
  watchConnectionsTo(serverPort, proxy);
  await release();
  await import(pathToFileURL(join(root, "dist", "server", "main.js")).href);
  if (!(await waitForServer(serverPort))) {
    // A server that gave up has written its own line and set the exit code.
    if (process.exitCode !== undefined) process.exit(process.exitCode);
    throw new StartFailure(
      "SERVER_NOT_READY",
      "the built server did not start in time",
    );
  }

  const stopFile = join(directory, stopFileName);
  setInterval(() => {
    if (existsSync(stopFile)) process.exit(0);
  }, STOP_CHECK_MS);
  console.log(`Local game: ${origin} (Ctrl+C or npm run local:stop ends it)`);
}

// The file is made new, so a link or a directory planted under its name is
// refused and nothing is written through it. A plain file means the start was
// told before.
function tellToStop({ path }) {
  const stopFile = join(path, stopFileName);
  try {
    writeFileSync(stopFile, "", { flag: "wx" });
  } catch (error) {
    if (error.code !== "EEXIST" || !lstatSync(stopFile).isFile()) throw error;
  }
}

async function stop() {
  keepsWriterLoadFailure = true;
  const running = await runningStarts(startDirectories());
  const untold = [];
  for (const start of running) {
    try {
      tellToStop(start);
    } catch (error) {
      untold.push(start);
      await recordFailure(
        `could not tell the start ${start.name} to stop`,
        "local-start.stop",
        error,
      );
    }
  }
  const deadline = Date.now() + STOP_TIMEOUT_MS;
  let left = running;
  while (left.length > 0 && Date.now() < deadline) {
    await sleep(STOP_CHECK_MS);
    left = await runningStarts(left);
  }
  // A start that could not be told has its failure line, with its cause.
  for (const start of left) {
    if (untold.includes(start)) continue;
    await recordReason(
      "START_STILL_RUNNING",
      `the local start ${start.name} did not stop`,
      "local-start.stop",
    );
  }
  console.log(`Local starts stopped: ${running.length - left.length}`);
  return left.length === 0 ? 0 : EXIT_FAILED;
}

// Node.js loads a script by its real path, so a path that leads through a link is
// resolved before the two are compared; a plain comparison would do nothing and end with 0.
if (
  existsSync(process.argv[1] ?? "") &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  const options = process.argv.slice(2);
  if (options.length > 1 || (options.length === 1 && options[0] !== "--stop")) {
    console.error(USAGE);
    process.exit(EXIT_REFUSED);
  }
  let stopped;
  try {
    if (options.length === 1) stopped = await stop();
    else await start();
  } catch (error) {
    // Of any other error the line takes only its kind and code: its message may
    // quote a value.
    if (error instanceof StartFailure)
      await recordReason(error.code, error.message, "local-start.start");
    else await recordFailure("local-start", "local-start.start", error);
    stopped = EXIT_FAILED;
  }
  if (writerLoadFailure !== undefined) throw writerLoadFailure;
  if (stopped !== undefined) process.exit(stopped);
}
