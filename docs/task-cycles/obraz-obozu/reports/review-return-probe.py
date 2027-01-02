"""Breaks one sentence of the camp decisions at a time and prints which tests notice."""
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).parent / "mut"
V = "src/browser/view/"
CASES = {
    "K control of a character not reached by the keyboard": (
        V + "camp-view.tsx", '              data-camp-figure={character.id}\n',
        '              data-camp-figure={character.id}\n              tabIndex={-1}\n'),
    "L close-up line without what the character does": (
        V + "camp-view.tsx", "{campLine(state, character.id)}</p>", "{campLine(state, character.id).slice(0, 8)}</p>"),
    "A name of a control without what the character does": (
        V + "camp-view.tsx", "`${character.name}, ${campLine(state, character.id)}`",
        "`${character.name}, ${campLine(state, character.id).slice(0, 8)}`"),
    "N names written on the picture": (
        V + "camp-view.tsx", "        {present.map((character) => {\n",
        "        {present.map(({ id, name }) => (\n          <span key={`n${id}`}>{name}</span>\n        ))}\n        {present.map((character) => {\n"),
    "F close-up does not follow a walk": (
        V + "camp-canvas.ts", "const followed = figures.find(({ id }) => id === chosen);",
        "const followed = campFigures(memory, nowMs, { reducedMotion: true }).find(({ id }) => id === chosen);"),
    "W band of the tutorial without a waiting character": (
        V + "camp-picture.ts", ".filter((character) => inCamp(state, character.id))",
        ".filter((character) => inCamp(state, character.id) && state.loops[character.id] === undefined)"),
    "C band of the tutorial as a control": (
        V + "camp.tsx", '      aria-hidden="true"\n',
        '      aria-hidden="true"\n      role="button"\n      tabIndex={0}\n      onClick={() => window.location.assign("#/siedziba")}\n'),
    "G a press of a character also opens its screen": (
        V + "camp-view.tsx", "if (!event.detail) choose(character.id);",
        "if (!event.detail) choose(character.id);\n                window.location.hash = `#/postac/${character.id}`;"),
    "P control: the band drops the campfire (must fail)": (
        V + "camp-picture.ts", "fire: spriteOf(SCENE_FIRE.picture)", "fire: spriteOf(CAMP.chest)"),
}

only = sys.argv[1:]
for name, (path, old, new) in CASES.items():
    if only and name[0] not in only:
        continue
    file = ROOT / path
    text = file.read_bytes()
    nl = b"\r\n" if b"\r\n" in text else b"\n"
    a, b = (s.encode("utf-8").replace(b"\n", nl) for s in (old, new))
    assert text.count(a) == 1, (name, text.count(a))
    file.write_bytes(text.replace(a, b))
    try:
        out = subprocess.run(
            ["the bash of Git", "../tests.sh", "tests/view/tutorial-skills-window.test.mjs",
             "tests/view/tutorial-archetype-window.test.mjs", "tests/view/tutorial-headquarters.test.mjs",
             "tests/view/waiting-card.test.mjs", "tests/view/camp-choice.test.mjs", "tests/view/camp-report.test.mjs", "tests/view/page-headquarters-report.test.mjs", "tests/view/page-screens-by-address.test.mjs", "tests/view/page-earning-loops.test.mjs", "tests/view/page-saved-game.test.mjs", "tests/view/screen-focus.test.mjs", "tests/view/screen-registry.test.mjs", "tests/view/tutorial-step.test.mjs", "tests/view/tutorial-step-reach.test.mjs", "tests/view/tutorial-window.test.mjs", "tests/view/tutorial-layer.test.mjs", "tests/view/tutorial-moments.test.mjs", "tests/view/waiting-character-screen.test.mjs", "tests/view/screen-address.test.mjs", "tests/view/archetype-choice.test.mjs", "tests/view/end-window-game.test.mjs", "tests/view/journey-elsewhere.test.mjs"],
            cwd=ROOT, capture_output=True, encoding="utf-8").stdout
    finally:
        file.write_bytes(text)
    print("==", name, "\n", out, flush=True)
