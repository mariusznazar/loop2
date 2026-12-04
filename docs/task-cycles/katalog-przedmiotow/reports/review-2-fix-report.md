PASS a499b4e5b912cba4f8d97bf316055c176331eaa2

# Review of the fix of slice 2 of the task katalog-przedmiotow

Range `63d6ee607c904a7528e27cff2932eddf4e839957..a499b4e5b912cba4f8d97bf316055c176331eaa2`, one commit
`a499b4e5`, changing `tests/sim/saved-game.test.mjs` alone (32 added, 4 removed lines);
`git rev-parse HEAD` is the head given. Bounded by `reports/fix-2-findings.md` (finding 1, Important),
as `.the-way/task-cycle/review/fix.md` gives, with the fix report `reports/fix-2-report.md` read as
claims.

## Findings of the findings file

**1. (Important) The documents of the earlier versions were rewritten; the version-15 document loaded
as a game of version 16 — fixed.**

- `COPY_BASE` rule 3 is `{ kind: "strikeWithStick" }` again (`tests/sim/saved-game.test.mjs:247`) and
  `COPY_PROGRAM` rule 4 `{ kind: "lightItem" }` again (`:276`), as at the base `f8912f0b`; the
  documents of versions 1 to 15 hold what their versions wrote.
- The current `DOCUMENT` gives its copy „Zapal — Patyk” in its own derivation
  (`lightedWithStick`, `:1275-1288`, applied at `:1776-1783`), the way `struckWithStick` gives
  version 13 its strike. At the head `DOCUMENT_V15` holds one of the three verbs, `{"kind":"lightItem"}`
  with no target, and `DOCUMENT` holds them all with their targets
  (`reports/review-2-fix-probes/head-probe.log`).
- The version-15 case now asserts that the game of version 15 held under the current version is
  refused as `shape` (`:2435-2439`). The assertion discriminates: with the version-15 fixture's
  lighting given a target, the case fails on exactly that assertion („the game of version 15 held
  under the current version”), and nothing else of the three verbs stands in that fixture
  (`reports/review-2-fix-probes/mutated.appended-case.mjs`, `mutated.log`). So the untargeted lighting
  is what the load refuses, and the raise now has a test.
- The comment over the version-15 case ("its verbs of a program had no target") is true of its
  fixture again, and the comment at `:103-104` on version 12's strikes is true again.

The author withdrew choice 2 of the first report (the false reason for the strike change); nothing
is contested.

## New findings in the fix diff

### Minor

- `tests/sim/saved-game.test.mjs:1768`: the reworded comment over `DOCUMENT` has one line of about
  150 characters, where the comments around it break near 100. Prettier does not wrap comments, so
  no check catches it; it reads worse, nothing more.

No new Critical or Important finding. The fix adds no branch to product code and changes no expected
value of a test other than the added assertion.

## Declined to judge

none

## Checks run

- `npm test -- tests/sim/saved-game.test.mjs` at `a499b4e5`: exit 0, 61 pass, 0 fail.
- `npx prettier --check tests/sim/saved-game.test.mjs`: exit 0. `npx eslint tests/sim/saved-game.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- Probe, a copy of `tests/sim/saved-game.test.mjs` with `COPY_PROGRAM` rule 4 given the stick as its
  target and a case listing the three verbs in `DOCUMENT_V15`, `node --test
  --test-name-pattern="version 15 is refused|REVIEW PROBE"`: exit 1, the version-15 case failing on
  „the game of version 15 held under the current version” (evidence above).
- Probe, a copy of the same file at the head with a case listing the verbs in `DOCUMENT_V15` and
  `DOCUMENT`: exit 0 (evidence above).
- Not rerun: the other four focused files of the slice, which the fix did not touch and which passed
  at `63d6ee60`; the full `npm test`, which the cycle's limits forbid.

## Reaches beyond the dispatch

none

## Working copies

- `.runs/review-2/` held the test logs and the two test
  copies (`sim/mutated.test.mjs`, `sim/head.test.mjs`: `tests/sim/saved-game.test.mjs` of the head
  with import paths moved three levels up, plus the change named above). Removed by its full path; it
  no longer exists. The reviewed worktree has no changed tracked file.
- Kept in `.runs/task-cycles/katalog-przedmiotow/reports/review-2-fix-probes/`:
  `mutated.appended-case.mjs`, `mutated.log`, `head.appended-case.mjs`, `head-probe.log`.

## Unread material

none

## Searches not found or unclear

none
