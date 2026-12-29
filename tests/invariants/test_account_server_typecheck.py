"""Invariant account-server-typecheck: The account and save server's TypeScript types are
checked before deployment.

The sentence is about a check, so the check feeds it input made up for it (WAY-61): in a
temporary copy of the working tree, a type error written out below is appended to every
TypeScript file of the server's source (`src/server`, as README.md places it), and the product's
own commands are run on the copy. The real tree is never written. The route a deployment takes is
then read from the repository's deployment files, which are run nowhere.

Covers:
- `npm run typecheck` passes on the unchanged copy and fails once the server's source holds the
  type error;
- `npm run build` — the command that produces what `npm start` runs — passes on the unchanged
  copy, and with the type error fails and leaves no `dist/server/main.js` to start;
- the serving image exists only after `npm run typecheck` succeeded, read from the three files
  of the deployment route the server runs:
  - `Dockerfile`: a RUN of a stage the last (runtime) stage cannot be built without runs
    `npm run typecheck` as a command of its own, joined to the rest of the RUN only by `&&` — no
    `;`, `||`, `|` or `&` that would let the RUN go on after a failed type check — and the last
    stage takes `dist/` with `COPY --from` of a stage that cannot be built without that RUN;
  - `compose.yaml`: app builds from `Dockerfile`, cloudflared from its restricted connector
    wrapper (checked by account-server-runtime), and each service
    names no `image:` that Compose could pull or reuse instead;
  - `deploy/loop2-deploy`: in the order the script runs its commands — its top-level flow,
    each call of a function it defines read as that function's body — the first
    `docker compose … build` or `up` is a `build` and an `up` follows; every `up` carries
    `--no-build`, and no command brings an image in by another way (`docker pull`, `load`,
    `import`, `tag`, `compose pull`, `create`, `run`, `start`, `restart`);
- the repository holds no deployment route file other than those three and the workflow. The
  nightly backup script and its schedule stand under `deploy/`, which the search counts, and deploy
  nothing: the script's every Docker command is an `exec` in the running container. The failure
  watcher, its schedule and the logrotate file stand there too and start no image: the watcher's
  every Docker command is an `inspect` or a `logs` (tests/deploy/test_loop2_watch.py). The
  scheduled check of the public address (`.github/workflows/check-address.yml`) deploys nothing:
  it checks out no code, holds no secret and runs no Docker command
  (tests/deploy/test_check_address_workflow.py). The workflow of the tests
  (`.github/workflows/tests.yml`) runs on a pull request and where it is started by hand, holds no
  secret and ships nothing to a server (tests/quality/test_ci_workflow.py). The workflow of the
  measurement of the maps (`.github/workflows/measure-progression.yml`) is started by hand, holds no secret,
  its token only reads, and it ships nothing to a server: it counts a measurement and gives the
  result back as an artifact of its run (tests/agent_workflow/test_measure_workflow.py).

Does NOT cover: a deployment defined outside this repository; that the script stops before `up`
when the build fails (the script's own tests read that: whatever it does, the image `up` starts
is one Compose built from the Dockerfile, and so one whose build ran the type check). The
workflow `.github/workflows/deploy.yml` is a route file of its own but is not read: what it can
send reaches the server only as the input of the forced command, which builds from a clean
checkout of a commit of `main` (`git checkout --force` and `git clean -ffdx` before every build),
so no file the workflow could ship enters the image. That guarantee rests on the server's forced
command (`restrict,command=…` running the installed `/usr/local/bin/loop2-deploy`), which is
outside this repository and checked by no test here; it also makes moot the limit of a static
reading of the workflow, which this check no longer does. A file that only pins a Node.js
version (.nvmrc, .node-version, .tool-versions) deploys nothing and does not count as a route.

A route file this check reads that does not exist makes its test fail: until the deployment
files are written, this is the check's failing test.
"""

import os
import re
import unittest

import loop2_invariant_support as support

# The made-up input: a value of the wrong type under TypeScript's strict checking.
DELIBERATE_TYPE_ERROR = (
    "\n// Appended by the invariant check account-server-typecheck.\n"
    'const invariantCheckDeliberateTypeError: number = "not a number";\n'
    "void invariantCheckDeliberateTypeError;\n"
)
SERVER_SOURCE = "src/server"
SERVER_ENTRY_BUILT = "dist/server/main.js"

