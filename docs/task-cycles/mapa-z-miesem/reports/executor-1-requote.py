"""Rewrite the stale `decision:` comment lines the foundation check named. Run once."""
import pathlib
import re
import sys

SWAPS = [
    ("„Idź — wędrowcy”", "„Idź — podopieczni”"),
    ("„Sytość wędrowców”", "„Sytość podopiecznych”"),
    ("a bar „Najedzeni wędrowcy” stands",
     "a bar named after those on the map, „Najedzeni wędrowcy” or „Najedzone rysie”, stands"),
    ("as „240 min najedzeni wędrowcy”.",
     "as „240 min najedzeni wędrowcy” or „360 min najedzone rysie”."),
    ("the people whom the character feeds on the map stay fed",
     "those whom the character feeds on the map, people or animals, stay fed"),
    ("a thing that can be eaten, a dish included,",
     "a thing that those fed on the map (D-1090) eat, a dish or raw meat included where they eat it,"),
    ("to the one of those fed on the map (D-1090) whose", "to the one of them whose"),
    ("the satiety the game's data give it,",
     "the satiety that the data of those fed give the thing,"),
    ("„nie ma tu wędrowców” stands before the lack of the portion.",
     "„nie ma tu podopiecznych” stands before „tego tu nie jedzą”, "
     "and both stand before the lack of the portion."),
    ("„Zmiana zeruje passę i czas najedzonych wędrowców.”, and it says",
     "„Zmiana zeruje passę i czas najedzonych wędrowców.” or "
     "„Zmiana zeruje passę i czas najedzonych rysiów.”, naming those on the map, and it says"),
    ("as „Do nakarmienia: 2 wędrowców”",
     "as „Do nakarmienia: 2 wędrowców” or „Do nakarmienia: 2 rysie”"),
    ("as „wędrowcy — widać od wejścia”.",
     "as „wędrowcy — widać od wejścia” or „rysie — widać od wejścia”, "
     "in the words of those who are on the map."),
    ("the icon of those fed on the map on their tile",
     "the icon of those fed on the map, which follows who they are, on their tile"),
    ("names them, as „wędrowcy”.", "names them, as „wędrowcy” or „rysie”."),
    ("Las — wataha III, Las — naganka", "Las — wataha III, Las — wykrot, Las — naganka"),
    ("the last map that Las — wataha opens,",
     "the last map that Las — wataha opened before them,"),
]

findings = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8").splitlines()
targets = {}
for finding in findings:
    match = re.match(r"(.+?):(\d+): the quotation stands", finding)
    if match:
        targets.setdefault(match[1], []).append(int(match[2]))
changed = 0
for path, numbers in targets.items():
    with open(path, encoding="utf-8", newline="") as handle:
        lines = handle.read().split("\n")
    for number in numbers:
        line = lines[number - 1]
        assert line.lstrip().startswith("// decision: D-"), (path, number)
        new = line
        for old, replacement in SWAPS:
            new = new.replace(old, replacement)
        assert new != line, (path, number)
        lines[number - 1] = new
        changed += 1
    with open(path, "w", encoding="utf-8", newline="") as handle:
        handle.write("\n".join(lines))
print(changed, "lines in", len(targets), "files")
