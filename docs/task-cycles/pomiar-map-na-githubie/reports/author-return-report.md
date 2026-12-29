# Return step report

## Status

done.

## Commits (from b5eb8bb19)

- 387c5ee74 docs: hold the workflow input invariant to the quoting of npm
- 7ccfcb384 docs: say what the workflow input invariant keeps once npm quotes the arguments

Files: `foundations/environment_facts.md` +6, `foundations/invariants.md` (the entry `measurement-workflow-input`).

## What no longer matched, and the correction

- `measurement-workflow-input` said the typed text is "never as text of a script". `npm run` builds a script for `sh` out of the arguments, quoting them. The sentence now reads "read from an environment variable and pasted into no script of the workflow, so that no part of it runs as a command".
- That the sentence holds rests on npm's quoting, and it read *Rests on:* none. New fact `npm-run-script-argument-quoting` (`the cycle's`), read from the code at the commit of the tag v9.0.1 of `npm/promise-spawn`, every passage checked to stand there.
  - EN: npm quotes for `sh` each argument of a package script that holds a character the shell would act on.
  - PL: npm bierze w cudzysłowy dla `sh` każdy argument skryptu z pakietu, który ma znak mający dla powłoki znaczenie.
  - Limit: the edition is the one npm 11.13.0 bundles (read on this computer); the runner takes the npm of the newest Node.js 24.x that setup-node gives, which was not read.
- Its *Part* named `agent-workflow` alone; a change of the script `balance` in `package.json` can make it false too, so `build-tools` is added.

## Compared and left as they are

- D-1023, its three *Based on* facts, the part-map entry of `agent-workflow`, the rows of guidelines/testing.md, the skill: match the code at b5eb8bb19.
- D-429 (the result goes to a folder outside the repository), D-483 (`--jobs 4` sets exactly 4 threads), D-413 and D-950 (checks of a pull request): not altered by the change.
- Glossary: no word of the change is used in a meaning that needs an entry.

## Settlements

- Row 1 (decision): D-1023, written by the foundation step.
- Row 2 (skill): `.claude/skills/loop2-balance/SKILL.md`, "Where a measurement is counted", and its copy under `.agents/`.
- No settlement was missed and no further choice needs an entry. The choices of my first report (inline Python, upload on success alone, no `run-name`, place of the test) stay rows of the questions table.

## Parts and their checks

| Part of a binding sentence | Held by |
| --- | --- |
| D-1023: can be ordered by hand on GitHub | test `test_it_starts_by_hand_alone_with_one_text_field_and_cancels_no_run` |
| D-1023: one machine counts a whole measurement | test `test_one_linux_machine_counts_the_whole_measurement_within_six_hours` |
| D-1023: its result comes back as a file | test `test_the_folder_of_the_result_is_given_back_for_download` |
| invariant: text from an environment variable, pasted into no script of the workflow | tests with `invariant:` `..._no_script_holds_an_expression`, `..._runs_nothing` |
| invariant: only as arguments of the mode `progression`, no part runs as a command | test `..._runs_nothing`, with `npm` replaced; npm's own quoting is unchecked by a test and stands in the fact |
| invariant: `--out` and `--saved` refused before the instrument starts | test `..._start_no_measurement` |

All in `tests/agent_workflow/test_measure_workflow.py`. No test or invariant was taken away.

## Checks

| Command | Exit |
| --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` (before each commit) | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |

Not run: the full gate (forbidden here); the tests (no file they read changed since their last run).

## Other places that state what changed

Searched tracked files outside `.the-way` and `docs/` for `measure-progression`, `measurement.txt`, `measurement-workflow-input`, `D-1023`, "counted on this computer" and "workflows of GitHub". No other place states the old sentence or the old *Part* of the invariant. The measured time of the GitHub run is not known yet, and the skill's "Timing" section is untouched.

## Reaches beyond the dispatch

The read, decide and draft files of the environment-facts skill; `npm/promise-spawn` on GitHub (`gh api` and the raw files, public, no project data sent).

## Working copies

`.runs/author/` in the worktree (the edit script): removed.

## Unread material

none

## Searches not found or unclear

none
