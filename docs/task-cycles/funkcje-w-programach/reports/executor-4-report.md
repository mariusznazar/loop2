# Report: executor of Slice 4

**Status:** done with concerns (the concerns: readers of a use outside this slice's *Change*, and one reading of the plan on a use whose condition holds a gone part; both below)

## Commits and files

- `69a352137` feat: read the rules of functions wherever a program's rules are read
- `b97ce3007` test: read a use whose condition is a list

| File (from `8458ed089`) | Added | Removed |
|---|---|---|
| `src/browser/sim/program-functions.ts` | 74 | 1 |
| `src/browser/sim/judging-record.ts` | 13 | 2 |
| `src/browser/sim/fault-marks.ts` | 11 | 5 |
| `src/browser/sim/loop.ts` | 6 | 3 |
| `src/browser/sim/pick-reading.ts` | 5 | 2 |
| `src/browser/sim/run-readouts.ts` | 5 | 2 |
| `src/browser/sim/judging.ts` | 3 | 2 |
| `tests/sim/program-functions-reading.test.mjs` (new) | 244 | 0 |
| `tests/sim/program-functions.test.mjs` (outside the plan's *Change*; the handoff sent me there) | 3 | 0 |

New exports of `program-functions.ts`: `useJudgement(user, expanded, judgement): RuleJudgement`, `useCount(counts, user): number`, `plainProgram(program, functions): Program`.

## Checks

Written first and seen failing: `node --test tests/sim/program-functions-reading.test.mjs tests/sim/program-functions.test.mjs` on stubs of `useJudgement`/`useCount`, exit 1, 8 of the new tests failing on assertions. Two new tests passed on that run:
- "a judging plays ..." passed because every seed died of cold whatever the program did. I rewrote it (a kick on `forestDeep`, with a precondition on creature damage) and saw it fail before the code: `node --test --test-name-pattern="judging plays" ...`, exit 1.
- "a program without functions keeps the fingerprint" holds today's behaviour and was not seen failing.

The list-condition case of `b97ce3007` was added after the code and was not seen failing.

Failures on the way, all from my own tests or code, fixed before the commits:
- first run of the eight-file set: exit 1, 1 failed (my test expected „Potem” to name an exploring rule; I made that rule wander);
- `foundation_check.py`: exit 1, two wrong quotations in my `decision:` lines;
- `npx eslint`: exit 1, five needless `!`.

Results:
- `npm run build` (through heavy.py): exit 0.
- the eight files of the first Checks command: exit 0, 247 pass.
- the nine files of the second Checks command: exit 0, 174 pass. It ran before the removal of the `!` assertions (types only) and was not repeated; reading, program-functions, import-cycles, pick-reading and fault-marks were repeated after it, exit 0, 55 pass.
- `test_function_and_file_size.py`: exit 0.
- `foundation_check.py`: exit 0, 0 errors.
- `npx eslint` on `src/browser/sim` and the two test files: exit 0; `prettier --check`: clean.
- `sweep`, every reference program (63), seeds 1-500, base `8458ed089` and the change at `69a352137`: all ran, `cmp` of the 63 pairs found 0 different. Each side ran in under 15 minutes (not timed exactly), one thread each, side by side. The flags were generated from the data by `reports/executor-4-sweeps.mjs` (kept beside this report). `b97ce3007` changes a test only.
- Full gate and whole test directories: not run (handoff).

## Own-work check

Requirement: a mark stands by the number of the inner rule and is judged with the condition of the use, also where `judgedNow` judges it anew (the readers most likely to be missed). Check: the mark test (begun at 0, standing after the count, beside the copy and beside the saved program), and a break: `fault-marks.ts` put back to the base, `npm run build`, the two program-function test files. The mark test failed (27 pass, 1 fail); restored, 28 pass.

That break also showed that **the marks I added to the pair test compare nothing**: the pair test passed with the old `fault-marks.ts`, its scenarios evidently giving no mark that tells the two apart. So the invariant test `program-functions-as-rules` does not guard the marks; the new mark test does. The pair test's assertion was not seen failing.

## Walk

Alters no behaviour a player sees, on what I read: nothing in the view makes a function or a use of one (its `isFunctionUse` places only read), so no player can reach these paths yet. No browser walk.

## Concerns and notes for later slices

1. **A use whose own condition holds a gone part** reads from `useJudgement` as `unmet` with no reason (the plan's "the condition of the use does not hold"), while a plain rule of that kind shows amber with „nie działa w tej wersji: {name}” (D-310). The slice that draws the collapsed row can take `goneRuleReason` of the using rule first, as `rule-row.tsx` does for its own words. `program-functions.ts` cannot import `gone-parts.ts`, which imports it. A use condition outside the repertoire that does not hold reads `unmet` in the same way.
2. **The send card does not read functions.** `unusableRules` (`src/browser/sim/unusable-rules.ts:116`, called from `view/send-card.tsx:276` and `view/maps-phone-bar.tsx:62`) gets the program as written. Item 13 and D-1141 ask for the rules of functions there. Not in my *Change*.
3. **The view looks rules up by the numbers of the written program**, while the judging now holds composed ones: `view/rule-row.tsx:432` (a use row has no bar), `view/rule-panel.tsx:604` (no condition marks for a use rule), `view/tutorial-moments.ts:53` (`amberRules` no longer counts a use that cannot start), `view/rule-fault.tsx` (no mark beside a use row), `view/run-screen-state.ts:202` (`readPick` rows carry composed numbers, which no row of the list has), `view/now-rows.tsx:114` and `view/rule-list.tsx:153` („Teraz”, „Potem” and their plaques get a composed number, so no rule number, click or plaque for a rule of a function). None crashes by reading the code; not run.
4. An earning loop's stored program can hold a condition one joining deeper than a player may write (Slice 13, as the handoff says).
5. Camp waiting and the camp pick already read the expanded program (`campProgramFor`); I changed neither.

## Choices

- `useJudgement` needs no separate look at the use's condition: a holding joined condition implies it holds, and its not holding and no rule's holding read the same (`unmet`, answer 5). Rejected: passing the run and judging the use's condition again. Cost if wrong: concern 1.
- `plainProgram` keeps the numbers of the plain rules and gives the rules of functions new ones from `nextRuleId`. Rejected: renumbering every rule. Cost if wrong: small, nothing outside the loop reads these numbers.
- The new reading returns `RuleJudgement` of `program.ts` (a type import only, so no import cycle).

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: the method file requires it.
- `src/browser/AGENTS.md`: the repository's instruction for work there.
- `game.ts`, `program.ts`, `gone-parts.ts`, `now-next.ts`, `camp-pick.ts`, `waited-things.ts`, `unusable-rules.ts`, the view files above: passages, to see which numbers the readers get and who else reads a program's rules.
- `tests/sim/program-functions.test.mjs`: to add the marks, as the handoff asks.
- `foundations/decisions.md` D-292 (in the handoff's list) for the exact sentence quoted in a test.

## Working copies

`.runs/executor-4/` of the worktree: `base/` (detached worktree of `8458ed089` with `.the-way` and `npm ci`), `sweeps.mjs`, two one-off probes, logs and sweep results. All removed (`git worktree remove --force`, `git worktree prune`, the directory deleted); `sweeps.mjs` copied to `reports/executor-4-sweeps.mjs`.

## Other places that state what changed

Searched with `rg -U` over tracked files outside `.the-way` and `foundations`: "content of the program", "frozen program", "fingerprint of (its|the program's|a program's) content", "fingerprint of a program".
- `src/browser/sim/types.ts:808` (the `EarningLoop` comment: "the content of the program taken at its start"), outside my *Change*, named only: still true, silent on the functions written in.
- `src/browser/sim/judging-record.ts:40,70,112`: still true; the new `judgedFingerprint` says what "content" covers.
- The `decision:` lines of D-241 and D-441 in `tests/sim/`: quotations, left.
- Changed in my files: the doc comments of `RuleSigns`, `readPick`, `judgedNow`, `startLoop`, `judgeOnSeeds` and the head of `program-functions.ts`.
- Repeats of code: none taken over.

## Unread material

`plan.md`: not opened. `task.md`: lines 25-64. `.claude/skills/loop2-balance/SKILL.md`: the section named. Of the handoff's foundation entries, D-439, D-442, D-334 and D-335 I read after the code was committed (the first printing of the entries was cut); they ask nothing the code does not give, beside concern 3.

## Searches not found or unclear

None.
