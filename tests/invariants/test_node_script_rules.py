"""Invariant node-script-rules: an import of a `.mjs` file directly in `scripts/` ends with 0 and no
output, and a direct run with an unknown argument ends, for a command, with 2 and a line starting
with `usage:` on the error output, for a module with 0 and no output; both leave the copy as it
was.

The rule case is an expected failure while a script of the kind breaks a rule. An expected failure
also swallows an error of the check itself, so the control case runs the same check on made-up
scripts."""

import json
import os
from pathlib import Path
import shutil
import tempfile
import unittest

import loop2_invariant_support as support
import script_rules_support as rules

# The files of the kind that only offer functions; every other one is a command.
MODULES = {
    "scripts/drawing-variants.mjs",
    "scripts/mage-materials.mjs",
    "scripts/png-check.mjs",
    "scripts/static-files.mjs",
}


def node():
    path = shutil.which("node")
    if path is None:
        raise AssertionError("node is not on PATH")
    return path


def import_of(path):
    specifier = json.dumps(Path(path).as_uri())
    return [node(), "--input-type=module", "-e", f"await import({specifier});"]


def run_of(path):
    return [node(), path, rules.UNKNOWN_ARGUMENT]


def has_usage_line(errors):
    return any(line.startswith("usage:") for line in errors.splitlines())


def breaks_of(source, files, script, is_module, limit=rules.LIMIT):
    return rules.script_breaks(
        source, files, script, is_module, import_of, run_of, has_usage_line, limit
    )


GUARD = """\
import { pathToFileURL } from "node:url";
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  %s
}
"""
REFUSAL = 'console.error("unknown argument\\nusage: node x.mjs"); process.exit(2);'
# Made-up scripts, each with the cases ("import", "run") in which the check has to report it.
CONTROL = {
    "keeps.mjs": (GUARD % REFUSAL, False, set()),
    "keeps-module.mjs": ("export const value = 1;\n", True, set()),
    "speaks.mjs": ('console.log("loaded");\n' + GUARD % REFUSAL, False, {"import"}),
    "writes.mjs": (
        'import { writeFileSync } from "node:fs";\n'
        'writeFileSync(new URL("made", import.meta.url), "");\n' + GUARD % REFUSAL,
        False,
        {"import", "run"},
    ),
    "accepts.mjs": (GUARD % "process.exit(0);", False, {"run"}),
    "no-usage.mjs": (GUARD % 'console.error("no"); process.exit(2);', False, {"run"}),
    "never-ends.mjs": ("setInterval(() => {}, 1000);\n", True, {"import", "run"}),
}


class NodeScriptRules(unittest.TestCase):
    @unittest.expectedFailure
    def test_every_script_keeps_the_rules_of_an_import_and_of_an_unknown_argument(self):
        # invariant: node-script-rules
        scripts = [
            path
            for path in support.listed_files()
            if path.startswith("scripts/") and path.count("/") == 1 and path.endswith(".mjs")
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
