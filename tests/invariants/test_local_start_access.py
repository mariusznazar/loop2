"""Invariant local-start-access: the local start listens on this computer alone and hands the server
none of the proxy headers a browser sent.

The file also checks the rest of what `npm run local` promises: a browser reaches accounts through
it, every start has a database of its own, and neither an argument nor an environment value leads
the removal of earlier databases anywhere else (D-255, D-256, D-257, D-258).

Each start runs in a temporary copy of the working tree. Some cases replace the built server by a
stand-in, each for a reason the real server cannot give:
- the case of the headers (class LocalStartBoundary): a stand-in that reports the raw headers it
  receives, since the real server ignores most of them and its answer would show nothing;
- in class LocalStart, the case of a start on its way up: a stand-in that takes its time;
- the case of a stop with no built game: a stand-in that holds no writer of failure lines;
- the cases of a request the server drops, of an answer it breaks off after its headers (by
  closing the connection, and by resetting it) and of a request it holds while the browser
  leaves: stand-ins that fail on demand;
- the case of a port another program took: a stand-in that starts that program, a process of its
  own that takes the port the start picked, and then runs the real built server, which finds the
  port in use;
- the case of the proxy's port: the stand-in of the headers, since nothing is asked of the server.
In that case and in the case of a server port the start itself holds, a module loaded before the
start takes the place of the system's picking of a free port, since the system gives one port twice
too rarely to wait for it.
The other cases run the real built server."""

import json
import os
import re
import socket
import ssl
import subprocess
import sys
import tempfile
import time
import types
import unittest

import loop2_invariant_support as support

START_TIMEOUT = 60  # seconds for a start to print its address
STOP_TIMEOUT = 30  # seconds for `npm run local:stop` to end
CONNECT_TIMEOUT = 3  # seconds for one TCP connection
# The mail sender gives up after 10 seconds (src/server/account-mail.ts, defaultDeadline): a
# registration below that did not wait for it.
MAIL_DEADLINE = 10

ADDRESS_LINE = re.compile(r"(?m)^Local game: https://127\.0\.0\.1:(\d+)\b")
SERVER_LINE = re.compile(r"(?m)^Loop: http://127\.0\.0\.1:(\d+)\s*$")

STAND_IN_SERVER = """\
import { createServer } from "node:http";

const host = process.env.LOOP2_LISTEN_HOST;
const port = Number(process.env.LOOP2_LISTEN_PORT);
createServer((request, response) => {
  request.resume();
  response.setHeader("content-type", "application/json");
  response.end(JSON.stringify(request.rawHeaders));
}).listen(port, host, () => console.log(`Loop: http://${host}:${port}`));
"""

# A server that drops the connection of a request, as a server that fails does.
DROPPING_SERVER = """\
import { createServer } from "node:http";

const host = process.env.LOOP2_LISTEN_HOST;
const port = Number(process.env.LOOP2_LISTEN_PORT);
createServer((request) => request.socket.destroy())
  .listen(port, host, () => console.log(`Loop: http://${host}:${port}`));
"""

# A server that breaks its answer off after the headers and a first piece of the body: it closes
# the connection, or for /reset resets it a moment later, when the piece has reached the proxy,
# which then has an error of its request and an error of the response to report.
CUT_OFF_SERVER = """import { createServer } from "node:http";

const host = process.env.LOOP2_LISTEN_HOST;
const port = Number(process.env.LOOP2_LISTEN_PORT);
createServer((request, response) => {
  request.resume();
  response.write("partial", () => {
    if (request.url === "/reset") setTimeout(() => request.socket.resetAndDestroy(), 100);
    else request.socket.destroy();
  });
}).listen(port, host, () => console.log(`Loop: http://${host}:${port}`));
"""

# A server that never answers /hold and says when it has the request and when its connection
# ends, and drops the connection of /drop.
HOLDING_SERVER = """import { createServer } from "node:http";

const host = process.env.LOOP2_LISTEN_HOST;
const port = Number(process.env.LOOP2_LISTEN_PORT);
createServer((request) => {
  request.resume();
  if (request.url === "/drop") {
    request.socket.destroy();
    return;
  }
  console.log(`held ${request.url}`);
  request.socket.once("close", () => console.log(`closed ${request.url}`));
}).listen(port, host, () => console.log(`Loop: http://${host}:${port}`));
"""

# A server that holds its whole process, as a start busy on its way up does, from the moment it
# listens: the port the start picked for it is taken before the hold begins, so that no other
# start picks it meanwhile.
BUSY_SERVER = """import { createServer } from "node:http";

const host = process.env.LOOP2_LISTEN_HOST;
const port = Number(process.env.LOOP2_LISTEN_PORT);
createServer((request, response) => {
  request.resume();
  response.setHeader("content-type", "application/json");
  response.end(JSON.stringify(request.rawHeaders));
}).listen(port, host, () => {
  console.log(`Loop: http://${host}:${port}`);
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 4000);
});
"""

