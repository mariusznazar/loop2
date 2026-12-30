# Fix 14 — the finding of Slice 14's review

**Status:** `done`
**Commit:** `4330f7ef0` on `task/funkcje-w-programach`, base `e9c4acade`.

## Files changed (added, removed)

- 1	1	foundations/decisions.md
- 8	4	src/browser/sim/carried-programs.ts
- 4	2	src/browser/sim/carried-save.ts
- 2	0	src/browser/view/carried-notice.ts
- 30	4	tests/sim/carried-functions.test.mjs
- 2	1	tests/view/carried-notice.test.mjs

## Finding

**Important 1, the notice does not name a lost function — fixed.** `carriedFunctions` gives the names of the lost functions (`lost`) and whether the list could be read (`listRead`), as `carriedPrograms` does. The report has a kind of loss `function`, and the notice writes „funkcja {nazwa}” after the programs and before the parts. „Funkcje” as a part stands only where the list itself cannot be read. A new test holds the reviewer's case: an unreadable function no program uses is named, and the part is not.

## Checks

`heavy` = `python .runs/heavy/heavy.py --`

| Command | Exit | Result |
|---|---|---|
| `node --test tests/sim/carried-functions.test.mjs tests/view/carried-notice.test.mjs`, before the code | 1 | 19 pass, 5 fail, all by assertion |
| `heavy npm run build` | 0 | |
| `heavy node --test --test-concurrency=2` of the eight files of the slice's check 2 with `carried-notice`, `page-carried-save`, `closed-outings`, `kept-copy`, `gone-parts` | 0 | 255 pass |
| the same of `carried-sweep-1` to `-4`, `saved-game-pieces`, `saved-game-spells`, `former-names` | 0 | 71 pass |
| `test_function_and_file_size.py` | 0 | |
| `foundation_check.py`, first run | 1 | 1 error: a quotation of mine in a test did not begin a sentence of D-96; corrected |
| `foundation_check.py`, last run | 0 | 0 errors |
| `carried-functions` after that correction of a comment | — | 0 fail; the exit code was not kept |
| `npx eslint` (before that correction), `npx prettier --check` | 0 | |

Not run: the full gate, by the handoff's limits. No walk, as `fix.md` gives, so the new sentence was not seen in a browser.

## Reach beyond the dispatch

D-96 in `foundations/decisions.md`: „a function” joins the things the „Przepadło” sentence names (`the cycle's`). EN: the notice names a lost function too. PL: komunikat wymienia także utraconą funkcję. The fix alters what this sentence states.

## Choices

- A function whose own name cannot be read is named „funkcja Funkcja”, as its element in a rule reads. Rejected: a wording of its own, which no source gives.
- The notice gives a long name whole; only the element in a rule is cut, since only it has a limit.
- A function unreadable only in the copy of a map run is not in „Przepadło”: the list of the player keeps its own, and the kept program shows the name in the rule. Cost if wrong: one more source of names.

**Other places that state what changed:** searched `functions.unread`, „kind of loss”, „every lost thing”, `LOSS_KINDS`; changed D-96, named none besides. The report of Slice 14 describes the former notice in its *Choices*; it stands as the record of that slice. So does `.runs/checks/slice14-44.png`, which shows the old sentence: do not use it in the request as the present look.

**Changed tests:** three tests of `carried-functions` expected the part „Funkcje” and now expect the names; the test of the notice has the new kind. No invariant test changed.

**Defects left uncorrected:** none. **Unread material:** none. **Searches not found or unclear:** none. **Working copies:** `.runs/fix-14/`, removed.
