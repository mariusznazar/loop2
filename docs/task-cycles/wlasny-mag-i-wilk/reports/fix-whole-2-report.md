# Fix of the review of the whole change, second phase

- **Status:** done
- **Commit:** 6954717c (on d8277093), not pushed.
- **Files (added / removed):** `foundations/decisions.md` 7/7 · `guidelines/styleguide-browser-view.md` 1/1 · `src/browser/styles.css` 3/2 · `src/browser/view/stage-things.ts` 2/2 · `tests/mage-sprites.test.mjs` 3/0.

## Findings

All five fixed; none contested.

- **I1 (lines `decision:`)** — fixed. `tests/mage-sprites.test.mjs`: the D-640 line stands in the worn-item case (one call for head, torso and legs); the D-539 line about the second script stands in "the command writes the four sheets …" and in "the committed sheets of the mage …". *Verification* of D-640 gained `tests:` and lost the worn-cap examples from both halves of its pair; that of D-539 names the mage in `tests:` and lost "joined from them by the second script" and "a finished file of the mage drawn by hand and not joined from its parts". Nothing is left to the return step for these pairs: what remains in them no test holds. Shown by `foundation_check.py`, 0 errors.
- **I2 (D-271)** — fixed: "an assignment to a pack or to the game's own drawings".
- **Minor 1** — fixed: the comment at `EMBER_LIGHT` says "a light part of a picture at the fire" instead of the white beard.
- **Minor 2** — fixed: the rule now reads "do postawienia na ziemi żadnego piksela nie dorysowuje się", which limits it to the placing, so D-640's drawn-in pose is outside it.
- **Minor 3** — fixed: the comment in `styles.css` keeps 317 and adds the envelope's column 319 and the equal crop of each side, from which 304 follows. No rule of the style sheet changed.

## Checks

- `npm test -- tests/mage-sprites.test.mjs` — exit 0, 33 passed, 0 failed.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (run after `git add`).
- `npm test -- tests/quality/test_function_and_file_size.py` — fails (1 of 2 cases) on `tests/png-check.test.mjs:112` alone, 203 lines, as the handoff says; not this change's.
- `npx prettier --check` of the five files — exit 1 for `foundations/decisions.md` only; `git show HEAD:foundations/decisions.md | npx prettier --stdin-filepath foundations/decisions.md --check` run before the commit also exits 1, so the warning predates this fix. The other four pass.
- Not run: the full gate and a browser (handoff); `tests/view/icons.test.mjs` (its file and table are unchanged); view tests for the two comment-only source changes.
- No new test, so no failing-first run. The reviewer's mutations for I1 were not repeated.

## Own-work check

The requirement most likely missed: each `decision:` quotation starts a sentence of its entry and matches it word for word. `foundation_check.py` compares them: 0 errors.

## Other places that state what changed

Searched, with `\s+` between words, over the tracked files outside `.the-way`: "white beard", "biała broda" forms, "assignment to a pack", "column 317", "dorysow". Each hit was one of the places changed here; none other. The comment of `SCENE.rightEdgeX` in `src/browser/sim/data/scene.ts` already states 317 and 319 and agrees.

## Choices

- The D-640 line stands once in the loop body, not three times: the three cases are one `test(` call. Cost if wrong: none.
- D-539's clause about where the mage's parts lie stays in the pair although the committed-sheets test copies them from there: the test stands on that sentence rather than holds it. Cost if wrong: one spare example.

## Defects left uncorrected

`tests/png-check.test.mjs:112` over the size threshold (another branch's function, named in the handoff). No other.

## Working copies

`.runs/fix-whole-2/` held one edit script, `fix.py`, and `.runs/fc.txt` the output of the foundation check; both and the directory were removed.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md` and `.the-way/product-guidelines/styleguide/SKILL.md`: named by the two project skills the handoff gives.
- `SCENE` and the comments around it in `src/browser/sim/data/scene.ts`: to check column 319.

## Unread material

- `guidelines/styleguide-browser-view.md`: only the headings, the changed rule and its neighbours in "The screen of a map run", not the whole section or file.
- `src/browser/view/stage-things.ts` and `src/browser/styles.css`: the passages around the changed comments, not whole.
- `tests/mage-sprites.test.mjs`: read from line 45, the head in the first output preview only.
- `foundations/decisions.md`: D-271, D-539 and D-640 only.
- `tests/craftsman-sprites.test.mjs`: its `decision:` lines and their surroundings.

## Searches not found or unclear

none
