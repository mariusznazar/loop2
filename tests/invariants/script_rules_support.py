"""Shared support for the invariant tests of the two kinds of scripts, node-script-rules and
python-script-rules: a copy of what the scripts need, one import or direct run of a script in it,
and the breaks of the rules that the run shows from outside — exit code, output, time and changes
of the copy. A process a script leaves behind is stopped; one it starts and that changes nothing
the copy shows is not seen.

Which script is a command and which a module, and what a refusal has to write, stay with the tests.
"""

from contextlib import contextmanager
import os
import shutil
import subprocess
import tempfile

import loop2_invariant_support as support

LIMIT = 60  # seconds the invariants give an import, and here a direct run too
UNKNOWN_ARGUMENT = "--loop2-unknown-argument"
# The scripts and what they import inside the repository; node_modules stays out on purpose.
NEEDED = ("scripts/", ".claude/skills/loop2-scene-art/")


def needed_files():
    return [path for path in support.listed_files() if path.startswith(NEEDED)]


@contextmanager
def fresh_copy(source, files):
    """A copy of `files` of the directory `source` in a temporary directory, by its real path: a
    made-up script of the control case compares the path it was started by as it stands with the
    path it was loaded from."""
    copy = os.path.realpath(tempfile.mkdtemp(prefix="loop2-script-rules-"))
    try:
        for relative in files:
            destination = os.path.join(copy, *relative.split("/"))
            os.makedirs(os.path.dirname(destination), exist_ok=True)
            shutil.copy2(os.path.join(source, *relative.split("/")), destination)
        yield copy
    finally:
        shutil.rmtree(copy, ignore_errors=True)


def snapshot(root):
    """Every directory of `root` with None and every file with its bytes, by relative path."""
    found = {}
    for current, directories, files in os.walk(root):
        for name in directories:
            found[os.path.relpath(os.path.join(current, name), root).replace(os.sep, "/")] = None
        for name in files:
            path = os.path.join(current, name)
            with open(path, "rb") as handle:
                found[os.path.relpath(path, root).replace(os.sep, "/")] = handle.read()
    return found


def ended(command, directory, limit):
    """Run `command` in `directory`: (exit code, output, error output), or None where it did not
    end within `limit` seconds. Whatever it started is stopped."""
    process = support.popen(command, directory, stderr=subprocess.PIPE)
    try:
        output, errors = process.communicate(timeout=limit)
    except subprocess.TimeoutExpired:
        support.kill_tree(process)
        process.communicate(timeout=LIMIT)
        return None
    finally:
        support.kill_tree(process)
    return process.returncode, output.decode("utf-8", "replace"), errors.decode("utf-8", "replace")


def run_breaks(source, files, command_of, script, code_wanted, refuses, limit):
    """The breaks of one run of `script` in a fresh copy: `command_of` gives the command from the
    script's path in the copy, `refuses` is None where the run has to write nothing and otherwise
    says whether the error output is the refusal wanted."""
    with fresh_copy(source, files) as copy:
        before = snapshot(copy)
        result = ended(command_of(os.path.join(copy, *script.split("/"))), copy, limit)
        after = snapshot(copy)
    breaks = []
    if result is None:
        breaks.append(f"did not end within {limit} s")
    else:
        code, output, errors = result
        written = (output + errors).strip()
        if code != code_wanted:
            breaks.append(f"ended with {code}, not {code_wanted}: {written[-300:]}")
        if refuses is None and written:
            breaks.append(f"wrote output: {written[:300]}")
        if refuses is not None and not refuses(errors):
            breaks.append(f"wrote no refusal to the error output: {errors.strip()[:300]}")
    changed = sorted(p for p in before.keys() | after.keys() if before.get(p, 0) != after.get(p, 0))
    if changed:
        breaks.append(f"changed the copy: {', '.join(changed[:5])}")
    return breaks


def script_breaks(source, files, script, is_module, import_of, run_of, refuses, limit=LIMIT):
    """The breaks of both rules by `script`, each as (script, "import" or "run", what happened).
    `import_of` and `run_of` give the command from the script's path in the copy."""
    imported = run_breaks(source, files, import_of, script, 0, None, limit)
    code, refusal = (0, None) if is_module else (2, refuses)
    ran = run_breaks(source, files, run_of, script, code, refusal, limit)
    return [(script, "import", what) for what in imported] + [(script, "run", w) for w in ran]


def listing(breaks):
    return "\n".join(f"{script}, {case}: {what}" for script, case, what in breaks)
