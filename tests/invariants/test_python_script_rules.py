"""Invariant python-script-rules: an import of a Python script of `scripts/` ends with 0 and no
output, and a direct run with an unknown argument ends, for a command, with 2 and a message on the
error output, for a module with 0 and no output; both leave the copy as it was. Python runs with
`-B`, as in the gate, or it would write its cache into the copy.

The rule case is an expected failure while a script of the kind breaks a rule. An expected failure
also swallows an error of the check itself, so the control case runs the same check on made-up
scripts."""

import os
from pathlib import Path
import sys
import tempfile
import unittest

import loop2_invariant_support as support
import script_rules_support as rules

# The files of the kind that only offer functions; every other one is a command.
MODULES = {"scripts/docker_gate.py"}

# Loads the file as an import does, with its directory on the path, as a direct run has it. Its
# name is not taken as the module's: `test.py` would stand for the package of the library.
IMPORT = """\
import importlib.util, os, sys
sys.path.insert(0, os.path.dirname(sys.argv[1]))
spec = importlib.util.spec_from_file_location("imported_script", sys.argv[1])
module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = module
spec.loader.exec_module(module)
"""


def import_of(path):
    return [sys.executable, "-B", "-c", IMPORT, path]


def run_of(path):
    return [sys.executable, "-B", path, rules.UNKNOWN_ARGUMENT]


def breaks_of(source, files, script, is_module, limit=rules.LIMIT):
    return rules.script_breaks(
        source, files, script, is_module, import_of, run_of, str.strip, limit
    )


GUARD = """\
import sys
if __name__ == "__main__":
    %s
"""
REFUSAL = 'print("unknown argument", file=sys.stderr); sys.exit(2)'
# Made-up scripts, each with the cases ("import", "run") in which the check has to report it.
CONTROL = {
    "keeps.py": (GUARD % REFUSAL, False, set()),
    "keeps_module.py": ("VALUE = 1\n", True, set()),
    "speaks.py": ('print("loaded")\n' + GUARD % REFUSAL, False, {"import"}),
    "writes.py": (
        'open(__file__ + ".made", "w").close()\n' + GUARD % REFUSAL,
        False,
        {"import", "run"},
    ),
    "accepts.py": (GUARD % "sys.exit(0)", False, {"run"}),
    "silent.py": (GUARD % "sys.exit(2)", False, {"run"}),
    "never_ends.py": ("import time\ntime.sleep(600)\n", True, {"import", "run"}),
}


class PythonScriptRules(unittest.TestCase):
    @unittest.expectedFailure
    def test_every_script_keeps_the_rules_of_an_import_and_of_an_unknown_argument(self):
        # invariant: python-script-rules
        scripts = [
            path
            for path in support.listed_files()
            if path.startswith("scripts/") and path.endswith(".py")
        ]
        files = rules.needed_files()
        breaks = []
        for script in scripts:
            breaks += breaks_of(support.ROOT, files, script, script in MODULES)
        if breaks:
            self.fail("scripts that break a rule:\n" + rules.listing(breaks))

    def test_control_the_check_reports_each_break_of_a_made_up_script_and_no_other(self):
        with tempfile.TemporaryDirectory() as temporary:
            for name, (text, _module, _cases) in CONTROL.items():
                Path(temporary, name).write_text(text, encoding="utf-8", newline="\n")
            for name, (_text, module, cases) in CONTROL.items():
                with self.subTest(name):
                    files = sorted(os.listdir(temporary))
                    breaks = breaks_of(temporary, files, name, module, limit=10)
                    self.assertEqual({case for _, case, _ in breaks}, cases, rules.listing(breaks))


if __name__ == "__main__":
    unittest.main()
