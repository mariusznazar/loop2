# Slice 6 — report of the executor

**Status:** done

## Commit and files

`9e2ff63d` — docs: :memo: say when the quick measurement of progression suffices and who makes the full one

| File | Lines (added / removed, from `git show --stat`: changed) |
|---|---|
| `.claude/skills/loop2-balance/SKILL.md` | 206 changed |
| `.agents/skills/loop2-balance/SKILL.md` | 206 changed, byte for byte equal to the other |
| `AGENTS.md` | 1 / 1 |
| `guidelines/coding-simulation-module.md` | 4 changed |

Total: 314 insertions, 104 deletions.

## The measurements (run by the orchestrator, not by me)

The handoff gives the numbers; the files are in `.runs/orch/m/`. I read the five `*-time.txt` files and the logs' heads and saved line, and they agree with the handoff. I ran no measurement. Instrument before: 11488 s of processor time; quick without records: 5835 s (51 %), so the 60 % is met and the texts were written.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` (3 tests OK) | 0 |
| `python -B -m unittest tests.agent_workflow.test_loop2_balance_skill`, after the last edit (3 tests OK) | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` (0 error, 0 warn) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `cmp` of the two copies of the skill | 0 |
| the search of the plan's *Checks*, read match by match | below |

A first run of `check_instructions.py` gave exit 0 with 2 warnings (`last-best.json` in backticks read as a dead path); the backticks were removed.

Not run: the full gate (forbidden here).

## Own-work check

Requirement most likely to be missed: the skill states what the instrument really prints and that the quick rows stand in the full ones. Checks:
- every non-empty line of `.runs/orch/m/quick.txt` (67) stands to the character in `.runs/orch/m/full.txt`: 0 missing;
- the saved-results line quoted in the skill is the one of `saved-again-log.txt`, numbers included;
- `git rev-parse --path-format=absolute --git-common-dir` from the worktree prints `<main checkout>/.git`, so the skill's way to the main checkout reaches `<main checkout>/.runs/pomiary/full`, where the kept file stands;
- no text says that stock runs are cut short.

The commands quoted in the skill with `--saved` and `--full` were not run (they are measurements).

## Walk

The slice alters no behaviour a user sees in the running product: it changes instruction files only.

## Other places that state what changed

Searched: the plan's `full\s+(`progression`\s+)?(measurement|run)|pełn\w+\s+pomiar` over `git ls-files` without `.the-way`; `progression`, `need a full`, `measurement before` in README, guidelines, `AGENTS.md`, `scripts`; `need a full|measurement before the merge` in `foundations`, `tests`, `balance`.

- Changed: the skill (both copies): the commands table, flags, the description of `progression`, the first table, the wall comparison ("in the first table's measurement ... no map run of its own" held only for the full one), the rung check, the section on changes that need a measurement, threads, where results go, timing; `AGENTS.md`; `guidelines/coding-simulation-module.md`.
- Left, correct as they stand: `balance/cli.mjs:158`, `balance/progression.mjs`, `balance/fingerprint.mjs:428`, the tests of `tests/balance/` (all mean `--full`); `tests/balance/check-map.test.mjs:26`, `tests/startup.test.mjs:22`, `README.md:93` (another "full run"); `foundations/decisions.md` (D-980, D-981 state the new rule; rationales are records).

No code was taken over, so no repeat.

## Choices

- The section "Changes that need a full measurement before the merge" is renamed "Changes that need a measurement before the merge", and its two references follow. Rejected: keeping the title the task quotes, which would state the old rule. Cost if wrong: a rename.
- The rules stand in full in the skill; `AGENTS.md` holds what a session needs without reading it (the quick one suffices; who makes the full one; no project closed without it) and points to the skill. The comparison and its consequences are by pointer there. Rejected: repeating item 7 of *To do* whole in the main file.
- "A merge that needs a measurement" (the night trigger) is read as: a change of the skill's section and a new rung.
- A rebuild compares the two full results in everything above the two fingerprint lines, since the fingerprints of the game differ once code moved.
- "Timing" drops the old pair of full runs on 4 threads; the older times that remain (`sweep`, `check-map`, narrowed runs) are labelled as taken on an instrument that played every program.
- "The day's advisor (`doradca dnia`)" is named as a skill of the author's outside the repository.

## Observations

- The full measurement takes 34 min 45 s here, more than the 30 minutes after which an agent of a cycle stops a run (method, section 3); a rebuild needs two such runs, so an agent making one cannot finish them under that rule.
- `.runs/pomiary/saved/` of the main checkout is not filled: the orchestrator's records are in `.runs/orch/saved` of the worktree.

## Reaches beyond the handoff

- `balance/progression-text.mjs`, parts of `balance/fingerprint.mjs`, `balance/lines.mjs`, `tests/balance/fingerprint.test.mjs`: to state the printed lines and the one test behind "what the fingerprint cannot cover".
- `tests/agent_workflow/test_loop2_balance_skill.py`, `guidelines/coding-balance-instrument.md` (grep; its table already holds the new files).
- `the author's private notes` `scripts.md`, `git.md`, `knowledge_artifacts.md`, the author's rules.

## Working copies

`.runs/slice-6/` (three small edit scripts and the outputs of two checks): removed. No worktree made. `.runs/orch/` is the orchestrator's and was left.

## Unread material

- `.the-way/product-guidelines/coding/SKILL.md`, `.the-way/instruction-files/` files and `guidelines/coding.md`: read whole.
- `foundations/part_map.md:131-161`: read. Named decisions D-429, D-483, D-980, D-981 and the fact `esbuild-metafile-inputs`: read.
- `.runs/task-cycles/krotszy-pomiar-map/spec.md`, `task.md`, `balance/cli.mjs`, `measure.py`: read whole.

No passage the dispatch names was left unread.

## Searches not found or unclear

none
