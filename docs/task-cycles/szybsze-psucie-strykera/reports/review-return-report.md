PASS 6bb1ac9c69ec1ab8c8ca2af18e052e01f016551d

Review of the return step, range 8e5230b5..6bb1ac9c (one commit, foundation text alone: the new fact `stryker-mutant-first-failure` and its name in *Based on* of D-94).

## Findings

- Critical: none.
- Important: none.
- Minor: none.

## What was judged

- **The fact is true and quoted word for word.** Both passages stand in `TapTestRunner.run` at the cited commit cb3bd8fe, whitespace collapsed as the template gives. The installed package, version 10.0.0, holds the same loop and the same `break`. The sentence says no more than the code: `mutantRun` passes `disableBail` on and goes through this loop.
- **D-94 rests on it.** Its *Rationale* says that the first file that fails ends the trial, and so the order stays. The configuration does not set `disableBail`, so the condition of the fact holds. The other facts in *Based on* still carry a sentence of the entry.
- **D-94 against the code.** `scripts/stryker/parallel-tap-runner.mjs` takes `concurrency` files at once in the initial run only and leaves a mutant's run to the package. The range alters no binding sentence. The tests named by the author for the two sentences of the paragraph carry the lines `decision: D-94` and hold them: the first fails with fewer or more files at once, the second compares outcomes and tests in order with the package's runner.
- **Entries left unchanged.** D-73, D-206, D-413 and D-950, read whole here, stay true after the change; so do `mutation-test-selection` and the other StrykerJS facts.
- **Other places.** The search by stryker, tap-runner, mutation test, carried-fields, one after another and bail over the foundation, guidelines, README, AGENTS.md, `.claude`, `.github` and `package.json` found no place that states the old behaviour as today's.
- **Facts the author left unwritten** (time limit formula, end of the process tree, `NODE_TEST_CONTEXT`): no decision or invariant rests on them, so none is due.
- **Form.** The entry has the template's form, and its identifier names the subject. No changed invariant test, no reserved choice, no user interface in the range.

## Declined to judge

None.

## Checks

- `git rev-parse HEAD`: the given head; `.the-way` stands at the pinned commit; worktree clean.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings (exit code not captured, output piped).
- `node --test tests/mutation-test-runner.test.mjs`: 3 passed, 0 failed, 12.7 s (17 GB of memory free before it).
- The cited source fetched with `curl` and compared with the entry, and with the installed `tap-test-runner.js`.
- Not run: the full suite, as the handoff gives. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/environment-facts/template.md` whole and passages of `.the-way/elements/decisions/template.md`: the form of the entries.
- Invariant `mutation-test-selection`, the neighbouring StrykerJS facts, `guidelines/testing.md` "Mutation testing" (part): whether they agree with the new fact.
- `scripts/stryker/parallel-tap-runner.mjs`, `tests/mutation-test-runner.test.mjs`, `stryker.config.json`: what D-94 is compared with.

## Working copies

None made.

## Unread material

None of the dispatch.

## Searches not found or unclear

None.
