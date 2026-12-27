PASS 40efdc895ce4283f0124b11cd129fded62b6b9d3

Review of the return step, range `265c3a33..40efdc89`: one commit, three foundation files, 8 lines added and 2 removed.

## Findings

- Critical: none
- Important: none
- Minor: none

What was compared:

- `glob-pattern-negation` (`foundations/environment_facts.md`): the passage stands word for word in the cited README, section Glob Primer. The cited commit is the one tag v13.0.6 points to, and 13.0.6 is the version locked and installed. The TAP runner has no copy of glob of its own, so this is the glob it uses. The sentence says no more than the passage, and an invariant names the fact.
- *Rests on* of `mutation-test-selection`: the meaning of `!(…)` decides whether the one pattern takes in every file but `rules.test.mjs`, so the link is due under WAY-73. The order and form are right.
- *Verification* of D-94: I went through each part of the binding sentences. The selection of tests is held by the invariant, whose test I opened: it compares `tap.testFiles` with exactly the one pattern. Every other part (use for simulation without a type-checking plugin, who runs it on what and with which ranges, the 60-minute limit, when the run is left out, when browser-view joins) is named as unchecked, in the form of the template. The pair of examples is kept. This meets WAY-419.
- Against the task: the facts and entries agree with *Decisions in play* and row 1 of *Settlements to record*. The new fact is an addition no row asks for; the environment-fact template requires the return step to write such a source, and the author's report marks it `the cycle's`, so it has to be put before the human in the request.

## Declined to judge

none

## Checks

- `git rev-parse HEAD`: the given head. `.the-way` stands at its pinned commit `bc3ad67e`.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B tests/quality/test_mutation_test_selection.py`: exit 0, 1 test.
- `git diff --check 265c3a33 HEAD`: no output.
- `curl` of the cited README and `git ls-remote` of node-glob's tag v13.0.6: passage and commit confirmed.
- Probe with `node --input-type=module -e`, read-only: `findTestyLookingFiles(['tests/sim/!(rules).test.mjs'])` from the installed TAP runner, compared with the listing of `tests/sim/`. 203 files from each, the same set; `rules.test.mjs` exists and is left out; no test file lies in a subdirectory.
- Search repeated with `rules\.test|lists every|testFiles|ręczn.*list|Lista plików` over tracked files, without `docs/task-cycles` and `package-lock.json`: no place still states the old list.
- Not run: the full gate and larger test batches, as the handoff gives; StrykerJS itself, since this range changes no code or configuration. The `--dryRunOnly` run of the task's point 5 is therefore not verified here.

## Reach beyond the dispatch

- `stryker.config.json`, `tests/quality/test_mutation_test_selection.py`, `package-lock.json` (glob and TAP runner): to compare the entries with the code.
- `guidelines/testing.md`, lines 320-345 and 445-460: to see that it agrees with the entries.
- Templates of decisions, invariants and environment facts in `.the-way/elements/`: form of the three entries.
- Environment facts `stryker-initial-test-run` and `stryker-simulation-execution`: the others D-94 rests on.

## Working copies

None made.

## Unread material

none

## Searches not found or unclear

none
