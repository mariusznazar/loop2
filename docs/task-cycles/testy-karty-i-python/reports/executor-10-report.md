# Report — executor of Slice 10

**Status:** done with concerns

## Commit

- 8b396fc7 — renames `tests/view/account-screen.test.mjs` to `tests/view/page-programs.test.mjs`, repoints three files, removes one decision line.

## What I found and did

- Slices 3-9 had already moved everything else, so `tests/view/account-screen.test.mjs` held only the section Programy (8 tests) and its helpers. No helper is shared with another file that is not already in `tests/view/page-setup.mjs`, so I made it a rename (`git mv`) and left `tests/view/page-setup.mjs` unchanged. The file already imported `tests/view/page-document.mjs` first and `tests/view/page-setup.mjs` after it.
- No test left in the old file is a test of anything but Programy; nothing is returned to the orchestrator.
- `tests/view/memory-limit.test.mjs`: the precondition now names `tests/view/login-card.test.mjs`.
- `tests/view/login-card-focus.test.mjs` and `tests/view/password-reset.test.mjs`: the opening comments name `tests/view/page-emailed-links.test.mjs`. Reason: it holds the emailed-link and reset-form tests they compare themselves with (my judgement; the plan did not name the file).
- Decision lines: removed `decision: D-173 "„Zapisz” saves the copy…"` from the test "after „Zakończ” the bar's „Programy” shows the program the copy belonged to…". The test only uses „Zakończ” and never saves, so it only stands on that sentence. Other tests hold it (`tests/view/end-question.test.mjs`, `tests/view/end-window-game.test.mjs`, `tests/view/program-panel.test.mjs`, `tests/sim/copy-actions.test.mjs` and others), so no decision is left held by nothing. I judged every other line of the 8 tests as held by an assertion and kept it.

## Count of `test(`

The nine files (grep -c "test(" per file): 27 + 18 + 11 + 7 + 19 + 7 + 7 + 23 + 8 = 127. `^test(` gives the same 127. `tests/view/account-screen.test.mjs` at b6e03ef6 has 135. 135 - 10 = 125, not 127. The file already held 127 after Slice 1's commit ee8e94f8 (135 -> 127), so Slice 1 removed ten tests and added two, or the "ten" in the plan counts differently. No test was lost in Slices 3-10: 127 at ee8e94f8 and 127 now. The orchestrator should decide whether the plan's arithmetic needs correcting.

## Other places that state what changed

- Searched: `account-screen\.test\.mjs` in the files git lists, outside `.the-way`.
- Found and changed (inside my Change): `tests/view/memory-limit.test.mjs`, `tests/view/login-card-focus.test.mjs`, `tests/view/password-reset.test.mjs`.
- Found and NOT changed (outside my Change): `tests/invariants/test_icon_credits.py:22`, which states in a text block that "the login card and Siedziba draw it is held by D-27 and by `tests/view/account-screen.test.mjs` and `tests/view/headquarters-screen.test.mjs`". After this commit the *Checks* command (`git ls-files -z -- ':!.the-way' | xargs -0 rg -n 'account-screen\.test\.mjs'`) still prints this one match, so that check does not pass until the file is changed. It is not in Slice 10's *Change*. The orchestrator should send me back to it or give it to another slice. The new name is probably `tests/view/login-card.test.mjs` (login card) — my guess, not verified.
- Code taken over: none (the file was renamed, no code copied).

## Checks

- `npm test -- tests/view/page-programs.test.mjs`: exit 0 (8 pass).
- `npm test -- tests/view/memory-limit.test.mjs`: exit 0 (37 pass).
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -n 'account-screen\.test\.mjs'`: one match left, `tests/invariants/test_icon_credits.py:22`, described above (xargs exit 123 is the no-match batches; not a pass).
- count of `test(`: 127 against the expected 125, described above.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (run after the commit; the renamed file is tracked).
- `npm test -- tests/quality/test_quality_invariants.py`: exit 0, 8 tests OK.
- Not run: the full gate (not mine).

## Own-work check (WAY-164)

- Requirement most likely unmet: "No test is lost over the whole split" and "no `decision:` line is left held by nothing".
- Check: counted `^test(` in the nine files and in the base version of the old file at three commits (135 at b6e03ef6, 135 at ee8e94f8~1, 127 at ee8e94f8); searched `decision: D-173` in the tests to see who holds the removed line. Result: 127 stays 127 across Slices 3-10, and D-173's sentence is held by at least `tests/view/end-question.test.mjs`.

## Walk

The change alters no behaviour a user sees: it renames a test file, changes comments and one precondition's file name.

## Other required sections

- **Unread material:** `foundations/decisions.md` D-264, D-268, D-82 and `foundations/invariants.md` document-test-memory-limit were not read; the slice changed no decision or invariant, and the guideline text in `guidelines/testing.md` already gives their content. Read whole: both guidelines, `task-cycle/change/SKILL.md`, `slice.md`, the old test file. Not read: `src/browser/AGENTS.md` (no `src/browser/` file touched), the task document, `tests/view/page-setup.mjs`. I did not read `tests/view/page-setup.mjs` whole — only confirmed that the imports of the file resolved (the test passes).
- **Searches not found or unclear:** the plan's "ten tests Slice 1 removed" does not match the count (2 more than expected); `tests/invariants/test_icon_credits.py` names the old file and is outside the slice's Change.
- **Reach beyond the dispatch:** `git show` of commits b6e03ef6, ee8e94f8, ee8e94f8~1 to measure the count; `tests/view/page-emailed-links.test.mjs` and `tests/view/login-card.test.mjs` headers to choose the names.
- **Working copies:** none made.
- **Failing tests on the base:** none.
