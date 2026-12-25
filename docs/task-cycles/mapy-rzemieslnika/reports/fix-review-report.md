PASS 25a56f39f14114586c44bc23993ff20f1a3d2b98

Review of the fix, range f10b33b8..25a56f39 (f20d5f7d for I1, 25a56f39 for M1 to M7), against the findings of `review-report.md`. The eight findings are fixed. The fix brought no Critical or Important fault.

## The findings

| Finding | State | Evidence |
|---|---|---|
| I1 | fixed | `balance/progression.mjs:1037` now limits the practice to maps "measured with a character of the same archetype" and the best program to those "written for that archetype and for that map or a map before it". This agrees with `takenBefore` and `countingOn` in `balance/counted-programs.mjs`, and with D-438 and D-427. The one test that looked for the old words follows; the cause of its change is the finding, and it still holds the seeds clause. |
| M1 | fixed | Both tests of `tests/balance/craftwork.test.mjs` that fail when the mage's rule is forced on the craftsman (my probe of the first review) carry the line for D-982. *Verification* names only a map before the meeting one, which no test measures. |
| M2 | fixed | Both tests that compare the order of all 37 maps quote the sentence with the list. *Verification* of D-466 names only the place of a map or rung added later, and its pair of examples fits that part. |
| M3 | fixed | The blank lines before D-448 and D-428 stand. |
| M4 | fixed | `tests/view/order-header.test.mjs`: the untrue sentence is gone; no other file git tracks says it. |
| M5 | fixed | The rule „Programy wzorcowe” names `REFERENCE_PROGRAM_ARCHETYPES` and says for whom a program counts, as D-427 does. |
| M6 | fixed | The last paragraph of D-368 gives the box on a phone as `run-screen.css` and the styleguide do; the browser test holds and quotes it. |
| M7 | fixed | The comment is wrapped, its words unchanged. |

**The old description of tests taken out of D-368.** The template asks for this once the binding sentences change. The parts it named have tests with a line for D-368: in `tests/view/` end-window, end-window-game, end-window-lines, run-screen and run-header, among them „✕” and Escape, the reopening at every entry and after a reload, and the colours of the bar. The unchecked part and its pair of examples stay, so no part lost its check (WAY-419).

## Critical

None.

## Important

None.

## Minor

- **N1.** `balance/progression-text.mjs:227`, named by the fixer: the sentence under the comparison of walls says the stock was brought out "by manual runs of the maps before it, each with its best program" and does not say that maps measured with the craftsman alone give nothing to the mage (D-982). It is no second I1: the same sentence goes on to list, for each wall, the very maps the stock came from ("the stock from …"), so its reader is not told of a source that was not used. Within the task, outside the fix diff; my first review did not name it. A few words mend it when the file is next touched.
- **N2.** `foundations/decisions.md`, D-370, first sentence, named by the fixer: "its buttons stay fixed while its middle part scrolls" does not mention the phone's box. The sentence stays true, since the box is fixed and only its content scrolls, and D-370 derives from D-368, which now gives the case. Leaving it is right.

## Declined to judge

None.

## Checks

Run on 25a56f39, tree clean before and after; the tests in a separate worktree of the head, one after another, 20.8 GB of memory free.

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors; it also compares each quotation of a `decision:` line with its entry |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `node scripts/build.mjs` | exit 0 |
| `node --test` on `tests/balance/` progression, progression-archetype, craftwork, cli | exit 0 each; 38, 15, 23, 35 pass |
| `node --test` on `tests/sim/data`, `tests/view/` map-lines, order-header, scene-frost-contrast | exit 0 each; 76, 19, 4, 4 pass |
| `node --test tests/browser/end-window.test.mjs` | exit 0, 4 pass |
| `npx prettier --no-config --no-editorconfig --check` on the changed `.mjs` files | exit 0 |
| Search of the files git tracks for the words of the old sentence | no other place states it without the archetype, N1 aside |

Not run: the full gate, any `progression` measurement, both as the limits give; the test of size, since the fix adds no line of code to a file it covers outside the tests. No command ran longer than 15 minutes.

The saved outputs in `reports/`, `executor-18-quick.md` among them, still hold the old sentence. Their numbers stand; a request that quotes the sentence takes the new one from the end of `fix-report.md`.

## Reaches beyond the dispatch

D-368, D-370, D-466, D-468 and D-982 without their *Rationale* and *Rejected*, save where the diff shows them; the search for the tests with a line of D-368.

## Working copies

`.runs/reviewer/head` in the reviewed worktree's ignored `.runs/`, a worktree of the head with a link to `node_modules`; removed, the link first.

## Unread material

The tests of D-368 were compared with the old description by their `decision:` lines and, for some, their names, not read whole.

## Searches not found or unclear

none
