PASS 78e6d5dc8cc5cd971239e46033695bd199f504d8

# Review of the return step, 0eedfad9..78e6d5dc

## Critical

None.

## Important

None.

## Minor

1. `foundations/decisions.md:1372`, D-94, *Rejected* — "the default limit of 5 minutes for the initial test run — the run ends before any mutant is tried" stands as a way that was weighed. The sentence it belongs to is the cycle's own (the return report marks it so), and no row of *Settlements to record* and no *Not chosen* of the task holds that way. `.the-way/elements/decisions/template.md` (WAY-428) asks there for a line saying that what was weighed for it is `unknown`; a way the writer derives never enters the field (WAY-134). D-951, D-77 and D-406 of this change already use that line. Why it matters: a reader takes it for an alternative a human weighed. The content is true and the reason also stands in *Rationale*, so nobody is led to a wrong act: form, Minor (WAY-364). Proposed: "for the limit of the initial test run, unknown".
2. `foundations/decisions.md:1371`, D-94, *Rationale* — "under the limit of 60 minutes that run took 13 minutes at 2 processes" reads as if two processes shared the initial run. They do not: `DryRunExecutor.execute` of StrykerJS 10.0.0 schedules one item, `of(0)`, on the pool, so one runner makes the whole initial run whatever `concurrency` is, and the fact `stryker-initial-test-run` of this same commit says its files run one after another. The 2 is the `concurrency` of the tool's run (`.runs/stryker/mutation.json`, `config.concurrency`: 2). Why it matters: a reader may expect a higher `concurrency` to shorten the 13 minutes. Proposed: drop "at 2 processes", as `guidelines/testing.md` does.

## Compared and found right

- D-94's new clause agrees with `stryker.config.json` (`dryRunTimeoutMinutes: 60`) and with `guidelines/testing.md`, section "Mutation testing".
- The fact `stryker-initial-test-run`: all four passages stand at the cited commit, whose `packages/core/package.json` gives version 10.0.0; markup and whitespace collapsed as the template gives. The sentence says no more than they do, and D-94 names the fact in *Based on*.
- "whatever the range": the dry run takes every file of `tap.testFiles`; the range only chooses mutants.
- D-951 (row 3) holds the whole row: several processes, the small default, the setting, the reason and the way not chosen. It agrees with `INVARIANT_PROCESSES`, `PROCESSES_VARIABLE` and `DOCKER_CALL` in `scripts/test.py`.
- D-83, D-406, D-390 and D-562, and D-77, D-95, D-405, D-413 with the invariants `gate-parts`, `gate-docker-start-waits-once` and `balance-instrument-threads`: no sentence the change made false was found.
- The added violating example of D-94 covers a clause no test holds, as the template allows.
- Changed invariant tests: none in the range.
- To do 6: the JSON report on disk shows a finished run on `src/browser/sim/map-card.ts:29-31` with the project's configuration, 3 mutants, all killed.
- Author's walk "none": agrees, since only foundation text changes.

## Declined to judge

- The time of the full `progression` measurement in the section "Timing" of both copies of `loop2-balance/SKILL.md` (To do 7): not written yet. The return report names it as open until the orchestrator's pair of measurements. It is still owed by this request before it is complete; this PASS does not cover it.
- The gain of To do 3 and the times on GitHub: acceptance measurements of the cycle, not of this commit.
- The code of the earlier commits: covered by the review of the whole change and of its fix.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` | 1 test, OK |
| The cited StrykerJS sources, fetched with `curl` and compared by eye | the passages stand there |
| `.runs/stryker/mutation.json`, read with a one-line script | concurrency 2, limit 60, 3 of 3 mutants killed |
| `git grep` for "dryRun", "initial test run", "first test run", "60 minutes", "stryker", "mutation test", "INVARIANT_PROCESSES", "same time" | no other place contradicts the change |

Unverified: the 13 minutes, and that the run ended at the default limit. They are the author's measurements; repeating them is a long heavy run while a time measurement runs on this computer. The full gate was not run, as the handoff says.

No check ran longer than 15 minutes.

- **Reach beyond the dispatch:** D-77, D-95, D-405, D-413 and the three invariants named above (named by the return report, compared with the code); `guidelines/testing.md`, section "Mutation testing" (states the same limit); `scripts/test.py` and `README.md` (to compare D-951); the templates of decisions and environment facts and `return_step.md` of the pinned the-way (form of the entries); the StrykerJS sources on GitHub, read only.
- **Working copies:** `.runs/review-return/` was made, stayed empty and is removed; no worktree or clone.
- **Unread material:** of the task, the sections *Decisions in play* and *Settlements to record* in part, and *Acceptance criteria* to *Context* whole; of the return report, nothing left unread; of the entries it names, D-199, D-429, D-448, D-483 and D-950, the invariants `focused-test-execution` and `mutation-test-selection` beyond its sentence, and the part map were not read whole.
- **Searches not found or unclear:** none
