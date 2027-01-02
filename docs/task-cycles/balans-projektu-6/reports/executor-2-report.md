# Report of slice 2: the cook's mark in the data and a full measurement in groups

- **Status:** done with concerns (the proof on real maps is left to the orchestrator; see below)

## Commits

- `b1f23b1d5` on `task/balans-projektu-6` (base `0c71a964d`): feat: let a full progression measurement be narrowed to maps.
- `11d305b84` on the local branch `task/balans-projektu-6-states`, one commit above `b1f23b1d5`: the temporary states commit. It is not in the task branch and was not pushed.

## Files changed in `b1f23b1d5`

| File | Change |
|---|---|
| `balance/counted-programs.mjs` | `COOK` gone; `gives` reads the mark; comments |
| `balance/progression.mjs` | `quick.namedWhole`; `countingBy` counts the named maps whole; comments |
| `balance/cli.mjs` | `--full --maps` passes `quick`; help and comment |
| `src/browser/sim/data/archetypes.ts` | optional `ownMapsFeedNoOther`, set on the cook alone (+6) |
| `foundations/decisions.md` | D-980 Verification back to `none` (temporary note and examples removed) |
| `tests/balance/craftwork.test.mjs` | new test of the mark |
| `tests/balance/quick-progression.test.mjs` | new test of the narrowed full measurement, with two `decision:` lines of D-980 |
| `tests/balance/saved-progression.test.mjs` | `decision:` line of D-980 on two tests; one test name says `--full with --maps` |

Code lines (ESLint `max-lines`, blanks and comments skipped): `progression.mjs` 744 before, 751 after; `cli.mjs` 779 before, 785 after (threshold 800).

The states commit changes `balance/progression.mjs` only. Each line on stderr holds `mapId`, `listMapId`, `archetype`, `programId`, `withOpener`, `practiceIn` and `start` (`mapId, archetype, skills, gear, chest, chestPieces`). A replay is `runSeeds({ ...line.start, program: REFERENCE_PROGRAMS[line.programId], seeds })`.

## Proof runs for the orchestrator (not ordered, not run)

- `progression --full --maps slope,slopeHut,forestGlade` on the base `0c71a964d`, and the same on `b1f23b1d5`.
- What they have to show: two files equal to the character above their fingerprint lines. The base counts every map whole; the new commit counts the maps before the three in the quick way.
- If they differ, the task says the instrument change drops out and the full measurement goes in three groups by measuring character.

## Checks

Red runs, before the code:

- `npm test -- tests/balance/craftwork.test.mjs`: failed as expected in the new test (marks `[true,false,true,true]`, expected `[false,true,true,true]`).
- `npm test -- tests/balance/quick-progression.test.mjs`: 10 pass, 1 fail, the new test (`rows`: the maps were counted the quick way).
- `saved-progression`: not seen failing; the command already left no file and refused `--saved`. Only `decision:` lines and a test name changed there.

A failure after the code, caused by my own test:

- `npm test -- tests/balance/craftwork.test.mjs` failed once more (42 pass, 1 fail): the test expected the mage to take a cook's map, which the mage never does (first paragraph of D-982). I changed the recipients to the cook and the craftsman; then 43 pass.

Probes:

- Passing `read`/`write` through in the narrowed run (`openLines(quick)`) made the new quick-progression test fail; restored.
- A temporary log in `countingBy`, run as `--full --maps forest`, showed `forestEdge` counted quickly and `forest` whole, so the command does narrow; restored. No permanent test sees this through the command, because the output is the same by design.

Green, after the code (`npm test -- <file>`, each passed):

- `quick-progression` 11/11, `craftwork` 43/43, `saved-progression` 6/6, `progression-archetype` 15/15, `extraction-stock` 17/17
- `balance/threads` 13/13, `balance/fingerprint` 19/19, `balance/cli` 37/37, `sim/archetypes` 10/10
- `tests/quality/test_function_and_file_size.py` (through `heavy.py`): 2/2, exit 0
- `npx eslint balance src/browser/sim/data tests/balance`: exit 0
- `npx prettier --check balance src/browser/sim/data tests/balance`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0
- `rg -n 'COOK|"cook"' balance/counted-programs.mjs`: no match (exit 1)

