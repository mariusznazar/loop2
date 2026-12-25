PASS 42c24119cee064134e4a032b17d0bb55965baca2

Review of the fix, `6f960394caee705ade567610a971dc7addb6dc14`..`42c24119cee064134e4a032b17d0bb55965baca2`, commits
`91fcb4fe` and `42c24119`. Blocking: 0. Minor: 0. Out of scope: 0.

## The findings

| Finding | Result | Evidence |
|---|---|---|
| I1 a: the candidate's runs of a fed attempt | fixed | „a run of the candidate of a fed attempt brings out none of the things no list asks…” is the test that fails under the break |
| I1 b: the supplier's „Zabierz” in a fed attempt | fixed | the break is caught |
| I1 c: the program's own „Zabierz” in a second attempt | fixed | the break is caught |
| I1 d: a second attempt only where no first one holds the list | fixed | the break is caught |
| I1 e: the fed attempts only after the second ones | fixed | „a list that a second attempt holds whole gets no fed attempt, though one would take fewer runs” is the test that fails where the fed attempts are chosen by the first attempts alone |
| M1: one chunk for all lists | fixed | a second and a fed attempt are now one chunk for each candidate and list |
| M2: the long line of the skill | fixed | rewrapped with no change of words; the two copies are identical |

Each new test quotes its sentence of D-952, takes its expectation from it, and checks its preconditions where it has
any. No code of the product was changed to make a test pass.

Two of 14 breaks are still not caught, and neither is a finding. „Second attempt without the full chest” is a part
*Verification* of D-952 names as unchecked. „Fed attempts though a second attempt completes” changes nothing: a list
held whole lacks no own item, so it gets no fed attempt either way. The author says the same of both.

## What the fix changed besides

- `fedTries` gives the tries in the order of the candidates within a list, so of equal attempts the earliest
  candidate still wins, as the sort by `order` gave before.
- Two chunks with the same candidate and own items share one line of the quick measurement by its key. The line
  counts only the entries it lacks and those not under way, so asking it twice at once counts nothing twice
  (`balance/lines.mjs`, `results`).
- The four cases of `review-whole-probe.mjs` give the same stocks on the new head as on the old one.
- The test helpers `larderProgram` and `quarryProgram` build the same rules in the same order through `keeping`.
- No place still states the old chunking: a search for `fedGroups`, `own items alike` and `candidate by candidate`
  found only the changed paragraph of the skill.

## Declined to judge

None.

## Checks

In a worktree of the head, with its own packages and build:

| Command | Result |
|---|---|
| `node --test --test-concurrency=2` on `progression-feed.test.mjs` | 26 pass, 0 fail |
| the same on `lines`, `quick-progression`, `progression` and `threads` (`tests/balance/`) | 71 pass, 0 fail, 100 s |
| `node review-fix-mutations.mjs <worktree>` | exit 0; 14 breaks, 12 caught, 2 not (above) |
| `node review-whole-probe.mjs <worktree>`, the lines `head` | the same as in `review-whole-probe.log` |
| `npx eslint`, `npx prettier --check` on the three changed `.mjs` files | exit 0, exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, nothing over a threshold |
| `check_instructions.py` | 0 errors, 0 warnings |
| `foundation_check.py` | 0 errors |

The break for e first failed by a syntax error of my own script, which proves nothing. I corrected the script and
ran that break again, and the named test caught it; the log holds both runs.

Not run: the full gate (CI); the measurement of all maps and its time on this head (orchestrator), so „every map
meets every condition” and the 10 % of CPU time stay unverified here; the gain of M1 in wall time.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

`balance/lines.mjs` and the callers of the lines in `balance/progression.mjs`, to see that chunks of one line may be
asked side by side.

## Working copies

`.runs/review-whole/` with a worktree of the head in `wt/`: removed, and `git worktree prune` run. No test or mutation
process of mine is left running. `npm ci` ran only in that copy; `.runs/base/`, `.runs/measure/` and the `node_modules` of
the worktree root were not touched. Kept beside this report: `review-fix-mutations.mjs` and `review-fix-mutations.log`.

## Unread material

None: the findings file, the fix report and the diff were read whole.

## Searches not found or unclear

None.