# The server of a start whose port another program took between the start's picking it and the
# server's listening. The program is a process of its own that takes every connection and says
# nothing; the real built server, moved to main-built.js, then runs and finds the port in use.
PORT_TAKEN_SERVER = """import { spawn } from "node:child_process";

const program = spawn(process.execPath, ["--input-type=module", "-e", `
  import { createServer } from "node:net";
  createServer((socket) => socket.end())
    .listen(Number(process.argv[2]), process.argv[1], () => console.log("held"));
`, process.env.LOOP2_LISTEN_HOST, process.env.LOOP2_LISTEN_PORT],
  { stdio: ["ignore", "pipe", "inherit"] });
process.on("exit", () => program.kill());
await new Promise((resolve) => program.stdout.once("data", resolve));
await import("./main-built.js");
"""

# The system's picking of a free port, loaded before the start: where the first port it gave is
# free again at the next request for any port, it gives that one again, as a system may.
FREED_PORT_AGAIN = """import { Server } from "node:net";

const listen = Server.prototype.listen;
let first;
Server.prototype.listen = function (port, host, ready) {
  if (port !== 0 || first?.server.listening) return listen.call(this, port, host, ready);
  if (first) return listen.call(this, first.port, host, ready);
  return listen.call(this, 0, host, () => {
    first = { server: this, port: this.address().port };
    ready();
  });
};
"""

# The same, but it gives the first port again whatever the start does to keep it: the first server
# that asks for any port gives its port up at once and only says that it holds it.
SAME_PORT_TWICE = """import { Server } from "node:net";

const listen = Server.prototype.listen;
let first;
Server.prototype.listen = function (port, host, ready) {
  if (port !== 0) return listen.call(this, port, host, ready);
  if (first) return listen.call(this, first.port, host, ready);
  return listen.call(this, 0, host, () => {
    first = this.address();
    this.address = () => first;
    this.close(ready);
  });
};
"""

PASSWORD = "synthetic-local-password"
HOSTILE_HEADERS = (
    ("Forwarded", "for=203.0.113.9;proto=http"),
    ("X-Forwarded-For", "203.0.113.9"),
    ("x-forwarded-for", "203.0.113.10"),
    ("X-Forwarded-Host", "evil.example"),
    ("X-Forwarded-Proto", "http"),
    ("x-FORWARDED-proto", "ftp"),
    ("X-Forwarded-Port", "1"),
    ("X-Real-IP", "203.0.113.9"),
    ("CF-Connecting-IP", "203.0.113.9"),
)


def own_addresses():
    """Addresses of this computer that are no loopback address of 127.0.0.1's own: another address
    of the loopback range, which only a wildcard listener answers on, and the network addresses
    the computer's name resolves to."""
    found = {"127.0.0.2"}
    try:
        for entry in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            found.add(entry[4][0])
    except socket.gaierror:
        pass
    return sorted(found - {"127.0.0.1"})


def accepts_connections(host, port):
    try:
        with socket.create_connection((host, port), timeout=CONNECT_TIMEOUT):
            return True
    except OSError:
        return False


def tls_context():
    context = ssl.create_default_context()
    context.check_hostname = False
    context.verify_mode = ssl.CERT_NONE
    return context


def exchange(port, request, context=None):
    """Send one request of raw bytes over TLS; return (status, lower-cased headers, body)."""
    context = context or tls_context()
    with (
        socket.create_connection(("127.0.0.1", port), timeout=support.HTTP_TIMEOUT) as raw,
        context.wrap_socket(raw, server_hostname="127.0.0.1") as secure,
    ):
        secure.sendall(request)
        answer = b""
        while chunk := secure.recv(65536):
            answer += chunk
    head, _, body = answer.partition(b"\r\n\r\n")
    lines = head.decode("latin-1").split("\r\n")
    headers = {}
    for line in lines[1:]:
        name, _, value = line.partition(":")
        headers.setdefault(name.lower(), []).append(value.strip())
    if "chunked" in headers.get("transfer-encoding", [""])[0]:
        body = decoded_chunks(body)
    return int(lines[0].split()[1]), headers, body


def answer_until_end(port, request):
    """Send one request of raw bytes over TLS; return the bytes the browser got and whether the
    connection ended within HTTP_TIMEOUT, as against a browser left waiting."""
    context = tls_context()
    answer = b""
    with (
        socket.create_connection(("127.0.0.1", port), timeout=support.HTTP_TIMEOUT) as raw,
        context.wrap_socket(raw, server_hostname="127.0.0.1") as secure,
    ):
        secure.sendall(request)
        try:
            while chunk := secure.recv(65536):
                answer += chunk
        except TimeoutError:
            return answer, False
        except (ssl.SSLError, ConnectionError):
            pass  # the connection was cut without a closing message
    return answer, True


def wait_until(condition):
    deadline = time.monotonic() + support.HTTP_TIMEOUT
    while not condition() and time.monotonic() < deadline:
        time.sleep(0.1)
    return condition()


