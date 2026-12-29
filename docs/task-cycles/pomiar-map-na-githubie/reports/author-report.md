# Author report: pomiar map na GitHubie

## Status

done with concerns (see "Concerns").

## Commits (base e78eadf3c96b3b6e0291d17e451b7b346a3617e7)

- 1ceac1d4b ci: count the progression measurement on GitHub on demand
- 2bacfb01e docs: send the progression measurement to GitHub in the balance skill
- 6e92fb956 docs: name the run file of a downloaded measurement by its path

## Files (added / removed lines against the base)

| File | + | - |
| --- | --- | --- |
| .github/workflows/measure-progression.yml (new) | 96 | 0 |
| tests/agent_workflow/test_measure_workflow.py (new) | 229 | 0 |
| .claude/skills/loop2-balance/SKILL.md | 94 | 7 |
| .agents/skills/loop2-balance/SKILL.md (byte copy) | 94 | 7 |
| foundations/decisions.md | 13 | 0 |
| foundations/environment_facts.md | 12 | 0 |
| foundations/invariants.md | 10 | 0 |
| foundations/part_map.md | 3 | 1 |
| guidelines/testing.md | 5 | 2 |

## For the orchestrator: the trial of item 4

The workflow file is self-contained and takes the typed text from one line, `FLAGS: ${{ inputs.flags }}`. On a `push` trigger `inputs.flags` is empty and the input's `default` does not apply, so the temporary copy needs that line changed to `FLAGS: "--full"`, plus the `push` trigger on the temporary branch. Its artifact is named `progression` and holds `progression-<8 characters of the commit>.txt` and `measurement.txt` (commit, flags, "time of the command: N s", exit code, standard error). The measured time for the skill's "Timing" section is that line; nothing about it is written in the skill now. The workflow has not run on GitHub yet.

## Foundation entries

Foundation step: each written by following the element's SKILL.md.

1. D-1023 (`row 1`), foundations/decisions.md, end of the section "Balance measurement".
   - EN: a progression measurement can be ordered by hand on GitHub, one machine counts all of it and the result returns as a file.
   - PL: pomiar postępu map da się zamówić ręcznie na GitHubie; liczy go w całości jedna maszyna, a wynik wraca jako plik.
   - `Rejected` holds the three ways the row's two questions keep. D-1023 was the next free number on the base; a parallel branch may take it.
2. Invariant `measurement-workflow-input` (`the cycle's`), Method test.
   - EN: the typed text reaches only the instrument's `progression`, as arguments from an environment variable, never as script text; `--out` and `--saved` are refused before the instrument starts.
   - PL: tekst z pola trafia tylko do polecenia `progression` jako argumenty ze zmiennej środowiskowej, nigdy jako tekst skryptu, a `--out` i `--saved` są odrzucane, zanim przyrząd ruszy.
   - Why written: guidelines/testing.md, "Trust boundaries", asks a refusal test marked with an invariant for each boundary that has code of its own.
3. Environment fact `github-actions-job-time-limit` (`the cycle's`).
   - EN: a job on a GitHub-hosted runner runs at most 6 hours, then fails.
   - PL: zlecenie na maszynie GitHuba trwa najwyżej 6 godzin, potem kończy się błędem.
4. Environment fact `github-actions-public-linux-runner` (`the cycle's`).
   - EN: a public repository's `ubuntu-24.04` job gets 4 processors and 16 GB.
   - PL: zlecenie `ubuntu-24.04` w publicznym repozytorium dostaje 4 procesory i 16 GB.
   - Both facts: read 2026-12-29, archived copies of 2026-12-26 checked to hold the passages.
5. Part map, `agent-workflow` (`the cycle's`): the part sentence now names both workflows; the new file is in *Files* and in *Trust boundary*, as tests.yml is. The map's rules give CI configuration to this part and it takes text from outside (GitHub Actions, "untrusted").
   - EN: agent-workflow also holds the on-demand measurement workflow, which is a trust boundary.
   - PL: część `agent-workflow` obejmuje też zlecenie pomiaru na żądanie, które jest granicą zaufania.

Row 2 is written as text of the skill (no entry).

guidelines/testing.md (consequence of the new boundary): a row for the new file in the table of "Trust boundaries", D-1023 and the invariant in that rule's two lists, the two new paths in "Where in code".

## Choices (way rejected, cost if wrong)

