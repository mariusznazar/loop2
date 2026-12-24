"""Temporary repository with the real gate and cheap stand-ins for its other stages.

A stand-in of a stage writes its marker file with the arguments it was given and ends its output with
OK, as the report of tests that pass ends."""

import importlib.util
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
from unittest import mock

ROOT = Path(__file__).resolve().parents[2]
NPM = ROOT / "node_modules/npm/bin/npm-cli.js"

# A stand-in stage writes its marker file with its arguments, adds its marker to `stages-run`,
# prints OK and ends with the exit code that the file `exit-<marker>` holds, or 0 where there is none.
STAND_IN = """\
import sys
from pathlib import Path

Path("{marker}").write_text(" ".join(sys.argv[1:]))
with Path("stages-run").open("a", encoding="utf-8") as stages:
    stages.write("{marker}\\n")
print("OK")
exit_file = Path("exit-{marker}")
sys.exit(int(exit_file.read_text()) if exit_file.exists() else 0)
"""


# The installer of the browser: a stand-in stage as above, in the place of playwright-core.
INSTALLER = """\
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";

writeFileSync("browser-install", process.argv.slice(2).join(" "));
appendFileSync("stages-run", "browser-install\\n");
if (existsSync("exit-browser-install"))
  process.exitCode = Number(readFileSync("exit-browser-install", "utf8"));
"""


# A Python test file whose one test passes.
PASSES = """\
import unittest


class Case(unittest.TestCase):
    def test_passes(self):
        pass
"""


def gate_parts():
    """The parts `scripts/test.py` divides the gate into, by name."""
    path = ROOT / "scripts/test.py"
    spec = importlib.util.spec_from_file_location("loop2_gate", path)
    module = importlib.util.module_from_spec(spec)
    # The script imports the module beside it, as a direct run of it does.
    with mock.patch.object(sys, "path", [str(path.parent), *sys.path]):
        spec.loader.exec_module(module)
    return module.PARTS


class GateFixture:
    def __init__(self, case):
        temporary = tempfile.TemporaryDirectory(prefix="loop2-gate-")
        case.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
        self.write(
            "package.json",
            json.dumps(
                {
                    "type": "module",
                    "scripts": {
                        "test": package["scripts"]["test"],
                        "build": package["scripts"]["build"],
                    },
                }
            ),
        )
        (self.root / "scripts").mkdir()
        for name in ("test.py", "docker_gate.py", "test-node-file.mjs"):
            shutil.copyfile(ROOT / "scripts" / name, self.root / "scripts" / name)
        self.write(
            "scripts/build.mjs",
            'import { writeFileSync } from "node:fs"; writeFileSync("built", "yes");\n',
        )
        for path, marker in (
            (".the-way/gate/run_tests.py", "python-stage"),
            (".the-way/elements/common/foundation_check.py", "foundation-stage"),
            (".the-way/instruction-files/check_instructions.py", "instructions-stage"),
        ):
            self.write(path, STAND_IN.format(marker=marker))
        self.write("node_modules/playwright-core/cli.js", INSTALLER)

    def write(self, name, content):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")
        return path

    def run(self, *arguments, environment=None, timeout=60):
        if not arguments and not (self.root / ".git").exists():
            # A whole run needs a directory of Python tests that git tracks, which goes to the
            # runner, or to its stand-in.
            self.write("tests/python/test_passes.py", PASSES)
            self.track_files()
        return subprocess.run(
            ["node", str(NPM), "test", "--", *arguments],
            cwd=self.root,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="backslashreplace",
            timeout=timeout,
            check=False,
            env=environment or os.environ,
        )

    def use_real_python_runner(self):
        """Puts the-way's own runner of the Python tests where the stand-in stood, so that a run
        of the whole gate runs each directory of tests in a process of its own."""
        shutil.copyfile(
            ROOT / ".the-way/gate/run_tests.py", self.root / ".the-way/gate/run_tests.py"
        )
        self.write(
            "tests/passing.test.mjs", 'import test from "node:test"; test("passes", () => {});\n'
        )

    def stages_run(self):
        """The stand-in stages that ran, in the order they ran."""
        log = self.root / "stages-run"
        return log.read_text(encoding="utf-8").split() if log.exists() else []

    def make_stage_exit(self, marker, code):
        """Makes the stand-in stage of `marker` end with `code`."""
        self.write(f"exit-{marker}", str(code))

    def track_files(self):
        """Lets git list the files written so far, as the runner reads the tests from git."""
        subprocess.run(["git", "init", "--quiet"], cwd=self.root, check=True, capture_output=True)
        subprocess.run(["git", "add", "--", "."], cwd=self.root, check=True, capture_output=True)

    def node_test(self, name):
        marker = name + ".ran"
        self.write(
            name,
            'import test from "node:test";\n'
            'import { writeFileSync, existsSync } from "node:fs";\n'
            'import assert from "node:assert/strict";\n'
            f'test({json.dumps(name)}, () => {{ assert.ok(existsSync("built")); '
            f'writeFileSync({json.dumps(marker)}, "yes"); }});\n',
        )
