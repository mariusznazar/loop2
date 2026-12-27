FAIL eff7702eb0d25042d811b40511bb041a4df2f278

Range `03cca193..eff7702e`, one commit, no plan and no slices, so no finding comes from a slice.

## Critical

none

## Important (blocking, within the task)

### I-1 — The full measurement of step 3 uses `$main`, which its block does not set

- **Place:** `.claude/skills/loop2-balance/SKILL.md`, section "The measurement at the end of a project", step 3 (and the same lines of `.agents/skills/loop2-balance/SKILL.md`).
- **What is wrong:** `main=...` stands only in the block of step 1. Step 3 is a block of its own, run after rounds of corrections and more quick measurements, so in another call of the shell. An agent's shell keeps no variable between calls.
- **Why it matters:** with `main` empty the path becomes `/.runs/pomiary/full/progression-<commit>.txt`, which Git Bash turns into `<Git Bash installation directory>/.runs/pomiary/full/...`. `balance/cli.mjs` (`main`, the `mkdirSync` and `writeFileSync` after `runCommand`) makes the directory and writes only after the whole measurement. So 35 minutes or more of counting would end in a refused write, or in a file outside the shared directory where the next project looks for it. This is the one measurement without which a project is not closed, and the acceptance criterion asks that the commands work as given. Before the change the full command stood only in a block that sets `main` (section "Saved results"); the change took it out of that block. The author's report says that the command "existed unchanged" and did not run it, so nothing showed this.
- **Evidence:** in a new shell call `echo "[$main]"` gives `[]`, and node receives for that `--out` value `<Git Bash installation directory>/.runs/pomiary/full/progression-eff7702e.txt`; the session is not elevated. The failing write itself was not run, so as not to write outside the worktree.
- **Fix:** put the `main=` line into the block of step 3. The close-pair command under "The margins of the maps" has the same gap, which the base had too; add the line there as well.

### I-2 — "A change that adds or changes no map makes no measurement" contradicts the proof of a rebuild

- **Place:** `AGENTS.md:19` ("and a change that adds or changes no map makes no measurement before its merge"); `.claude/skills/loop2-balance/SKILL.md` and its copy, section "The short check of a new or changed map", first paragraph ("A change that adds or changes no map makes no measurement of a map before its merge, also where it changes how the game plays").
- **What is wrong:** both sentences cover every change with no map in it. The skill's "also where it changes how the game plays" says outright that a change that does not alter play is covered too. A rebuild of the simulation is such a change, yet the section "A rebuild of the simulation" and `guidelines/coding-simulation-module.md` ask of it `sweep` over 500 seeds before and after, or two full measurements where it touches enchanted things.
- **Why it matters:** `AGENTS.md` is loaded in every session and names no exception and no third section. An agent that rebuilds simulation code finds two binding instructions that disagree, and the one it always reads lets it leave out the only proof that play did not change; the tests do not give that proof, as the text removed by this change said. The task's point 1 speaks of changes that alter play, and its point 5 gives the rebuild its own proof.
- **Evidence:** the sentences quoted, read against the section "A rebuild of the simulation".
- **Fix:** limit both sentences to a change of how the game plays, or name the exception: a rebuild that is not to change play gives its own proof, with the section's name.

## Minor (within the task)

- **M-1** — skill, "The measurement at the end of a project": "The previous full measurement is the newest file of `.runs/pomiary/full/`". After step 3 the newest file is the one just made, and no step says when the margins are looked at. Read after step 3, "A fallen margin" would compare the state with itself and find no fall. Say "the newest file made before this task", or place the margins among the steps.
- **M-2** — `foundations/decisions.md`, D-449, second paragraph: it bounds the corrections "where a map fails the check of D-438 or D-448", while the end of a project has a third condition, D-488, whose failures are corrected too. The skill cites D-449 for the bound on all three. Name D-488 there. The skill itself states the bound for every failure, so nobody is misled in practice.
- **M-3** — skill, "A rebuild of the simulation", `--ranks`: "some of its rows in the `branches-*.ts` files beside it" leaves out `src/browser/sim/data/enchanting.ts`, which holds two branches that open an action, `weaponEmber` and `weaponFrost`. No reference program uses those actions today.