def proxy_lines(start):
    return [line for line in start.output().splitlines() if "local-proxy" in line]


def decoded_chunks(body):
    plain = b""
    while body:
        size, _, rest = body.partition(b"\r\n")
        length = int(size, 16)
        if length == 0:
            break
        plain += rest[:length]
        body = rest[length + 2 :]
    return plain


def request_bytes(port, method, path, headers=(), body=b""):
    lines = [f"{method} {path} HTTP/1.1", f"Host: 127.0.0.1:{port}", "Connection: close"]
    lines += [f"{name}: {value}" for name, value in headers]
    if body:
        lines += ["Content-Type: application/json", f"Content-Length: {len(body)}"]
    return ("\r\n".join(lines) + "\r\n\r\n").encode("latin-1") + body


class Start:
    """One running start in a copy of the tree, its output in a file; `port` is the HTTPS port and
    `server_port` the built server's."""

    def __init__(self, copy, command, env=None, wait=True):
        descriptor, self.log_path = tempfile.mkstemp(dir=copy.path)
        with os.fdopen(descriptor, "wb") as log:
            self.process = support.popen(
                command,
                copy.path,
                env={**os.environ, **(env or {})},
                stdout=log,
                stderr=subprocess.STDOUT,
            )
        if wait:
            self.wait()

    def wait(self):
        deadline = time.monotonic() + START_TIMEOUT
        while True:
            output = self.output()
            address = ADDRESS_LINE.search(output)
            if address:
                server = SERVER_LINE.search(output)
                if server is None:
                    self.close()
                    raise AssertionError(
                        f"no line `Loop: http://127.0.0.1:<port>` before the address:\n{output}"
                    )
                self.port = int(address.group(1))
                self.server_port = int(server.group(1))
                return
            if self.process.poll() is not None or time.monotonic() > deadline:
                self.close()
                if "EADDRINUSE" in output:
                    raise PortInUse(f"no address printed, the port was in use:\n{output}")
                raise AssertionError(f"no address printed:\n{output}")
            time.sleep(0.1)

    def output(self):
        return support.read_text(self.log_path)

    def close(self):
        support.kill_tree(self.process)


# Attempts of a start whose output says its port is in use (EADDRINUSE): the start picks a new port
# at each attempt, so the test runs it again, up to PORT_ATTEMPTS attempts in all. Any other failure
# ends the test at once, and a start run with wait=False is never run again.
PORT_ATTEMPTS = 3


class PortInUse(AssertionError):
    """A start that ended with its output saying its port is in use: the one failure that runs the
    start again."""


def start_with_retry(copy, command, env=None):
    for attempt in range(1, PORT_ATTEMPTS + 1):
        try:
            return Start(copy, command, env)
        except PortInUse as error:
            if attempt == PORT_ATTEMPTS:
                raise AssertionError(
                    f"the port was in use in each of {PORT_ATTEMPTS} attempts:\n{error}"
                ) from error


def local_stop(copy):
    code, output = support.run(
        [support.npm(), "run", "local:stop"], copy.path, timeout=STOP_TIMEOUT
    )
    if code != 0:
        raise AssertionError(f"`npm run local:stop` exited {code}:\n{output}")
    return output


def directories(copy):
    base = copy.file(".runs/local-start")
    return sorted(os.listdir(base)) if os.path.isdir(base) else []


def write_stand_in(copy, server):
    os.makedirs(copy.file("dist/server"), exist_ok=True)
    with open(copy.file("dist/server/main.js"), "w", encoding="utf-8") as handle:
        handle.write(server)


class Accounts:
    """Account requests through a start's proxy, as a browser at its address sends them."""

    def __init__(self, port):
        self.port = port

    def post(self, path, fields):
        body = json.dumps(fields).encode()
        return exchange(
            self.port,
            request_bytes(
                self.port, "POST", path, [("Origin", f"https://127.0.0.1:{self.port}")], body
            ),
        )

    def register(self, email):
        return self.post(
            "/api/accounts",
            {"email": email, "password": PASSWORD, "passwordConfirmation": PASSWORD},
        )

    def log_in(self, email):
        return self.post("/api/session", {"email": email, "password": PASSWORD})


