"""Probe: the scan of content-identifiers, with the hatchet written out in ENTRIES as its tripwire asks."""
import os
import sys

ROOT = sys.argv[1]
sys.path.insert(0, os.path.join(ROOT, "tests", "invariants"))
import loop2_invariant_support as support  # noqa: E402
import test_content_identifiers as t  # noqa: E402

entries = t.ENTRIES + ({"kind": "item", "id": "hatchet", "name": "toporek"},)
found = []
for relative in [p for p in support.listed_files() if t.scanned(p)]:
    text = support.read_text(os.path.join(support.ROOT, relative))
    for line in t.findings(relative, text, entries):
        if "hatchet" in line or "toporek" in line:
            found.append(line)
with open(sys.argv[2], "w", encoding="utf-8") as out:
    out.write("\n".join(found) + "\n")
print(len(found))