Not run: the full test set (the cycle's); the other `tests/balance/progression*.test.mjs` files and the rest of `tests/balance`, which the *Checks* do not name.

`quick-progression` takes about 3 minutes; the new test about 15 s of it.

States commit: eslint and prettier on `progression.mjs` exit 0 (a first form with an unused `_program` failed eslint and was rewritten). `--maps forest --seeds 1-20` exit 0, 36 JSON lines. Replaying the lines gave at most 19 of 20 on `forest`, equal to the printed 95 %.

## Own-work check

Requirement most likely unmet: "the result of `--full --maps <list>` is the same to the character". The new test compares the rendered text with the whole full measurement on made-up maps, on 1 and 3 threads, and it passes. On the game's own maps it is not proven until the proof runs above.

## Walk (command in a terminal)

| Case | By what | Verdict |
|---|---|---|
| `--full --maps forest,forestDeep` prints every mage program on both named maps | `node balance/cli.mjs progression`, seeds 1-5, Windows | passed: 57 rows for each map, fingerprint lines under the result |
| `--full --maps forest --saved <dir>` is refused | same | passed: the refusal sentence, exit 1, no directory made |
| help says what `--maps` does to `--full` | `node balance/cli.mjs help` | passed |
| the narrowed result equals the base's on real maps | the proof runs | unchecked: left to the orchestrator |
| side observation | | none |

What I did not check: `--full --maps` with `--thing-program` or `--tuning-seeds` on the game's maps (the thing program is covered by the test on made-up maps; `--tuning-seeds` with the narrowed measurement by no test). With `--tuning-seeds`, the comparison with an opener outside the list counts that opener's runs through the named map's full counting (stopped early, as before), not through the quick lines; the result is the same by D-980.

## Choices

- Mark name `ownMapsFeedNoOther`. Rejected: a name tied to the cook. Cost if wrong: a rename.
- `gives` is "false only where a single marked archetype measures the map and it is not the asker". Rejected: "every measuring archetype is marked", which differs only with two marked archetypes; none exists.
- Library form: `quick.namedWhole` beside `count` and `keyOf`; `read` and `write` are ignored there, so the library holds the "no saved result" rule itself. Rejected: a separate top-level list of maps (a second source for `mapIds`). The narrowed result also carries `bestPrograms` and `numbers`, which the command does not print.
- D-980 Verification set back to `none`, as it stood before the foundation step. I read the decision skill's `SKILL.md` but not the files beside it, since the edit only removes the temporary note. The D-1030 note stays: no test holds it.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`: the method names them.
- `git show 97df8773c -- foundations/decisions.md`: what D-980 held before the foundation step.
- `tests/balance/saved-progression.test.mjs`, `progression-fixture.mjs`, `tests/quality/eslint-size-rules.mjs`, `test_function_and_file_size.py`, `scripts/test-node-file.mjs`: how the tests and the size rule run.

## Working copies

- `.runs/executor-2/` (a probe backup, logs, the replay script and the worktree `states` with its `npm ci`): removed; the worktree with `git worktree remove --force` and `git worktree prune`. The branch `task/balans-projektu-6-states` stays.

## Other places that state what changed

Searched the tracked files outside `.the-way` for "full measurement" / "pełny pomiar", "measured with the cook alone" and "maps of the cook".

Named, not changed (outside my *Change*; I expect a later slice of the plan holds them):

- `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`: sections "The quick and the full measurement" (about lines 577-660), "A measurement on GitHub" (about 711) and "The measurement at the end of a project" (about 833). They do not yet say that `--full` with `--maps` narrows the measurement.

## Unread material

`tests/balance/craftwork.test.mjs` is a file I changed and read only in part (lines 1-200 of about 890, and its test names). Everything else in the *Read* list was read as given.

## Searches not found or unclear

none
