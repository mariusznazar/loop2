# Executor report — slice 36: a craftsman passes Skraj lasu and Las with a flint of its own

**Status:** done

## Commits

- `88ab3e0d` test: a craftsman with one stone passes Skraj lasu and Las by a flint of its own, with no spell (slice 36, D-560, D-439, D-255)

## Files changed

- `tests/sim/craftsman-first-maps.test.mjs` (new): +210 / −0.
  Nothing else changed. `tests/sim/reference-programs.mjs` is untouched; the derived program lives in the test.

## What the test does

- The craftsman has one stone in its trip plan. Its program is `forestBest` with „Skrzesaj — ognisko” (`flintCampfire`) in place of „Zapal — ognisko” (`lightCampfire`), and the rule „Wytwórz — krzesiwo” (`craft flint`, guarded by `itemBelow flint 1`) placed before it.
- Three tests:
  1. Skraj lasu (`forestEdge`): the judging (D-439, seeds 1–12, cap from `BALANCE.judgingCapMinutes`) solves it on at least one seed. On the first solved seed, the run's events are read in order: no started action has a nature-energy price in `ACTIONS`, every `flintCampfire` start comes after a flint was crafted in that run, at least one fire is struck, and the run made a flint.
  2. Las (`forest`): the same checks.
  3. The seeds are `[1..12]`, and the first seed's run agrees with its judging result.
- The run loop mirrors `judgeOnSeeds` for the event read-out; test 3 cross-checks it against the judging's own result.
- Carries `// invariant: craftsman-first-maps`, which the foundation check needs.

## Checks

- `npm test -- tests/sim/craftsman-first-maps.test.mjs` — exit 0, 3 pass, 0 fail (final content, after prettier).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (run after `git add`, so the new file was seen).
- `npx prettier --check tests/sim/craftsman-first-maps.test.mjs` — exit 0 (the file was reformatted once by `prettier --write` before commit).
- `npx eslint tests/sim/craftsman-first-maps.test.mjs` — exit 0.
- Not run: `npm test -- tests/sim/content-identifiers.test.mjs` and `tests/sim/rules.test.mjs` (no TypeScript under `src/browser/` changed); the full gate (not requested); a browser (none opened); StrykerJS (test-only change, not in the mutation scope).

### Invariant seen failing once

- Break: in the test only, the `craft("flint")` rule was removed from the derived program, so the craftsman never makes a flint.
- Command: `npm test -- tests/sim/craftsman-first-maps.test.mjs`, exit 1; both map tests fail with `the craftsman solves forestEdge on no seed of the judging` and `... forest on no seed of the judging`; the cross-check test passes.
- Restored the file, then the good run above (exit 0). The product code was not touched.

## Counts for the merge request (12 judging seeds)

| Map | Craftsman, derived program (1 stone) | Mage, `forestBest` |
|---|---|---|
| Skraj lasu (`forestEdge`) | 11 of 12 | 11 of 12 |
| Las (`forest`) | 8 of 12 | 9 of 12 |

Counted by a scratch script that was run once and then deleted; it uses the same derived program and `judgeOnSeeds`. The craftsman solves both maps on at least one seed, so the slice changes no number and returns nothing.

## Time

- Test file run (3 tests, build included): about 6 s wall, 0.5 s of test time. Nothing long to report.
- Scratch count script: about 1 s.

## Reaches beyond the dispatch

- `tests/sim/reference-programs.mjs` lines 80–330 (`roamingGroups`, `settlingGroups`, `ALL_OUT`) — read to understand what `forestBest` is built from. The test uses only the exported `forestBest`, `program`, `craft`, `itemBelow` and the `tripPlan`/`groups` of `forestBest`.
- `src/browser/sim/judging.ts` lines 1–140 and `run.ts` event types — read to copy the judging's set-up for the event read-out.
- `src/browser/sim/data/actions.ts` (the `ACTIONS` table, `natureEnergy` field) — read to name the nature-energy check from data, not from code under test.
- `foundations/invariants.md` (`craftsman-first-maps`) and `foundations/decisions.md` D-560 (the flint's lighting) — read as the sentences the test holds.

## Other places that state what changed

- `none` — the change adds a test file and states no count, name or list that another file holds.

## Unread material

- The plan (`plan.md`) was not opened, per the handoff.
- `tests/sim/craftsman-run.test.mjs` was read whole; its helpers (`gameWith`, `storing`) were not reused because they store programs by hand, not through `editProgram`.
- `guidelines/coding-simulation-module.md`, `guidelines/coding.md` and `guidelines/testing.md` read whole. `src/browser/AGENTS.md` not read: no file under `src/browser/` changed.

## Searches not found or unclear

- `tests/sim/program-fixture.mjs` and `tests/sim/understanding-fixture.mjs` were not needed beyond `completedByAll` and `newKnowingGame`.
- None else.

## Working copies

- `.runs/executor-36/counts.mjs` (scratch count script) — removed.
- Temporary run logs in `.runs/` root — removed.
- No worktree was created; no screenshot taken.

## Remarks for the orchestrator

- The `rules-on-demand` hook blocked two Bash calls (one scripting rule, one git rule) until each rule file was shown; the calls were then repeated unchanged. No effect on the work.
- Test 3 uses `BALANCE.judgingSeeds` and checks it equals `[1..12]`; if the seeds change, that check fails on purpose.
