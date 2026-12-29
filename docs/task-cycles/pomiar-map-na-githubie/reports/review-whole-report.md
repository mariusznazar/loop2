FAIL 6e92fb956cb739e412f05c17778089514f2d0ea1

Range: e78eadf3c96b3b6e0291d17e451b7b346a3617e7..6e92fb956cb739e412f05c17778089514f2d0ea1, whole change, one author, no spec and no plan.

## Critical

none

## Important

1. **The 15-minute rule closes the fallback for a day when GitHub does not work, and the author's report says a qualification stands there that does not** — `.claude/skills/loop2-balance/SKILL.md:590-591` (and the byte copy in `.agents/skills/loop2-balance/SKILL.md`). Blocking, within the task (To do 3.2). Slice: none (no plan).
   - What is wrong: line 585 sends a measurement to this computer "where GitHub does not work". Lines 590-591 then say, with no exception, "A measurement on this computer that runs longer than 15 minutes is stopped by the session and ordered on GitHub." On a day GitHub is down, a session that obeys both stops its run after 15 minutes and orders it on the service that does not work.
   - Why it matters: the local route is kept as the second way for that case, and there it cannot finish the usual measurement. The task's own figure for a short check of changed maps on this computer is up to 28 min 57 s, and the merge of a new or changed map waits for that check.
   - Evidence: `grep -n "GitHub works\|does not work"` on the skill gives line 585 alone, and `git log -S"where GitHub works"` finds no commit that ever held the words. The author's report lists under "Choices" the addition "'where GitHub works' on the 15-minute rule", so the author saw the gap and believes it closed.
   - The task's sentence has the same gap when read literally; that makes the defect mandated, not absent. Smallest fix: "... is stopped by the session and ordered on GitHub, where GitHub works."

## Minor

1. **A full measurement when GitHub is down has two answers** — `.claude/skills/loop2-balance/SKILL.md:585` and `:589`. "Counted on this computer where GitHub does not work" and "A full measurement always goes to GitHub" meet with no word on which wins. The author names it under "Concerns", the skill does not. Both sentences are the task's. Half a sentence, such as that the full one waits, would settle it. Within the task.
2. **Nothing says that an overlay file lying only on the computer cannot be used on GitHub** — `.claude/skills/loop2-balance/SKILL.md:603-605`. The field "takes the flags of `progression`, written as on the command line", and `--overlay` is one of them, while the skill's own overlay files stand under `.runs/`, which git ignores. Such an order fails on GitHub, after the setup, because the file is not there. The failure is loud, hence Minor. Within the task.
3. **Lines left unwrapped by the edits** — `.claude/skills/loop2-balance/SKILL.md`, the paragraph of `measurement.txt` in "A measurement on GitHub" and two lines of "A rebuild of the simulation" ("branch that stands on the base, ...", "where this computer runs the version GitHub ran; ..."). They run well past the width of the text around them. Within the task.

## Declined to judge

- Item 4 of the task (the trial, the comparison, the time in "Timing"): the handoff gives it to the orchestrator and says it is not yet in the range.
- Dividing a measurement between machines, moving saved results, speeding up the instrument: out of scope by the task.

## Task coverage

- 1, 1.1-1.4: met. Trigger `workflow_dispatch` alone, one text field, `ubuntu-24.04`, 360 minutes, `--jobs 4` unless typed, refusal of `--out` and `--saved` with a sentence, environment variable and argument list, `contents: read`, no secret, no concurrency group.
- 2: met. The result file is the instrument's own; `measurement.txt` holds the full commit, flags, time and standard error; a failure ends the step with the instrument's code and its message is in the log.
- 3.1, 3.3, 3.4, 3.5: met. 3.2: Important 1.
- Acceptance: no start on a pull request or a push, met in the file and held by a test. The temporary branch belongs to the trial.
- Settlement row 1: D-1023, agrees with the row and the code. Row 2: in the skill, see Important 1.
- Foundation entries: the invariant `measurement-workflow-input`, the two environment facts, the part map and the rows of `guidelines/testing.md` agree with the workflow. The archived pages of the two facts were not opened by me.
- Reserved choice: none taken; GitHub Actions is in use already and the task settles the machine.
- Code made to pass a test: none found.
- Author's own-work check fits the weakest place (the step with the real `npm`). Its open part, npm's `sh` path on Linux, I checked below. The judgment that no user-visible behaviour changes agrees with the diff.

## Trust boundary: crafted input

