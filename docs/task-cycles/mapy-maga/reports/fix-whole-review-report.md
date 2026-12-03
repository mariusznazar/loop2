PASS 3f415df7

# Review of the fix — findings of the review of the whole change, task mapy-maga

Range `31272157..3f415df7`, five commits (`d68d784f`, `4a65de58`, `ba51cdf2`, `61661d4b`, `3f415df7`);
`git rev-parse HEAD` in the reviewed worktree is `3f415df705dda36ea78b74c78ab2c162422eddba`, the head given.
Bounded by `reports/whole-findings.md` (I-1 and the Minor findings M-1 to M-7) and the orchestrator's
answer on I-1 there (the smallest measured cut: cooldown 29, streak 196). Method: `.the-way/task-cycle/review/SKILL.md`
with `fix.md`.

## Findings of the findings file

**I-1 — fixed.** `src/browser/sim/data/maps.ts`: Pustkowie `solving: { streak: 196 }`, its `solvingText` „196 minut …” and `goalText` „Trzy godziny i szesnaście minut …”; Martwa strefa `cooldownMinutes: 29` at `chancePerMinute: 0.03`. These are the dominating values the finding named. The fix's full measurement (`reports/fix-whole-progression.md`, build of `ba51cdf2`) gives both maps „can be solved” and „harder than the opener” (Pustkowie 0.2 % against Las 99.4 %, Martwa strefa 5.4 % with the jar's character against the jar's 6.4 %), Las — matecznik solved by no program, and the other maps' rows as at `31272157`. I took the measurement as the record and did not rerun it (about 27 minutes a full run). The seed change of the walk-end case of `tests/sim/saved-game-suppression.test.mjs` (Pustkowie now with „Wprawny krok” and seed 10, Martwa strefa seed 176) changes no assertion; its cause lies in the data: with a streak of 196 every completion falls off the five-minute grid on which the test program's activities end, as the fix report shows.

**M-1 — fixed.** `guidelines/coding-saved-game.md` gives `characterFirst` true only with „Rozbłysk” in a skill the map does not suppress, and a paragraph on what the load refuses on a suppressing map. That paragraph agrees with `saved-game.ts`: Otulina, an activity no pick starts, „Dorzuć”, the turns, the flight, the fires, the record's minutes and the practice, judged by `suppressedPair`. The row of `saved-game.ts` in `guidelines/testing.md` names the five cases of `tests/sim/saved-game-suppression.test.mjs`. I checked each name against the file, word for word, and the walk-end rule is there too. `guidelines/styleguide-browser-view.md` „Odbiera” names the lines „gasi:”. The *Verification* of D-120, D-289, D-308, D-310, D-327, D-468 and D-477 now names in `tests:` what the tests hold, and keeps a pair only for parts no test holds. I found no part of a binding sentence left with neither a test nor a pair (WAY-419). D-477's new pair covers the one-level depth; D-327's lines „gasi:” are held by `tests/view/map-lines.test.mjs` (names from the data, order, warning, also on a map with no cap).

**M-2 — fixed.** `maps.ts:410-414`: the comment now says Pustkowie differs from the predecessor's map in two numbers, no stone and the shorter streak.

**M-3 — fixed.** Both copies of `loop2-balance/SKILL.md` give the naming of the thing in the request's tables „Where the task of a wall asks for it”, as an exception for those tables alone. The copies are identical.

**M-4 — fixed; the contested part is kept as withdrawn.** D-289 gains a binding sentence, „An action of a character skill that the map of the map run suppresses and that has no target to point at stands greyed with „nie znasz jeszcze celu”, not with „wygaszone na tej mapie””. This is what `actionPick` does. The new case of `tests/view/suppressed-pick.test.mjs` („Wyczuj” with no resource known against „Otul”) holds it, and the fix shows the case fails with the two checks swapped. The author contests „Zapal — patyk” as a reachable case, with evidence: `lightItem` has no item target, so `actionPick` asks it for no target. I accept that: the order is reachable for „Wyczuj” alone, and my finding was wrong in that example.

**M-5 — fixed.** `outsideReason` (`src/browser/sim/understanding.ts:356-371`) asks the branch and the suppression only inside `if (ruleInRepertoire(known, rule))` and ends in one return that the undiscovered cases reach. No line that nothing reaches is left. StrykerJS still lets `if (true)` at 367:9 survive, since a known rule outside the repertoire that is neither a branch nor suppressed cannot arise with one archetype that teaches every action. The mutant is equivalent on today's data, not a dead line.

**M-6 — remains; contest accepted, withdrawn.** `src/browser/view/program-editor.ts` is unchanged and below the threshold; the size test passes. The author is right that the rule of size asks for a move only before a change adds to a file over a threshold, and a move now is no requirement of the task. It goes to the request's list, as the author says.

**M-7 — fixed.** `suppressedPair` moved from `saved-game.ts` to `understanding.ts` and is exported. `suppressedActionOn` is now true only where every pair of the kind is suppressed, and `outsideReason` judges the rule's own pair by `suppressedPair`. The reasons and the load share one judgement. The new case of `tests/sim/suppression-reasons.test.mjs` (a second grower of „Iskra”, not suppressed) fails on the verb-based judgement and passes now (the fix's run, exit 1 then 0).

