PASS 52b8a13e38116ad50c4b124ca99abdea4a38a58f

# Review of slice 9: the five actions and the two conditions are declared (cf0dc399..52b8a13e)

Critical: none. Important: none. Minor: 2. Out of scope: 0.

## Findings

### Minor 1: a new `decision: D-995` line contradicts D-995's own Verification

- Place: `tests/sim/sword.test.mjs:54`; `foundations/decisions.md:9010`.
- What: the change adds `// decision: D-995 "„Przekuj — miecz” turns a sword ... into 3 ores in 20 game minutes"`. D-995's *Verification* still says "No invariant and no test checks any part of this decision". The test holds only the 3 ores of that sentence (the row `reforge.returns`), not the half of the blows or the 20 minutes.
- Why it matters: a later review finds the test by its `decision:` line and may take the whole sentence as held, while *Verification* says the opposite.
- Fix: the return step (or slice 16, which makes „Przekuj” work and can hold the rest) corrects D-995's *Verification* to name what is held and what is not.
- Evidence: the diff of `tests/sim/sword.test.mjs`; `foundations/decisions.md:9010`. The foundation check passes, since it only compares the quotation.

### Minor 2: the executor's walk says a user sees no change, but the credits section changes

- Place: `src/browser/view/credit-lines.ts:37-49`; the expected lines in `tests/view/icons.test.mjs:309` and next to it.
- What: the section „Autorzy grafiki” builds each icon line from every row of `ACTIONS`, whatever the player has discovered. From this slice on it names the new actions to every player, for example „Idź, Idź — ognisko, Idź — piec”.
- Why it matters: the report's judgment "a user sees no change" (section *Walk*) is wrong on this one screen. The product behaviour itself follows the section's existing rule, so no code change is asked for.

## Checked and found correct

- Trust boundary `src/browser/sim/program-check.ts`: `checkAction` rebuilds `walkToFurnace`, `lightFurnace`, `rekindleFurnace` from their kind alone and drops extra keys, `__proto__` included; `feedFurnace` takes only fuel items and `reforge` only `sword` (spear, `constructor`, `__proto__`, `toString`, null, a number and an array are refused); `furnaceLeftBelow` takes 0 and 120 and refuses -1, 121, 1.5, text, null, NaN, Infinity and no value; a direction other than `true` is refused.
- `saved-game.ts` now accepts a crafted activity of a furnace action, since it reads actions through `checkAction`. `landing.ts` and `goalOf` fall to their defaults and the scene's movement table is partial, so read from the code, such a document does nothing. This was not run.
- Names, groups and their order, durations, targets, icons, reveal events, ranges of the two conditions, refusals „nie ma tu pieca” and the nouns of `rule-fault-words.ts` agree with the slice's *Goal*, with task items 3 and 11, D-290 and D-998 (`rekindleFurnace` and `reforge` carry the first lighting until slice 13, as the plan says).
- The changed test expectations follow the data or the requirement; none weakens a check.

## Notes for later slices (not findings of this slice)

- `src/browser/sim/rule-faults.ts:202` reads `def.returns` only; slice 16 lists the file.
- `src/browser/sim/saved-game.ts:390` (`MOVES`) lacks `walkToFurnace`; slice 11 lists the file.
- The executor reports that `main` already holds `SAVED_GAME_VERSION = 35`, which this branch also uses. I did not check `main`; the reconciliation with the target branch has to.

## Declined to judge

None.

## Checks

Run in a worktree of 52b8a13e unless said otherwise.

| Command or method | Exit | Result |
|---|---|---|
| `npm ci`, `npm run build` (through the heavy queue) | 0 | |
| `node --test --test-concurrency=6 "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs" "tests/*.test.mjs"` (heavy queue, about 13 min) | 1 | 8179 of 8211 pass, 32 fail; `actions.test.mjs` and `conditions.test.mjs` have no failure |
| Of the 32 failures: 22 are in files the slice announces as left failing | - | data 6, former-names 1, program-closed-lists 1, rule-pick-data 3, action-coverage 1, doing-movements 1, program-editor 3, rule-pick-view 4, rule-picks 2 |
| The other 10, their six files run on cf0dc399: `ready-hands`, `sim/action-targets`, `sim/repertoire`, `view/fight-coverage`, `view/held-things`, `view/weapon-hand` | 1 | 10 fail with the same names, so they fail on the base too |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx eslint` on the changed files | 0 | |
| `npx prettier --check` on the changed files | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 over a threshold |
| Probe of `checkAction` and `checkJoinedCondition` with crafted input: `node review-9-probe.mjs <root of a built checkout>` (beside this report) | 0 | as under "Checked and found correct" |

Not run: `tests/quality` (besides the size rules), `tests/invariants`, `tests/browser`, `tests/deploy`, `tests/agent_workflow`, `check_instructions.py` (no instruction file is in the range), the full gate. The full gate is the cycle's own run.

## Reaches beyond the dispatch

- `guidelines/testing.md`, whole: tests change in the range.
- Decisions D-998 and D-121 (rows 10 of the plan), D-988, D-989, D-995: to judge reveals, suggestions and the new `decision:` line.
- `plan.md`, only the *Change* lines and searches for file and symbol names of later slices: to see whether `rule-faults.ts` and `saved-game.ts` have an owner.
- Code beside the diff: `program.ts`, `program-check.ts`, `action-targets.ts`, `rule-faults.ts`, `saved-game.ts`, `run.ts`, `landing.ts`, `revealing-events.ts`, `scene-actions.ts`, `credit-lines.ts`, `movements.ts`, `movements-doings.ts`.

No row of the plan's tables named in the handoff lacked its words.

## Working copies

`.runs/review-9/` held a worktree of 52b8a13e (`head`), a worktree of cf0dc399 (`base`), scripts and logs. Both worktrees were removed with `git worktree remove --force` and `git worktree prune`, then the directory was removed. The probe is kept as `reports/review-9-probe.mjs`. The reviewed worktree was not changed.

## Unread material:

none

## Searches not found or unclear:

none