- Inline Python (`shell: python3 {0}`, the runner's own Python, no setup-python, no submodule, shallow checkout). Rejected: inline Node; setting up the Python of `.the-way`. Cost: a runner image without `python3` fails at once.
- `npm run --silent balance -- progression` with an argument list, as the task words it. Rejected: calling `node balance/cli.mjs` directly. npm quotes each argument for `sh` (read in npm 11.13.0, `@npmcli/promise-spawn`, `escape.sh`; checked by running its output through `sh`). Cost: the safety of the arguments on the runner rests on that quoting of npm.
- The field is split with `shlex.split`, so a quoted value stays one argument. Rejected: `str.split`.
- Upload only where the measurement succeeded. A failed one leaves its message in the log. Rejected: uploading `measurement.txt` on failure too.
- No `run-name`: runs are told apart by the address `gh workflow run` prints.
- The test stands in tests/agent_workflow/ (the part of the workflow), not beside tests/quality/test_ci_workflow.py (build-tools).
- D-1023 carries only the row's two sentences; the input rules stand in the invariant. Rejected: a third paragraph in D-1023, which would make the whole entry `the cycle's`.
- Skill: additions beyond the task's words, for the review to weigh: "Where you cannot tell, count on GitHub"; "where GitHub works" on the 15-minute rule; only a `--full` run "with no flag that changes what it counts" goes into `.runs/pomiary/full/` (the task names `--maps` only); in "A rebuild of the simulation", where the "before" is ordered and that the instrument's fingerprint covers the Node.js version.

## Concerns

- The row-2 condition "since the last measurement saved on the computer the game code a map run loads and the instrument code are the same" cannot be read off any file: the saved results record no commit. The skill states the condition as given and sends the doubtful case to GitHub.
- "A full measurement always goes to GitHub" and "the computer where GitHub does not work" meet where GitHub is down and a full one is due. The skill states both as the task does; read literally, "always" wins and the full one waits.
- A kept full file counted on GitHub and a local quick measurement of the base agree on the instrument fingerprint only on the same Node.js version; setup-node takes the newest 24.x matching `engines`. The skill now says so.
- `npm ci` here ended with npm's notice of audit findings; no dependency file was touched.

## Checks

| Command | Exit | Note |
| --- | --- | --- |
| `python -B -m unittest tests/agent_workflow/test_measure_workflow.py` | 0 | 12 tests |
| same, with the `--out` refusal broken (`flag == "--none"`) | 1 | invariant test `..._start_no_measurement` failed |
| same, with `os.system("echo " + FLAGS)` added to the step | 1 | invariant test `..._runs_nothing` failed (its first version passed against this break on Windows and was strengthened) |
| same, with an expression added to a `working-directory` line | 1 | invariant test `..._no_script_holds_an_expression` failed |
| `python -B -m unittest` of test_loop2_balance_skill, test_measure_workflow, test_tracked_file_private_paths | 0 | 16 tests |
| `python -B .the-way/elements/common/foundation_check.py` (after the last commit) | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn (two warnings my skill text raised first, fixed in 6e92fb956) |
| `ruff check` and `ruff format --check` on the new test | 0 | main checkout's quality venv |
| queue: `python -B -m unittest tests/quality/test_guideline_tables.py tests/quality/test_ci_workflow.py` | 1 | the two guideline-table tests passed; test_ci_workflow did not import (`No module named gate_fixture`, a wrong way of starting it) |
| queue: `python -B -m unittest discover -s tests/quality -p test_ci_workflow.py` | 0 | 14 tests |

Not run: the full gate (the handoff forbids it; CI runs it on the request); a real run of the workflow on GitHub (the orchestrator's trial); mutation testing (no game rule changed).

## Own-work check

Requirement most likely unmet: the step works with the real instrument, since the tests replace `npm`. Check: the step's script run against the real `npm run` (Windows, `npm` mapped to `node npm-cli.js`), through the shared queue. `--maps forestEdge --seeds 1-20`: exit 0, `progression-e78eadf3.txt` and `measurement.txt` written outside `.the-way` in the given folder, 4 threads, both fingerprints in `measurement.txt`, 75 s. `--maps nowhere`: exit 1 with `balance: --maps: nowhere is no map of the game` in the output. Script and output: reports/author-real-run.txt. Not shown by this: the Linux runner, the `sh` path of npm and the upload.

## Walk of the running product

The change alters no behaviour a user sees in the running product: it adds a CI workflow, a test, skill text and foundation entries, and no file of the game, server or instrument.

## Other places that state what changed

Searched tracked files outside `.the-way` and `docs/` for "full measurement", "pełny pomiar", "pomiar map", "workflow of GitHub", "GitHub Actions", `progression --`, and `tests.yml` / "workflows". Changed: the part-map sentence; guidelines/testing.md as above; in the skill the intro, "Saved results" (its local `--full` command removed), the short check, the three commands of the end of a project, the close pair, the rebuild section. Read and left: guidelines/coding-simulation-module.md:19-21 (names `--full` and points to the skill, says no place); AGENTS.md "No change of how the game plays ..." (points to the skill's sections, says no place); D-413 and D-950 (about the pull request's checks). The skill's "Timing" section is not touched (handoff). No code was taken over from another file.

## Reaches beyond the dispatch

- .the-way element templates and skills of decisions, invariants, part map, environment facts: needed to write the entries.
- foundations/decisions.md entries D-468, D-477, D-488, D-794, D-952, D-981, D-982, D-1001 and D-959: read in the ranges around D-429, D-483 and D-980 and the end of the section.
- balance/cli.mjs (parts), package.json, scripts/test.py (PARTS), tests/quality/gate_fixture.py, test_guideline_tables.py, tests/agent_workflow/test_loop2_balance_skill.py, tests/deploy/test_deploy_workflow.py (parts), foundations/invariants.md `deploy-workflow-input`: how the flags are read, where tests run, what a boundary's test looks like.
- GitHub documentation pages and archive.org (public, no project data sent): sources of the two facts and the commit of actions/upload-artifact v7.0.2 (`gh api`).

## Working copies

.runs/author/ in the worktree (helper scripts, the step's script, run logs and output): removed; the evidence is in reports/author-real-run.txt. `.runs/q.log` (log of the queued tests): removed after reading. `npm ci` and the runs left the ignored `node_modules/` and `dist/` in the worktree, made by the product's own tools.

## Unread material

The part map and the named decisions, facts, guideline files, skill and workflow were read whole. guidelines/coding-*.md kind files: none read, no file of their kinds changed (a CI workflow and a Python test have no kind).

## Searches not found or unclear

- The variant name "the whole change as the one author" is in the method; no `walkthrough.md` reading was needed beyond its condition.
- No record of which commit the saved results were counted on (see Concerns).
