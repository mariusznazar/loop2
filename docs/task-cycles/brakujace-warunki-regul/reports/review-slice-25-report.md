PASS 9c5350609673dfc54c8cd67d78662b1ad99d9a37

# Review of slice 25 — `a9af897f..9c535060`

## Findings

### Critical

none

### Important

none

### Minor

1. **A third copy of the direction piece stays in the balance instrument.** `balance/describe.mjs:32-38` holds its own `directionPiece` with the same logic as the one now exported by `src/browser/sim/element-words.ts:43`. The slice's *Goal* counts two copies and names the two files, and both are done, so nothing required is missing. The *Goal*'s aim, that the piece "stands once", does not hold for the whole repository: a later change of how a direction is worded must still be made in two places. Evidence: `git grep directionPiece`; the file already imports `conditionName` and `targetName` from `dist/browser/sim/element-words.js`, so the import costs one name. The author's report names this place too. The file is outside the slice's *Change*.

### Out of scope

none

## What was checked against the Goal

- `element-words.ts`, `gear-places.ts`, `rule-picks.ts` (both comments): the old names are gone and the new ones agree with the labels in `src/browser/sim/data/conditions.ts`. The example "Miejsce wyposażenia puste — Głowa" is what `conditionName` gives for that condition.
- `REVERSIBLE` holds all 12 kinds of `CONDITIONS` that have `directions`, so its comment is now true. The added row runs through three tests of the file.
- `directionPiece` stands once in the simulation, and `rule-sentence.ts` and `conditionWords` both use it. The output is unchanged (probe below).
- `coding-content-data.md`: the added sentence agrees with `FormerEntry` (`opposite?: true`) and with the `itemAtLeast` row in `former-names.ts`.
- `styleguide-browser-view.md:989`: the order pick, switch, number, target agrees with D-306.
- The comment of `rule-sentence.ts` that the *Goal* says keeps an old name: at `a9af897f` it reads "Zapas poniżej 8 szt. · Patyk", which is today's sentence. The author was right to leave it; no other comment of that file names a condition by an old name.
- Trust boundary, `carried-programs.ts`: the reader still takes only `opposite === true` as the second direction, and still looks up a kind through `formerIdentifier`, which reads own keys only. No crafted input changes its answer or makes it throw (probe below).
- Own-work check of the author: its requirement (no change of what either writes) is the weakest place of the change, and its check would catch a difference.
- Walk: the author's judgment that a user sees no change agrees with the diff and with the probe.
- No reserved choice, no invariant test changed, no binding sentence of a decision changed, no operation that cannot be undone, no screenshot among the commits. No code made to fit a test.

## Declined to judge

- Old condition names in titles and comments of tests outside the slice, such as `tests/sim/element-words.test.mjs:43` ("Puste — Głowa") and `tests/view/program-editor.test.mjs:453-535`: the slice names one test file only.
- Old names in `foundations/decisions.md` listed by the author: the slice writes no foundation entry.

## Checks

Tests and typecheck ran through the shared queue `heavy.py`, tests with `--free 10`, in the reviewed worktree at the head.

- `npm test -- tests/sim/condition-direction-check.test.mjs` — exit 0, 7 pass
- `npm test -- tests/sim/carried-programs.test.mjs` — exit 0, 23 pass
- `npm test -- tests/view/condition-lines.test.mjs` — exit 0, 11 pass
- `npm test -- tests/sim/element-words.test.mjs` — exit 0, 15 pass
- `npm run typecheck` — exit 0
- `npx prettier --check` and `npx eslint` on the six changed code and test files — exit 0 each
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors
- Probe: the browser code of `a9af897f` compiled beside the head. 10206 crafted conditions (every kind, `itemAtLeast`, unknown kinds, `__proto__`, `constructor`; nine values of `opposite`; nine of the number; seven of the target) went through `carriedPrograms` of both: 0 differences, 0 exceptions, 9615 results with a gone part, 510 of them with the word "co najmniej". `conditionSentence` of both for 26 valid conditions: 0 differences.

Not run: the full suite (CI's run, by the handoff); mutation testing (the review of the whole change runs it, by `guidelines/testing.md`).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/testing.md`, whole: the range changes a test.
- `src/browser/sim/data/conditions.ts`, `data/former-names.ts`, `former-names-lookup.ts`: to check the texts and the list against the data.
- `src/browser/sim/carried-programs.ts`, about lines 60-500: the callers at the trust boundary.
- `balance/describe.mjs`, lines 1-110: the third copy.
- D-306 in `foundations/decisions.md`, whole: the order of the unfolded pick.
- `.the-way/product-guidelines/template.md`: the range changes two guideline files.

## Working copies

`.runs/review-slice-25/` in the task's worktree (the base's browser code with its build, the probe, the log of the checks) — removed.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-browser-module.md`: a few rows of their file tables were cut from the output I read; every rule was read.
- `.the-way/product-guidelines/template.md`: its first 9000 characters; the coding and styleguide templates of the disciplines were not opened, since the range changes one sentence in each guideline file and no form.

## Searches not found or unclear

- The *Goal* names an old condition name in the comment of `rule-sentence.ts` at about line 104; there is none (above).