DOCKERFILE = "Dockerfile"
COMPOSE_FILE = "compose.yaml"
WORKFLOW = ".github/workflows/deploy.yml"
DEPLOY_SCRIPT = "deploy/loop2-deploy"
ROUTE_FILES = (DOCKERFILE, COMPOSE_FILE, WORKFLOW, DEPLOY_SCRIPT, "deploy/cloudflared.Dockerfile")
# Files of `deploy/` that start no image: the backup script is read by a test of its own below, the
# failure watcher's by tests/deploy/test_loop2_watch.py, which lists every Docker command it holds.
BACKUP_SCRIPT = "deploy/loop2-backup"
LOGROTATE_CONFIG = "deploy/loop2-app.logrotate"
WATCH_SCRIPT = "deploy/loop2-watch"
SCHEDULED_CHECK_WORKFLOW = ".github/workflows/check-address.yml"
TESTS_WORKFLOW = ".github/workflows/tests.yml"
MEASUREMENT_WORKFLOW = ".github/workflows/measure-progression.yml"
NOT_ROUTES = (
    BACKUP_SCRIPT,
    "deploy/loop2-backup.cron",
    LOGROTATE_CONFIG,
    WATCH_SCRIPT,
    "deploy/loop2-watch.cron",
    SCHEDULED_CHECK_WORKFLOW,
    TESTS_WORKFLOW,
    MEASUREMENT_WORKFLOW,
)

TYPECHECK_COMMAND = ["npm", "run", "typecheck"]
BUILT_OUTPUT = "dist"
# Shell operators after which a RUN goes on although a command before them failed.
UNSAFE_OPERATORS = re.compile(r";|\|\||(?<![&|])\|(?!\|)|(?<![&>])&(?![&>])")
# Docker commands that bring an image in other than by building it.
IMAGE_IMPORTS = (
    ("pull",),
    ("load",),
    ("import",),
    ("tag",),
    ("image", "pull"),
    ("image", "load"),
    ("image", "import"),
    ("image", "tag"),
)


def append_type_error(copy):
    targets = [
        p
        for p in support.files_under(SERVER_SOURCE, copy.path)
        if p.endswith((".ts", ".mts", ".cts")) and not p.endswith(".d.ts")
    ]
    if not targets:
        raise AssertionError(f"{SERVER_SOURCE} holds no TypeScript file")
    for relative in targets:
        with open(copy.file(relative), "a", encoding="utf-8", newline="\n") as handle:
            handle.write(DELIBERATE_TYPE_ERROR)
    return targets


class ServerTypesCheckedBeforeDeployment(unittest.TestCase):
    def setUp(self):
        self.copies = []

    def tearDown(self):
        for copy in self.copies:
            copy.remove()

    def fresh_copy(self):
        copy = support.TreeCopy()
        self.copies.append(copy)
        return copy

    def test_typecheck_command_rejects_server_type_error(self):
        # invariant: account-server-typecheck
        clean = self.fresh_copy()
        code, output = clean.npm("run", "typecheck")
        self.assertEqual(code, 0, f"`npm run typecheck` fails on the unchanged tree:\n{output}")
        broken = self.fresh_copy()
        targets = append_type_error(broken)
        code, output = broken.npm("run", "typecheck")
        self.assertNotEqual(
            code, 0, f"`npm run typecheck` exits 0 although {targets} hold a type error:\n{output}"
        )

    def test_build_refuses_server_type_error(self):
        # invariant: account-server-typecheck
        clean = self.fresh_copy()
        code, output = clean.npm("run", "build")
        self.assertEqual(code, 0, f"`npm run build` fails on the unchanged tree:\n{output}")
        self.assertTrue(
            os.path.isfile(clean.file(SERVER_ENTRY_BUILT)),
            f"`npm run build` on the unchanged tree leaves no {SERVER_ENTRY_BUILT}",
        )
        broken = self.fresh_copy()
        targets = append_type_error(broken)
        code, output = broken.npm("run", "build")
        self.assertNotEqual(
            code, 0, f"`npm run build` exits 0 although {targets} hold a type error:\n{output}"
        )
        self.assertFalse(
            os.path.exists(broken.file(SERVER_ENTRY_BUILT)),
            f"`npm run build` with a server type error still leaves {SERVER_ENTRY_BUILT} to start",
        )


