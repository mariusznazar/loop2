PASS fc5e8324834f35395638b5be3d43abe7f9f387c7

Review of the reconciliation with the target branch: the commits 957e30ec4, a7b1ec2e1, 2953d96ce and fc5e83248. The two sides hold together. Blocking findings: 0. Minor: 1. Out of scope: 0.

## Critical

none

## Important

none

## Minor

1. **The split removed a type check from six rows, and the new file's comment says it did not.** `src/browser/sim/data/item-rows-clothing.ts:4` (commit 2953d96ce).
   - What is wrong: the comment says that `items.ts` "checks them as it checks its own rows". The rows are spread into `ITEM_ROWS`, and TypeScript refuses an unknown field only in a literal written in place, so an unknown or misspelt field in these six rows now passes.
   - Evidence, in a copy of `src` compiled under each `tsconfig*.json`: `patch` changed to `pathc` in the new file, exit 0; an unknown field inside `clothing`, exit 0; the same kind of misspelling in `items.ts` (`repair` to `repiar`), refused with TS2561. A row with no `group` in the new file is still refused with TS1360, so the task's acceptance criterion on the kind holds.
   - Why it matters: `patch`, `drawn`, `clothing` and `shield` are optional in the type, so a misspelling in a later edit drops a property of an item with no error of the type check, and the comment tells the reader the check is there.
   - The merge report names the lost check, but says `tests/sim/data.test.mjs` "compares whole rows". For these six it does not: the case "the clothing and the shield are rows of the data..." compares the words, the icon, the reveal, the names of the materials, the place and the keeping, and asks only that the numbers exist. I did not run the tests on the misspelt rows, so I do not know which other test would catch one.
   - Why Minor: the rows moved unchanged and are correct today.
   - A way that works: export `ItemRow` from `items.ts`, take it in the new file with `import type` and end the literal with `as const satisfies Record<string, ItemRow>`. The copy compiled so under all five configurations (exit 0). An `import type` leaves no import in the built file, and the sibling files `map-rows-*.ts` end in the same way with `MapRow`. If the split stays as it is, the comment should say what is not checked.

## What was checked and holds

- **Renumbering.** Each D-1016 left in `src`, `tests`, `guidelines`, `foundations`, `balance`, `scripts` and `README.md` speaks of the lantern; each D-1018 speaks of the pick of a thing, the relation in D-299 and the list in the styleguide included. Each of D-1016, D-1017 and D-1018 has one heading in the log.
- **Foundation and styleguide text.** For `foundations/decisions.md` and `guidelines/styleguide-browser-view.md`, the changed lines each side brought are the same lines the merge holds against the other side. Nothing was lost.
- **D-1016, D-1017, D-560, D-479 against D-1018 and D-299.** No contradiction. The lantern is a thing with one kind, `tools`, so it stands in „Narzędzia” in the order of the data. „Rozpal latarenką — ognisko” takes no target, so the pick of a thing does not reach it. The greyed „Wytwórz — Latarenka” with „robi to mag” keeps its reason (D-289).
- **The kind of the lantern.** The task's table does not name it, as it came later. „Narzędzia” agrees with the table, which puts the torch and the flint there. The comment "no tool" in its row speaks of the data's `tool` field, not of the kind.
- **Order of the data after the split.** The keys of the built `ITEMS` are those of `items.ts` at 957e30ec4 in the same order, with `lantern` added after `flint`. The diff of the split shows the six rows moved with no change.
- **Balance instrument.** It reads `ITEMS` as a table in memory and hashes the code files a run loads, so the new file is covered (D-981).
- **Conflict in `tests/view/icons.test.mjs`.** It keeps the target's place and this branch's words.
- **The table „Files of this kind”** has no row for the new file. The pinned template says a file added after the audit takes none until a refresh, so this is no finding.
- **Tests changed after the merge** (fc5e83248) write their expected names out by hand; no code was made for a test.

## Declined to judge

none

## Checks

| Check | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2` on `thing-pick`, `lantern-pick`, `icons`, `gear-rule-panel`, `rule-picks`, `action-suggestion`, `region-strips` (view), `data`, `lantern`, `former-names` (sim) and `tests/balance/fingerprint.test.mjs` | not read (piped through `tail`) | 271 tests, 271 pass, 0 fail; on the build that stood in `dist/`, which I did not rebuild |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `node tests/quality/eslint-size-rules.mjs` | not read (piped) | 0 functions and files over a threshold in 1133 files |
| `npx tsc --noEmit -p` for each of the five `tsconfig*.json`, on a clean copy of `src` | 0 | no error |
| The same on the copy with the changes of finding 1 | as given there | the unknown fields pass in the new file |

Not run: the full view and sim suites, `npm test`, the browser tests and the invariant tests (the handoff leaves them to CI); a walk through the running game (the author's walk was read, not repeated).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-299, D-325, D-425, D-479, D-541, D-560 and D-981, for the pick, the size rule, the lantern and the fingerprint. The output of D-479, D-541 and D-560 was cut after their first lines.
- `guidelines/coding.md`, the sections on size, comments and splitting a file; `guidelines/coding-content-data.md`, for the new data file.
- `.the-way/product-guidelines/coding/template.md`, the passage on „Files of this kind”.
- `balance/fingerprint.mjs` and `balance/overlay.mjs`, for the effect of the split on the instrument.

## Working copies

`.runs/review-merge/` (a copy of `src` and the configurations, with the output of the checks): removed. The reviewed worktree is clean and its HEAD unchanged.

## Unread material

- `guidelines/coding.md`: read in part, the sections named above. `guidelines/testing.md` and `guidelines/styleguide-browser-view.md`: only the target branch's changes and the lines found by search. The dispatch named no guideline file.
- The merge's incoming code from pull request 287 was read for `src/browser/view/` and `items.ts`; its other simulation files, scripts and pictures were not read, as they came from the target branch with no conflict.

## Searches not found or unclear

none
