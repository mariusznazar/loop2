"""The styleguide of the browser view holds at most `LIMIT` characters (D-931): an agent that changes
a screen reads it whole, so each character of it takes room from the task and the code. A length is
the number of Unicode characters of the whole file, with an end of line as one.

The first case reads the file of the repository. The control case reads made-up files, so that a
count that is wrong cannot pass the first case.
"""

from pathlib import Path
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
STYLEGUIDE = "guidelines/styleguide-browser-view.md"
LIMIT = 170_000


def over_limit(path):
    """The message for a file of more than `LIMIT` characters, or None for one within it."""
    # Universal newlines read a CRLF as the one character `\n`.
    length = len(path.read_text(encoding="utf-8"))
    if length <= LIMIT:
        return None
    return (
        f"{STYLEGUIDE} holds {length} characters, over the limit of {LIMIT} of D-931. First remove"
        " what is repeated, by the rule 'What a general rule holds' of that file. Only when no"
        " repetition is left, raise the limit by a change of D-931, with its reason. Do not move"
        " rules out of the repository."
    )


class StyleguideLength(unittest.TestCase):
    def test_the_styleguide_is_within_its_limit(self):
        # decision: D-931 "The styleguide of the browser view, `guidelines/styleguide-browser-view.md`, holds at most 170 000 characters"
        message = over_limit(ROOT / STYLEGUIDE)
        if message:
            self.fail(message)

    def test_control_the_count_takes_a_letter_and_an_end_of_line_as_one_character(self):
        # A letter outside ASCII and a CRLF at the end of a file of exactly the limit.
        at_limit = "a" * (LIMIT - 2) + "ż\r\n"
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "made-up.md"
            path.write_bytes(at_limit.encode("utf-8"))
            self.assertIsNone(over_limit(path))
            path.write_bytes((at_limit + "a").encode("utf-8"))
            message = over_limit(path)
        self.assertIn(str(LIMIT + 1), message)
        self.assertIn(str(LIMIT), message)


if __name__ == "__main__":
    unittest.main()
