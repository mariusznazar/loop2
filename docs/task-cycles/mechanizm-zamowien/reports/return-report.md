# Return step of „mechanizm-zamowien”

**Status:** done. One commit, `da5f7f8a`, on `task/mechanizm-zamowien`; range for review `4e51316c..da5f7f8a` (9 files, 29 lines added, 28 removed).

## Return step

- Foundation compared with code:
  - Compared: the changed entries (D-131, D-133, D-136, D-179, D-187, D-188, D-302, D-311, D-327, D-329, D-368, D-439, D-448, D-469, D-474, D-484, D-515), the invariants `trip-transfer` and `trip-plan-progress`, the glossary term `order map`, the part map of simulation and browser-view, and the entries a search by the names and words of the code found (statements of the entries that speak of the take list, the entry cap, „Wyrzuć”, the order of pieces, the solving condition, „Restart”, the rule panel, „Cel”, „Odbiera” and the carried save, D-23 and D-464 among them).
  - Corrected, D-327: its sentence put „w tej samej minucie, …” under the bars of an order on every map. The code (`orderSentence` in `map-lines.ts`) and spec decision 12 leave it in the row of the pieces in the backpack where the map asks for both. The binding sentence and *Verification* now say so; *Rejected* says `unknown` for that part. The quotation in `tests/view/order-page.test.mjs` follows.
  - Corrected, D-23: it said without exception that the simulation takes the piece that came first. „Wyrzuć” on an order map takes a piece that does not count first. One sentence added that points to D-474, with a test clause in *Verification*, the ways of row 2 in *Rejected* and a `decision:` line in `tests/sim/made-here-kept.test.mjs`.
  - Corrected, D-368: „the warnings of D-188 (D-188)” names the entry once.
  - No longer matching elsewhere: none found. The „warning of a cut trip plan” that still stands (the *Rejected* of D-311 and D-515, the kitchen-sink sample, tests of that one warning) stays true or stays by rule. The order of the requirements is stated correctly in `solving.ts`, `maps.ts` and D-133.
  - *Verification* clauses written ahead of the tests: held against the names of the tests of the new test files and of `tests/view/entry-warnings.test.mjs`; each „on laid maps” part has a test. The bodies of those tests were not all read. No clause changed beyond D-23 and D-327.
- Decisions written or changed: D-23, D-327 (both `the cycle's`), D-368 (wording only). No new decision; D-730 to D-749 unused.
- Invariants written or changed: none.
- Environment facts: none.
- Glossary terms: no entry written. Uses of `order map` corrected where the bare „order” read as a sequence, beside „the order of the items” or „their order”: comments of `data/maps.ts` and `solving.ts`, both copies of `loop2-balance/SKILL.md`, names and comments in `order-data.test.mjs` and `order-run.test.mjs`.
- Part-map changes: none.
- Projected entries written whole or in part: none by this step.
- Rows of *Settlements to record* written: none by this step.

## For the request

| Entry | Mark | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|
| D-327 | the cycle's | On an order map that also asks for pieces in the backpack, the sentence of the same minute stands in their row only. | Na zamówieniu, które prosi też o sztuki w plecaku, zdanie o tej samej minucie stoi tylko w ich wierszu. |
| D-23 | the cycle's | On a map that asks for made pieces, „Wyrzuć” does not simply take the piece that came first; D-474 says which. | Na mapie z zamówieniem „Wyrzuć” nie bierze po prostu sztuki, która przyszła pierwsza; którą, mówi D-474. |

- The version of the saved game is 28, set by the day's advisor. The task (*To do* 5, *Context*) and the spec say „the number on `main` just before the merge plus one”. No entry, guideline or comment states that rule, so nothing in the repository needed a correction; the description should say where 28 comes from.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The bare „order” stays where no sequence sense stands near it, identifiers, file names and the CSS class included | rename every „order” to „order map” (about a hundred lines, most of them in tests) — the short form carries the meaning of the entry, and the foundation report asked for the term where „order” alone could be read as sequence | a reviewer reads the rest as uses against the entry; the fix is a mechanical rename |
| D-23 gets a new sentence that points to D-474 | rewrite its sentence „takes the one that came first”, which two tests quote | nil |
| D-474, first paragraph, left as it is: it lists „Wyrzuć” among the places that take the first piece, and its last paragraph gives the exception | add „save as below” to the first paragraph — the wording is the task's accepted one and the entry reads whole | a reader who stops at the first paragraph misses the exception |

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, one error: `craftsman-first-maps` (`foundations/invariants.md:1551`) has no citing test; task 5's, as before |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `npm test -- <file>`, one at a time: `made-here-kept`, `order-data`, `order-run`, `order-page`, `test_loop2_balance_skill`, `test_simulation_type_check`, `test_function_and_file_size`, `test_quality_invariants` | exit 0 each |
| `npx prettier --check` on the six changed source and test files | exit 0 |
| `python -B .the-way/task-cycle/change_file_sizes.py 4e51316c HEAD` | exit 0 |

Not run: the full gate, `progression`, StrykerJS (handoff). No browser: no product behaviour changed, the two source files changed in comments only.

## Reaches beyond the handoff

- The author's rules for scripts and git, which a hook gave before the script and the commit.
- `.the-way/task-cycle/record_template.md` (*Return step*), step 11 of the cycle's `SKILL.md` and the head of `remarks_check.py`, for the form of this report.
- `.the-way/elements/glossary/skill/SKILL.md` and `template.md`, for the question of the bare „order”.

## Working copies

`.runs/return/` under the worktree held the diffs, extracts, an edit script and test logs; removed. No worktree or clone made. The tests rebuilt the ignored `dist/`.

## Unread material

- The changed decisions: read as their word-level differences and, for D-23 and D-327, whole; the *Verification* of the others that the code bears on read whole.
- Entries the search found: their statements read, not *Verification*, *Rationale* or *Rejected*.
- `executor-<n>-report.md`: searched for the lines on the foundation, guidelines and stale places, not read whole. `plan.md`: not read.

## Searches not found or unclear

- none

## After the review of the return step

Commit `31365f90`, range `da5f7f8a..31365f90`. The three Minor findings of `return-review-report.md` are fixed; none is contested.

| # | Fix |
|---|---|
| 1 | D-23, *Rationale*: the sentence on taking the piece that came first now excepts „Wyrzuć” on a map that asks for made pieces (D-474). No binding sentence and no meaning changed. |
| 2 | `src/browser/sim/landing.ts`, comment of `dropped`: „order map stays” in place of the bare „order stays”. |
| 3 | `tests/view/order-page.test.mjs`: the test of the sentence under the backpack row carries the line `decision: D-327`. |

Checks: `npm test -- <file>`, one at a time, exit 0 for `order-page`, `made-here-kept`, `drop`, `test_simulation_type_check`, `test_quality_invariants` and `test_function_and_file_size`; Prettier on the two changed source and test files exit 0; the instruction check 0 errors, 0 warnings; the foundation check exit 1 with the one error of `craftsman-first-maps`, as before. Not run: the full gate, `progression`, StrykerJS. The chain of these checks went to the background after 3 minutes and finished there. `.runs/return/` held the edit scripts and logs again and was removed.
