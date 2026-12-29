# Report: executor-2, slice 2 (tests of reading old saves, second part)

**Status:** done

No defect that damages or loses a player's save was found. Nothing changed in `src/`, `scripts/` or `balance/` (`git diff --stat ff75ddf8a HEAD -- src scripts balance` prints nothing). One gap seen by reading, which loses nothing of a player's, is under "Problems observed".

## Files and commits

- `tests/sim/carried-save.test.mjs` (changed)
- `tests/sim/carried-programs.test.mjs` +10
- `tests/sim/carried-team.test.mjs` +17 (outside the slice's *Change*)
- `tests/view/page-saved-game.test.mjs` +32 (outside the slice's *Change*)
- Total: 209 insertions, 10 deletions.
- `9dfe2a8db` test(simulation): hold the renamed names, the gone trip positions and the waiting practice of a carried save
- `3b68e917b` test(browser-view): hold the carried game built after a conflict

## Each behaviour: the break and the test that failed

Breaks are in `src/browser/`, one at a time, each undone by the script. Exact old and new text of every break: `reports/executor-2-breaks.py`. Outputs: `executor-2-breaks.log` (before the new tests), `-breaks-after.log`, `-breaks-final.log`, `-breaks-others.log`.

### A carried game after a conflict with the server (`view/app.ts`)

| Break | Test that failed |
|---|---|
| X1 conflict sentence only for a game with no notice | **new**: "a conflict whose server's save is of an older version gives the carried game under both sentences, saved at once with the mark" |
| X2 the carried notice (with the losses) dropped after a conflict | **new**: the same |
| X3 the carried game after a conflict not saved at once | existing: refused-load-mark, "a save after a conflict, loaded refused, carries the mark" |
| X4 the carried start not marked | existing: 8 tests of the page, among them the refused-load-mark ones |

### Positions of the outings, read as the positions of the trip plan (`sim/carried-programs.ts`)

| Break | Test that failed |
|---|---|
| T1 position read with no former names; T2 counts of one item overwritten; T6 order reversed; T7 stored gone position not passed | existing: "a gone trip position keeps its count..." (carried-programs), and others for T6 and T7 |
| T4 bring read from take; T5 take read from bring | existing: that test, "a program that cannot be kept...", the full-document test of carried-save |
| T3 gone position keyed by its name alone, so it merges with the item of that identifier | **new**: "a gone trip position named as an item's identifier stays apart from that item" |

### Waiting practice

| Break | Test that failed |
|---|---|
| W1 waiting not read; W3 practice of a loop with a run dropped; W4 closing pays no waiting; W7 waiting and run practice not summed | existing: carried-outings and carried-save (for example "a loop's practice waiting and its run going on are summed...") |
| W2 practice of a waiting loop dropped; W5 waiting loop skipped by the closing | existing: the two tests of carried-waiting-loop |
| W6 two keys of one skill not summed | **new**: "practice that waits under a skill's former identifier is paid with that under today's" |

### Renamed names, per place of a full document

Each break drops the former-name source at one place.

| Place (break) | Test that failed |
|---|---|
| target of a program element (R1), kind of an action or condition (R2), connective (R3), trip plan (R4) | existing: carried-programs |
| skill key of a character (M2), branch key (M3), chest count key (M7), team read of the carried save (S2) | existing: carried-team or carried-versions |
| programs (S1), outings (S4, C2), understanding (S5), solved maps (S6), camp's `leaveAtLeast` (S7) | **new**: "a full document whose identifiers the data renamed since is carried as the one under today's" |
| outing gear (O1), waiting practice (O2), run practice (O3), copy program (O4), copy base (O5), loop gear (O6), manual gear (O7), program reader of the copy (O8) | **new**: the same |
| completed map (M4), piece kind (M5), gear item (M6), chest piece (M8), gear piece (M9), archetype (M1) | **new**: the same |
| archetype where two characters share a number (C1, S3, M1) | **extended**: "of two characters of one number the loop is of the one still carried..." now also runs with a renamed archetype |
| gear of a lost character (M10) | **new**: "the gear of a lost character under a former identifier reaches the chest as today's item" (carried-team) |

Left without a test, on purpose:

- S8, `keptTrees` given no former names: equivalent. The team reader has already turned every branch key to today's identifier.
- W8, `closed-outings.ts` not summing the practice of a run going on: from a carried save it is equivalent, since `carried-closing.ts` hands the closing an empty run practice and sums both itself. A reset uses that line; it is not reading an old save.

Expected values come from D-549, D-546, D-547, D-206, D-209 and D-96, written out in the tests. The full-document test expects a relation (D-82): the document under former identifiers is carried as the one under today's, with preconditions that nothing is lost and on the kept copy. It runs twice, with a copy that has unsaved changes (O8 needs it) and with one that has none (O5 needs it).

## Checks

- Memory: 16.7 GB free before the first run. `node_modules` present, no `npm ci`.
- Each new or changed test was seen failing on its break above; all breaks undone.
- `npm test -- <file>` through the queue, exit 0 each: carried-save 55/55 (sweep included), carried-programs 25/25, carried-team 30/30, page-saved-game 20/20.
- That run also showed `prettier --check` exit 1 (carried-save) and `foundation_check.py` exit 1 with 5 errors, 3 of them quotations of mine not starting at a sentence (D-546 in carried-save, D-206 in carried-team and page-saved-game). Fixed before the commits (format and comment lines only).
- After the fix: `prettier --check` 0, `eslint` 0 on the four files; `node scripts/build.mjs` 0; carried-save with carried-team 84/84 with the sweep skipped; page-saved-game 20/20. `npm test` per file and the sweep were not run again after the format and comment fix.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors (`tests/quality/test_quality_invariants.py:118`, D-433; `foundations/invariants.md:972`, `account-email-via-outsider`) and the listed line on `eslint-source-rules`. executor-1 saw the same on the base `ecce0ee51`; I did not run it on `ff75ddf8a` alone. None names a file of this slice.
- Not run: the full gate and `tests/quality`.

## Own-work check

Requirement most likely unmet: "added only where no existing test fails". Check: the survivors X1 and X2 against six more view files, T3 and W6 against `carried-fields`, `former-names`, `carried-decisions`, `carried-combat-set` and `carried-waiting-loop`: 0 failing (`executor-2-breaks-others.log`). The rename survivors had already run against every sim file that passes a former-name source, except `former-names.test.mjs`, which tests the lookup and not the reader. The sweep was skipped in all break runs and the `carried-fields-<version>` files were not run, as the handoff gives.

## Choices and adaptations

- "Positions of the outings" (task: „pozycje wypraw”) read as the positions of the trip plan, after the wording of pull request 233: "trip positions". The outings themselves hold no position that the reader carries. Cost if wrong: a behaviour of point 7 is still unbroken.
- The conflict lives in the view, not in `src/browser/sim/`, so its test is in `tests/view/page-saved-game.test.mjs`, outside *Change*. The lost character's test is in `carried-team.test.mjs`, where the team reader is tested, also outside *Change*. Rejected: putting it through `carriedSave` in carried-save. Cost if wrong: one test to move.
- One test for all places of a full document. Rejected: a test per place. Cost if wrong: a failure shows the place only in the diff of the assertion.

## Walk

The change alters no behaviour a user sees: tests only.

**Other places that state what changed:** none. The change adds tests and alters no count, name, list or rule that a file states; no code was taken over.

## Reach beyond the dispatch

- `gh pr view 233` (body), for what "positions" and the conflict meant.
- `sim/carried-closing.ts`, `carried-team.ts`, `carried-trees.ts`, `closed-outings.ts`, `former-names-lookup.ts`, `data/former-names.ts`, `kept-copy.ts`; `view/app.ts`, `opened-save.ts`, `page-sentences.tsx`, `carried-notice.ts` and parts of `game-saver.ts`, `save-failures.ts`.
- Test fixtures and helpers: `saved-game-fixture.mjs`, `page-setup.mjs`, `refused-load-mark.test.mjs`, `carried-waiting-loop.test.mjs`; `executor-1-report.md` and `executor-1-break.py`; `.runs/heavy/heavy.py`.
- A search of other worktrees' records under the main checkout's `.runs/` for the reviewer's words; nothing used.

## Working copies

`.runs/executor-2/` in the worktree (break script, list, logs): removed; copied to `reports/executor-2-*`. No worktree or clone made.

**Unread material:** `tests/sim/carried-save.test.mjs`, `carried-programs.test.mjs`, `carried-team.test.mjs` and `tests/view/page-saved-game.test.mjs` were read only in the parts around the change and the helpers, not whole. `guidelines/styleguide-browser-view.md` not read, though a test of the view was changed.

**Searches not found or unclear:** "pozycje wypraw" in the task has no definition; see Choices.

## Problems observed

- Seen by reading, not by a break, and no test added: `wearOf` in `src/browser/sim/carried-team.ts` reads the wear of the counted weapons by today's identifiers only. If a counted weapon were renamed (a `became` row of D-549), the blows it lost would read as 0, so the weapon would count as new. To reproduce: `carriedTeam` with a character whose `wear` is `{oldStick: 7}` and a source with `items: {oldStick: {became: "stick"}}`; the carried `wear.stick` would be 0 by the code. The player loses nothing, and `FORMER_NAMES.items` is empty today.
- The comment in `carriedTripList` ("No item's identifier holds a space, so no gone name is taken for an item") is true only because of the `gone ` prefix of the key, which the new test of T3 now holds.
