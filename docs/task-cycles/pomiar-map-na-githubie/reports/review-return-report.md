FAIL 7ccfcb38492654c78d3d808464039823689d684b

# Review of the return step, b5eb8bb19..7ccfcb384

## Critical

none

## Important

1. **The workflow still states the sentence this step found false** — `.github/workflows/measure-progression.yml:9-10`. Blocking, within the task.
   - What is wrong: the comment says the text of the field reaches "the instrument only as a list of arguments, never as text of a script". The step corrected exactly these words in `measurement-workflow-input`, because `npm run` builds a script for `sh` out of the arguments and quotes them. The comment keeps the old, broader claim without the qualification.
   - Why it matters: the file is the trust boundary, and its comment is what the next author of the file reads. It says no shell sees the text, while safety rests on npm's quoting. WAY-420 has the return step correct every other place, a comment included; WAY-263 grades a file of the change that restates an entry more broadly or without its qualification as Important.
   - Evidence: `git grep -n -i "text of a script" -- ':!.the-way' ':!docs'` gives the line. The author's report says "No other place states the old sentence"; its search used names (`measure-progression`, `D-1023` and such), not the distinctive words of the rule.
   - Smallest fix: use the words of the entry, such as "and is pasted into no script of this workflow; `npm run` quotes each argument for the shell it starts".

## Minor

1. **The fact names an npm the workflow does not run, and its source does not show that npm** — `foundations/environment_facts.md:1211-1215`. Within the task.
   - The sentence names npm 11.13.0, the npm of the author's computer. The runner takes Node.js by `^24.15.0`: the log of the `tests` run 52502523402 of today, with the same setup-node commit, shows Node.js v24.22.3 from the cache and npm 11.19.1. The template has a sentence name an edition only where the product stands on it.
   - No passage of *Source* shows which `promise-spawn` npm 11.13.0 bundles, so the sentence says more than its source.
   - No harm today: I compared the files. npm 11.19.1 bundles the same 9.0.1, with `escape.js` and `index.js` byte for byte the same. npm 11.21.3 (Node.js 24.24.0) bundles 9.0.2, where only the branch for `cmd` of `index.js` differs.
   - Smallest fix: drop the npm clause, or name the runner's npm and cite its bundled `package.json`.
2. **"a whitespace" is wider than the code** — the same sentence. The expression holds the tab, the line feed, the carriage return and the space; a vertical tab and a form feed go unquoted (I ran the function `sh` over all of ASCII). `sh` acts on neither, so nothing breaks. Within the task.

## Declined to judge

- `measurement-workflow-input` joins two rules in one sentence (how the text is passed, and the refusal of two flags): it stood so before this range.
- The measured time in the skill's "Timing" section and the comparison of results: item 4 of the task, run by the orchestrator, not in the range.

## What was checked and holds

- The new sentence of the invariant agrees with the workflow: the text enters through `env: FLAGS`, no `${{` stands in the script, `Popen` gets a list, `--out` and `--saved` end the step before `npm` starts.
- *Rests on* and *Part*: right. The quoting decides whether the sentence is true, and `package.json`, a file of `build-tools`, holds the script `balance`.
- The quoted passages of the fact stand in the code at the cited commit, and the tag v9.0.1 points at that commit.
- Parts and their checks: I opened the tests the author names. `..._no_script_holds_an_expression`, `..._runs_nothing` and `..._start_no_measurement` hold the parts of the sentence as far as the step goes. npm's own quoting is outside the tests, and `guidelines/testing.md:232` says so.
- D-1023 matches the workflow and its *Verification* names the invariant. No invariant test was changed in the range, no invariant taken away, no reserved choice taken.
- The author's own-work check: its search for other places missed the finding above.

## Checks

| Check | Result |
| --- | --- |
| `git rev-parse HEAD` | the head given |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn (its exit code was not read) |
| `python -B -m unittest tests/agent_workflow/test_measure_workflow.py` | OK, 12 tests, 15 GB of memory free before it |
| `review-return-probe.py` beside this report: npm 11.13.0 with `--script-shell` set to the `sh` of Git, hostile arguments | exit 0; none of the eight planted `touch` commands ran. Every argument arrived as typed except `{a,b}`, which became `a` and `b`: the `sh` of Git is bash and expands braces, and npm leaves them unquoted. The probe therefore prints `arguments whole: False` |
| fetch of `promise-spawn` at the cited commit and in npm 11.13.0, 11.19.1, 11.21.3, compared | as in Minor 1 |

Not run: the full gate (the handoff forbids it); the probe on the `sh` of Ubuntu (no Linux machine used), so what that shell does with an unquoted `{`, `[` or `!` is unverified. None of them starts a command in the place of an argument.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/environment-facts/template.md`, `.the-way/elements/invariants/template.md`, `.the-way/task-cycle/skill/return_step.md`: the rules the step's entries and the step itself follow.
- `.github/workflows/measure-progression.yml`, its test, D-1023, the part-map entry of `agent-workflow`, `guidelines/testing.md:232`, the skill's section "A measurement on GitHub": the places the entries describe.
- `npm/promise-spawn` and `npm/cli` on GitHub, the list of Node.js releases, the log of the run 52502523402: the source of the fact and the npm of the runner. Read only, no project data sent.

## Working copies

`.runs/review-return/` (downloaded sources and the probe): removed. The probe is kept as `reports/review-return-probe.py`.

## Unread material

The handoff names no guideline file. `guidelines/testing.md` was read only at the lines that name the invariant; the part map only at `agent-workflow` and `build-tools`.

## Searches not found or unclear

- The handoff does not carry the foundation entries or guideline files by identifier, as the method expects; I took the entries from the diff.
