# Handoff — the executor of slice 22 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 22** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `c1ef10e70a21fa1537332dc88937aefbca3fab54`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-22-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-22/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 22 — the testing and saved-game guidelines name the new refusals

- **Goal:** The table of trust boundaries in `guidelines/testing.md` names, at `src/browser/sim/saved-game.ts`, the case „the document of version 14 is refused as version, whatever its game holds” from version 15 on and the refusal cases of slices 5 and 7 in `tests/sim/saved-game-spells.test.mjs`, and at `src/browser/sim/previous-programs.ts` version 15 as the current one where it names versions; `guidelines/coding-saved-game.md` names among what the load checks the minutes and blows of Otulina, the result of a flight, the lost turn and the energy of a result below the cap. Through `the-way-maintain-testing-guidelines` and `the-way-maintain-coding-guidelines`, their `SKILL.md` read as files; the case names are read from the test files as they stand.
- **Change:** `guidelines/testing.md` · `guidelines/coding-saved-game.md`
- **Read:** `.runs/task-cycles/czary-maga/task.md:39-39` To do · `foundations/decisions.md:3918-3970` D-206 · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1378-1387` previous-save-programs-reader · the names of the cases of tests/sim/saved-game-spells.test.mjs, which slice 5 creates and slice 7 extends · `tests/sim/saved-game.test.mjs:2110-2160` · `.claude/skills/the-way-maintain-testing-guidelines/SKILL.md` · `.the-way/product-guidelines/testing/SKILL.md` · `.claude/skills/the-way-maintain-coding-guidelines/SKILL.md` · `.the-way/product-guidelines/coding/SKILL.md` · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · for each case name the table gives, `rg -F "<the case name>" tests/sim` finds it in a test file
- **Depends on:** Slice 21

Rows of the task's *Settlements to record* that the section above names:


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:39-39` To do

```text
12. Wersja kształtu zapisanego stanu gry rośnie o jeden, gdy zmiana dokłada do stanu gry coś, co trzeba zapisać, na przykład Otulinę z jej minutami albo ciosami „Drugiej skóry”, ucieczkę Podmuchem, po której karencja jest połowiczna, stracone tury i nowy wynik w zapisie ostatniego starcia, albo gdy zapis z odkrytą już czynnością nie dostałby nowego drzewa (D-195, D-206; `guidelines/coding-saved-game.md`), tak jak w zadaniu 6.
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-206 — `foundations/decisions.md:3918-3970`

Invariants (`foundations/invariants.md`):

- `save-version` — `foundations/invariants.md:1048-1057`
- `previous-save-programs-reader` — `foundations/invariants.md:1378-1387`

Other ranges:

- `tests/sim/saved-game.test.mjs:2110-2160`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the names of the cases of tests/sim/saved-game-spells.test.mjs, which slice 5 creates and slice 7 extends

## The guideline files — each whole

- `guidelines/coding.md`

## Files and ranges of code or tests your *Read* names

- `.claude/skills/the-way-maintain-testing-guidelines/SKILL.md`
- `.the-way/product-guidelines/testing/SKILL.md`
- `.claude/skills/the-way-maintain-coding-guidelines/SKILL.md`
- `.the-way/product-guidelines/coding/SKILL.md`
- `tests/sim/saved-game.test.mjs:2110-2160`

## Every file you change — read it whole before you change it

- `guidelines/testing.md`
- `guidelines/coding-saved-game.md`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- The refusal and load cases to name come from the tests as they stand: `tests/sim/saved-game-spells.test.mjs` (slices 5, 7 and 24 added cases: Otulina's minutes and blows and their bounds read from the data, the flight, a lost turn, the energy of a result, the three combat kinds as a turn of the character, the order `characterFirst` and a null creature part), `tests/sim/saved-game.test.mjs` (the document of version 14 kept as `DOCUMENT_V14` and refused as version; the frozen document of version 15 filled with the new parts) and `tests/sim/previous-programs.test.mjs` (version 15 as the current one). Read them for the names of the cases and name each in the guidelines by the name the test gives (the plan's check searches each name in `tests/sim`).
- The reviews of slices 5 and 24 note what the load now checks against the data: Otulina's minutes up to 60 + 20 per rank of „Dłuższa otulina” (100) and the blows of „Druga skóra” (3), read from the data; the list "Wczytanie sprawdza też wobec danych" of `guidelines/coding-saved-game.md` must name them. Keep to the form of the existing lines of both files.
- The skills `the-way-maintain-testing-guidelines` and `the-way-maintain-coding-guidelines` lead a refinement with the human: make only the change the plan names, by the form of the files, and where a step of a skill needs the human say so in your report (as slice 21 did).
- Run `python -B .the-way/instruction-files/check_instructions.py` and the foundation check; no test runs.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
