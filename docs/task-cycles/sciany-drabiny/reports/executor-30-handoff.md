# Handoff — executor of Slice 30 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base e546a9a98602dfb4146570a44aed7ed278714cdb. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-30/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-30-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- The places this slice owns were named by the reports of Slices 8, 12, 14, 15, 16, 17, 18, 25 and 29, in your section of the plan. Verify each against the code and the entries as they stand now, not by memory: the count of reference programs in the skill (run `python -B -c "..."` or a search to count `REFERENCE_PROGRAMS`), the time of a full run of `progression` (the last full ladder took 8 min 44 s on seeds 1-500 on 18 threads with 40 programs, report `.runs/task-cycles/sciany-drabiny/reports/executor-17-report.md`), the files of `balance/` the guideline lists, the cases of `previous-programs.test.mjs` the trust-boundary row names, the comments of `loot.test.mjs` and D-318's *Verification*.

## Working copies (copied word for word)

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

## Your section of the plan (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

### Slice 30 — The table of trust boundaries names the cases the later slices added

- **Goal:** In the table of trust boundaries of `guidelines/testing.md`, the row of `src/browser/sim/previous-programs.ts` names, beside its cases, the case slice 8 added to `tests/sim/previous-programs.test.mjs`: „a program of the current version holding „Wyrzuć — {rzecz}” is read and appended with exactly that content”; each other case added to a test of a trust boundary by this change that a row of the table does not name is added to its row the same way. Nothing else changes.
  After Slice 12 (WAY-420): the table "Files of this kind" of `guidelines/coding-balance-instrument.md` lists `balance/character.mjs`, and the help of `--gear` in `balance/cli.mjs` says that in `progression` the gear a reference program names is put on over it.
  After Slice 13 and the tuning of Slice 16: the comment of `tests/sim/loot.test.mjs` (about line 225) that states the bear's 120 health and 20 damage says what holds or states the numbers as the case's own; no expectation changes.
  After Slice 14 and the measurement of Slice 17: the section "Timing" of both copies of the skill `loop2-balance` gives the time of a run of `progression` over every map that Slice 17 measured, in place of "has no measured time".
  After Slice 15: the count of reference programs in the skill `loop2-balance` ("35 programs, about 1 minute for one map", about line 121 of both copies) holds the count and, where Slice 17 measured it, the time.
  After Slice 25 (WAY-420): the *Verification* of D-318 (about line 13009) says „„Wyrzuć — {rzecz}”, which no test holds yet” where the case of Slice 24 now holds that the mage stays; it says what holds — *Verification* only, no binding sentence.
- **Change:** `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `balance/cli.mjs` · `tests/sim/loot.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `foundations/decisions.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `foundations/part_map.md:34-66` simulation · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:128-139` balance-tools · `foundations/decisions.md:12983-13033` D-318
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/sim/loot.test.mjs` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`
- **Depends on:** Slice 29


## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:12983-13033 D-318`
- `foundations/part_map.md:34-66 simulation`
- `foundations/part_map.md:128-139 balance-tools`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