class LocalStartBoundary(unittest.TestCase):
    """The stand-in server replaces only what stands behind the proxy."""

    @classmethod
    def setUpClass(cls):
        cls.copy = support.TreeCopy()
        cls.addClassCleanup(cls.copy.remove)
        write_stand_in(cls.copy, STAND_IN_SERVER)
        cls.start = start_with_retry(cls.copy, ["node", "scripts/local-start.mjs"])
        cls.addClassCleanup(cls.start.close)

    def received_headers(self, headers):
        status, _, body = exchange(
            self.start.port, request_bytes(self.start.port, "GET", "/probe", headers)
        )
        self.assertEqual(status, 200)
        raw = json.loads(body)
        return [(raw[index].lower(), raw[index + 1]) for index in range(0, len(raw), 2)]

    def test_no_proxy_header_of_a_browser_reaches_the_server(self):
        # invariant: local-start-access
        received = self.received_headers((*HOSTILE_HEADERS, ("Cookie", "kept=1")))
        names = [name for name, _ in received]
        self.assertIn(("cookie", "kept=1"), received, "precondition: other headers are forwarded")
        self.assertEqual(
            [pair for pair in received if pair[0] == "x-forwarded-proto"],
            [("x-forwarded-proto", "https")],
        )
        for name in (
            "forwarded",
            "x-forwarded-for",
            "x-forwarded-host",
            "x-forwarded-port",
            "x-real-ip",
            "cf-connecting-ip",
        ):
            self.assertNotIn(name, names)

    def test_the_proxy_says_https_also_when_no_browser_header_came(self):
        self.assertIn(("x-forwarded-proto", "https"), self.received_headers(()))


