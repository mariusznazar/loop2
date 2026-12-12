# Executor report — slice 5 (make-change, „a slice, or the retry of a slice”), task `mapy`

## Status

`done`

## Commits and files

- Commit `acf2e4dd` on `task/mapy`, after base `ed199dfd`.
- `tests/view/end-window-game.test.mjs`: 5 lines changed (5 added, 5 removed). Quotation comments only: the 3 D-53 send quotes (lines 850, 910, 1007) and the 2 D-53 „Otwarte” quotes (lines 943, 965) re-pointed to the written wording of D-53.
- `tests/view/end-question.test.mjs`: 4 lines changed (4 added, 4 removed). The 4 D-53 send quotes (lines 407, 437, 481, 548).
- `tests/sim/completion.test.mjs`: 1 line changed (1 added, 1 removed). The D-134 quote at line 208 re-pointed to the written wording of D-134.
- `tests/view/end-window.test.mjs` and `tests/view/run-header.test.mjs`: no report from the foundation check, left unchanged.
- No code, no behaviour change. Comment text only.

## Method and choices

- Each reported quotation was replaced with the binding sentence of the written entry that holds the same requirement:
  - D-53, send and Zakończ: `The player sends a character to a game map from the card „Wyślij na wyprawę” of the page of that map on the screen Mapy (D-329), and „Zakończ” returns to the screen Postać of that character` (D-53, decisions.md:11474).
  - D-53, Otwarte: `„Otwarte: {mapa} →” of the end-of-run window (D-368), which stands after a completion of a map that opens another, leads to the page of the map it opened on the screen Mapy` (D-53, decisions.md:11475). The test asserts the address of the opened map, which this sentence states.
  - D-134: `From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved` (decisions.md:6145). Choice: the test name and body check that a solved map stays solved through restart, end, send and a later death. The binding sentence states that the screen shows the map as solved from the first completion; the „stays solved” part sits in the Rationale and the Verification. The foundation check accepts the quotation. The alternative was to quote the Rationale sentence, which is not binding. Cost if wrong: a reviewer may ask for a quotation of the persistence wording; the fix is a one-line comment change.
- The old text „rozwiązana” in the D-134 quote no longer appears in the entry's binding sentence, so the quotation is now the written wording (English, as the entry is written).

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 1 overall, from 206 errors in other files of other slices (e.g. `tests/view/team-lines.test.mjs`, `tests/view/account-screen.test.mjs`, `tests/view/maps-screen.test.mjs`, `foundations/invariants.md:498`). Filtered for the five files of the slice: no line reported for any of the five. Result for the slice's Checks: pass.
- `npm test -- tests/view/end-window-game.test.mjs`: exit 0.
- `npm test -- tests/view/end-question.test.mjs`: exit 0.
- `npm test -- tests/view/end-window.test.mjs`: exit 0.
- `npm test -- tests/view/run-header.test.mjs`: exit 0.
- `npm test -- tests/sim/completion.test.mjs`: exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check` on the five files: exit 0, all files formatted.
- No red run was kept: no test failed, so no `executor-5-red-run.txt`.
- Full suite: not run, as the handoff holds it back.
- The own-work check: requirement — each replaced quotation keeps the requirement its case checks, and the Otwarte case still leads to the address of the opened map. Check: the foundation check run filtered to the five files (no report) and the focused tests (all exit 0). What it showed: no quotation of the five files is left unmatched; the behaviour is unchanged, since only comments changed. Mutation in the head: a change of the opened-map address or of the send path would still be caught by these unchanged assertions; I did not add tests.

## Other places that state what changed

Search: the tracked files, outside `.the-way`, for the old quotation wordings „card of the map on the screen Mapy”, „the list and the card on the screen Mapy show that map as „rozwiązana”” and „leads to the screen Mapy with the card of the map”, with `rg` over `git ls-files` (`rg -l`).

- Changed by this slice: the five files listed above, all their hits in the Change.
- Named, outside my Change, not changed:
  - `tests/view/maps-screen.test.mjs:239, 281, 477` — D-134 old quote (also reported by the foundation check; belongs to a later slice of this task).
  - `tests/view/maps-screen.test.mjs:1350` — D-53 old send quote (reported by the foundation check).
  - `tests/view/account-screen.test.mjs:4105, 4548, 4621` — D-53 old send quote (reported at 4105, 4548, 4621).
  - The other foundation-check reports in `tests/view/maps-screen.test.mjs` and `tests/view/account-screen.test.mjs`, and in other files, belong to other slices; not read in detail, not changed.
- Not a place that states what changed: the decisions themselves (`foundations/decisions.md`) are not touched by this slice.

## Unread material

- `.runs/task-cycles/mapy/task.md:82-84` (the To do lines the slice's Read names): not read. The slice's Goal is copied in the handoff, which I read.
- Plan rows of *Foundation entries* 5, 7, 13, 17, 33 and 42: I read the plan's table rows 1-11 (lines 1-40 of plan.md) only. The entries I actually quoted are D-53 and D-134, read whole in their decision blocks (decisions.md:11472-11499 and 6143-6157). Rows 13, 17, 33 and 42 were not opened: none of the reported quotations names them, so the mapping of rows to entries was not checked by me.
- `foundations/decisions.md` entries D-149, D-39, D-169, D-173, D-215 and D-384 listed in the handoff: not read; no reported quotation of this slice names them (the D-173 quotes in the tests are not reported by the foundation check).
- `tests/view/end-window-game.test.mjs:448-464` and the range 846-1019: not read in full; I read the lines of the quoted cases only (the decision comments and the lines 940-945 area, plus the `decision:` line of each reported case). The Goal's „nothing else of these files changes” was respected by the replace-only edits.
- `guidelines/testing.md`: read whole, in pieces (lines 1-165, 166-225, 226-280, 281-335, 336-511).
- `guidelines/coding.md`: read whole.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read whole.
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: not read; the slice changes no screen, and the Checks name no walk, so they did not apply.
- `project-level/technology/reserved_choices.md`: not read; no technology choice was needed.
- The mockup and the notes outside the repository: not read; the slice changes no look.

## Searches not found or unclear

- None that changed the work. One point of reading: whether D-134's „stays solved” requirement is a binding sentence. Reported above under Method and choices.

## Working copies

- None made. The checks ran in the slice's own worktree (the cycle's worktree), not a copy. No `.runs/executor-5/` directory was created, so nothing to remove.

## Questions and concerns

- For the orchestrator: the D-134 quotation carries the display sentence, not the persistence sentence. If the cycle wants the persistence wording quoted, it needs a decision of its own, since the binding sentence does not state it.
- The other places above (maps-screen.test.mjs, account-screen.test.mjs) still carry the old D-53 and D-134 wordings and are flagged by the foundation check; they belong to other slices of this task, as the plan's slice layout suggests, but I did not verify that against the plan.
