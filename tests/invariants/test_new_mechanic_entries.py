"""Invariant new-mechanic-entries: A new kind of action or of program condition without its case fails
the type check of the simulation at each place that concerns it among those that the rule "Gdzie
dochodzi nowa mechanika" of `guidelines/coding-simulation-module.md` lists.

The sentence is about the simulation as it stands, so the check adds to a temporary copy of it a few
made-up actions and conditions that have their shape in `types.ts` and their rows in `data/`, which
every action and condition has, and no other entry, and runs the compiler on the copy. The real tree is
never written. The list of places stands in the rule alone (D-1070); this file reads it there.

The made-up kinds differ in what they name (nothing, an item, a resource), in whether the row gives
their minutes, and in whether a camp program may hold them, so that each place has one that concerns it.

Covers:
- the list is read, and each place names a file under `src/browser/sim/` and a function or a table in
  it;
- the unchanged copy passes the type check, so each error comes from the made-up kinds;
- the compiler reports no error in the files that hold their shapes and rows, so they are valid and no
  error elsewhere comes from a field they lack;
- at each place of the list, asserted on its own, the compiler reports an error inside that function or
  table.

Does NOT cover: a place the list leaves out, or a second list elsewhere; a screen, which has its own silent answers; a case that is
there and wrong.
"""

import os
import re
import unittest

import loop2_invariant_support as support

GUIDELINE = "guidelines/coding-simulation-module.md"
RULE_HEADING = "### Gdzie dochodzi nowa mechanika"
SIMULATION = "src/browser/sim/"
COMPILER = "node_modules/typescript-compiler/bin/tsc"
SIMULATION_CONFIG = "tsconfig.sim.json"

# A place of the list: - `program.ts`, `worldRefusal` — ...
PLACE = re.compile(r"(?m)^- `([\w./-]+\.ts)`, `(\w+)`")
# A function or a table at the top level of a file, which Prettier starts at the first column.
DECLARATION = re.compile(r"(?:export )?(?:function|const) (\w+)\b")
ERROR = re.compile(r"(?m)^" + re.escape(SIMULATION) + r"([\w./-]+\.ts)\((\d+),\d+\): error TS\d+")

ACTION_ROW = (
    'label: "Próba", description: "Próba.", group: "fire", status: "Próbuje", '
    'icon: "explore", plate: "move"'
)
CONDITION_ROW = 'label: "Próba", description: "Próba.", group: "other", place: 99'
NUMBER = "defaultValue: 1, min: 0, max: 50, step: 1"

# Each made-up kind: its name, the fields of its shape, its row in the data.
ACTIONS = (
    ("probeBare", "", 'minutes: 40, addsToBackpack: "none"'),
    (
        "probeItem",
        "; item: ItemId",
        'minutes: 40, addsToBackpack: "none", question: "Co?", itemTargets: { property: "food" }',
    ),
    (
        "probeResource",
        "; resource: ResourceId",
        'minutes: 40, addsToBackpack: "gathers", question: "Co?", resourceTargets: { food: true }',
    ),
    ("probeMove", "", 'minutes: null, addsToBackpack: "none"'),
    ("probeCampBare", "", 'minutes: 40, addsToBackpack: "none"'),
    (
        "probeCampItem",
        "; item: ItemId",
        'minutes: 40, addsToBackpack: "makes", question: "Co?", itemTargets: { property: "food" }',
    ),
)
CONDITIONS = (
    ("probeState", "", 'target: "none"'),
    ("probeStockBelow", "; item: ItemId; value: number", 'target: "item", ' + NUMBER),
    ("probeTileBelow", "; resource: ResourceId; value: number", 'target: "resource", ' + NUMBER),
    ("probeCampBelow", "; value: number", 'target: "none", ' + NUMBER),
)
CAMP_ACTIONS = ("probeCampBare", "probeCampItem")
CAMP_CONDITIONS = ("probeCampBelow",)


def shapes(kinds):
    return "".join(f'  | {{ kind: "{name}"{fields} }}\n' for name, fields, _row in kinds)


def rows(kinds, common):
    return "".join(f"  {name}: {{ {common}, {row} }},\n" for name, _fields, row in kinds)


def empty_rows(names):
    return "".join(f"  {name}: {{}},\n" for name in names)


