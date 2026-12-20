# Executor report — slice 2 (the other tests of saved games read version 24)

**Status:** done

**Commit:** `466c6613` on `task/wiedza` (base `2b7844ae`).

**Files changed** (4 files, 34 insertions, 12 deletions):
- `tests/sim/previous-programs.test.mjs` — +21 / -4. Adds a document of version 24 to `DOCUMENT_OF_VERSION` (its game holds the five counts `knowledgeSeen`: trees 1, actions 2, conditions 3, items 4, creatures 5). The precondition moves to `SAVED_GAME_VERSION` = 24. The loop over the joined-conditions versions becomes `[21, 22, 23, 24]`. Comments move to "9 to 24" and "21 to 23 and the current version 24".
- `tests/sim/saved-game-pieces.test.mjs` — +4 / -4. Precondition 23 → 24; the refusal loop of version 13 gains 23; the comment chain names 23 as one before the current 24.
- `tests/sim/saved-game-spells.test.mjs` — +8 / -3. Precondition 23 → 24 (both the version-14 block and the "no second raise" check); a new refusal case `"the game of the current version held under version 23"` after the version-22 case; the comment reads "17 to 23 … current version 24".
- `guidelines/testing.md` — +1 / -1. The `previous-save-programs-reader` row now reads "od 1 do 24, a 24 jest bieżącą".

Line endings kept LF (all four files are `i/lf`). `prettier --write` ran on `tests/sim/previous-programs.test.mjs` only to wrap my added `knowledgeSeen` line; the other two test files pass `prettier --check`.

**Checks run:**

| Check | Result |
|---|---|
| `npm test -- tests/sim/previous-programs.test.mjs` on the slice base (before my edits) | exit 1, 2 failures: "precondition: the last document of the table is the current version" (SAVED_GAME_VERSION 24 vs 23) and "precondition: the sweep reaches game.programs.1.program.groups.1.condition.connective" (no document of version 24 in the table). This is the seen-failing run of the invariant `previous-save-programs-reader` / `save-version` for this file. |
| `npm test -- tests/sim/previous-programs.test.mjs` after the change | exit 0, 39 tests, 39 pass, 0 fail |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` after the change | exit 0, 23 tests, 23 pass, 0 fail |
| `npm test -- tests/sim/saved-game-spells.test.mjs` after the change | exit 0, 16 tests, 16 pass, 0 fail |
| `npx prettier --check` on the three test files, after the `--write` above | previous-programs clean after write; the other two pass (checked before commit; the file list passed) |
| Size check from the handoff (four browser-view guideline files, divided by 2.5, rounded up) | prints `126864`, which is 127000 or less |
| `npm test` with no file argument | not run (held back by the human's instruction, per the handoff) |
| `python -B .the-way/elements/common/foundation_check.py` | not run: the slice's *Checks* do not name it, and I changed no `decision:` line or quoted sentence of a decision. |
| Mutation run (StrykerJS) | not run: the changed files are tests whose only change is the version constant; no simulation source changed. |

Failing run of pieces and spells on the base: not recorded by me. The handoff says Slice 1 left them failing, so their failing state on the base is taken from the handoff, not measured. Their passing runs are recorded above.

**Own-work check (section 3):** Requirement: the saved games of version 24 load, the tests of previous programs read the document of version 24 as the current one, and the refusal cases name 23 as an earlier version refused by 24, with no second raise. Check: the three focused runs above, which pass, plus the repository grep below. Shows the requirement met for the three files listed.

**Walkthrough (`walkthrough.md`):** the slice alters no behaviour a user sees in the running product; it changes test files and a guideline row only. No walk was made.

**Working copies:** none made. The one temporary copy attempt (`.runs/executor-2/prev-head.mjs`) failed before any write because the directory did not exist, so nothing remained to remove. Test output files were written only under the session scratchpad.

**Reaches beyond the dispatch:** none. Read beyond the slice's *Read* list: `.the-way/task-cycle/change/SKILL.md` (whole, as the method), `.the-way/task-cycle/change/slice.md` (whole, the variant's method), `guidelines/testing.md` (whole, required by `AGENTS.md` before changing tests). `foundations/invariants.md` read only at lines 1040–1064 (entry `save-version`, which matched the handoff's range 1048–1057).

**Other places that state what changed:**
- Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg` for: `bieżąc… (wersj… )?23`, `wersji? 23`, `od 1 do 23`, `current version 23`, `version 23 is`, `SAVED_GAME_VERSION, 23`, `wersji 9 do 23`, `9 do 23`. Hits: only `tests/sim/saved-game.test.mjs` lines 3137 and 3140, which name 23 as the version before the current 24 (already correct, from Slice 1). Nothing changed there.
- Changed: `guidelines/testing.md`, the `previous-save-programs-reader` row (see above).
- Left as they are, still correct: the `save-version` row of `guidelines/testing.md` says "dla każdej wersji N od 12 do 23" for refusal cases of earlier versions; with 24 current, 23 is an earlier version and `tests/sim/saved-game.test.mjs` already holds its case.
- Outside my *Change*, named only: none.

**Process remarks:** none.

**Unread material:** `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` (not read: the change alters no user-visible behaviour, as stated above). `foundations/invariants.md` read only in the range given; the rest of that file was not read.

**Searches not found or unclear:** none.

**Questions:** none.

**Decisions and their costs:**
- Version 24 document in `previous-programs.test.mjs` uses the five counts 1–5 (not zero) so the counts are actually present in the fixture. Cost if wrong: none for the reader, which ignores `knowledgeSeen`.
- Added `version 23` to the refusal lists in `saved-game-pieces` and `saved-game-spells` (the one new refusal case per file). This is required by the new current version and is the only addition beyond the constant change.

**Problems observed:** none in the slice's scope.
