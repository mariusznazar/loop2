PASS 6954717c7c08d546cdaa4608eb40c3cd6a76f582

Fix range d8277093..6954717c, one commit, five files, against `reports/whole-2-findings.md`. HEAD was 6954717c at the start and at the end of my checks, with a clean tree.

## Findings of the file

- **I1 — fixed.** The line `decision: D-640` stands in the loop body of the three worn-item cases, which are one `test(` call, and `decision: D-539` in both cases that hold the second script's sentence. Each quotation is a whole binding sentence. *Verification* of both entries has the clause `tests:`, and the pairs lost only what those tests hold: the two worn-cap examples of D-640, and in D-539 the join by the second script and the finished file not joined from its parts. The parts no test holds keep an example: the mage's movement by shifting parts, clothing drawn once, the wolf's frames and drawn-in pose, where the mage's parts lie, and a script run by the build. No part of a binding sentence was left with neither a test nor a pair (WAY-419).
- **I2 — fixed.** D-271 now reads "an assignment to a pack or to the game's own drawings", which agrees with the table and the test's name in `tests/view/icons.test.mjs`.
- **Minor 1 — fixed.** The comment at `EMBER_LIGHT` speaks of "a light part of a picture at the fire"; the number did not change.
- **Minor 2 — fixed.** "do postawienia na ziemi żadnego piksela nie dorysowuje się" limits the rule to the placing, which its stated reason is about, and leaves D-640's drawn-in pose outside it.
- **Minor 3 — fixed.** The comment names column 319 of the envelope and the equal crop from each side. 336 less 16 on each side gives 304, so the number follows again. No style rule changed.

## New findings in the fix

- Critical: none.
- Important: none.
- Minor: none.

The fix changes no assertion and no running code: two comments, three test comment lines, one guideline sentence and the *Verification* of three entries. No binding sentence changed. No other tracked place still states what the fix altered.

## Declined to judge

- `tests/png-check.test.mjs:112`, over the size threshold: outside this fix and this task (I3 of my first report). It still stops the full gate until it is mended on the drawings page branch and merged.

## Checks

- `git diff d8277093..6954717c`, read whole.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors; it compares each `decision:` quotation with its entry.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `node --test tests/mage-sprites.test.mjs`: exit 0.
- `npx --no-install prettier --check` on the four changed files other than `foundations/decisions.md`: passes.
- `git diff --check d8277093 6954717c`: exit 0.
- `git grep` at 6954717c for "white beard", "assignment to a pack", "assigned to a pack", "worn cap", "ends on column 31": only the two mended places.
- Not run: the full gate and a browser, by the handoff; the view tests, since the two source changes are comments; the breaks of I1 again, since the tests' code did not change.
- No check ran longer than 15 minutes.

## Reach beyond the dispatch

None.

## Working copies

None made.

## Unread material

none

## Searches not found or unclear

none
