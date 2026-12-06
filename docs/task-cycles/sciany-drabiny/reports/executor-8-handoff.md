# Handoff — executor of Slice 8 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 6d63a013c2f890caf35089888bde5c39ba6d428a. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-8/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-8-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slice 7 (report `.runs/task-cycles/sciany-drabiny/reports/executor-7-report.md`, which you may read) raised the version and added a refusal of a map run's backpack above its height; it measured that none of your five files fails from that refusal. Its section "Other places that state what changed" names the lines of your files that hold version 18 as the current one.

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

### Slice 8 — The tests that pin the version, and the reader of previous programs, know version 19

- **Goal:** Every test that pinned version 18 holds version 19 for the reason of Slice 7 (the slot „Plecy”, its item and „Wyrzuć” in the saved game, D-206): `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`, `tests/sim/pieces-run.test.mjs` and `tests/sim/pieces-transfer.test.mjs` expect 19 and refuse version 18 among the earlier versions they list; `tests/sim/previous-programs.test.mjs` reads a document of each version from 1 to 19, 19 being the current one, its case of the current version holding the version-19 document, and a program of the current version holding „Wyrzuć — {rzecz}” read as it stands; each case keeps what it checked, its name and comment saying the current version. In these files each hand-built gear and gear of pieces holds the ninth slot `back` (empty), and each comment that counts eight slots counts nine.
  The quotation of D-439 in `tests/sim/pieces-transfer.test.mjs` (about line 466) is brought to the words of row 29 of Foundation entries.
- **Change:** `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/pieces-run.test.mjs` · `tests/sim/pieces-transfer.test.mjs` · `tests/sim/previous-programs.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `foundations/decisions.md:3929-3981` D-206 · `foundations/decisions.md:4339-4357` D-401 · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1378-1387` previous-save-programs-reader · `foundations/part_map.md:34-66` simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/pieces-run.test.mjs` · `npm test -- tests/sim/pieces-transfer.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7


## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:3929-3981 D-206`
- `foundations/decisions.md:4339-4357 D-401`
- `foundations/invariants.md:1048-1057 save-version`
- `foundations/invariants.md:1378-1387 previous-save-programs-reader`
- `foundations/part_map.md:34-66 simulation`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
