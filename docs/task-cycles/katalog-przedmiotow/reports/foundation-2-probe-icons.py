"""Probe: what the icon-credits comparison says of a credit of each of the eighteen icons, the author taken from its folder."""
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, "tests/invariants")
import test_icon_credits as t  # noqa: E402

facts = open("foundations/environment_facts.md", encoding="utf-8").read()
icons = "delapouite/berries-bowl delapouite/mushrooms delapouite/log delapouite/primitive-torch delapouite/herbs-bundle delapouite/arm-bandage delapouite/animal-hide lorc/saber-tooth lorc/paw lorc/plain-dagger lorc/stone-spear lorc/bone-knife delapouite/winter-hat delapouite/poncho lorc/leather-vest delapouite/fur-shirt lorc/trousers delapouite/tribal-shield".split()
bad = 0
for icon in icons:
    folder, stem = icon.split("/")
    block = facts[facts.index(f"## game-icons-{stem}-title\n") :]
    title = block.split('names the icon "')[1].split('"')[0]
    author = folder.capitalize()
    section = "<details><summary>Autorzy grafiki</summary><ul>" + t.credit_html(stem, author=author, folder=folder, title=title) + "</ul></details>"
    for line in t.violations(section, [stem + ".svg"], titles={stem + ".svg": title}):
        bad += 1
        sys.stdout.write(line.encode("ascii", "replace").decode() + "\n")
print(len(icons), "icons,", bad, "refusals")
