"""Probe: what the icon-credits comparison says of a credit of an icon of the folder lucasms that names Lucas."""
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, "tests/invariants")
import test_icon_credits as t  # noqa: E402

section = "<details><summary>Autorzy grafiki</summary><ul>" + t.credit_html("shirt", author="Lucas", folder="lucasms", title="Shirt icon") + "</ul></details>"
for line in t.violations(section, ["shirt.svg"], titles={"shirt.svg": "Shirt icon"}):
    sys.stdout.write(line.encode("ascii", "replace").decode() + "\n")
