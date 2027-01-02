"""Compare what the old and the new journey test named for each planted break.

usage: python planted-breaks-compare.py <directory of the outputs>

planted-breaks.py writes <break>.sim.txt for the old test and <break>.simnew.txt for the new one. The
names of the old test are read from the lines of its difference and from its list `actual`.
"""

import re
import sys
from pathlib import Path

HEAD = r"ERR_ASSERTION\]: version (\d+) against version (\d+)"
for path in sorted(Path(sys.argv[1]).glob("*.simnew.txt"), key=lambda p: int(p.name.split("-")[0])):
    new = path.read_text(encoding="utf-8")
    old = path.with_name(path.name.replace(".simnew.", ".sim.")).read_text(encoding="utf-8")
    new_head, old_head = re.search(HEAD + ": (.*)", new), re.search(HEAD, old)
    print(f"== {path.name.removesuffix('.simnew.txt')}")
    print("   first lines:", old.splitlines()[0], "|", new.splitlines()[0])
    if not new_head or not old_head:
        print("   NO NAMED VERSION in the", "new" if not new_head else "old", "output")
        continue
    new_names = set(new_head[3].split(", "))
    shown = old[old.index("actual: [") : old.index("expected: [")]
    old_names = set(re.findall(r"^\s*\+\s+'(game\.[^']*)'", old, re.M))
    old_names |= set(re.findall(r"'(game\.[^']*)'", shown))
    cut = sorted(set(re.findall(r"\.\.\. \d+ more items?|Skipped lines|\.\.\.$", old, re.M)))
    print("   versions old, new:", old_head.groups(), new_head.groups()[:2],
          "equal" if old_head.groups() == new_head.groups()[:2] else "DIFFER")
    print("   fields old, new:", len(old_names), len(new_names),
          "the same names" if old_names == new_names else "DIFFER")
    print("   the old output is cut:", cut or "no")
    print("   only old:", sorted(old_names - new_names), "only new:", len(new_names - old_names))
    print("   names:", ", ".join(sorted(new_names)) if len(new_names) < 45 else "too many to list")
