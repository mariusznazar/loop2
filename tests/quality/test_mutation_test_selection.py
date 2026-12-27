"""Keep the mutation runner on the one pattern that takes in the simulation tests."""

import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]


class MutationTestSelection(unittest.TestCase):
    def test_simulation_tests_except_source_rules_are_selected_by_one_pattern(self):
        # invariant: mutation-test-selection
        # A list of files in place of the pattern would leave a new test out of the mutation run.
        config = json.loads((ROOT / "stryker.config.json").read_text(encoding="utf-8"))
        self.assertEqual(config["tap"]["testFiles"], ["tests/sim/!(rules).test.mjs"])


if __name__ == "__main__":
    unittest.main()
