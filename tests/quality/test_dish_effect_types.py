"""The type check refuses a dish the screens or the rules would answer by half.

A kind of effect of a dish added to the data with no entry where the kinds are told apart fails the
type check there: on the card of the screen Wiedza, on the line of the working dish under the values
of the character and in the sentences of their explanations. A dish that strengthens a spell, to whose
blow the game adds no damage of a dish, fails it too. Both are checked on a temporary copy of the tree;
the real tree is never written.
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "invariants"))
import loop2_invariant_support as support

ITEMS = "src/browser/sim/data/items.ts"
DISHES = "src/browser/sim/data/item-rows-dishes.ts"
CONFIG = "tsconfig.browser.json"

# Each place that tells the kinds of effect apart: the file and the function that holds its table.
PLACES = (
    ("src/browser/view/knowledge-facts.ts", "dishParts"),
    ("src/browser/view/body-row.ts", "standsUnder"),
    ("src/browser/view/body-row.ts", "dishSentence"),
)


class DishEffectTypes(unittest.TestCase):
    def setUp(self):
        self.copy = support.TreeCopy()

    def tearDown(self):
        self.copy.remove()

    def check(self):
        return support.type_check(self.copy, "-p", CONFIG, "--noEmit")

    def replace(self, relative, old, new):
        path = self.copy.file(relative)
        text = support.read_text(path)
        self.assertEqual(text.count(old), 1, f"{relative} does not hold {old!r} once")
        with open(path, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(text.replace(old, new))

    def test_a_new_kind_of_effect_is_asked_for_at_each_place_that_tells_the_kinds_apart(self):
        code, output = self.check()
        self.assertEqual(code, 0, f"the unchanged tree fails its type check:\n{output}")

        opening = "  minutes: number;\n} & (\n"
        self.replace(ITEMS, opening, opening + '  | { kind: "probe" }\n')
        _code, output = self.check()

        reported = support.places_of(self.copy, output)
        for place in PLACES:
            with self.subTest(place=place):
                self.assertIn(place, reported, output[:4000])

    def test_a_dish_that_strengthens_a_spell_fails_the_type_check(self):
        self.replace(DISHES, 'action: "strike",', 'action: "spark",')

        code, output = self.check()

        self.assertNotEqual(code, 0, output)
        self.assertIn('"spark"', output)
        self.assertIn(ITEMS, output)


if __name__ == "__main__":
    unittest.main()
