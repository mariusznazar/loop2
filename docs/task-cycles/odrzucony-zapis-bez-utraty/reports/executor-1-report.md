Status: done

# Report - Slice 1, the rule "Trust boundaries" without test names

Commit: `9428641d` docs: :memo: keep the table of trust boundaries as pairs of boundary and invariant and point the rule to what becomes of a refused saved game. Base `872fcaaf`.

File changed: `guidelines/testing.md` (+about 33, -about 15; one file only).

## What changed
- Table "Granica z mapy | Reguła i bezpośrednie sprawdzenie": 15 rows cut to the boundary and its invariant, or the decision or review that stands for it (rows for fonts, sprites, kitchen-sink and compose files had no test names and stay as they were). In `src/server/` the invariants stay by name with their decisions, the no-invariant decisions (D-252, D-231, D-436) and the three review duties stay. In `tests.yml` and `deploy.yml` the review rule stays and the test names go. The table of authorization (Who/Resource/Action/Expected result/Decision) is untouched.
- Rule text gains: the sentence that tests are not listed, since each test names its invariant by the line `invariant:`; the rule of one named refusal case for each previous version of the saved game (moved from the `saved-game.ts` cell); a paragraph for the load of the saved game: D-206 and D-399 say what becomes of a refused save, the unsaved state in the page's memory falls under them too, and D-213 and D-386 tell a badly formed document from one impossible by today's rules (the one exception stays a change of D-213).
- *Decision* line: D-213 and D-386 appended, because the text now names them; no decision removed (D-206 and D-399 were already there).

## Checks
| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 7 errors, all expected and owned by later slices: D-399 quotes in `tests/account-storage.test.mjs:1569,1686,1774` and `tests/http.test.mjs:4619`; D-386 quotes in `tests/sim/team.test.mjs:784,833`; missing citation of `over-limit-game-state` (Slice 10). One listed line on `previous-save-slot`. Nothing from `guidelines/testing.md`. |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U -l "a\s+crafted\s+document\s+of\s+the\s+current\s+version\s+is\s+refused\s+whole\s+as\s+shape"` | 0 | prints `tests/sim/saved-game.test.mjs` only, not `guidelines/testing.md` |
| `rg -n "D-206\|D-399\|D-213\|D-386" guidelines/testing.md` | 0 | hits in the Decision line and in the new paragraph of the rule "Trust boundaries" (lines 157, 181, 184, 187), plus authorization-table rows 234 and 236 that carried D-399 before |

## Own-work check
Requirement most likely unmet: "nothing else of the file changes" and no test named in the table. Check: `git diff 872fcaaf --stat` shows one file; `rg` for `tests/`, `test_` and `.test.mjs` inside the rows I rewrote found none. The table of authorization rows were not edited.

## Walk
No behaviour a user sees changes (a guideline file only); no browser run.

## Choices
- Dropped sentences about what tests do not prove (for example "dowodzą reakcji skryptu, nie dostarczenia wiadomości") except where they state a review duty or the limit of the decision (kept for D-79, D-09, D-235, D-413). Cost if wrong: a reader loses a caveat; recoverable from the git history.
- Did not move "no value a document can hold throws out of the load" into the rule, since the task's example names only the per-version refusal; it is D-213's own sentence and lives there.
- Kept `account-client-requests` and `introduced-npm-vulnerabilities` and `account-database-schema` where the old cells named them, although they are absent from the rule's *Invariant* line (not changed: out of the slice's scope).

## Other places that state what changed
Searched `Granica z mapy|Reguła i bezpośrednie sprawdzenie` over the files git lists (outside `.the-way`): only `guidelines/testing.md`. Searched the "crafted document ... refused whole as shape" phrase: only a test, not a statement of the rule. Changed: the places in `guidelines/testing.md` above. Named, not changed: none.

## Unread material
`foundations/decisions.md` D-73 (not read; the rule keeps citing it unchanged); `foundations/part_map.md` (not read: the boundaries were taken from the table's own rows); D-386 body (read through the foundation report's summary only). `.the-way/product-guidelines/testing/template.md` read in the "Trust boundaries" bullet only.

## Searches not found or unclear
none

## Working copies
`.runs/executor-1/` held my script and a check output; removed.