class LocalStart(unittest.TestCase):
    """The real command. Its cases run the real built server except those the module's description
    lists as using a stand-in."""

    def setUp(self):
        self.copy = support.TreeCopy()
        self.addCleanup(self.copy.remove)
        self.starts = []
        self.addCleanup(self.close_starts)

    def close_starts(self):
        for start in self.starts:
            start.close()

    def local(self, env=None):
        start = start_with_retry(self.copy, [support.npm(), "run", "local"], env)
        self.starts.append(start)
        return start

    def plant_directory(self, name):
        path = self.copy.file(f".runs/local-start/{name}/accounts.sqlite")
        os.makedirs(os.path.dirname(path))
        with open(path, "w", encoding="utf-8") as handle:
            handle.write("planted")

    def test_both_ports_listen_on_this_computer_alone(self):
        # invariant: local-start-access
        start = self.local()
        for port in (start.port, start.server_port):
            self.assertTrue(
                accepts_connections("127.0.0.1", port),
                "precondition: the port answers on 127.0.0.1",
            )
            for address in own_addresses():
                self.assertFalse(accepts_connections(address, port), f"{address}:{port}")

    def test_a_browser_signs_up_over_https_though_no_mail_can_leave(self):
        # decision: D-255 "One command of the repository starts the game locally over HTTPS"
        # decision: D-257 "At the local start the mail settings point at an address where nothing answers"
        start = self.local()
        began = time.monotonic()
        status, headers, body = Accounts(start.port).register("first@example.test")
        took = time.monotonic() - began
        account = json.loads(body)
        self.assertEqual(status, 201)
        self.assertEqual(account["confirmationMessage"], "failed")
        self.assertIs(account["emailConfirmed"], False)
        self.assertLess(took, MAIL_DEADLINE)

        cookie = headers["set-cookie"][0].split(";")[0]
        self.assertTrue(cookie.startswith("__Host-"), cookie)
        status, _, body = exchange(
            start.port,
            request_bytes(
                start.port,
                "GET",
                "/api/account",
                [("Cookie", cookie), ("X-Forwarded-Proto", "http")],
            ),
        )
        self.assertEqual(status, 200, "a browser's own header changes nothing on the real server")
        self.assertEqual(json.loads(body)["email"], "first@example.test")

    def test_the_certificate_holds_for_the_address_the_game_stands_at(self):
        # decision: D-255 "One command of the repository starts the game locally over HTTPS"
        # decision: D-258 "The local start makes its own certificate"
        start = self.local()
        certificate = ssl.get_server_certificate(("127.0.0.1", start.port))
        context = ssl.create_default_context(cadata=certificate)
        status, _, body = exchange(start.port, request_bytes(start.port, "GET", "/"), context)
        self.assertEqual(status, 200)
        self.assertIn(b"<html", body.lower())

    def test_the_game_stands_at_a_port_of_its_own_at_each_of_two_starts_side_by_side(self):
        # decision: D-256 "The local start keeps no account and no saved game state for a person between its starts: each start of the command makes a database of its own"
        first = self.local()
        second = self.local()
        self.assertNotEqual(first.port, second.port)
        self.assertEqual(Accounts(first.port).register("side@example.test")[0], 201)
        self.assertEqual(
            Accounts(second.port).register("side@example.test")[0],
            201,
            "a start's accounts are its own",
        )
        self.assertEqual(
            Accounts(first.port).log_in("side@example.test")[0],
            200,
            "the later start left the earlier one's database alone",
        )
        self.assertEqual(len(directories(self.copy)), 2)

    def test_a_start_removes_the_database_of_a_start_that_ended(self):
        # decision: D-256 "The local start keeps no account and no saved game state for a person between its starts: each start of the command makes a database of its own and removes the databases of the starts it does not find running"
        first = self.local()
        self.assertEqual(Accounts(first.port).register("gone@example.test")[0], 201)
        earlier = directories(self.copy)
        self.assertIn(
            "accounts.sqlite-wal",
            os.listdir(self.copy.file(f".runs/local-start/{earlier[0]}")),
            "precondition: the database has its side files",
        )
        local_stop(self.copy)
        self.assertEqual(directories(self.copy), earlier, "ending a start removes nothing")

        second = self.local()
        self.assertEqual(Accounts(second.port).log_in("gone@example.test")[0], 401)
        self.assertEqual(Accounts(second.port).register("gone@example.test")[0], 201)
        self.assertEqual(len(directories(self.copy)), 1)
        self.assertNotEqual(directories(self.copy), earlier)

    def test_a_start_killed_from_outside_leaves_nothing_running_and_goes_at_the_next_start(self):
        # decision: D-256 "The local start keeps no account and no saved game state for a person between its starts: each start of the command makes a database of its own and removes the databases of the starts it does not find running"
        first = self.local()
        earlier = directories(self.copy)
        support.kill_tree(first.process)
        deadline = time.monotonic() + 15
        while accepts_connections("127.0.0.1", first.server_port) and time.monotonic() < deadline:
            time.sleep(0.2)
        self.assertFalse(accepts_connections("127.0.0.1", first.server_port))
        self.local()
        self.assertEqual(len(directories(self.copy)), 1)
        self.assertNotEqual(directories(self.copy), earlier)

    def test_a_number_another_program_holds_keeps_no_directory_of_an_ended_start(self):
        # decision: D-256 "The local start keeps no account and no saved game state for a person between its starts: each start of the command makes a database of its own and removes the databases of the starts it does not find running; a start whose process number is in use and whose port takes a connection and stays silent counts as running"
        foreign = os.getpid()
        mark = "abcdefabcdefabcd"
        for port in (support.free_port(), 99999, 0):
            self.plant_directory(f"{foreign}-{port}-{mark}")
        self.assertIn("stopped: 0", local_stop(self.copy), "a directory is no running start")
        start = self.local()
        self.assertEqual(len(directories(self.copy)), 1, "the next start removes all three")

        # A running start's port under a certificate that is not its own.
        self.plant_directory(f"{foreign}-{start.port}-{mark}")
        self.assertIn("stopped: 1", local_stop(self.copy))
        self.local()
        self.assertEqual(len(directories(self.copy)), 1)

    def test_a_start_on_its_way_up_is_not_taken_for_ended(self):
        # decision: D-256 "The local start keeps no account and no saved game state for a person between its starts: each start of the command makes a database of its own and removes the databases of the starts it does not find running; a start whose process number is in use and whose port takes a connection and stays silent counts as running"
        write_stand_in(self.copy, BUSY_SERVER)
        command = ["node", "scripts/local-start.mjs"]
        first = Start(self.copy, command, wait=False)
        self.starts.append(first)
        deadline = time.monotonic() + START_TIMEOUT
        while (
            not (directories(self.copy) and SERVER_LINE.search(first.output()))
            and time.monotonic() < deadline
        ):
            time.sleep(0.02)
        early = directories(self.copy)
        self.assertEqual(len(early), 1, "precondition: the first start's directory stands")
        self.assertRegex(
            first.output(), SERVER_LINE, "precondition: the first start's server holds its port"
        )

        self.starts.append(start_with_retry(self.copy, command))
        first.wait()
        self.assertIn(early[0], directories(self.copy))
        self.assertEqual(len(directories(self.copy)), 2)

    def silent_port(self):
        """A port of this computer that takes a connection and says nothing."""
        listener = socket.create_server(("127.0.0.1", 0))
        self.addCleanup(listener.close)
        return listener.getsockname()[1]

    def stop_with_a_silent_directory(self):
        """`npm run local:stop` with a planted directory that passes for a running start, its
        name sorted first by the zeros before a live number, the order in which the script
        takes the directories; its stop file is the case's."""
        return support.run(
            [support.npm(), "run", "local:stop"], self.copy.path, timeout=STOP_TIMEOUT
        )

    def planted_name(self):
        return f"0000{os.getpid()}-{self.silent_port()}-abcdefabcdefabcd"

    def test_a_planted_directory_keeps_stop_from_telling_no_other_start(self):
        start = self.local()
        os.makedirs(self.copy.file(f".runs/local-start/{self.planted_name()}/stop"))
        code, output = self.stop_with_a_silent_directory()
        self.assertEqual(code, 1, output)
        self.assertFalse(accepts_connections("127.0.0.1", start.port), output)

    def test_a_directory_stop_cannot_be_told_to_leaves_one_failure_line_with_its_cause(self):
        # The line of the failed telling and the line of the start that did not stop
        # are one failure, so the run leaves one line, the one that carries the original error.
        self.local()
        os.makedirs(self.copy.file(f".runs/local-start/{self.planted_name()}/stop"))
        code, output = self.stop_with_a_silent_directory()
        self.assertEqual(code, 1, "the start that did not stop still fails the command")
        lines = [line for line in output.splitlines() if '"failure":' in line]
        self.assertEqual(len(lines), 1, output)
        self.assertEqual(json.loads(lines[0])["code"], "EEXIST")

    def test_stop_with_no_built_game_still_tells_every_start_and_leaves_the_missing_writer_once(
        self,
    ):
        # decision: D-253 "A script run by hand or by the test gate that touches none of those data meets the rule on the last resort through the default print of Node.js or Python, which writes what nothing handled"
        # A copy that holds no dist/server/log-line.js, with a start of the stand-in
        # server that holds no writer either, and a directory whose stop file cannot be written
        # listed before it.
        write_stand_in(self.copy, STAND_IN_SERVER)
        start = start_with_retry(self.copy, ["node", "scripts/local-start.mjs"])
        self.starts.append(start)
        os.makedirs(self.copy.file(f".runs/local-start/{self.planted_name()}/stop"))
        self.assertFalse(
            os.path.exists(self.copy.file("dist/server/log-line.js")),
            "precondition: no writer of failure lines is built",
        )
        code, output = self.stop_with_a_silent_directory()
        self.assertEqual(code, 1, "the planted start did not stop: " + output)
        self.assertIn("stopped: 1", output)
        self.assertFalse(accepts_connections("127.0.0.1", start.port), output)
        # Node's own print of what nothing handled: the code of its error, and one print of it,
        # which ends with the line that names the Node version.
        self.assertIn("ERR_MODULE_NOT_FOUND", output)
        self.assertEqual(output.count("Node.js v"), 1, output)

    def test_stop_writes_through_no_planted_link(self):
        outside = self.copy.file("outside.txt")
        with open(outside, "w", encoding="utf-8") as handle:
            handle.write("kept")
        folder = self.copy.file(f".runs/local-start/{self.planted_name()}")
        os.makedirs(folder)
        try:
            os.symlink(outside, os.path.join(folder, "stop"))
        except OSError as error:
            self.skipTest(f"this computer makes no link: {error}")
        code, output = self.stop_with_a_silent_directory()
        self.assertEqual(code, 1, output)
        with open(outside, encoding="utf-8") as handle:
            self.assertEqual(handle.read(), "kept")

    def test_stop_ends_every_running_start_and_their_ports(self):
        first = self.local()
        second = self.local()
        self.assertIn("stopped: 2", local_stop(self.copy))
        for port in (first.port, first.server_port, second.port, second.server_port):
            self.assertFalse(accepts_connections("127.0.0.1", port), str(port))
        self.assertIn("stopped: 0", local_stop(self.copy))

    def test_no_environment_value_and_no_argument_leads_the_removal_elsewhere(self):
        # decision: D-256 "The local start keeps no account and no saved game state for a person between its starts: each start of the command makes a database of its own"
        outside = self.copy.file("outside.sqlite")
        foreign = self.copy.file(".runs/local-start/not-a-start/accounts.sqlite")
        os.makedirs(os.path.dirname(foreign))
        for path in (outside, foreign):
            with open(path, "w", encoding="utf-8") as handle:
                handle.write("kept")

        self.local({"LOOP2_DATABASE_PATH": outside})
        local_stop(self.copy)
        self.local({"LOOP2_DATABASE_PATH": outside})
        local_stop(self.copy)
        ended = directories(self.copy)

        code, output = support.run(
            ["node", "scripts/local-start.mjs", "--database", outside],
            self.copy.path,
            timeout=STOP_TIMEOUT,
        )
        self.assertEqual(code, 2, output)
        self.assertEqual(directories(self.copy), ended, "a refused start removes nothing")
        for path in (outside, foreign):
            with open(path, encoding="utf-8") as handle:
                self.assertEqual(handle.read(), "kept")

    def test_a_server_that_cannot_start_ends_the_start_with_no_address(self):
        code, output = self.copy.npm("run", "build")
        self.assertEqual(code, 0, output)
        process = support.popen(
            ["node", "scripts/local-start.mjs"],
            self.copy.path,
            env={**os.environ, "NODE_ENV": "production"},
        )
        try:
            output, _ = process.communicate(timeout=START_TIMEOUT)
        finally:
            support.kill_tree(process)
        self.assertEqual(process.returncode, 1, output)
        self.assertNotIn(b"Local game:", output)
        self.assertEqual(output.count(b'"failure":'), 1, "the server's own line, and no second")

    def assert_ends_by_the_taken_port(self, start):
        """The start ends with the failure of its server, whose port is in use, and no address."""
        deadline = time.monotonic() + START_TIMEOUT
        while (
            start.process.poll() is None
            and "Local game:" not in start.output()
            and time.monotonic() < deadline
        ):
            time.sleep(0.1)
        output = start.output()
        self.assertNotIn("Local game:", output, "the address of a game that is not there")
        self.assertEqual(start.process.returncode, 1, output)
        lines = [line for line in output.splitlines() if '"failure":' in line]
        self.assertEqual(len(lines), 1, f"the server's own line, and no second:\n{output}")
        self.assertEqual(json.loads(lines[0])["failure"], "server-listen")
        self.assertEqual(json.loads(lines[0])["code"], "EADDRINUSE")
        self.assertNotRegex(output, SERVER_LINE, "no server was ready")

    def test_a_port_another_program_took_ends_the_start_with_the_servers_failure_and_no_address(
        self,
    ):
        # decision: D-431 "When another program holds the port the local start picked for its server by the time the server listens, the start ends as it ends when its server cannot start"
        # decision: D-431 "The start announces no address, passes no request of a browser to that program and tries no other port"
        code, output = self.copy.npm("run", "build")
        self.assertEqual(code, 0, output)
        os.rename(
            self.copy.file("dist/server/main.js"), self.copy.file("dist/server/main-built.js")
        )
        write_stand_in(self.copy, PORT_TAKEN_SERVER)
        start = Start(self.copy, ["node", "scripts/local-start.mjs"], wait=False)
        self.starts.append(start)
        self.assert_ends_by_the_taken_port(start)
        [name] = directories(self.copy)
        proxy_port = int(name.split("-")[1])
        self.assertFalse(
            accepts_connections("127.0.0.1", proxy_port),
            "the proxy of the start stands no longer, so no request reaches that program",
        )

    def start_with_ports_by(self, system):
        """A start whose process gets its ports from `system`, one of the two preloaded modules."""
        with open(self.copy.file("ports.mjs"), "w", encoding="utf-8") as handle:
            handle.write(system)
        command = ["node", "--import", "./ports.mjs", "scripts/local-start.mjs"]
        start = Start(self.copy, command, wait=False)
        self.starts.append(start)
        return start

    def test_the_proxy_never_gets_the_port_picked_for_the_server(self):
        write_stand_in(self.copy, STAND_IN_SERVER)
        start = self.start_with_ports_by(FREED_PORT_AGAIN)
        start.wait()
        self.assertNotEqual(start.port, start.server_port)
        status, _, _ = exchange(start.port, request_bytes(start.port, "GET", "/"))
        self.assertEqual(status, 200)

    def test_a_server_port_the_start_itself_holds_ends_the_start_with_no_address(self):
        code, output = self.copy.npm("run", "build")
        self.assertEqual(code, 0, output)
        self.assert_ends_by_the_taken_port(self.start_with_ports_by(SAME_PORT_TWICE))

    def test_a_request_the_server_drops_gets_502_and_leaves_one_line_with_its_cause(self):
        code, output = self.copy.npm("run", "build")
        self.assertEqual(code, 0, output)
        write_stand_in(self.copy, DROPPING_SERVER)
        start = start_with_retry(self.copy, ["node", "scripts/local-start.mjs"])
        self.starts.append(start)
        status, _, _ = exchange(start.port, request_bytes(start.port, "GET", "/"))
        self.assertEqual(status, 502)
        deadline = time.monotonic() + support.HTTP_TIMEOUT
        while '"failure":"local-proxy"' not in start.output() and time.monotonic() < deadline:
            time.sleep(0.1)
        lines = [line for line in start.output().splitlines() if "local-proxy" in line]
        self.assertEqual(len(lines), 1, start.output())
        self.assertEqual(json.loads(lines[0])["code"], "ECONNRESET")

    def test_an_answer_the_server_breaks_off_after_its_headers_ends_the_browsers_connection(self):
        # The browser is not left waiting for the rest of a cut-off answer, which
        # does not end as a whole one, and the cut leaves one line with its cause.
        code, output = self.copy.npm("run", "build")
        self.assertEqual(code, 0, output)
        write_stand_in(self.copy, CUT_OFF_SERVER)
        start = start_with_retry(self.copy, ["node", "scripts/local-start.mjs"])
        self.starts.append(start)
        answer, ended = answer_until_end(start.port, request_bytes(start.port, "GET", "/"))
        self.assertTrue(ended, "the browser was left waiting: " + repr(answer))
        self.assertTrue(answer.startswith(b"HTTP/1.1 200"), answer)
        self.assertIn(b"partial", answer)
        self.assertFalse(answer.endswith(b"0\r\n\r\n"), "the cut answer ends as a whole one")
        self.assertTrue(wait_until(lambda: proxy_lines(start)), start.output())
        lines = proxy_lines(start)
        self.assertEqual(len(lines), 1, start.output())
        self.assertEqual(json.loads(lines[0])["code"], "ECONNRESET")

    def test_an_answer_the_server_resets_after_its_headers_leaves_one_line_not_two(self):
        # A reset makes the proxy's request and its response both report an error; the failure
        # is one and leaves one line. The cut of the next request is written after anything the
        # reset still had to write, so the count after it holds the reset's lines too.
        code, output = self.copy.npm("run", "build")
        self.assertEqual(code, 0, output)
        write_stand_in(self.copy, CUT_OFF_SERVER)
        start = start_with_retry(self.copy, ["node", "scripts/local-start.mjs"])
        self.starts.append(start)
        answer, ended = answer_until_end(start.port, request_bytes(start.port, "GET", "/reset"))
        self.assertTrue(ended, "the browser was left waiting: " + repr(answer))
        self.assertTrue(wait_until(lambda: proxy_lines(start)), start.output())
        answer_until_end(start.port, request_bytes(start.port, "GET", "/"))
        self.assertTrue(wait_until(lambda: len(proxy_lines(start)) >= 2), start.output())
        lines = proxy_lines(start)
        self.assertEqual(len(lines), 2, start.output())
        self.assertEqual({json.loads(line)["code"] for line in lines}, {"ECONNRESET"})

    def test_a_browser_that_leaves_in_the_middle_of_a_request_leaves_no_failure_line(self):
        # The line that follows is the one of the dropped request alone, and it
        # comes after the held request's connection has ended on the server's side.
        code, output = self.copy.npm("run", "build")
        self.assertEqual(code, 0, output)
        write_stand_in(self.copy, HOLDING_SERVER)
        start = start_with_retry(self.copy, ["node", "scripts/local-start.mjs"])
        self.starts.append(start)
        context = tls_context()
        with (
            socket.create_connection(
                ("127.0.0.1", start.port), timeout=support.HTTP_TIMEOUT
            ) as raw,
            context.wrap_socket(raw, server_hostname="127.0.0.1") as secure,
        ):
            secure.sendall(request_bytes(start.port, "GET", "/hold"))
            self.assertTrue(wait_until(lambda: "held /hold" in start.output()), start.output())
        self.assertTrue(wait_until(lambda: "closed /hold" in start.output()), start.output())

        status, _, _ = exchange(start.port, request_bytes(start.port, "GET", "/drop"))
        self.assertEqual(status, 502, "precondition: a dropped request leaves a line")
        self.assertTrue(wait_until(lambda: proxy_lines(start)), start.output())
        self.assertEqual(len(proxy_lines(start)), 1, start.output())


