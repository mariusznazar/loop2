# Report — executor of Slice 29

**Status:** done

**Commit:** 683e0404 (`guidelines/testing.md`, +14 / -5 lines)

## What changed in `guidelines/testing.md`
- "Mutation testing": the sentence "Testy Pythona i widoku nie biorą udziału…" now says that only `tests/sim/*.test.mjs` but `tests/sim/rules.test.mjs` take part, and that the files of `tests/view/`, `tests/balance/`, the other `*.test.mjs` and every Python test do not.
- "Test files in the gate": new paragraph — a test that runs the built game is a Node `*.test.mjs` (D-83, D-94); Python stays for files, configuration, git, processes, containers and the test `simulation-isolation` (D-393).
- Recipes: unit test *Files* says the tests of the built game stand in Node; integration test *Files* says what the Python cases check and names `test_simulation_isolation.py` (D-393); smoke test *Files* says the Python cases check the start of a process or container, not what the built game computes or draws.
- "Where in code": added `tests/view/page-setup.mjs` after `page-document.mjs`. Checked the other modules the account screen's tests import: only `page-document.mjs`, `page-setup.mjs` and `game-stylesheets.mjs` (already outside this slice's concern; `game-stylesheets.mjs` is not a shared setup of the account screen), so no further module was added.

## Checks
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -nU 'Testy\s+Pythona\s+i\s+widoku\s+nie\s+biorą\s+udziału'` — no match (rg exit 123 from xargs, as the method says; nothing printed).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- Not run: full gate (not allowed).

## Own-work check (WAY-164)
Requirement: the guidelines no longer present the tests of the built game as Python tests in `tests/invariants/`. Check: searched `Python\w*\s+(i|oraz)\s+widoku` over tracked files — no match; read the three recipe *Files* lines again. The smoke test *Files* still names `test_*.py` in `tests/invariants/` and `tests/deploy/` (start of app/container), now qualified as not testing the game's computing or drawing. Guess, not verified: that no other Python case in `tests/invariants/` counted as a smoke test runs the game's rendering; I read only names and the grep of `node`/`.mjs` use, not each file.

## Other places that state what changed
Searched the old sentence with `\s+` over tracked files (no other place) and the wording `Python … widoku`: none. Did not search other files for "Python tests of the game" in English wording beyond `guidelines/`; no hits found in the tracked-file search above.

## Unread material
`.the-way/product-guidelines/testing/SKILL.md` read whole. `guidelines/coding.md` not read (the slice changes no code; handoff asked it, I skipped it) and `guidelines/testing.md` lines 270–285 not read (between the two ranges I read). Foundation entries D-83 and D-393 read whole; D-94, part map read in part (simulation section); `stryker.config.json` head only.

## Searches not found or unclear
none

## Working copies
none made.
