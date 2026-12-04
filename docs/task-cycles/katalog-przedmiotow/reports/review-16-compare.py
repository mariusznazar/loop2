"""Compare each icon file at the reviewed head with its source prepared as slice 13 prepared its icons.

Usage: python -I compare.py <source dir> <repo root> <commit> <name>...
Prints ASCII only.
"""

import re
import subprocess
import sys

BACKGROUND = '<path d="M0 0h512v512H0z"/>'


def main() -> None:
    source_dir, repo, commit, *names = sys.argv[1:]
    for name in names:
        with open(f"{source_dir}/{name}.svg", "rb") as handle:
            source = handle.read().decode("utf-8")
        shown = subprocess.run(
            ["git", "-C", repo, "show", f"{commit}:assets/icons/{name}.svg"],
            capture_output=True,
            check=True,
        ).stdout.decode("utf-8")
        background_count = source.count(BACKGROUND)
        prepared = source.replace(BACKGROUND, "", 1).replace('fill="#fff"', 'fill="#f4f4f5"')
        tags = re.findall(r"<\s*([A-Za-z:]+)", shown)
        attributes = sorted(set(re.findall(r"\s([A-Za-z:_-]+)=", shown)))
        print(
            name,
            "source_background_paths=" + str(background_count),
            "source_paths=" + str(source.count("<path")),
            "equal_to_prepared_source=" + str(prepared == shown),
            "tags=" + ",".join(tags),
            "attributes=" + ",".join(attributes),
            "ends_with_newline=" + str(shown.endswith("\n")),
            "bytes=" + str(len(shown.encode("utf-8"))),
        )


main()