The workflow's script was run in a Linux container with the real npm 11.19.1 and git, a stand-in for the instrument behind an npm script of the same form (`... && node ...`), and no network. Twelve texts of the field: empty, `;`, `$(...)`, backticks, `&&`, `|`, quotes inside quotes, a line break inside a value, a trailing backslash, npm's own flags after `--`, `*`, `~`, `{a,b}`, `--ou\t`, `--saved=`. Every accepted text arrived as literal arguments of `progression`, no planted command ran, and the two forbidden flags were refused. Probe: `reports/review-whole-probe.py`.

Read in `balance/cli.mjs` (`parseArgs`): a flag joined by `=`, a doubled flag and a flag with no value are refused, so no other spelling reaches `--out` or `--saved`.

## Parts neither checked nor named

none. D-1023: "ordered by hand", "one machine counts a whole measurement" and "comes back as a file" are each held by a test with a `decision:` line, opened and read. The parts of the invariant are held by three tests with its `invariant:` line, opened and read. No existing decision or invariant was altered.

## Checks the product gives this review

- `guidelines/testing.md`, row of `.github/workflows/measure-progression.yml`, manual reading at every change of the file: run. No event but `workflow_dispatch`, no permission wider than reading, no secret, no `${{` in a script.
- `guidelines/testing.md`, "Mutation testing" (the reviewer of the whole change, where rules of the simulation change): not run, since the change touches no file of `simulation`.
- `guidelines/testing.md`, the source of each expected value and whether an assertion binds the implementation: run, no finding.
- `guidelines/coding.md`, "Comments": run on the workflow and the test, no finding.

## Structure of the code

`change_file_sizes.py`: workflow 96 lines (new), test 229 (new), skill 888 to 975 in each copy, `foundations/decisions.md` +13, `environment_facts.md` +12, `invariants.md` +10, `part_map.md` +2, `guidelines/testing.md` +3. The test of the rule of size was not run: the change touches no TypeScript or JavaScript, only YAML, Python and Markdown.

## Checks run

| Check | Result |
|---|---|
| `python -B -m unittest tests/agent_workflow/test_measure_workflow.py`, worktree of the head | exit 0, 12 tests |
| the same with ten breaks of the workflow, one at a time: exit code always 0; `--saved=x` let through; `contents: write`; a `push` trigger; another time limit; another upload folder; plain `split`; `--jobs 4` always added; mode `sweep`; a concurrency group | each break failed at least one test |
| `docker run --rm --network none ... node:24 python3 probe.py` | exit 0, see "Trust boundary" |
| `python -B -m unittest tests/agent_workflow/test_loop2_balance_skill.py` | exit 0, 3 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `cmp` of the two copies of the skill | identical |
| `gh api repos/actions/<name>/commits/<tag>` for the three actions | each commit is that of the release named beside it |
| `git grep` for "full measurement", "pełny pomiar", `--full`, `workflows/tests.yml` | no other place outside the skill says where a measurement is counted |
| `git grep "### D-1023" origin/main` after a fetch | the number is still free on `main` |

Not run: the full gate (forbidden by the handoff, CI runs it); Ruff on the new test (left to CI; the author reports exit 0); a run on GitHub (the orchestrator's trial). No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `balance/cli.mjs`, the flags and `parseArgs`: which spellings of a flag the instrument accepts.
- `.github/workflows/tests.yml` and the start of `tests/quality/test_ci_workflow.py`: the pattern the task names.
- `.the-way/elements/decisions/template.md`, lines on *Verification*: whether D-1023 has to name its tests (it must not).

## Working copies

- `.runs/review-whole/head`, a worktree of the head: removed and pruned.
- `.runs/review-whole/`, the index, a copy of the workflow and the probe: removed. The probe is kept as `reports/review-whole-probe.py`; it expects the workflow file at `orig.yml`.

## Unread material

- 7 decisions of the index read whole: D-413, D-429, D-483, D-950, D-980, D-981, D-1023. The index listed 21 in full and 61 by heading; I read its binding sentences and headings. None that bears on the change stayed unread to my knowledge.
- Invariants of the part `agent-workflow` or `every`: `measurement-workflow-input` and, for comparison, `deploy-workflow-input` read whole; the others by name only.
- The glossary was not opened. The part map was read in the entry of `agent-workflow` as the diff shows it.
- Guideline files: `testing.md`, `coding.md` and `coding-python-script.md` read whole. The other kind files were not read: no file of their kinds changed.
- The skill: read whole from "The quick and the full measurement" to "A rebuild of the simulation", and "Where results go" and "Timing"; the sections before them by search only.

## Searches not found or unclear

- The words "where GitHub works", which the author's report says are in the skill, are in no commit (Important 1).