def typecheck_runs(stage):
    """The RUN instructions of a stage that run `npm run typecheck` as a command of their own, and
    those that run it in a form this check does not accept."""
    accepted, refused = [], []
    for keyword, arguments, heredoc in stage.instructions:
        if keyword != "RUN":
            continue
        command = support.exec_form(arguments)
        if command is not None:
            if command == TYPECHECK_COMMAND:
                accepted.append(arguments)
            elif "typecheck" in " ".join(command):
                refused.append(arguments)
            continue
        text = support.run_command(arguments) + ("\n" + heredoc if heredoc else "")
        if "typecheck" not in text:
            continue
        segments = [" ".join(part.split()) for part in text.split("&&")]
        if (
            heredoc is None
            and not UNSAFE_OPERATORS.search(text)
            and " ".join(TYPECHECK_COMMAND) in segments
        ):
            accepted.append(arguments)
        else:
            refused.append(arguments)
    return accepted, refused


def takes_built_output(arguments):
    """The stage name a COPY or ADD of the built output names with --from, or None."""
    origin = re.search(r"--from=(\S+)", arguments)
    words = [w for w in arguments.split() if not w.startswith("--")]
    pattern = re.compile(r"^(?:\./)?(?:.*/)?" + BUILT_OUTPUT + r"(?:/.*)?$")
    if origin and any(pattern.match(w.strip("\"'[],")) for w in words[:-1]):
        return origin.group(1)
    return None


# A made-up script for the shell reader: a comment that looks like a heredoc opener must not hide
# the `up` after it.
READER_SCRIPT = """#!/usr/bin/env bash
# === constants <<< end
docker compose -p loop2 build app
# cat <<EOF
docker compose -p loop2 up -d app
"""
READER_EXPECTED = [
    (3, ["compose", "-p", "loop2", "build", "app"]),
    (5, ["compose", "-p", "loop2", "up", "-d", "app"]),
]


# A made-up script whose functions stand in one order and are called in the other: the reader
# must give the Docker commands in the order of the calls.
ORDER_SCRIPT = """#!/usr/bin/env bash
build_image() {
  docker compose -p loop2 build app
}
start_container() {
  if ! docker compose -p loop2 up -d --no-build app; then
    exit 8
  fi
}
main() {
  start_container
  build_image
}
main "$@"
"""
ORDER_EXPECTED = [
    (6, ["compose", "-p", "loop2", "up", "-d", "--no-build", "app"]),
    (3, ["compose", "-p", "loop2", "build", "app"]),
]


