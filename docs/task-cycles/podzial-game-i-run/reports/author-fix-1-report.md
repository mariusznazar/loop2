# Author report — fix 1 of the review of the whole change (task podzial-game-i-run)

**Status:** `done`

Variant: the fix of a review's findings. Findings file: `reports/fix-1-findings.md` (M1, M7; M2 is outside the
task's scope and not mine). Commit `02271471` on `task/podzial-game-i-run`, on top of `4b01f04d`: comments only,
`src/browser/sim/game.ts` (+6 / −5) and `src/browser/sim/programs.ts` (+6 / −5).
`git diff -U0 4b01f04d 02271471` holds no changed line other than a comment line (` * …`).

## Findings

- **M1 — fixed.** The comment over `settleCompletion` (`src/browser/sim/game.ts:508-516`) is rewrapped; its text
  is unchanged. The long line came from my scripted edit in `f4bddf66`, which put a phrase into a line without
  wrapping. Check: `awk 'length>100 && /^ *(\*|\/\/)/'` over `game.ts` shows no line of the edited comments; the
  lines it still shows (101–103 characters: 112–114, 343, 637) lie outside the edited comments and none is above 108.
- **M7 — fixed.** The comment over `setProgram` (`src/browser/sim/game.ts:266-269`) now says the copy differs
  where its rule groups do, each whole and in their order — a group's identity, name, condition and rules, each
  rule with its identity, condition and action — or its counters of identities, "so a renamed group or a change of
  the counters alone resets them too". That matches `withCopyProgram`, which compares `previous.groups` whole with
  `sameData`, and the fields of `RuleGroup` (`id`, `name`, `condition`, `rules`) and `ProgramRule` (`id`,
  `condition`, `action`) in `src/browser/sim/types.ts`.

## Other places that state what changed

The finding names `withCopyProgram`'s own docstring (`src/browser/sim/programs.ts:400-408`) as sharing the gap. It
states the same definition my fix altered, so I changed it too, comment only, as section 1 of the method gives for
a fix ("every place that states what your fix … altered"): "the rule groups, each whole and in order with its
identity, name, condition and rules, and the identity counters". This is outside the literal "game.ts" of the
handoff, but within "comments only". Searched `git ls-files` (`.the-way` left out) for "groups and rules in
order" and "groups and rules, in their order": no other place.

## Checks

| Command | Exit | Note |
|---|---|---|
| `node node_modules/prettier/bin/prettier.cjs --check src/browser/sim/game.ts src/browser/sim/programs.ts` | 0 | |
| `node node_modules/eslint/bin/eslint.js src/browser/sim/game.ts src/browser/sim/programs.ts` | 0 | |
| `npm run --silent typecheck` | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold in 656 files |
| `npm run --silent build` | 0 | |
| `node --test tests/sim/*.test.mjs` | 0 | 1995 tests, 1995 pass, 22:34:37–22:36:17 |

Not run, as the handoff gives: `npm test`, `progression`, a full Stryker run. A change of comments alone changes no
behaviour, so no walk applies (the fix reports none).

## Own-work check

The requirement most likely unmet: "comments only, no code change". Check:
`git diff -U0 | grep -E "^[+-]" | grep -vE "^(\+\+\+|---)" | grep -vE "^[+-] \*"` before the commit printed
nothing — every changed line is a line of a doc comment.

## Defects left uncorrected

- Comment lines of 101–122 characters stand in `src/browser/sim/programs.ts` (lines 97, 115, 215–216, 254–258, 314,
  347, 370, 446, 460, 552) and in `game.ts` at 112–114 (`programOf`) and 343 (`send`), as they stood before this
  task; and `game.ts:637`, a line of 101 characters in the comment of `passMinutes` that my `e473ddea` wrote. Not in
  the findings; not changed.

## Working copies

None made. The log of the test run was written beside this report and removed.

## Unread material

`reports/review-whole-report.md`: not read; the findings file held M1 and M7 whole, which the handoff names.

## Searches not found or unclear

none