# A stand-in start for the attempts of start_with_retry: counted in a file, each of its first
# `failing` attempts prints a failure line with the given code and ends; the next attempt prints
# the two address lines of a started server and holds its process.
ATTEMPT_STAND_IN = """\
import json, pathlib, sys, time
counter, failing, code = pathlib.Path(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
attempt = int(counter.read_text()) + 1 if counter.exists() else 1
counter.write_text(str(attempt))
if attempt <= failing:
    print(json.dumps({"failure": "server-listen", "code": code}), flush=True)
    sys.exit(1)
print("Local game: https://127.0.0.1:1234", flush=True)
print("Loop: http://127.0.0.1:1235", flush=True)
time.sleep(60)
"""


class StartAttempts(unittest.TestCase):
    """The retry of a start whose output says its port is in use (no real server runs here)."""

    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.copy = types.SimpleNamespace(path=directory.name)
        self.counter = os.path.join(directory.name, "attempts.txt")

    def attempts(self):
        return int(support.read_text(self.counter)) if os.path.exists(self.counter) else 0

    def start(self, failing, code="EADDRINUSE"):
        command = [sys.executable, "-c", ATTEMPT_STAND_IN, self.counter, str(failing), code]
        start = start_with_retry(self.copy, command)
        self.addCleanup(start.close)
        return start

    def test_a_taken_port_is_run_again_until_the_start_gives_its_address(self):
        start = self.start(failing=1)
        self.assertEqual(self.attempts(), 2)
        self.assertEqual(start.port, 1234)

    def test_the_third_attempt_may_still_give_the_address(self):
        start = self.start(failing=PORT_ATTEMPTS - 1)
        self.assertEqual(self.attempts(), PORT_ATTEMPTS)
        self.assertEqual(start.port, 1234)

    def test_a_port_taken_in_each_of_the_three_attempts_ends_the_start(self):
        with self.assertRaises(AssertionError) as caught:
            self.start(failing=PORT_ATTEMPTS)
        self.assertEqual(self.attempts(), PORT_ATTEMPTS, "no fourth attempt")
        self.assertIn("EADDRINUSE", str(caught.exception))

    def test_another_error_ends_the_start_at_once(self):
        with self.assertRaises(AssertionError) as caught:
            self.start(failing=1, code="ECONNRESET")
        self.assertEqual(self.attempts(), 1, "no second attempt")
        self.assertNotIsInstance(caught.exception, PortInUse)

    def test_a_start_run_without_a_wait_is_not_run_again(self):
        command = [sys.executable, "-c", ATTEMPT_STAND_IN, self.counter, "1", "EADDRINUSE"]
        start = Start(self.copy, command, wait=False)
        self.addCleanup(start.close)
        start.process.wait(timeout=START_TIMEOUT)
        self.assertEqual(self.attempts(), 1, "the one attempt only")
        self.assertNotIn("Local game:", start.output())


if __name__ == "__main__":
    unittest.main()