class ServingImageBuiltOnlyAfterTypecheck(unittest.TestCase):
    def test_shell_reader_reads_past_heredoc_look_alikes(self):
        # A check of the shell reader; it cites no invariant.
        self.assertEqual(support.docker_commands(READER_SCRIPT), READER_EXPECTED)

    def test_dockerfile_type_checks_before_the_runtime_stage_takes_dist(self):
        # invariant: account-server-typecheck
        stages = support.dockerfile_stages(support.read_required(DOCKERFILE))
        runtime = stages[-1]
        checking, refused = set(), []
        for stage in [runtime] + support.stage_dependencies(stages, runtime):
            accepted, bad = typecheck_runs(stage)
            refused += [f"{stage!r}: RUN {r}" for r in bad]
            if accepted:
                checking.add(stage.index)
        self.assertEqual(
            refused,
            [],
            f"{DOCKERFILE} runs the type check in a form whose failure need not stop the build",
        )
        self.assertTrue(
            checking,
            f"no stage the last stage of {DOCKERFILE} is built from runs "
            f"`{' '.join(TYPECHECK_COMMAND)}`",
        )
        sources = []
        for keyword, arguments, _heredoc in runtime.instructions:
            name = takes_built_output(arguments) if keyword in ("COPY", "ADD") else None
            source = support._stage_reference(stages, name, runtime.index) if name else None
            if source is not None:
                sources.append(source)
        self.assertTrue(
            sources,
            f"the last stage of {DOCKERFILE} takes no `{BUILT_OUTPUT}/` from an earlier stage",
        )
        for source in sources:
            with self.subTest(source=repr(source)):
                upstream = [source] + support.stage_dependencies(stages, source)
                self.assertTrue(
                    any(stage.index in checking for stage in upstream),
                    f"{source!r}, from which the last stage takes `{BUILT_OUTPUT}/`, "
                    "is built without a stage that runs the type check",
                )

    def test_compose_builds_the_image_and_names_none_to_pull(self):
        # invariant: account-server-typecheck
        # decision: D-231 "At 03:17 by the server's clock each night, a schedule on the game server's host starts the backup script, installed by hand outside the game container and outside the checkout, which runs a short command in the running `loop2` container, takes the finished backup from that command's standard output through `docker exec` and sends the file itself, so there is no third Compose service"
        _top, services = support.compose_outline(support.read_required(COMPOSE_FILE))
        self.assertEqual(set(services), {"app", "cloudflared"})
        for name, keys in services.items():
            with self.subTest(service=name):
                self.assertNotIn("image", keys, f"service `{name}` names an image to pull")
                self.assertIn("build", keys, f"service `{name}` is not built")
                build = support.block_text(keys["build"])
                files = re.findall(r"^\s*dockerfile\s*:\s*[\"']?([^\"'\s]+)", build, re.MULTILINE)
                expected = DOCKERFILE if name == "app" else "deploy/cloudflared.Dockerfile"
                self.assertEqual(files, [expected], f"service `{name}` is built from {files}")
                self.assertNotRegex(
                    build,
                    re.compile(r"^\s*dockerfile_inline\s*:", re.MULTILINE),
                    f"service `{name}` is built from an inline Dockerfile",
                )

    def test_deploy_script_builds_before_starting_without_building(self):
        # invariant: account-server-typecheck
        text = support.read_required(DEPLOY_SCRIPT)
        builds, ups, problems = [], [], []
        for number, words in support.docker_commands(text):
            plain = tuple(w for w in words if not w.startswith("-"))
            if any(plain[: len(i)] == i for i in IMAGE_IMPORTS):
                problems.append(f"line {number}: {' '.join(words)}")
            if words[:1] != ["compose"]:
                continue
            _options, subcommand, rest = support.compose_parts(words[1:])
            if subcommand == "build":
                builds.append(number)
            elif subcommand == "up":
                ups.append(number)
                if "--no-build" not in rest:
                    problems.append(f"line {number}: `up` without `--no-build`: {' '.join(words)}")
            elif subcommand in ("pull", "create", "run", "start", "restart"):
                problems.append(f"line {number}: `compose {subcommand}`: {' '.join(words)}")
        self.assertTrue(builds, f"{DEPLOY_SCRIPT} holds no `docker compose ... build`")
        self.assertTrue(ups, f"{DEPLOY_SCRIPT} holds no `docker compose ... up`")
        self.assertEqual(problems, [], f"{DEPLOY_SCRIPT} can start an image it did not build")
        run = []
        for number, words in support.executed_docker_commands(text):
            if words[:1] == ["compose"]:
                subcommand = support.compose_parts(words[1:])[1]
                if subcommand in ("build", "up"):
                    run.append((subcommand, number))
        self.assertTrue(run, f"{DEPLOY_SCRIPT} runs no `docker compose ... build` or `up`")
        self.assertEqual(
            run[0][0],
            "build",
            f"{DEPLOY_SCRIPT} starts the service before it builds it, in the order it runs: {run}",
        )
        self.assertIn("up", [s for s, _n in run], f"{DEPLOY_SCRIPT} never runs its `up`: {run}")

    def test_shell_reader_follows_the_order_of_the_calls(self):
        # A check of the shell reader; it cites no invariant.
        self.assertEqual(support.executed_docker_commands(ORDER_SCRIPT), ORDER_EXPECTED)

    def test_no_other_deployment_route(self):
        # invariant: account-server-typecheck
        others = [
            p
            for p in support.deployment_route_files()
            if p not in ROUTE_FILES and p not in NOT_ROUTES
        ]
        self.assertEqual(
            others,
            [],
            "deployment files exist that this check does not read; "
            "extend it to show their route runs the type check first",
        )

    def test_backup_script_starts_no_image(self):
        # invariant: account-server-typecheck
        # decision: D-231 "At 03:17 by the server's clock each night, a schedule on the game server's host starts the backup script, installed by hand outside the game container and outside the checkout, which runs a short command in the running `loop2` container, takes the finished backup from that command's standard output through `docker exec`"
        commands = support.docker_commands(support.read_required(BACKUP_SCRIPT))
        self.assertTrue(commands, f"{BACKUP_SCRIPT} holds no Docker command to read")
        others = [(number, words) for number, words in commands if words[:1] != ["exec"]]
        self.assertEqual(
            others,
            [],
            f"{BACKUP_SCRIPT} runs Docker other than by `docker exec`, "
            "so it may be a route of its own",
        )


if __name__ == "__main__":
    unittest.main()
