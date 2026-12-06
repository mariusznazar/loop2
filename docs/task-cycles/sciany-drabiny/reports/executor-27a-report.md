# Executor report — Slice 27a (task cycle `sciany-drabiny`)

**Status:** done

**Commit:** `22edbb25` on `task/sciany-drabiny` (base `7f4c95d0`): `test: :white_check_mark: the bear's record on the screen Mapy reads „z 70” with the tuned bear's health and strike (slice 27a, D-440, D-438)`

**Files changed:** `tests/view/maps-record.test.mjs` — 24 lines added, 20 removed. Nothing else changed.

**Check result in one line:** `npm test -- tests/view/maps-record.test.mjs` exit 0 (10 of 10 pass); `foundation_check.py` exit 1, one error outside this slice (`tests/view/maps-screen.test.mjs:1024`, D-188 quotation, owned by Slices 5, 21b, 21c and 28).

## What changed in the test

The bear's record on the screen Mapy now reads for the bear with health 70 and strike 12 from `src/browser/sim/data/creatures.ts` (lines 57–58, tuned for Las — matecznik, D-438), in the form the styleguide's rule "The screen Mapy" gives:

- `ze` only before a number that starts with `sze` or `st`, or is zero. The number meant is the health, so 70 (`siedemdziesiąt`) takes `z`: `niedźwiedź: 24 z 70`, `niedźwiedź: 0 z 70`.
- Expectations that held the former 120 now hold 70 (`ze 120` → `z 70`, in every assertion and template literal of the file).
- The card head `niedźwiedź · 120 zdrowia · cios 20` → `niedźwiedź · 70 zdrowia · cios 12`.
- The test title `of the bear's 120` → `of the bear's 70`; the file's header comment, which named the bear's 120, now names 70.
- A comment above the first test names the source: `creatures.ts` (D-438) for the numbers, and the styleguide's rule for `z` against `ze`. That comment covers every changed expectation in the file, because they all share the one bear. The first test has the comment; the other cases rely on it.

The judging cases (the real simulation, `judgeOnSeeds`) passed without any change to their programs or precondition, so their expectations stay derived from the simulation.

## Own-work check

- **Requirement:** the bear's record on the screen Mapy, in the row of Las — matecznik and on its card, reads with the bear's health 70 and the form the styleguide's rule gives (`z` before 70, `ze` only before a number starting with `sze`/`st` or zero), and nothing else in the test changed.
- **Check:** the focused run of `tests/view/maps-record.test.mjs` (the file's own assertions are literal strings, not computed from the code), plus a read of `git show 22edbb25` that the only edits are the expectations, the title, the header comment and the source comment.
- **Showed:** 10 of 10 pass. The literal strings `niedźwiedź: 24 z 70`, `niedźwiedź: 0 z 70` and `niedźwiedź · 70 zdrowia · cios 12` match what the screen draws. The `ze` form would fail them, so the rule choice is pinned.
- **Not checked by this run:** the mutation of the `z`/`ze` choice in the product code (I did not mutate it); the literal-string assertions are what would catch a wrong choice.

## Commands and exit codes

| # | Command | Exit | Note |
|---|---|---|---|
| 1 | `npm test -- tests/view/maps-record.test.mjs` | 0 | Build plus 10 tests, all pass, about 2 s of tests. Log: `.runs\executor-27a\maps-record-run.log` |
| 2 | `python -B .the-way/elements/common/foundation_check.py` | 1 | One error: `tests/view/maps-screen.test.mjs:1024: the quotation stands in no binding sentence of D-188`. Not in my change and on the handoff's list of quotations left to Slices 5, 21b, 21c and 28. The listed line of `trip-transfer` was not reported. I did not run this check on the base. Log: `.runs\executor-27a\foundation-check.log` |

Not run: the full `npm test` with no file (forbidden by the handoff); the foundation check's base comparison; the type check (not named by my Checks).

No test was written first and seen failing: the change edits expectations, which the handoff and the testing guideline treat as a changed expectation with its source named, not a new invariant.

## Other places that state what changed

Searched the worktree (excluding `node_modules`, `dist`, `.runs`, `.the-way`) for `ze 120`, `120 zdrowia`, `bear's 120`, `cios 20`:

- `tests/sim/loot.test.mjs:225` — comment `The club of 12 damage and 20 blows beats the bear's 120 health in 10 strikes; the bear's 20 damage a turn`. **States the bear's health as 120, which is no longer true (70), and its damage as 20 (now 12). Outside my Change: named, not changed.** The orchestrator must decide whether it belongs to a slice.
- `guidelines/styleguide-browser-view.md:1069` — `(„ze 120”, „ze 16”, ale „z 24”, „z 7”, „z 70”)`. An example of the rule, which is still correct. Not changed.
- `src/browser/view/map-lines.ts:234` — doc comment `health („ze 120”, „z 24”)`. An example of the rule, which is still correct. Not changed.
- `tests/view/catalog-lines.test.mjs` (slice 26b) already expects `z 70`; no change needed there.

## Unread material

- `guidelines/styleguide-browser-view.md` — read whole (lines 1–2427, in parts).
- `guidelines/testing.md` — read whole (lines 1–510, in parts).
- `guidelines/coding.md` — read whole.
- `src/browser/AGENTS.md` — read whole.
- `foundations/part_map.md` — read lines 1–40, which cover the `browser-view` entry at lines 3–33 of the handoff's range.
- `foundations/decisions.md` — read lines 13480–13537, which cover D-440 at 13482–13531.
- `src/browser/sim/data/creatures.ts` — read whole.
- Foundation entries row 26 — no entry (data), nothing to read.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md` — read whole (method).
- `none` beyond the above.

## Reaches beyond the dispatch

- `tests/view/catalog-lines.test.mjs` lines 555–575 — read by `sed` to copy the 26b pattern for the source comment. Reason: the precedent for how a changed bear expectation names its source.
- `foundations/decisions.md` D-438 at line 6279 and its *Rationale* (around line 6312) — seen only through a grep match, not read whole. Reason: to confirm that D-438 is the decision for the bear's tuning. The creatures.ts comment already cites it.
- `tests/view/maps-record.test.mjs` — read whole; it is my Change.
- Ran `grep` on the whole worktree for the bear's 120 expressions (above).

## Working copies

No working copy was made — no worktree, clone or script. The only files I made are the two check logs in `.runs/executor-27a/`, which the handoff names as my directory. Nothing to remove.

## Searches not found or unclear

- The header comment of `tests/view/maps-record.test.mjs` says the cases use "the foundation's own examples (24 of the bear's 70, then 10 and 30)". I changed only 120 to 70 there and did not verify whether a foundation entry actually gives the numbers 24, 10 and 30 for the bear. Left as it was.
- The `foundation_check.py` error is a pre-existing finding in `tests/view/maps-screen.test.mjs`, not in my change. I did not check whether it appears on the base commit `7f4c95d0`.
