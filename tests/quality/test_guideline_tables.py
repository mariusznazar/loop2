"""The tables of `guidelines/*.md` carry no spaces that align their columns: agents read these files
whole, and the padding of a table costs them tokens that say nothing (D-932). One space stands
between the content of a cell and `|`, and the line under the header holds `---` in every column,
with one space around it or none. Tables in fenced code are left alone. Prettier aligns a table by
default, so `.prettierignore` names `guidelines/`.

The first case reads the files of the repository. The control case reads made-up text, so that a
reader that finds nothing because it is broken cannot pass the first case.
"""

from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[2]
# The line that opens or closes fenced code: the fence and what stands after it.
FENCE = re.compile(r"(`{3,}|~{3,})(.*)")
CELL_BREAK = re.compile(r"(?<!\\)\|")
DASHES = re.compile(r" *:?-+:? *")
SEPARATOR_CELLS = ("---", " --- ")
HINT = (
    "The guidelines are not formatted with Prettier: write one space between the content of a cell"
    " and `|`, and `---` in every column of the line under the header."
)


def is_padded(cells, is_separator):
    if is_separator and all(DASHES.fullmatch(cell) for cell in cells):
        return any(cell not in SEPARATOR_CELLS for cell in cells)
    return any(cell != " " and cell != f" {cell.strip()} " for cell in cells)


def padded_lines(text):
    """The numbers, from 1, of the lines of `text` that are rows of a table outside fenced code and
    are not in the compact form."""
    found = []
    fence = None
    row = 0
    for number, line in enumerate(text.split("\n"), 1):
        stripped = line.strip()
        marker = FENCE.match(stripped)
        if fence:
            if marker and marker[1].startswith(fence) and not marker[2]:
                fence = None
        elif marker:
            fence = marker[1]
            row = 0
        elif not stripped.startswith("|"):
            row = 0
        else:
            row += 1
            cells = CELL_BREAK.split(stripped)[1:]
            if cells and not cells[-1]:
                cells.pop()
            if is_padded(cells, is_separator=row == 2):
                found.append(number)
    return found


CONTROL_TEXT = """\
| a | b |
| --- | --- |
| one | `x\\|y` |

| a | b |
|---|---|
| one | |

| a    | b |
| --- | --- |
| one | two   |
|  one | two |

| a | b |
| ------ | --- |

- An item:

  | a      | b |
  | --- | --- |

```text
| a    | b    |
| ---- | ---- |
```

````text
```
| a    |
````

| a    |
"""


class GuidelineTables(unittest.TestCase):
    def test_no_table_of_the_guidelines_is_padded(self):
        # decision: D-932 "The tables of the files `guidelines/*.md`, outside fenced code, carry no spaces that align their columns"
        found = []
        for path in sorted((ROOT / "guidelines").glob("*.md")):
            found.extend(
                f"{path.relative_to(ROOT).as_posix()}:{number}"
                for number in padded_lines(path.read_text(encoding="utf-8"))
            )
        if found:
            self.fail(HINT + "\nPadded rows of a table:\n" + "\n".join(found))

    def test_control_the_reader_finds_padding_in_a_table_and_nothing_else(self):
        # A padded header, two padded cells, a padded separator, a padded table indented in a list
        # and a table after a fence that a shorter fence did not close.
        self.assertEqual(padded_lines(CONTROL_TEXT), [9, 11, 12, 15, 19, 32])


if __name__ == "__main__":
    unittest.main()
