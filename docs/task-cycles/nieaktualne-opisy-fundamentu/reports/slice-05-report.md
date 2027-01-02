# Slice 5 report — lines of Mapy that will outlast D-276 and D-331

**Status:** done

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/map-catalog.test.mjs` | 2 | 1 |
| `tests/view/map-page.test.mjs` | 2 | 1 |
| `tests/view/region-strips.test.mjs` | 0 | 2 (two lines changed, one per quotation of D-331) |

Totals: 6 insertions, 4 deletions. Only comment lines changed; no test body, assertion or expected value moved.

What changed:
- `tests/view/map-catalog.test.mjs`, test "a tab picked shows its own content alone…": the D-276 quotation now ends at „in the phone layout alike”; a new line quotes D-325 by its first sentence, which names the tabs „Krainy”, „Co daje” and „Postęp”.
- `tests/view/map-page.test.mjs`, test "each part of the page is a card…": the same two changes as above.
- `tests/view/region-strips.test.mjs`, line 465 (test "a waiting circle is a link on panel…") and line 671 (test "a click on a solved or waiting circle…"): the D-331 quotation now ends at „in `positive`”, as line 430 of the same file already does.

## Commits

- `96ecde1e2` — `docs: :memo: shorten the quotations of D-276 and D-331 in the tests of the screen Mapy to the words that outlast the next slices` (author address: the one the repository's config assigns to this account).

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |
| Catalog test | `npm test -- tests/view/map-catalog.test.mjs` | 0 | 16 pass, 0 fail |
| Page test | `npm test -- tests/view/map-page.test.mjs` | 0 | 14 pass, 0 fail |
| Strip test | `npm test -- tests/view/region-strips.test.mjs` | 0 | 29 pass, 0 fail |
| Quality invariants | `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK, 91 s (ran through the shared queue, `LOOP2_INVARIANT_PROCESSES=2`) |

Logs are in `.runs/slice-05/` (`slice-05-mc.log`, `slice-05-mp.log`, `slice-05-rs.log`, `slice-05-qi.log`).

Test-first: not applicable. The change is to quotation comments only; no behaviour or invariant test changed, so no invariant test was seen failing.

Disk before the runs: 159 GB free on C:.

Not run: the full gate, and `tests/sim` or `tests/view` as whole directories (forbidden by the handoff). The instruction-files check was not in this slice's checks and was not run.

## Own-work check

- Requirement: the quotations must still be the decision's own words, and the slice must change no sentence of a test.
- Check: the foundation check (which validates decision lines) reports 0 errors; the three test files pass with the changed comments; the diff touches comment lines only (`git diff HEAD~1 HEAD`: 3 files, 6 insertions, 4 deletions).
- Result: met as far as these checks reach. The quotation for D-325 was copied from `foundations/decisions.md` line 13334; I did not run a separate string comparison beyond the foundation check.

## Walkthrough

The change alters no behaviour a user sees: it changes comments in three test files only. The walkthrough of `walkthrough.md` does not apply.

## Reaches beyond the dispatch

- Read `guidelines/styleguide-browser-view.md` whole (1471 lines, in three reads). Reason: `foundations/part_map.md` line 18 puts `tests/view/**` in a part, and `AGENTS.md` asks for this guideline before changing such a file. It holds no rule that this change touches.
- Read `guidelines/testing.md` and `guidelines/coding.md` whole, as the dispatch's reading list gives.
- Read `task-cycle/change/SKILL.md` whole and `slice.md` whole, as the handoff's method names them.
- Read the vault rule `a private note of the author` before committing, as the global instructions ask. The first commit call was refused by a hook that printed this file; the repeated call followed it (commit by path, English message).
- Read the three test files by the ranges the handoff names and by search; they were not read whole (924, 611 and 1562 lines), as the handoff permits for files this large.

## Working copies

None made. No worktree, clone or script was created by this slice; the logs above are outputs of the product's own test runs, kept in `.runs/slice-05/`.

## Other places that state what changed

Search: the words of the D-276 and D-331 quotations I shortened, searched with `rg` over `tests/view/` (the three files the slice names and the others that quote D-276 or D-331).

- Changed, inside the slice's *Change*: the three files above.
- Not changed, outside the *Change*, and named for the orchestrator, since they quote the D-276 sentence whose list of tabs the later slice takes out: `tests/view/character-screen.test.mjs:1791` and `tests/view/headquarters-screen.test.mjs:378` (both quote "…in the phone layout alike — Drużyna and Skrzynka of Siedziba, …"); `tests/view/shared-controls.test.mjs` and `tests/view/tabs-area.test.mjs` quote other sentences of D-276 and are not affected by the list of tabs; `tests/view/run-screen-phone.test.mjs:396` holds an omitted long line that I did not inspect.
- Foundation text (`foundations/decisions.md`): not changed.

## Searches not found or unclear

- `tests/view/run-screen-phone.test.mjs:396` is an omitted long line in the search output; I did not open it, so I do not know whether it quotes D-276's list of tabs.
- `guidelines/styleguide-browser-view.md` and the styleguide's own mention of D-276 under "Main button, secondary action and tab" — the styleguide keeps D-276 as a whole, which is outside this slice.

## Defects left uncorrected

None observed in the slice's files.

## Unread material (given when asked again)

**Unread material:** the three changed test files were read by ranges around each edit and by search, not whole.