Trust boundary `src/browser/sim/saved-game.ts`: the fix moves the function only. Its body is unchanged, and its parameter widens to `MapId | undefined`, where every caller of the load passes a map read from the data. No new value of a document is read. All five saved-game test files pass at the head, the hostile-value sweeps among them.

## Found in the fix diff

### Critical

none

### Important

none

### Minor

**N-1. The new case of M-7 changes the game's data in place.** `tests/sim/suppression-reasons.test.mjs:104-114` pushes `{ action: "spark" }` into `SKILLS.kicking.grownBy` of the built module and pops it in `finally`. `guidelines/testing.md`, recipe of the unit test, *Data*: „Każdy przypadek ma własne dane, które zmienia; wspólne tylko niemodyfikowane dane”. It is safe as written: node runs the file's cases one after another and `finally` restores the data, so no other case sees the change. But a later case added to that file that runs concurrently, or a thrown error before `push` returns, would see shared data altered. A grower laid by a copy of the data, or an overlay as the instrument's tests do, would keep the data unshared. Within the fix; blocks nothing.

**N-2. „every pair suppressed” in `suppressedActionOn` has no test for a kind with item targets.** StrykerJS: `every` → `some` at `src/browser/sim/understanding.ts:123:10` survives. The new case lays its second grower on „Iskra”, which takes no item. On today's data no kind with targets has pairs split between a suppressed and an open skill, so the mutant is equivalent today. A later item of such a kind would not be caught. Within the fix; blocks nothing.

## Declined to judge

- The comparison of Las — jar was not measured again by the fix. The author reasons that Martwa strefa is no candidate of it, and that Pustkowie, a widened candidate, completes neither row's list and gets no fed attempt, its best program taking nothing. The jar's own rows in the new main measurement are identical. I did not verify the comparison's rows by a run of my own (about 30 minutes); the reasoning holds as far as I followed `stockFor`.
- The comparison of Martwa strefa still comes out worse with the thing (P29 0.2 % against P9 5.4 %). This is the stop of *To do* 5 (Q6), not a fault of the code. The hunger of P29 (124 of 500 runs) stays the question for the human that my first review gave under *Declined to judge*.

## Checks

| Check | Where | Exit | Result |
|---|---|---|---|
| `npm test -- <file>` for `tests/sim/suppression.test.mjs`, `suppression-effects`, `suppression-reasons`, `saved-game-suppression`, `saved-game`, `saved-game-spells`, `saved-game-spells-cast`, `saved-game-pieces`, `data`, `discovery`, `rule-signs`; `tests/view/suppressed-pick.test.mjs`, `program-editor`, `map-lines`, `maps-screen`; `tests/balance/agreement.test.mjs` | reviewed worktree, head | 0 each | pass 10, 11, 10, 5, 60, 16, 3, 14, 61, 52, 40, 5, 64, 18, 53, 20; fail 0 each |
| `npm test -- tests/quality/test_function_and_file_size.py`, `test_mutation_test_selection.py`, `tests/agent_workflow/test_loop2_balance_skill.py` | reviewed worktree, head | 0 each | OK |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree, head | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree, head | 0 | 0 error, 0 warn, 120 info |
| `git diff --no-index --exit-code` of the two copies of `loop2-balance/SKILL.md` | reviewed worktree | 0 | identical |
| StrykerJS, `--mutate "src/browser/sim/understanding.ts:95-124,src/browser/sim/understanding.ts:356-371"` | worktree of the head | 0 | score 91.67 %. Survived: 123:10 `every`→`some` (N-2) and 367:9 `if (true)` (equivalent, see M-5). 130 s. Output kept as `reports/fix-whole-review-stryker.txt` |

Not run: the full gate (`npm test` without a file), by the rule of this session; the balance measurements (the fix's records are taken as claims); StrykerJS on `saved-game.ts` (the fix only moves a function out of it); a browser walk (the fix's screen check of the two cards is taken as a claim).

## Reaches beyond the dispatch

- `tests/sim/saved-game-suppression.test.mjs`, the names of its cases, against the new row of `guidelines/testing.md`.
- `src/browser/sim/understanding.ts:95-124, 356-371` at the head, beyond the diff hunks.

## Working copies

- `.runs\review-whole\head`: detached worktree of `3f415df7`, `node_modules` a junction to the worktree's own, for StrykerJS.
- `.runs\review-whole\`: the diffs, the runner of the focused tests and logs.

The junction was removed first with `rmdir` (the shared `node_modules` checked present after). The worktree was removed with `git worktree remove --force`, then `git worktree prune`, and the directory `.runs\review-whole` deleted by its full path. No remainder. Kept: `reports/fix-whole-review-stryker.txt`. The reviewed worktree is clean at `3f415df7`. No background work of mine is left running.

## Unread material

- The fix's measurement records (`fix-whole-progression.md`, `fix-whole-cmp-*.md`, `fix-whole-runs.txt`, `fix-whole-club.txt`, `fix-whole-test-runs.txt`, `fix-whole-probe-output.txt`): not opened. I read their tables as the fix report copies them.
- The decisions whose *Verification* the fix rewrote were read in the word diff of the change, not whole again; their binding sentences are unchanged but for D-289's new sentence, read whole.

## Searches not found or unclear

- The comparison of Las — jar at the fix's numbers: no record, since the fix did not run it (see *Declined to judge*).