# What is added, each right after the line that opens the union or the table.
ADDED = (
    ("types.ts", "export type Condition = Markable<\n", shapes(CONDITIONS)),
    ("types.ts", "export type Action = Markable<\n", shapes(ACTIONS)),
    ("data/actions.ts", "export const ACTIONS = {\n", rows(ACTIONS, ACTION_ROW)),
    ("data/conditions.ts", "export const CONDITIONS = {\n", rows(CONDITIONS, CONDITION_ROW)),
    ("data/camp-programs.ts", "export const CAMP_ACTIONS = {\n", empty_rows(CAMP_ACTIONS)),
    ("data/camp-programs.ts", "export const CAMP_CONDITIONS = {\n", empty_rows(CAMP_CONDITIONS)),
)


def listed_places():
    """The places of the rule's list, each a file under `src/browser/sim/` and a name in it."""
    text = support.read_text(os.path.join(support.ROOT, *GUIDELINE.split("/")))
    _before, heading, after = text.partition(RULE_HEADING + "\n")
    if not heading:
        raise AssertionError(f"{GUIDELINE} holds no rule {RULE_HEADING!r}")
    rule = re.split(r"(?m)^#{1,3} ", after)[0]
    return PLACE.findall(rule)


def declarations(text):
    """(line, name) of each function and table at the top level, in the order of the file."""
    found = []
    for number, line in enumerate(text.splitlines(), start=1):
        match = DECLARATION.match(line)
        if match:
            found.append((number, match.group(1)))
    return found


def add_made_up_kinds(copy):
    for name, opening, added in ADDED:
        path = copy.file(SIMULATION + name)
        text = support.read_text(path)
        if text.count(opening) != 1:
            raise AssertionError(f"{SIMULATION}{name} does not hold one line {opening.strip()!r}")
        with open(path, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(text.replace(opening, opening + added))


def type_check(copy):
    return support.run(["node", copy.file(COMPILER), "-p", SIMULATION_CONFIG], copy.path)


def places_of(copy, output):
    """The function or the table that holds each error of the compiler, with its file."""
    found = set()
    for name, line in ERROR.findall(output):
        before = [
            declared
            for number, declared in declarations(support.read_text(copy.file(SIMULATION + name)))
            if number <= int(line)
        ]
        if before:
            found.add((name, before[-1]))
    return found


class NewMechanicEntries(unittest.TestCase):
    def setUp(self):
        self.copy = support.TreeCopy()

    def tearDown(self):
        self.copy.remove()

    def test_the_compiler_asks_for_an_entry_at_each_listed_place(self):
        # invariant: new-mechanic-entries
        # decision: D-1070 "A new kind of action or of program condition with no entry in a listed common place of the simulation's rules that concerns it does not compile"
        places = listed_places()
        self.assertTrue(places, f"the rule {RULE_HEADING!r} of {GUIDELINE} lists no place")
        for name, declared in places:
            with self.subTest("the place exists", file=name, name=declared):
                path = self.copy.file(SIMULATION + name)
                self.assertTrue(os.path.isfile(path), f"{SIMULATION}{name} does not exist")
                names = {found for _line, found in declarations(support.read_text(path))}
                self.assertIn(declared, names, f"{SIMULATION}{name} declares no {declared}")

        code, output = type_check(self.copy)
        self.assertEqual(code, 0, f"the unchanged simulation fails its type check:\n{output}")

        add_made_up_kinds(self.copy)
        _code, output = type_check(self.copy)
        added_to = tuple(f"{SIMULATION}{name}(" for name, _opening, _added in ADDED)
        self.assertEqual(
            [line for line in output.splitlines() if line.startswith(added_to)],
            [],
            "the made-up kinds are no valid rows or shapes of the data, so an error elsewhere may "
            "come from them and hide a place that answers in silence; give them the fields the data "
            "ask for",
        )
        reported = places_of(self.copy, output)
        for name, declared in places:
            with self.subTest("the compiler reports the place", file=name, name=declared):
                self.assertIn(
                    (name, declared),
                    reported,
                    f"made-up actions and conditions without a case in {declared} of "
                    f"{SIMULATION}{name} pass the type check, so a new one is answered there in "
                    f"silence; the compiler reported {sorted(reported)}:\n{output[:4000]}",
                )


if __name__ == "__main__":
    unittest.main()