## Out of scope

none

## Checked and found met

- To do 1 to 4 and 6, rows 1, 2, 4, 5, 6, 7, 8 of *Settlements to record*: present in the files the task names, apart from I-1, I-2 and M-1. The nightly measurement is gone.
- To do 5 and row 3: present; the flag rule works for all 59 programs, and the overlay is needed by `slopeFlintCamp` alone.
- D-438, D-448, D-980: binding text unchanged, edits as *Decisions in play* gives. D-449 says what rows 4, 6 and 7 settle.
- Search repeated over tracked files without `.the-way`, by `full measurement`, `--full`, `at night`, `nocn`, `advisor`, `doradc`, `before the/its merge`, `przed scaleniem` and the old headings: no place left that asks for every map before a merge of a change of play or refers to the night measurement.
- Author's own-work check: it names the acceptance criterion most open to a miss, and the search would catch it. It did not look at contradictions among the new sentences (I-2).
- Walk: the change alters nothing a user sees; agreed.
- No reserved choice, no trust boundary, no irreversible operation, no changed invariant test, no screenshot in the range.

## Declined to judge

- The paragraph on the full measurement in the doradca-dnia skill and the end task in the plan of project 3: outside the repository, set aside by the task.

## Parts neither checked nor named:

none. D-449's *Verification* gives the whole decision to an agent's comparison, with examples for the retuned map, the older map left alone and the removal by the human.

## Checks the product gives this review:

The change touches no code and no test. `guidelines/testing.md` was searched for the reviewer's checks, not read whole; the one it gives the reviewer of the whole change, the local StrykerJS run, is for changes of `simulation` code and was not run, since no such code changed.

## Structure

`change_file_sizes.py 03cca193 HEAD`: each skill copy 799 to 862 lines, `AGENTS.md` 39 to 39, `decisions.md` 16097 to 16099, `coding-simulation-module.md` 154 to 155. The test of the rule of size was not run: the changed files are Markdown only, which the rule does not cover.

## Checks run

- `git rev-parse HEAD`: the head given. `.the-way` stands on the pinned commit `bc3ad67e`.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- `python -B -m unittest tests.agent_workflow.test_loop2_balance_skill`: 3 tests, OK. `cmp` of the two skill copies: identical.
- Short check, `progression --maps forest --tuning-seeds 1-100 --jobs 2 --saved "$main/.runs/pomiary/saved" --out ...` with `main` set: worked, 5.6 s, both tables and the line of the rules.
- Flags of the rebuild proof for every reference program, built anew from the skill's words: `reports/review-whole-probe.mjs`, run as `node <probe> <root> <out> 1-3`: 59 of 59 exit 0, 19 s.
- `sweep` of `slopeFlintCamp` on seeds 1-500 with the overlay, twice: files identical, 110 of 500 solved; without the overlay 0 solved and no fire in 500 runs.
- `$main` in a new shell call: evidence of I-1.

Not run: a measurement of every map and `--full` (forbidden by the handoff, so the full command is judged by reading and by its path); the full gate (CI). No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `balance/cli.mjs`, `balance/engine.mjs`, `tests/sim/reference-programs.mjs`, `src/browser/sim/data/` (parts): to check what the skill says of flags, branches and output.
- `.the-way/foundations/decisions.md`, WAY-419: the grade of unchecked parts.
- `.runs/pomiary/full/` of the main checkout: the names of its files and the end of one, to check the naming the skill relies on.

## Working copies

`.runs/review-whole/` in the task's worktree held the index, the probe, its overlay and outputs; removed. No worktree or clone was made. The short check used the shared directory of saved results as the instruction gives.

## Unread material

12 of the 41 decisions listed in full in the index were read whole: D-427, D-429, D-438, D-448, D-449, D-464, D-466, D-468, D-488, D-980, D-981, D-982. No other decision that bears on the change stayed unread. Guidelines: `coding-simulation-module.md` read whole; `coding.md` and `testing.md` not read whole, only searched, since the change writes no code and no test. Of the glossary, only headings about the subject were searched, with no hit; the invariants of `balance-tools` were read, those of `agent-workflow` only by their *Part* lines and first sentences.

## Searches not found or unclear

none
