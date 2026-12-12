"""The review's probe of lost quotations, run against the head of the fix: the quotations the base's tests
held whose sentence still stands in the log and that no test of HEAD holds. Output to a UTF-8 file."""

import re
import subprocess

pat = re.compile(r'decision: (D-\d+) "(.*)"')


def quotes(rev):
    out = subprocess.run(
        ["git", "grep", "-h", "decision: D-", rev, "--", "tests/"],
        capture_output=True,
        text=True,
        encoding="utf-8",
    ).stdout
    found = set()
    for line in out.splitlines():
        m = pat.search(line)
        if m:
            found.add((m.group(1), m.group(2)))
    return found


base = quotes("d88545cf")
head = quotes("HEAD")
dec = open("foundations/decisions.md", encoding="utf-8").read()
lost = [q for q in base - head if q[1] in dec]
with open(".runs/fix-whole/lost-quotes.txt", "w", encoding="utf-8") as f:
    for d, q in sorted(lost):
        f.write(f"{d} | {q}\n")
print(len(base), len(head), len(base - head), len(lost))
